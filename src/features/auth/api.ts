import { apiFetch } from "@/lib/api-client";
import { createClient } from "@/lib/supabase/client";
import type { LoginInput, RegisterInput } from "./schemas";
import { useAuthStore } from "@/stores/auth-store";
import type { Profile } from "@/types/models";

type SupabaseClient = ReturnType<typeof createClient>;

async function syncProfile(supabase: SupabaseClient, token: string) {
  try {
    const { data } = await apiFetch<Profile>("/api/auth/sync", { method: "POST", token });
    useAuthStore.getState().setProfile(data);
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

export async function getMe(token: string) {
  const { data } = await apiFetch<Profile>("/api/auth/me", { token });
  return data;
}

export async function logout() {
  const supabase = createClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) throw error;
}
