import AdmZip from "adm-zip";
import fs from "fs";
import path from "path";
import express from "express";
import cors from "cors";
import multer from "multer";

const app = express();

app.use(cors());
app.use(express.json());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

app.post("/upload", upload.single("project"), (req, res) => {
  try {
    const zipPath = req.file.path;

    // Folder name without .zip
    const folderName = path.parse(req.file.filename).name;

    // Destination folder
    const extractPath = path.join("extracted", folderName);

    // Create folder if it doesn't exist
    if (!fs.existsSync(extractPath)) {
      fs.mkdirSync(extractPath, { recursive: true });
    }

    // Extract ZIP
    const zip = new AdmZip(zipPath);
    zip.extractAllTo(extractPath, true);

    res.json({
      success: true,
      message: "ZIP uploaded and extracted successfully",
      extractedTo: extractPath,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Extraction failed",
    });
  }
});