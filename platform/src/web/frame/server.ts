import type { Language } from "../../shared/languages";

const LOST: Record<Language, string> = {
  ar: "لا يوجد اتصال، جرّب مرة أخرى.",
  en: "No connection, please try again.",
  de: "Keine Verbindung, bitte erneut versuchen.",
};
const PATIENCE = 25_000;
const KEPT_FOR = 30_000;

/** The server did not answer: the page says so instead of reporting a fault. */
export class Offline extends Error {
  readonly offline = true;
}

export interface Server {
  load: <T>(path: string) => Promise<T>;
  /** Forgets the shared answers: something was saved. */
  drop: () => void;
  /** Forgets those that are older than this moment. */
  dropBefore: (moment: number) => void;
  /** Answers that came along with another one. */
  keep: (answers: Record<string, unknown> | undefined) => void;
  /** From here on "not signed in" is expected and leads nowhere. */
  signingOut: () => void;
  read: <T>(answer: Promise<Response>) => Promise<T>;
}

/**
 * What the student app asks the server. A few answers are needed by several parts of one screen: one is shared for half a
 * minute, and dropped as soon as anything is saved.
 */
export function createServer(language: Language, toSignIn: () => void): Server {
  const shared = new Set(["/api/me/continue", "/api/me/assignments", "/api/me/words", `/api/me/day?l=${language}`]);
  const kept = new Map<string, { at: number; answer: Promise<unknown> }>();
  let leaving = false;

  const read = async <T>(answer: Promise<Response>): Promise<T> => {
    try {
      const response = await answer;
      if (response.status !== 401) return (await response.json()) as T;
    } catch {
      throw new Offline(LOST[language]);
    }
    if (!leaving) toSignIn();
    return {} as T;
  };
  const ask = <T>(path: string) => read<T>(fetch(path, { signal: AbortSignal.timeout(PATIENCE) }));

  return {
    read,
    load: <T>(path: string) => {
      if (!shared.has(path)) return ask<T>(path);
      const known = kept.get(path);
      if (known && Date.now() - known.at < KEPT_FOR) return known.answer as Promise<T>;
      const answer = ask<T>(path);
      kept.set(path, { at: Date.now(), answer });
      answer.catch(() => kept.delete(path));
      return answer;
    },
    drop: () => kept.clear(),
    dropBefore: (moment) => {
      for (const [path, { at }] of kept) if (at < moment) kept.delete(path);
    },
    keep: (answers) => {
      for (const path of shared)
        if (answers?.[path]) kept.set(path, { at: Date.now(), answer: Promise.resolve(answers[path]) });
    },
    signingOut: () => {
      leaving = true;
    },
  };
}
