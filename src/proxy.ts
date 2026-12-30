import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { updateSession } from "./lib/supabase/proxy";

const handleI18n = createMiddleware(routing);
const protectedPaths = ["/account", "/checkout", "/admin"];

function isProtected(path: string) {
  if (path === "/admin/login") return false;
  return protectedPaths.some((p) => path === p || path.startsWith(`${p}/`));
}

export default async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request, handleI18n);

  const { pathname, search } = request.nextUrl;
  const segments = pathname.split("/");
  const locale = routing.locales.find((l) => l === segments[1]);
  const path = locale ? `/${segments.slice(2).join("/")}` : pathname;

  if (user || !isProtected(path)) return response;

  const loginUrl = new URL(locale ? `/${locale}/login` : "/login", request.url);
  loginUrl.searchParams.set("next", `${path}${search}`);

  const redirect = NextResponse.redirect(loginUrl);
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  return redirect;
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
