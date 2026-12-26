const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export type ApiMeta = { page: number; limit: number; total: number; hasNext: boolean };
type ErrorDetail = { path: string; message: string };

type ApiResponse<T> =
  | { success: true; data: T; meta?: ApiMeta }
  | { success: false; error: { code: string; message: string; details?: ErrorDetail[] } };

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public status: number,
    public details?: ErrorDetail[],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiOptions = RequestInit & { token?: string };

export async function apiFetch<T>(path: string, { token, headers, ...options }: ApiOptions = {}) {
  if (!BASE_URL) throw new Error("NEXT_PUBLIC_API_URL belum diisi");

  const requestHeaders = new Headers(headers);
  if (typeof options.body === "string") requestHeaders.set("Content-Type", "application/json");
  if (token) requestHeaders.set("Authorization", `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { ...options, headers: requestHeaders });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError("NETWORK_ERROR", "Tidak bisa terhubung ke server", 0);
  }

  const body = (await response.json().catch(() => null)) as ApiResponse<T> | null;

  if (!body) {
    throw new ApiError("INVALID_RESPONSE", "Response server tidak valid", response.status);
  }
  if (!body.success) {
    const { code, message, details } = body.error;
    throw new ApiError(code, message, response.status, details);
  }

  return { data: body.data, meta: body.meta };
}
