import express from 'express';
import { generateTemplate } from '../controllers/templateController.js';

const router = express.Router();

router.post('/generate', generateTemplate);
router.get('/', (_req, res) => {
    res.json({ message: 'Templates endpoint is alive' });
});

export default router;
