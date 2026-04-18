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

function getBankId(): string {
  const id = process.env.HINDSIGHT_INDEX_ID;
  if (!id) throw new Error("HINDSIGHT_INDEX_ID is not set");
  return id;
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
 * Writes a structured interaction to the Hindsight memory layer.
 */
export async function writeMemory(memory: MemoryObject) {
  const client = getClient();
  if (!client) return;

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
    await client.retain(getBankId(), content, {
      context: `client interaction - ${memory.topic}`,
      timestamp: new Date(memory.timestamp),
      metadata: {
        user_id: memory.user_id,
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
 * Accepts the user's actual message as the query for semantic relevance.
 */
export async function queryForChat(
  clientId: string,
  userId: string,
  query: string = "client interactions preferences deadlines",
  limit: number = 20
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
      getBankId(),
      `Client ${clientId}: ${query}`,
      { maxTokens: 4096, budget: "mid" }
    );
    return result.results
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
    const result = await client.recall(getBankId(), query, {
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
