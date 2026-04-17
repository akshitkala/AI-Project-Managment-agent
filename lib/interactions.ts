import { createClient } from "./supabase/server";

export interface InteractionInput {
  client_id: string;
  raw_note: string;
  topic?: string;
  preference?: string;
  deadline?: string | null;
  sentiment?: number;
  confidence?: number;
  source_label?: string;
}

export async function getInteractions(clientId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("interactions")
    .select("*")
    .eq("client_id", clientId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function createInteraction(userId: string, input: InteractionInput) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("interactions")
    .insert([{ 
      ...input,
      user_id: userId,
      status: 'open' // All new interactions with extraction start as open items
    }])
    .select()
    .single();

  if (error) {
    console.error("Error creating interaction:", error);
    throw error;
  }
  return data;
}

export async function resolveInteraction(id: string) {
  const supabase = createClient();
  const { error } = await supabase
    .from("interactions")
    .update({ status: 'resolved' })
    .eq("id", id);

  if (error) throw error;
}
