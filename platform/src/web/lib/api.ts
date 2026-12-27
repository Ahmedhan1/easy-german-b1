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

/** Tells the student app that something was saved, so that it asks the server again instead of showing kept answers. */
const announceWrite = () => window.dispatchEvent(new Event("dd:write"));

export async function post<T = unknown>(path: string, body: object, language: Language): Promise<ApiResult & T> {
  try {
    const response = await fetch(`${path}?lang=${language}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang: language, ...body }),
    });
    const result = (await response.json()) as ApiResult & T;
    announceWrite();
    return result;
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

/** Stores a recording; `kind` is the folder it belongs to. */
export async function uploadRecording(recording: Blob, kind = "hw"): Promise<{ key?: string; error?: string }> {
  try {
    const response = await fetch(`/api/upload?kind=${kind}`, {
      method: "POST",
      headers: { "Content-Type": recording.type || "audio/webm" },
      body: recording,
    });
    return (await response.json()) as { key?: string; error?: string };
  } catch {
    return {};
  }
}

export async function signOut() {
  const init = { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" };
  await fetch("/api/auth/logout", init).catch(() => undefined);
}
