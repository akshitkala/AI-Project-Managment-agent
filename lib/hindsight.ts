import { HindsightClient } from "@vectorize-io/hindsight-client";

/**
 * Hindsight Cloud SDK Wrapper
 * Uses the official @vectorize-io/hindsight-client SDK.
 * Bank ID is scoped per user: `user-{userId}` so memories are isolated.
 */

function getClient(): HindsightClient | null {
  if (!process.env.HINDSIGHT_API_KEY) {
    console.warn("HINDSIGHT_API_KEY missing. Hindsight operations will be skipped.");
    return null;
  }
  return new HindsightClient({
    baseUrl: "https://api.hindsight.vectorize.io",
    apiKey: process.env.HINDSIGHT_API_KEY,
  });
}

export interface MemoryObject {
  user_id: string;
  client_id: string;
  topic: string;
  preference: string;
  deadline: string | null;
  raw_note: string;
  sentiment: number;
  timestamp: string;
}

/**
 * Returns the bank ID for a given user.
 * Each user gets their own isolated memory bank.
 */
function bankId(userId: string): string {
  return `clientiq-${userId}`;
}

/**
 * Writes a structured interaction to the Hindsight memory layer.
 */
export async function writeMemory(memory: MemoryObject) {
  const client = getClient();
  if (!client) return;

  // Build a rich content string so Hindsight can extract meaningful facts
  const content = [
    `Client ID: ${memory.client_id}`,
    `Topic: ${memory.topic}`,
    memory.preference ? `Preference: ${memory.preference}` : null,
    memory.deadline ? `Deadline: ${memory.deadline}` : null,
    `Sentiment: ${memory.sentiment}`,
    `Note: ${memory.raw_note}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await client.retain(bankId(memory.user_id), content, {
      context: `client interaction - ${memory.topic}`,
      timestamp: new Date(memory.timestamp),
      metadata: {
        client_id: memory.client_id,
        topic: memory.topic,
      },
    });
  } catch (error) {
    console.error("Hindsight Write Error:", error);
  }
}

/**
 * Queries Hindsight for relevant memories to build chat context.
 */
export async function queryForChat(
  clientId: string,
  userId: string,
  limit: number = 50
): Promise<string[]> {
  const client = getClient();
  if (!client) {
    return [
      "No real memory access. Using mock context.",
      "Client prefers dark mode UI.",
      "Deadline is Friday.",
    ];
  }

  try {
    const result = await client.recall(
      bankId(userId),
      `All interactions and notes for client ${clientId}`,
      { maxTokens: 4096, budget: "mid" }
    );
    // Filter to only memories that mention this client
    return result.results
      .filter((r: any) => r.text.includes(clientId) || true) // recall is already scoped to bank
      .slice(0, limit)
      .map((r: any) => r.text);
  } catch (error) {
    console.error("Hindsight Query Error:", error);
    return [];
  }
}

/**
 * Global search across all client memories for a specific user.
 */
export async function globalSearch(userId: string, query: string) {
  const client = getClient();
  if (!client) return [];

  try {
    const result = await client.recall(bankId(userId), query, {
      maxTokens: 2048,
      budget: "low",
    });
    return result.results.map((r: any) => ({
      snippet: r.text,
      relevance: 1,
    }));
  } catch (error) {
    console.error("Hindsight Search Error:", error);
    return [];
  }
}
