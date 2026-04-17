import { createClient } from "./supabase/server";

export interface ChatMessage {
  id: string;
  user_id: string;
  client_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

/**
 * Fetches the persistent chat history for a specific client.
 */
export async function getChatHistory(clientId: string): Promise<ChatMessage[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("chat_messages")
    .select("*")
    .eq("client_id", clientId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch chat history:", error);
    return [];
  }
  return data;
}

/**
 * Saves a new chat message to the persistent history.
 */
export async function saveChatMessage(clientId: string, role: 'user' | 'assistant', content: string) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Authentication required to save chat history");

  const { data, error } = await supabase
    .from("chat_messages")
    .insert([{
      user_id: user.id,
      client_id: clientId,
      role,
      content
    }])
    .select()
    .single();

  if (error) throw error;
  return data;
}
