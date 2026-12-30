import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { NextRequest, NextResponse } from "next/server";

export async function updateSession(
  request: NextRequest,
  createResponse: (request: NextRequest) => NextResponse,
) {
  const newCookies: { name: string; value: string; options: CookieOptions }[] = [];
  const newHeaders: Record<string, string> = {};

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          for (const { name, value, options } of cookiesToSet) {
            request.cookies.set(name, value);
            newCookies.push({ name, value, options });
          }
          if (headers) {
            Object.assign(newHeaders, headers);
          }
        },
      },
    },
  );

  const { data } = await supabase.auth.getUser();

  const response = createResponse(request);
  newCookies.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
  Object.entries(newHeaders).forEach(([key, value]) => response.headers.set(key, value));

  return { response, user: data.user };
}
