import { apiFetch } from "@/lib/api-client";
import { createClient } from "@/lib/supabase/client";
import type { LoginInput, RegisterInput } from "./schemas";

type SupabaseClient = ReturnType<typeof createClient>;

async function syncProfile(supabase: SupabaseClient, token: string) {
  try {
    await apiFetch("/api/auth/sync", { method: "POST", token });
  } catch (error) {
    await supabase.auth.signOut();
    throw error;
  }
}

export async function login({ email, password }: LoginInput) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await syncProfile(supabase, data.session.access_token);
}

export async function registerAccount({ fullName, email, password }: RegisterInput) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  if (error) throw error;
  if (!data.session) return "check-email" as const;

  await syncProfile(supabase, data.session.access_token);
  return "signed-in" as const;
}