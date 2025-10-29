import express from 'express';
import type { Request, Response } from 'express';
import { ChatController } from './controllers/chat.controller';

const router = express.Router();
router.get('/', (req: Request, res: Response) => {
    res.send(process.env.OPENAI_API_KEY);
});


router.post('/api/chat', ChatController.sendMessage);

export default router;  