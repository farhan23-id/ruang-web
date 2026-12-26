import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client";

export type Category = { id: string; name: string; slug: string; productCount: number };

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async ({ signal }) => {
      const { data } = await apiFetch<Category[]>("/api/categories", { signal });
      return data;
    },
  });
}
