import { uuid4 } from './../../node_modules/.bun/openai@6.7.0/node_modules/openai/src/internal/utils/uuid';
import { uuid } from './../../node_modules/.bun/zod@4.1.12/node_modules/zod/src/v4/core/regexes';
import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import z from "zod"
import { conversationRepository } from './repositories/conversation.repository';
dotenv.config();





const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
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

    const response = await client.responses.create({
      model: 'gpt-4o-mini',
      input: prompt,
      temperature: 0.2,
      max_output_tokens: 50,
      previous_response_id: conversationRepository.getLastConversationResponseId(conversationId || ''),
    });

    conversationRepository.setConversationResponseId(conversationId, response.id);
    res.json({ message: response?.output_text });

  } catch (error) {
    console.error('Error processing chat request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
