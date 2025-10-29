import dotenv from 'dotenv';
import type { Request, Response } from 'express';
import express from 'express';
import z from "zod";
import { chatService } from './services/chat.service';
dotenv.config();





const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send(process.env.OPENAI_API_KEY);
});

app.use(express.json());


const chatSchema = z.object({
  prompt: z.string().trim().min(1).max(1000),
  conversationId: z.string().uuid().optional(),
})
app.post('/api/chat', async (req: Request, res: Response) => {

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
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
