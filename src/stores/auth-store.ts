import { create } from "zustand";
import type { Profile } from "@/types/models";

type AuthState = {
  profile: Profile | null;
  status: "loading" | "guest" | "authenticated";
  setProfile: (profile: Profile) => void;
  setGuest: () => void;
};

export const useAuthStore = create<AuthState>()((set) => ({
  profile: null,
  status: "loading",
  setProfile: (profile) => set({ profile, status: "authenticated" }),
  setGuest: () => set({ profile: null, status: "guest" }),
}));
