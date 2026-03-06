import express from 'express';
import { getMCQs } from '../controllers/assessmentController.js';

const router = express.Router();

router.get('/:topic', getMCQs);

export default router;
