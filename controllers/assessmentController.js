import { generateMCQs } from '../services/geminiService.js';

export const getMCQs = async (req, res) => {
    const { topic } = req.params;

    try {
        const mcqs = await generateMCQs(topic);
        res.json(mcqs);
    } catch (error) {
        console.error("Assessment Controller Error:", error);
        res.status(500).json({ error: 'Failed to generate MCQs' });
    }
};
