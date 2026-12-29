export interface Cookies extends Map<string, string> {
  /** The student as whom a member of the team looks at the platform; set after checking, never sent by the browser. */
  viewed?: number;
}

export function parseCookies(header: string | null): Cookies {
  const cookies: Cookies = new Map<string, string>();
  for (const part of (header ?? "").split(";")) {
    const at = part.indexOf("=");
    if (at > 0) cookies.set(part.slice(0, at).trim(), part.slice(at + 1).trim());
  }
  return cookies;
}
