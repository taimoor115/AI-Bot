import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';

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

const conversation = new Map<string, string>();
app.post('/api/chat', async (req: Request, res: Response) => {
  const { prompt, conversationId } = req.body;

  const response = await client.responses.create({
    model: 'gpt-4o-mini',
    input: prompt,
    temperature: 0.2,
    max_output_tokens: 50,
    previous_response_id: conversation.get(conversationId || '') || undefined,
  });

  conversation.set(conversationId, response.id);
  res.json({ message: response?.output_text });
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
