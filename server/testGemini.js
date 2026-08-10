import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function test() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Say Hello in one sentence.",
        });

        console.log("\nGemini response:");
        console.log(response.text);
    } catch (error) {
        console.error("\nGemini error:");
        console.error(error);
    }
}

test();