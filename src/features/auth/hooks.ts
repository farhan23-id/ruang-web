import { useMutation } from "@tanstack/react-query";
import { login, registerAccount } from "./api";
import { useAuthStore } from "@/stores/auth-store";

export function useLogin() {
  return useMutation({ mutationFn: login });
}

export function useRegister() {
  return useMutation({ mutationFn: registerAccount });
}

export function useAuth() {
  const profile = useAuthStore((s) => s.profile);
  const status = useAuthStore((s) => s.status);
  return { profile, status, isAdmin: profile?.role === "ADMIN" };
}
