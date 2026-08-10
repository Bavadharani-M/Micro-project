import { startAgent } from "../agent/agent.js";

export async function readProject(req, res) {

    try {

        const files = await startAgent();

        res.json({
            success: true,
            totalFiles: files.length,
            files
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

}