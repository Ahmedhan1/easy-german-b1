import type { Language } from "./language";

export interface ApiResult {
  ok: boolean;
  error?: string;
  code?: string;
  family?: string;
}

const NETWORK_ERROR: Record<Language, string> = {
  ar: "حصل خطأ، جرّب مرة أخرى.",
  en: "Something went wrong – please try again.",
  de: "Fehler – bitte erneut versuchen.",
};

export async function post<T = unknown>(path: string, body: object, language: Language): Promise<ApiResult & T> {
  try {
    const response = await fetch(`${path}?lang=${language}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, lang: language }),
    });
    return (await response.json()) as ApiResult & T;
  } catch {
    return { ok: false, code: "network", error: NETWORK_ERROR[language] } as ApiResult & T;
  }
}

export async function get<T>(path: string): Promise<T | null> {
  try {
    return (await (await fetch(path)).json()) as T;
  } catch {
    return null;
  }
}

export async function signOut() {
  const init = { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" };
  await fetch("/api/auth/logout", init).catch(() => undefined);
}
