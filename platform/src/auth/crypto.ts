const encoder = new TextEncoder();

export function base64Url(buffer: ArrayBuffer | Uint8Array): string {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/** The key of the last secret, ready to use: every request checks at least one signature. */
let signingKey: { secret: string; key: CryptoKey } | undefined;

async function signingKeyOf(secret: string): Promise<CryptoKey> {
  if (signingKey?.secret === secret) return signingKey.key;
  const algorithm = { name: "HMAC", hash: "SHA-256" };
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), algorithm, false, ["sign"]);
  signingKey = { secret, key };
  return key;
}

export async function hmac(secret: string, message: string): Promise<string> {
  const key = await signingKeyOf(secret);
  return base64Url(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
}

export async function pbkdf2(password: string, salt: string, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const params = { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations };
  return base64Url(await crypto.subtle.deriveBits(params, key, 256));
}

/** Compares two strings without revealing through timing where they differ. */
export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
}

/** The SHA-256 of a text as hexadecimal digits. */
export async function sha256(text: string): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(text)));
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
