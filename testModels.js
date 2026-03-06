import fs from 'fs';
import dotenv from "dotenv";
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

async function testModel(modelName) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: "say hello" }] }]
        })
    });
    const data = await response.json();
    return { status: response.status, data };
}

async function runTests() {
    const resultFile = 'gemini_model_test.txt';
    const results = {};

    console.log("Testing gemini-1.5-flash...");
    results['gemini-1.5-flash'] = await testModel('gemini-1.5-flash');

    console.log("Testing gemini-2.0-flash...");
    results['gemini-2.0-flash'] = await testModel('gemini-2.0-flash');

    console.log("Testing gemini-flash-latest...");
    results['gemini-flash-latest'] = await testModel('gemini-flash-latest');

    fs.writeFileSync(resultFile, JSON.stringify(results, null, 2));
    console.log("Model tests complete. Results in gemini_model_test.txt");
}

runTests();
