/** What the games ask the server. Whether an account may play, and what an answer is worth, is decided there. */

import type { Answer, GameId, Refusal, Run } from "./server-types";
import { today } from "./today";

/** One key per click: a double tap or a repeated request is carried out once. */
export const newKey = () => crypto.randomUUID();

/** From this number on the sessions are not counted for the student. */
export const UNLIMITED = 50;

/** A phone that changes its network can leave a request without an answer and without an error. */
const PATIENCE = 20_000;

export class NoConnection extends Error {}

export async function ask<T, Extra = object>(path: string, body?: object): Promise<Answer<T, Extra>> {
  const signal = AbortSignal.timeout(PATIENCE);
  let response: Response;
  try {
    response = await fetch(
      path,
      body
        ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal }
        : { cache: "no-store", signal },
    );
  } catch {
    throw new NoConnection("no connection");
  }
  if (response.status === 401) {
    location.replace(`/account/?next=${encodeURI(location.pathname)}`);
    throw new Error("signed out");
  }
  const answer = (await response.json().catch(() => {
    if (signal.aborted) throw new NoConnection("no connection");
    return {};
  })) as Answer<T, Extra>;
  return answer.ok ? answer : { ...answer, ok: false, status: response.status };
}

/** The same for a request whose failure is one more refusal. */
export const askOnce = <T, Extra = object>(path: string, body?: object): Promise<Answer<T, Extra>> =>
  ask<T, Extra>(path, body).catch((): Refusal<Extra> => ({ ok: false, status: 0 }) as Refusal<Extra>);

export const startSession = <State, Judged>(game: GameId, chapter: string, fresh = false) =>
  askOnce<{ run: Run<State, Judged> }>("/api/me/arcade/start", { game, chapter, idem: newKey(), day: today(), fresh });

/** A file of a chapter: texts, pictures and voices are only served to accounts that may open it. */
export const mediaFolder = (game: GameId, chapter: string) => `/arcade/media/${game}/${chapter}/`;

export async function loadStory<T>(address: string): Promise<T> {
  const response = await fetch(address, { cache: "no-store" });
  if (!response.ok) throw new Error(`${address}: ${response.status}`);
  return (await response.json()) as T;
}
