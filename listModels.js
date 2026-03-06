import fs from 'fs';
import dotenv from "dotenv";
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

async function checkModels() {
    const resultFile = 'gemini_diagnostic.txt';
    try {
        console.log("Starting diagnostic via manual fetch...");
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            const errorText = await response.text();
            fs.writeFileSync(resultFile, `HTTP Error ${response.status}: ${errorText}`);
            return;
        }

        const data = await response.json();
        fs.writeFileSync(resultFile, JSON.stringify(data, null, 2));
        console.log("Diagnostic complete.");
    } catch (error) {
        fs.writeFileSync(resultFile, `Fetch Exception: ${error.message}`);
        console.error("Diagnostic exception:", error.message);
    }
}

checkModels();
