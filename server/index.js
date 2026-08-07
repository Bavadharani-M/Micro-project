import express from "express";
import cors from "cors";
import multer from "multer";
import AdmZip from "adm-zip";
import fs from "fs";
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());

// Create Upload Folder
const uploadPath = path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// Create Extracted Folder
const extractedRoot = path.join(process.cwd(), "extracted");

if (!fs.existsSync(extractedRoot)) {
    fs.mkdirSync(extractedRoot, { recursive: true });
}

// Multer Storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

// Allow only ZIP files
const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype === "application/zip" ||
            file.originalname.toLowerCase().endsWith(".zip")
        ) {
            cb(null, true);
        } else {
            cb(new Error("Only ZIP files are allowed"));
        }
    },
});

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 SecureAI Deploy Backend Running...");
});

// Upload Route
app.post("/upload", upload.single("project"), (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No ZIP uploaded",
            });
        }

        console.log("=================================");
        console.log("Uploaded:", req.file.originalname);

        const zipPath = req.file.path;

        const folderName = path.parse(req.file.filename).name;

        const extractPath = path.join(extractedRoot, folderName);

        if (!fs.existsSync(extractPath)) {
            fs.mkdirSync(extractPath, { recursive: true });
        }

        console.log("Extracting to:");
        console.log(extractPath);

        const zip = new AdmZip(zipPath);

        zip.extractAllTo(extractPath, true);

        console.log("Extraction Successful");

        const files = fs.readdirSync(extractPath);

        console.log("Files:");
        console.log(files);

        res.status(200).json({
            success: true,
            message: "ZIP Uploaded & Extracted Successfully",
            extractedFolder: extractPath,
            files,
        });

    } catch (error) {

        console.error("Extraction Error:");
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

// GitHub Route
app.post("/github", (req, res) => {

    const { repoUrl, branch } = req.body;

    if (!repoUrl) {
        return res.status(400).json({
            success: false,
            message: "Repository URL required",
        });
    }

    console.log("--------------------------------");
    console.log("Repository:", repoUrl);
    console.log("Branch:", branch || "main");
    console.log("--------------------------------");

    res.json({
        success: true,
        message: "Repository Connected",
    });

});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});