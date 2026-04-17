import { createClient } from "./supabase/server";

export async function getClients() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching clients:", error);
    return [];
  }
  return data;
}

export async function getClientById(id: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function createClientRecord(userId: string, name: string, company?: string, email?: string, projectType?: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("clients")
    .insert([{ 
      user_id: userId,
      name, 
      company, 
      email,
      project_type: projectType,
      project_status: 'active'
    }])
    .select()
    .single();

  if (error) {
    console.error("Error creating client record:", error);
    throw error;
  }
  return data;
}
