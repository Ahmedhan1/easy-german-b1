import type { AppHost } from "../../app/host";
import { loadVolume } from "../plan/volume";
import {
  type BookMap,
  type BookState,
  type BookWeeks,
  bookWeeks,
  type CurrentBook,
  currentBook,
  type DayState,
  type Library,
} from "./books";

let map: Promise<BookMap> | undefined;
export function loadBookMap(): Promise<BookMap> {
  map ??= fetch("/app/bookmap.json").then((response) => {
    if (!response.ok) throw new Error(`bookmap ${response.status}`);
    return response.json() as Promise<BookMap>;
  });
  // after a lost connection the next visit asks again
  map.catch(() => {
    map = undefined;
  });
  return map;
}

export const studyLevel = (host: AppHost): string =>
  (host.fullLevel || host.access.levels?.[0] || "A1").slice(0, 2).toUpperCase();

export async function loadCurrentBook(host: AppHost, level: string, isTrial: boolean): Promise<CurrentBook | null> {
  const [books, saved, inApp] = await Promise.all([
    loadBookMap(),
    isTrial ? { items: [] } : host.load<{ items?: BookState[] }>("/api/me/continue").catch(() => ({ items: [] })),
    host.bookInApp(),
  ]);
  return currentBook(books, level, [...(saved.items ?? []), ...inApp], isTrial);
}

export interface LoadedBooks {
  library: Library;
  /** The level the student is learning, or the first one of the account. */
  level: string | undefined;
  /** The interactive C1 book. */
  inApp: BookState | undefined;
  weeks: BookWeeks | null;
  /** Without a plan the page begins with the book the student is in. */
  current: CurrentBook | null;
}
export async function loadBooks(host: AppHost): Promise<LoadedBooks> {
  const loadWeeks = async () => {
    const state = await host.load<DayState>(`/api/me/day?l=${host.language}`);
    return state.ok && state.day ? bookWeeks(await loadVolume(state.v, host.language), state) : null;
  };
  const [library, weeks, [inApp]] = await Promise.all([
    host.load<Library | { ok: false; error?: string }>("/api/me/library"),
    host.hasDayPlan ? loadWeeks().catch(() => null) : null,
    host.bookInApp(),
  ]);
  if (!library.ok) throw new Error(library.error ?? "library");
  const level = library.levels.find((name) => name === studyLevel(host)) ?? library.levels[0];
  const current =
    level && !weeks && !library.trial ? await loadCurrentBook(host, level, false).catch(() => null) : null;
  return { library, level, weeks, current, inApp };
}
