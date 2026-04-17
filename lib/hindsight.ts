/**
 * Hindsight Cloud SDK Wrapper
 * Responsible for semantic memory operations.
 */

const HINDSIGHT_API_KEY = process.env.HINDSIGHT_API_KEY;
const INDEX_ID = process.env.HINDSIGHT_INDEX_ID;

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
  if (!HINDSIGHT_API_KEY) {
    console.warn("HINDSIGHT_API_KEY missing. Skipping memory write.");
    return;
  }

  try {
    const res = await fetch(`https://api.hindsight.cloud/v1/indexes/${INDEX_ID}/memories`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HINDSIGHT_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(memory),
    });
    return await res.json();
  } catch (error) {
    console.error("Hindsight Write Error:", error);
  }
}

/**
 * Queries Hindsight for relevant memories to build chat context.
 */
export async function queryForChat(clientId: string, userId: string, limit: number = 50): Promise<string[]> {
  if (!HINDSIGHT_API_KEY) {
    return [
      "No real memory access. Using mock context.",
      "Client prefers dark mode UI.",
      "Deadline is Friday."
    ];
  }

  try {
    const res = await fetch(`https://api.hindsight.cloud/v1/indexes/${INDEX_ID}/query`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HINDSIGHT_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        filters: { client_id: clientId, user_id: userId },
        limit
      }),
    });
    const data = await res.json();
    return data.results.map((r: any) => r.text);
  } catch (error) {
    console.error("Hindsight Query Error:", error);
    return [];
  }
}

/**
 * Global search across all client memories for a specific user.
 */
export async function globalSearch(userId: string, query: string) {
  if (!HINDSIGHT_API_KEY) return [];

  try {
    const res = await fetch(`https://api.hindsight.cloud/v1/indexes/${INDEX_ID}/search`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${HINDSIGHT_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        filters: { user_id: userId },
        limit: 10
      }),
    });
    const data = await res.json();
    return data.results;
  } catch (error) {
    return [];
  }
}
