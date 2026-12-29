import type { PlanStep, PlanVolume } from "../plan/volume";

/** A book: the number of its volume, or the interactive C1 book, which is part of the app. */
export type BookId = number | "C1";

/** How far the student is in one book; `kap` 0 = a publisher's book, which has units instead of chapters. */
export interface BookState {
  band: BookId;
  kap: number;
  done: number;
  /** The numbers of the finished chapters. */
  dk?: number[];
}
type PublisherBook = [code: string, title: string, publisher: string, address: string];
/** All books by level, with their chapters (public/app/bookmap.json). */
export interface BookMap {
  lv: Record<string, BookId[] | undefined>;
  b: Record<string, [code: string, title: string] | undefined>;
  pub: Record<string, PublisherBook[] | undefined>;
  ch: Record<string, [title: string, ...unknown[]][] | undefined>;
  /** The chapters about a grammar topic. */
  gram: Record<string, [book: BookId, chapter: number][] | undefined>;
}

const COVERS = "https://books.dabeideutsch.com/_dabei/covers";
export const publisherCover = (code: string) => `${COVERS}/${code}.webp`;
export const inBooks = (to: string) => `/api/me/books?to=${encodeURIComponent(to)}`;

/** Where a chapter opens: on the book site, or for the C1 book in the app. */
export const chapterAddress = (book: BookId, chapter: number): { href: string; place?: (string | number)[] } =>
  book === "C1"
    ? { href: `#book/${chapter}`, place: ["book", chapter] }
    : { href: inBooks(`/band${book}/#k${chapter}`) };

interface OpenBook {
  title: string;
  /** Code of the volume ("A1.2"); a publisher's book has none. */
  code?: string;
  cover: string;
  /** Where it goes on: an address, or a place in the app. */
  href: string;
  place?: (string | number)[];
  chapter?: { number: number; title: string };
}
export interface CurrentBook {
  book: OpenBook;
  /** Nothing has been opened yet. */
  isNew: boolean;
  /** Finished chapters and all chapters, or finished exercises when the book has no chapters. */
  done: number;
  chapters: number;
  /** Other books the student has begun. */
  others: OpenBook[];
  /** The other books of the level. */
  shelf: OpenBook[];
}

/** The book the student is in, the others that were begun, and the rest of the level. */
export function currentBook(books: BookMap, level: string, states: BookState[], isTrial: boolean): CurrentBook | null {
  const own = books.lv[level] ?? [];
  const publishers = isTrial ? [] : (books.pub[level] ?? []);
  const first = own[0];
  if (!first) return null;
  const chaptersOf = (id: BookId) => books.ch[id] ?? [];
  const publisherOf = (id: BookId) => publishers.find(([, , , address]) => address === `/band${id}/`);
  const open = (id: BookId, chapter?: number): OpenBook => {
    const [code = "", title = ""] = books.b[id] ?? [];
    const cover = id === "C1" ? "/learn/img/books/c1-1.webp" : publisherCover(`EG-${id}`);
    if (!chapter) return { code, title, cover, href: inBooks(`/band${id}/`) };
    const at = { number: chapter, title: chaptersOf(id)[chapter - 1]?.[0] ?? "" };
    return { code, title, cover, ...chapterAddress(id, chapter), chapter: at };
  };
  const openPublisher = ([code, title, , address]: PublisherBook): OpenBook => ({
    title,
    cover: publisherCover(code),
    href: inBooks(address),
  });

  const begun = [...new Map(states.map((state) => [state.band, state])).values()].filter(
    ({ band }) => own.includes(band) || publisherOf(band),
  );
  const isFinished = ({ band, done }: BookState) => chaptersOf(band).length > 0 && done >= chaptersOf(band).length;
  let state = begun[0] ?? { band: first, kap: 1, done: 0 };
  const publisher = publisherOf(state.band);
  // the book is finished: the next one of the level opens
  if (!publisher && isFinished(state)) {
    const next = own
      .slice(own.indexOf(state.band) + 1)
      .map((band) => begun.find((other) => other.band === band) ?? { band, kap: 1, done: 0 })
      .find((other) => !isFinished(other));
    if (next) state = next;
  }
  return {
    book: publisher ? openPublisher(publisher) : open(state.band, state.kap),
    isNew: !begun.length,
    done: state.done,
    chapters: publisher ? 0 : chaptersOf(state.band).length,
    others: begun.slice(1, 3).map(({ band, kap }) => {
      const other = publisherOf(band);
      return other ? openPublisher(other) : open(band, kap);
    }),
    shelf: [
      ...own.filter((band) => band !== state.band).map((band) => open(band)),
      ...publishers.filter((other) => other !== publisher).map(openPublisher),
    ],
  };
}

/** Every book of the levels of an account (/api/me/library). */
export interface Library {
  ok: true;
  trial: boolean;
  levels: string[];
  kids: boolean;
  books: {
    band: number;
    code: string;
    title: string;
    level: string;
    /** Chapters, and how many are done. */
    ch: number;
    done: number;
    /** The PDF is there, with its pages and megabytes. */
    pdf: boolean;
    pages: number | null;
    mb: number | null;
  }[];
  pubs: { code: string; title: string; pub: string; level: string; to: string }[];
}

/** One chapter of the study plan. */
export interface PlannedChapter extends PlanStep {
  day: number;
  isDone: boolean;
}
export interface BookWeeks {
  /** The week and the day the student is at; no day after the last one. */
  week: number;
  today: number | null;
  weeks: [week: number, chapters: PlannedChapter[]][];
}
export interface DayState {
  ok: boolean;
  v: string;
  n: number;
  pos: number;
  map: { n: number; d?: unknown }[];
  day: { w: number; tasks: { t: string; ok?: boolean }[] } | null;
}

/** Which chapter is to be read when: the book steps of the study plan, week by week. */
export function bookWeeks(volume: PlanVolume, { n, pos, map: days, day }: DayState): BookWeeks | null {
  if (!day) return null;
  const finished = new Set(days.filter(({ d }) => d).map((done) => done.n));
  const weeks = new Map<number, PlannedChapter[]>();
  for (const { n: number, w, tasks } of volume.d)
    for (const step of tasks) {
      if (step.k !== "kb" && step.k !== "book") continue;
      const isDone = finished.has(number) || (number === n && day.tasks.some(({ t, ok }) => t === step.t && ok));
      weeks.set(w, [...(weeks.get(w) ?? []), { ...step, day: number, isDone }]);
    }
  return weeks.size ? { week: day.w, today: pos ? n : null, weeks: [...weeks] } : null;
}
