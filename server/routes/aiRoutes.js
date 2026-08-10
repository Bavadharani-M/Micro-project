import express from "express";
import { readProject } from "../controllers/aiController.js";

const router = express.Router();

router.get("/read", readProject);

export default router;