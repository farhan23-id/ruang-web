import { apiFetch } from "@/lib/api-client";

export type Category = { id: string; name: string; slug: string; productCount: number };

export async function getCategories(signal?: AbortSignal) {
  const { data } = await apiFetch<Category[]>("/api/categories", { signal });
  return data;
}
