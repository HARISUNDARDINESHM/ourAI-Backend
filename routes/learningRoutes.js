import express from 'express';
import { getContent, downloadDoc } from '../controllers/learningController.js';

const router = express.Router();

router.get('/:topic', getContent);
router.post('/download', downloadDoc);

export default router;
