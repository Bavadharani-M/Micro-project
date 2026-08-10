import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import multer from "multer";
import AdmZip from "adm-zip";
import fs from "fs";
import path from "path";

import { startAgent } from "./agent/agent.js";

import aiRoutes from "./routes/aiRoutes.js";
import deployRoutes from "./routes/deployRoutes.js";


// ======================================================
// EXPRESS APP
// ======================================================

const app = express();


// ======================================================
// MIDDLEWARE
// ======================================================

app.use(cors());

app.use(express.json());


// ======================================================
// FOLDERS
// ======================================================

const uploadPath = path.join(
    process.cwd(),
    "uploads"
);

const extractedRoot = path.join(
    process.cwd(),
    "extracted"
);


// Create uploads folder

if (!fs.existsSync(uploadPath)) {

    fs.mkdirSync(
        uploadPath,
        {
            recursive: true,
        }
    );

}


// Create extracted folder

if (!fs.existsSync(extractedRoot)) {

    fs.mkdirSync(
        extractedRoot,
        {
            recursive: true,
        }
    );

}


// ======================================================
// MULTER STORAGE
// ======================================================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(
            null,
            uploadPath
        );

    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() +
            "-" +
            file.originalname
        );

    },

});


// ======================================================
// ZIP UPLOAD
// ======================================================

const upload = multer({

    storage,

    fileFilter: (req, file, cb) => {

        if (
            file.mimetype === "application/zip" ||
            file.originalname
                .toLowerCase()
                .endsWith(".zip")
        ) {

            cb(
                null,
                true
            );

        } else {

            cb(
                new Error(
                    "Only ZIP files are allowed"
                )
            );

        }

    },

});


// ======================================================
// HOME ROUTE
// ======================================================

app.get(
    "/",
    (req, res) => {

        res.send(
            "🚀 SecureAI Deploy Backend Running..."
        );

    }
);


// ======================================================
// UPLOAD + EXTRACTION + AI ANALYSIS
// ======================================================

app.post(
    "/upload",
    upload.single("project"),

    async (req, res) => {

        try {

            // ==========================================
            // CHECK FILE
            // ==========================================

            if (!req.file) {

                return res.status(400).json({

                    success: false,

                    message:
                        "No ZIP uploaded.",

                });

            }


            console.log(
                "================================="
            );

            console.log(
                "📦 Uploaded:",
                req.file.originalname
            );


            // ==========================================
            // ZIP PATH
            // ==========================================

            const zipPath =
                req.file.path;


            // ==========================================
            // EXTRACTION FOLDER
            // ==========================================

            const folderName =
                path.parse(
                    req.file.filename
                ).name;


            const extractPath =
                path.join(
                    extractedRoot,
                    folderName
                );


            if (
                !fs.existsSync(
                    extractPath
                )
            ) {

                fs.mkdirSync(
                    extractPath,
                    {
                        recursive: true,
                    }
                );

            }


            console.log(
                "📂 Extracting to:"
            );

            console.log(
                extractPath
            );


            // ==========================================
            // EXTRACT ZIP
            // ==========================================

            const zip =
                new AdmZip(
                    zipPath
                );


            zip.extractAllTo(
                extractPath,
                true
            );


            console.log(
                "✅ Extraction Successful"
            );


            // ==========================================
            // READ EXTRACTED ITEMS
            // ==========================================

            const files =
                fs.readdirSync(
                    extractPath
                );


            console.log(
                "📁 Files:"
            );

            console.log(
                files
            );


            // ==========================================
            // START AI AGENT
            // ==========================================

            console.log(
                "🤖 Starting AI Agent..."
            );


            const agentResult =
                await startAgent();


            console.log(
                "🧠 AI Analysis Completed"
            );


            // ==========================================
            // RETURN DATA TO FRONTEND
            // ==========================================

            return res.status(200).json({

                success: true,

                message:
                    "Project uploaded and analyzed successfully!",

                extractedFolder:
                    extractPath,

                files:
                    agentResult.files,

                analysis:
                    agentResult.analysis,

            });


        } catch (error) {

            console.error(
                "================================="
            );

            console.error(
                "❌ Upload / Analysis Error:"
            );

            console.error(
                error
            );


            return res.status(500).json({

                success: false,

                message:
                    error.message ||
                    "Project processing failed.",

            });

        }

    }

);


// ======================================================
// AI ROUTES
// ======================================================
//
// aiRoutes contains:
// router.get("/read", ...)
//
// Therefore:
//
// GET /api/ai/read
//
// ======================================================

app.use(
    "/api/ai",
    aiRoutes
);


// ======================================================
// VERCEL DEPLOYMENT ROUTES
// ======================================================
//
// deployRoutes contains:
//
// router.post("/deploy", ...)
//
// Therefore:
//
// POST /api/deploy
//
// ======================================================

app.use(
    "/api",
    deployRoutes
);


// ======================================================
// START SERVER
// ======================================================

const PORT = 5000;

app.listen(
    PORT,
    () => {

        console.log(
            `🚀 Server running on http://localhost:${PORT}`
        );

        console.log(
            "📤 Upload endpoint: POST /upload"
        );

        console.log(
            "🤖 AI endpoint: GET /api/ai/read"
        );

        console.log(
            "🚀 Deployment endpoint: POST /api/deploy"
        );

    }
);