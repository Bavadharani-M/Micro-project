import fs from "fs";
import path from "path";
import crypto from "crypto";

const VERCEL_API = "https://api.vercel.com";

// =====================================================
// GET ALL FILES
// =====================================================

function getAllFiles(directory, baseDirectory = directory) {
    const results = [];

    const items = fs.readdirSync(directory, {
        withFileTypes: true,
    });

    for (const item of items) {
        const fullPath = path.join(
            directory,
            item.name
        );

        if (item.isDirectory()) {
            results.push(
                ...getAllFiles(
                    fullPath,
                    baseDirectory
                )
            );
        } else {
            const relativePath = path
                .relative(
                    baseDirectory,
                    fullPath
                )
                .replace(/\\/g, "/");

            results.push({
                absolutePath: fullPath,
                relativePath,
            });
        }
    }

    return results;
}


// =====================================================
// FIND REAL PROJECT ROOT
// =====================================================

function findProjectRoot(projectPath) {

    console.log(
        "🔍 Checking project structure..."
    );

    // If index.html or package.json exists here,
    // this is already the real project root.

    const rootIndex = path.join(
        projectPath,
        "index.html"
    );

    const rootPackage = path.join(
        projectPath,
        "package.json"
    );

    if (
        fs.existsSync(rootIndex) ||
        fs.existsSync(rootPackage)
    ) {
        console.log(
            "✅ Project root found:",
            projectPath
        );

        return projectPath;
    }


    // Check inside the directory

    const children = fs
        .readdirSync(projectPath, {
            withFileTypes: true,
        })
        .filter(
            item => item.isDirectory()
        );


    // If there is only one folder,
    // it is probably the actual project.

    if (children.length === 1) {

        const nestedPath = path.join(
            projectPath,
            children[0].name
        );

        const nestedIndex = path.join(
            nestedPath,
            "index.html"
        );

        const nestedPackage = path.join(
            nestedPath,
            "package.json"
        );

        if (
            fs.existsSync(nestedIndex) ||
            fs.existsSync(nestedPackage)
        ) {

            console.log(
                "📂 Nested project detected:"
            );

            console.log(
                nestedPath
            );

            return nestedPath;
        }
    }


    // Otherwise use original directory

    console.log(
        "⚠️ Using original project directory"
    );

    return projectPath;
}


// =====================================================
// DEPLOY TO VERCEL
// =====================================================

export async function deployToVercel(
    originalProjectPath
) {

    const token =
        process.env.VERCEL_TOKEN;


    if (!token) {
        throw new Error(
            "VERCEL_TOKEN is missing from server .env"
        );
    }


    console.log(
        "================================="
    );

    console.log(
        "🚀 Starting Vercel deployment..."
    );


    // =================================================
    // FIND ACTUAL PROJECT ROOT
    // =================================================

    const projectPath =
        findProjectRoot(
            originalProjectPath
        );


    console.log(
        "📁 Final deployment directory:"
    );

    console.log(
        projectPath
    );


    if (!fs.existsSync(projectPath)) {

        throw new Error(
            "Project folder does not exist."
        );
    }


    // =================================================
    // GET FILES
    // =================================================

    const files =
        getAllFiles(projectPath);


    if (files.length === 0) {

        throw new Error(
            "No files found in project."
        );
    }


    console.log(
        `📦 Found ${files.length} files`
    );


    console.log(
        "📄 Files to deploy:"
    );


    files.forEach(file => {
        console.log(
            "   →",
            file.relativePath
        );
    });


    // =================================================
    // UPLOAD FILES
    // =================================================

    const deploymentFiles = [];


    for (const file of files) {

        const buffer =
            fs.readFileSync(
                file.absolutePath
            );


        const sha =
            crypto
                .createHash("sha1")
                .update(buffer)
                .digest("hex");


        console.log(
            `⬆️ Uploading: ${file.relativePath}`
        );


        const uploadResponse =
            await fetch(
                `${VERCEL_API}/v2/now/files`,
                {
                    method: "POST",

                    headers: {
                        Authorization:
                            `Bearer ${token}`,

                        "Content-Type":
                            "application/octet-stream",

                        "x-vercel-digest":
                            sha,

                        "Content-Length":
                            buffer.length.toString(),
                    },

                    body: buffer,
                }
            );


        if (!uploadResponse.ok) {

            const errorText =
                await uploadResponse.text();


            console.error(
                "❌ Upload failed:",
                errorText
            );


            throw new Error(
                `Failed to upload ${file.relativePath}: ${errorText}`
            );
        }


        deploymentFiles.push({

            file:
                file.relativePath,

            sha,

            size:
                buffer.length,

        });
    }


    console.log(
        "✅ All files uploaded to Vercel"
    );


    // =================================================
    // CREATE DEPLOYMENT
    // =================================================

    const projectName =
        `secure-ai-${Date.now()}`;


    console.log(
        "🚀 Creating Vercel deployment..."
    );


    const deploymentResponse =
        await fetch(
            `${VERCEL_API}/v13/deployments`,
            {
                method: "POST",

                headers: {
                    Authorization:
                        `Bearer ${token}`,

                    "Content-Type":
                        "application/json",
                },

                body: JSON.stringify({

                    name:
                        projectName,

                    files:
                        deploymentFiles,

                    projectSettings: {

                        framework:
                            null,

                    },

                }),
            }
        );


    const deploymentData =
        await deploymentResponse.json();


    if (!deploymentResponse.ok) {

        console.error(
            "❌ Vercel deployment error:"
        );

        console.error(
            deploymentData
        );


        throw new Error(
            deploymentData.error?.message ||
            "Vercel deployment failed."
        );
    }


    console.log(
        "🎉 Vercel deployment created"
    );


    console.log(
        "Deployment ID:",
        deploymentData.id
    );


    console.log(
        "Deployment URL:",
        deploymentData.url
    );


    console.log(
        "Ready State:",
        deploymentData.readyState
    );


    return {

        id:
            deploymentData.id,

        url:
            deploymentData.url
                ? `https://${deploymentData.url}`
                : null,

        readyState:
            deploymentData.readyState,

        projectName,

    };
}