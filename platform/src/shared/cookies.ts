export type Cookies = Map<string, string>;

export function parseCookies(header: string | null): Cookies {
  const cookies: Cookies = new Map<string, string>();
  for (const part of (header ?? "").split(";")) {
    const at = part.indexOf("=");
    if (at > 0) cookies.set(part.slice(0, at).trim(), part.slice(at + 1).trim());
  }
  return cookies;
}
