import { conversationRepository } from "../repositories/conversation.repository";
import OpenAI from 'openai';


const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

type ChatResponse = {
    id: string;
    message: string;
}
export const chatService = {
    async sendMessage(conversationId: string, message: string): Promise<ChatResponse> {
        // Implementation details

        const response = await client.responses.create({
            model: 'gpt-4o-mini',
            input: message,
            temperature: 0.2,
            max_output_tokens: 50,
            previous_response_id: conversationRepository.getLastConversationResponseId(conversationId || ''),
        });

        conversationRepository.setConversationResponseId(conversationId, response.id);
        return {
            id: response.id,
            message: response.output_text,
        };
    }
}