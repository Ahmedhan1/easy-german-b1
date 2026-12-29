import type { Contents } from "./contents";
import { type CourseState, openingsOf } from "./course-state";
import type { Server } from "./server";

const FRESH_FOR = 30_000;
const addressOf = (level: string) => `/api/me/course?lv=${encodeURIComponent(level)}`;

export interface CourseStore {
  /** The state known at the moment, for what is drawn at once. */
  known: (level: string) => CourseState | undefined;
  /** `fresh`: not older than half a minute. */
  load: (level: string, fresh?: boolean) => Promise<CourseState | null>;
  /** After a passed lesson: `answer` is the new state when it came along. */
  reload: (level: string, answer?: unknown) => Promise<CourseState | null>;
  /** The new state after a passed lesson is on its way: nothing is called locked before it is there. */
  onItsWay: (level: string) => Promise<unknown> | undefined;
  /** The plan went on to another day: what it opened is asked for again. */
  planMoved: (level: string) => Promise<unknown> | undefined;
}

/** The course comes from the server, so that every device shows the same lessons as done, open and locked. */
export function createCourseStore(
  server: Pick<Server, "drop">,
  contents: Pick<Contents, "forget">,
  /** Answers that came along with the account. */
  first: Record<string, unknown>,
): CourseStore {
  const states = new Map<string, CourseState>();
  const asked = new Map<string, { at: number; answer: Promise<CourseState | null> }>();
  const renewing = new Map<string, Promise<unknown>>();
  const given = new Map(Object.entries(first).filter(([path]) => path.startsWith("/api/me/course?")));
  window.addEventListener("dd:write", () => {
    for (const entry of asked.values()) entry.at = 0;
  });

  const ask = async (level: string): Promise<unknown> => {
    const address = addressOf(level);
    const answer = given.get(address);
    given.delete(address);
    if (answer) return answer;
    const response = await fetch(address, { cache: "no-store" });
    return response.ok ? response.json() : null;
  };
  const load = (level: string, fresh = false): Promise<CourseState | null> => {
    const known = asked.get(level);
    if (known && (!fresh || Date.now() - known.at < FRESH_FOR)) return known.answer;
    const entry = { at: Date.now(), answer: Promise.resolve<CourseState | null>(null) };
    entry.answer = ask(level)
      .catch(() => null)
      .then((answer) => {
        if (asked.get(level) !== entry) return asked.get(level)?.answer ?? null;
        const state = answer as CourseState | null;
        if (!state?.ok) {
          asked.delete(level);
          return null;
        }
        const before = states.get(level);
        if (before && openingsOf(before) !== openingsOf(state)) contents.forget();
        states.set(level, state);
        return state;
      });
    asked.set(level, entry);
    return entry.answer;
  };
  const reload = (level: string, answer?: unknown) => {
    if (answer) given.set(addressOf(level), answer);
    asked.delete(level);
    server.drop();
    contents.forget();
    const renewal = load(level, true);
    renewing.set(level, renewal);
    const ended = () => {
      if (renewing.get(level) === renewal) renewing.delete(level);
    };
    renewal.then(ended, ended);
    return renewal;
  };
  return {
    known: (level) => states.get(level),
    load,
    reload,
    onItsWay: (level) => renewing.get(level),
    planMoved: (level) => {
      given.clear();
      if (states.has(level) || asked.has(level)) return reload(level);
      contents.forget();
      return undefined;
    },
  };
}
