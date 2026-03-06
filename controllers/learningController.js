import { generateLearningContent } from '../services/geminiService.js';
import { generateTopicDoc } from '../services/docGenService.js';

export const getContent = async (req, res) => {
    const { topic } = req.params;

    try {
        const content = await generateLearningContent(topic);
        res.json(content);
    } catch (error) {
        console.error("Learning Controller Error (Content):", error);
        res.status(500).json({ error: 'Failed to generate learning content' });
    }
};

export const downloadDoc = async (req, res) => {
    const { topic, content } = req.body;
    try {
        const buffer = await generateTopicDoc({ ...content, topic });
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
        res.setHeader('Content-Disposition', `attachment; filename=${topic}.docx`);
        res.send(buffer);
    } catch (error) {
        console.error("Learning Controller Error (Download):", error);
        res.status(500).json({ error: 'Failed to generate document' });
    }
};
