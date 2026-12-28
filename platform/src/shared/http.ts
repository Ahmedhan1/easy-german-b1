import type { Language } from "./languages";
import { LANGUAGES } from "./languages";

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};

export const json = (value: unknown, status = 200) =>
  Response.json(value, { status, headers: { "Cache-Control": "no-store", ...SECURITY_HEADERS } });

/** An answer whose text is ready: saved JSON is passed on without reading it. */
export const readyJson = (text: string) =>
  new Response(text, {
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...SECURITY_HEADERS },
  });

export const failure = (error: string, status: number) => json({ ok: false, error }, status);

export const isLanguage = (value: string | null): value is Language => LANGUAGES.includes(value as Language);

/** What a caller sent does not fit; the message is for the log only. */
export class BadInput extends Error {
  constructor(
    message: string,
    readonly status: 400 | 413 = 400,
  ) {
    super(message);
  }
}

/** The JSON object of a request; its fields are unknown until they are checked. */
export async function readBody(request: Request, maxLength: number): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (text.length > maxLength) throw new BadInput("too large", 413);
  try {
    const value: unknown = JSON.parse(text || "{}");
    return typeof value === "object" && value !== null ? { ...value } : {};
  } catch {
    throw new BadInput("no JSON");
  }
}

export const cleanText = (value: unknown, maxLength: number): string =>
  typeof value === "string" || typeof value === "number" ? String(value).trim().slice(0, maxLength) : "";

/** A PDF from the private store; nothing on the way may keep a copy. */
export const pdf = (file: R2ObjectBody, name: string, disposition: "attachment" | "inline" = "attachment") =>
  new Response(file.body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(file.size),
      "Content-Disposition": `${disposition}; filename="${name}"`,
      "Cache-Control": "private, no-store",
      ...SECURITY_HEADERS,
    },
  });
