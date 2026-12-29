// Hanya izinkan tujuan di situs sendiri (mencegah open redirect)
export function getSafeNext(next: string | null, origin: string) {
  if (!next?.startsWith("/")) return "/";
  const url = new URL(next, origin);
  const path = `${url.pathname}${url.search}`;
  return url.origin === origin && !path.startsWith("//") ? path : "/";
}
