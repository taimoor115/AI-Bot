import type { Request, Response } from "express"
import { chatService } from "../services/chat.service";
export const ChatController = {
    async sendMessage(req: Request, res: Response) {
        const { conversationId, prompt } = req.body;
        try {
            const response = await chatService.sendMessage(conversationId || '', prompt);
            res.json({ message: response?.message, id: response?.id });
        } catch (error) {
            console.error('Error processing chat request:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}