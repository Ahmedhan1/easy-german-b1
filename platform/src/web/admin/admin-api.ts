import type { ApiResult } from "../lib/api-result";

const ASK_AGAIN_MS = 1200;

/** The request came to nothing, and the page has said so (or shows the sign-in). */
export class Unanswered extends Error {}

interface Listener {
  /** Something went wrong; `isFault` marks an answer the server should not give. */
  onProblem: (text: string, isFault: boolean) => void;
  onSignedOut: () => void;
}

export interface AdminApi {
  load: <T>(path: string) => Promise<T>;
  send: <T = unknown>(path: string, body?: object, method?: string) => Promise<ApiResult & T>;
}

/** Talks to /api/admin/…; without a connection, a sign-in or a useful answer the listener is told. */
export function adminApi({ onProblem, onSignedOut }: Listener): AdminApi {
  async function answerOf(path: string, init: RequestInit): Promise<ApiResult> {
    const headers = { "Content-Type": "application/json" };
    const ask = () => fetch(`/api/admin/${path}`, { ...init, headers });
    const response = await ask()
      .catch(async (error: unknown) => {
        // a phone that was asleep loses its first request; what changes something is never sent twice
        if (init.method !== "GET") throw error;
        await new Promise((resolve) => setTimeout(resolve, ASK_AGAIN_MS));
        return ask();
      })
      .catch(() => {
        onProblem("✗ مفيش اتصال بالنت. اتأكد من النت وجرّب تاني.", false);
        throw new Unanswered("offline");
      });
    if (response.status === 401) {
      onSignedOut();
      throw new Unanswered("signed out");
    }
    const answer = (await response.json().catch(() => null)) as ApiResult | null;
    const address = path.split("?")[0];
    if (answer === null) {
      onProblem(`✗ السيرفر رد رد غير متوقع (${response.status}) على ${address}`, true);
      throw new Unanswered("no JSON");
    }
    if (!response.ok && !answer.error) {
      onProblem(`✗ العملية اترفضت (${response.status}) على ${address}`, true);
      throw new Unanswered("refused");
    }
    return answer;
  }
  return {
    load: <T>(path: string) => answerOf(path, { method: "GET" }) as Promise<T>,
    send: <T>(path: string, body?: object, method = "POST") =>
      answerOf(path, { method, ...(body && { body: JSON.stringify(body) }) }).catch(() => ({ ok: false })) as Promise<
        ApiResult & T
      >,
  };
}
