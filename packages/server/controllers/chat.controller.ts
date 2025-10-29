import type { Request, Response } from "express"
import { chatService } from "../services/chat.service";
import z from 'zod';


const chatSchema = z.object({
    prompt: z.string().trim().min(1).max(1000),
    conversationId: z.string().uuid().optional(),
})
export const ChatController = {
    async sendMessage(req: Request, res: Response) {

        try {
            const parseResult = chatSchema.safeParse(req.body);
            if (!parseResult.success) {
                return res.status(400).json({ error: parseResult.error.format() });
            }
            const { prompt, conversationId } = req.body;

            const response = await chatService.sendMessage(conversationId || '', prompt);
            res.json({ message: response?.message, id: response?.id });

        } catch (error) {
            console.error('Error processing chat request:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}