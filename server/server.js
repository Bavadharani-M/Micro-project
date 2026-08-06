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
  res.json({
    success: true,
    filename: req.file.filename,
    message: "Project uploaded successfully",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});