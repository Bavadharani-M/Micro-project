import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import readFiles from "./tools/fileReader.js";
import memory from "./memory/memory.js";
import { analyzeProject } from "./models/gemini.js";


const __filename =
    fileURLToPath(import.meta.url);

const __dirname =
    path.dirname(__filename);


// ======================================================
// AI AGENT
// ======================================================

export async function startAgent() {

    console.log(
        "🤖 AI Agent Started"
    );


    // --------------------------------------------------
    // Extracted folder
    // --------------------------------------------------

    const extractedFolder =
        path.join(
            __dirname,
            "..",
            "extracted"
        );


    // --------------------------------------------------
    // Check folder
    // --------------------------------------------------

    if (!fs.existsSync(extractedFolder)) {

        return {

            files: [],

            analysis: null,

        };

    }


    // --------------------------------------------------
    // Get project folders
    // --------------------------------------------------

    const projects =
        fs.readdirSync(
            extractedFolder,
            {
                withFileTypes: true,
            }
        )
        .filter(
            item => item.isDirectory()
        );


    if (projects.length === 0) {

        return {

            files: [],

            analysis: null,

        };

    }


    // --------------------------------------------------
    // Get latest project
    // --------------------------------------------------

    const latestProject =
        projects
            .sort(
                (a, b) => {

                    const aPath =
                        path.join(
                            extractedFolder,
                            a.name
                        );

                    const bPath =
                        path.join(
                            extractedFolder,
                            b.name
                        );


                    return (
                        fs.statSync(bPath).mtimeMs -
                        fs.statSync(aPath).mtimeMs
                    );

                }
            )[0];


    const projectPath =
        path.join(
            extractedFolder,
            latestProject.name
        );


    console.log(
        "📂 Reading Project:",
        projectPath
    );


    // --------------------------------------------------
    // Read project files
    // --------------------------------------------------

    const files =
        readFiles(
            projectPath
        );


    console.log(
        `📄 Files Found: ${files.length}`
    );


    // --------------------------------------------------
    // Send files to Gemini
    // --------------------------------------------------

    console.log(
        "🧠 Sending project to Gemini..."
    );


    const analysis =
        await analyzeProject(
            files
        );


    console.log(
        "✅ Gemini Analysis Generated"
    );


    // --------------------------------------------------
    // Save memory
    // --------------------------------------------------

    memory.save(
        files
    );


    // --------------------------------------------------
    // Return result
    // --------------------------------------------------

    return {

        files,

        analysis,

    };

}