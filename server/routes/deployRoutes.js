import express from "express";
import fs from "fs";
import path from "path";

import { deployToVercel } from "../services/vercelService.js";

const router = express.Router();

router.post("/deploy", async (req, res) => {
  try {
    console.log("=================================");
    console.log("🚀 Deployment request received");

    const extractedRoot = path.join(
      process.cwd(),
      "extracted"
    );

    if (!fs.existsSync(extractedRoot)) {
      return res.status(404).json({
        success: false,
        message: "No uploaded project found.",
      });
    }

    const projects = fs
      .readdirSync(extractedRoot)
      .filter((name) => {
        const fullPath = path.join(
          extractedRoot,
          name
        );

        return fs.statSync(fullPath).isDirectory();
      });

    if (projects.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No extracted project available.",
      });
    }

    projects.sort((a, b) => {
      const pathA = path.join(
        extractedRoot,
        a
      );

      const pathB = path.join(
        extractedRoot,
        b
      );

      return (
        fs.statSync(pathB).mtimeMs -
        fs.statSync(pathA).mtimeMs
      );
    });

    const latestProject = projects[0];

    const projectPath = path.join(
      extractedRoot,
      latestProject
    );

    console.log(
      "📁 Deploying:",
      projectPath
    );

    const deployment =
      await deployToVercel(projectPath);

    console.log(
      "🎉 Deployment completed"
    );

    console.log(
      "🌐 URL:",
      deployment.url
    );

    return res.status(200).json({
      success: true,
      message:
        "Project deployed successfully.",
      deployment,
    });

  } catch (error) {
    console.error(
      "❌ Deployment Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Deployment failed.",
    });
  }
});

export default router;