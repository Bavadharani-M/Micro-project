import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import path from "path";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Create uploads folder automatically
const uploadPath = path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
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
      file.originalname.endsWith(".zip")
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only ZIP files are allowed"));
    }
  },
});

// ----------------------------------------
// Home Route
// ----------------------------------------

app.get("/", (req, res) => {
  res.send("🚀 SecureAI Deploy Backend Running...");
});

// ----------------------------------------
// ZIP Upload Route
// ----------------------------------------

app.post("/upload", upload.single("project"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No ZIP file uploaded",
      });
    }

    console.log("Uploaded File:", req.file.originalname);

    res.status(200).json({
      success: true,
      message: "Project Uploaded Successfully",
      fileName: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ----------------------------------------
// GitHub Repository Route
// ----------------------------------------

app.post("/github", (req, res) => {
  try {
    const { repoUrl, branch } = req.body;

    if (!repoUrl) {
      return res.status(400).json({
        success: false,
        message: "Repository URL is required",
      });
    }

    console.log("--------------------------------");
    console.log("GitHub Repository Connected");
    console.log("Repository:", repoUrl);
    console.log("Branch:", branch || "main");
    console.log("--------------------------------");

    res.status(200).json({
      success: true,
      message: "Repository Connected Successfully",
      repository: repoUrl,
      branch: branch || "main",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ----------------------------------------
// Start Server
// ----------------------------------------

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});