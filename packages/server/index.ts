import dotenv from 'dotenv';
import type { Request, Response } from 'express';
import express from 'express';
import z from "zod";
import { chatService } from './services/chat.service';
import { ChatController } from './controllers/chat.controller';
dotenv.config();





const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
  res.send(process.env.OPENAI_API_KEY);
});

app.use(express.json());



app.post('/api/chat', ChatController.sendMessage);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
