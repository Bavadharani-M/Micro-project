import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

export async function analyzeProject(files) {

    console.log("🧠 Sending project to Gemini...");

    const projectText = files
        .map((file) => {
            return `
FILE: ${file.name}

${file.content}
`;
        })
        .join("\n\n============================\n\n");

    const prompt = `
You are a cybersecurity-focused AI code analysis agent.

Analyze the uploaded web project.

Check:

1. Project purpose
2. Technologies used
3. Files present
4. APIs used
5. Hardcoded API keys or secrets
6. Security vulnerabilities
7. Code issues
8. Missing files
9. Recommended improvements
10. Whether the project is suitable for deployment

If an API key or secret is explicitly present in the code:

- identify the file
- explain the issue
- recommend moving it to environment variables
- DO NOT reproduce the secret value

Return a clear structured analysis.

PROJECT FILES:

${projectText}
`;

    const maxRetries = 3;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {

        try {

            console.log(
                `🤖 Gemini attempt ${attempt}/${maxRetries}`
            );

            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
            });

            console.log("✅ Gemini Analysis Generated");

            return response.text;

        } catch (error) {

            console.error(
                `❌ Gemini attempt ${attempt} failed`
            );

            console.error(error);

            const errorText = JSON.stringify(error);

            const isTemporaryError =
                errorText.includes("503") ||
                errorText.includes("UNAVAILABLE") ||
                errorText.includes("high demand");

            if (!isTemporaryError) {
                throw error;
            }

            if (attempt === maxRetries) {
                throw new Error(
                    "Gemini is temporarily unavailable after multiple attempts. Please try again later."
                );
            }

            const waitTime = 2000 * Math.pow(2, attempt - 1);

            console.log(
                `⏳ Gemini unavailable. Retrying in ${waitTime / 1000}s...`
            );

            await sleep(waitTime);
        }
    }
}