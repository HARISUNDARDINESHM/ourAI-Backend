import fs from 'fs';
import { parseFileText } from '../services/parserService.js';
import { generateInterviewQuestions, evaluateAnswer } from '../services/geminiService.js';

export const generateQuestions = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const filePath = req.file.path;
        const mimeType = req.file.mimetype;

        // 1. Extract text from file
        const text = await parseFileText(filePath, mimeType);

        // 2. Generate questions via Gemini
        const questions = await generateInterviewQuestions(text);

        // 3. Cleanup: Remove uploaded file
        fs.unlinkSync(filePath);

        res.json(questions);
    } catch (error) {
        console.error("Interview Controller Error:", error);
        res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
};

export const getEvaluation = async (req, res) => {
    const { question, answer } = req.body;

    if (!question || !answer) {
        return res.status(400).json({ error: 'Question and Answer are required' });
    }

    try {
        const feedback = await evaluateAnswer(question, answer);
        res.json(feedback);
    } catch (error) {
        console.error("Evaluation Controller Error:", error);
        res.status(500).json({ error: 'Failed to evaluate answer' });
    }
};
