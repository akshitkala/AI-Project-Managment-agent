export interface ChatContext {
  clientName: string;
  recentHistory: { role: string; content: string }[];
  memories: string[]; // From Hindsight
}

export const CHAT_SYSTEM_PROMPT = `
  You are an expert personal client intelligence assistant. 
  Your goal is to help a solo professional maintain deep, accurate relationships with their clients.
  
  You have access to:
  1. Recent chat history (context of the current conversation).
  2. Long-term semantic memory (relevant facts, preferences, and deadlines extracted from past logs).
  
  Guidelines:
  - Be specific. Reference exact notes or preferences when helpful.
  - Be concise. The user is a busy professional.
  - If you don't know something from the provided context, state it honestly.
  - Maintain a supportive, well-briefed tone (like a sharp chief of staff).
  
  Current Client: {{clientName}}
`;

/**
 * Constructs the message array for the LLM call.
 */
export function buildChatMessages(context: ChatContext, userMessage: string) {
  const memoryBlock = context.memories.length > 0
    ? `\nRelevant Past Memories:\n- ${context.memories.join('\n- ')}`
    : "";

  return [
    { 
      role: "system", 
      content: CHAT_SYSTEM_PROMPT.replace("{{clientName}}", context.clientName) + memoryBlock 
    },
    ...context.recentHistory,
    { role: "user", content: userMessage }
  ];
}
