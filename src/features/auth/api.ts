import { apiFetch } from "@/lib/api-client";
import { createClient } from "@/lib/supabase/client";
import type { LoginInput } from "./schemas";

export async function login({ email, password }: LoginInput) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;

  try {
    await apiFetch("/api/auth/sync", { method: "POST", token: data.session.access_token });
  } catch (syncError) {
    await supabase.auth.signOut();
    throw syncError;
  }
}
