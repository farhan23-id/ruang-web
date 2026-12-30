import { useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login, logout, registerAccount } from "./api";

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

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear();
      useAuthStore.getState().setGuest();
      router.replace("/");
      router.refresh();
    },
  });
}
