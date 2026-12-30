"use client";

import { useEffect } from "react";
import { getMe } from "@/features/auth/api";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/stores/auth-store";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const supabase = createClient();
    let latest = 0;

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const { profile, setProfile, setGuest } = useAuthStore.getState();

      if (!session) {
        latest++;
        setGuest();
        return;
      }
      if (profile?.id === session.user.id) return;

      const requestId = ++latest;
      getMe(session.access_token)
        .then((me) => {
          if (requestId === latest) setProfile(me);
        })
        .catch(() => {
          const { status } = useAuthStore.getState();
          if (requestId === latest && status !== "authenticated") setGuest();
        });
    });

    return () => data.subscription.unsubscribe();
  }, []);

  return children;
}
