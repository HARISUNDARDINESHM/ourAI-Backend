import express from 'express';
import multer from 'multer';
import { generateQuestions, getEvaluation } from '../controllers/interviewController.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// POST: Upload Resume and Generate Questions
router.post('/generate-questions', upload.single('resume'), generateQuestions);

// POST: Evaluate Answer
router.post('/evaluate', getEvaluation);

export default router;
