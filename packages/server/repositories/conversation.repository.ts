// Implementation details
const conversation = new Map<string, string>();



export const conversationRepository = {
    getLastConversationResponseId(conversationId: string): string | undefined {
        return conversation.get(conversationId);
    },
    setConversationResponseId(conversationId: string, responseId: string): void {
        conversation.set(conversationId, responseId);
    }
}