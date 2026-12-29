import { type BookId, type BookMap, type BookState, chapterAddress } from "../features/books/books";
import { loadBookMap } from "../features/books/load-books";
import { type BookProgress, chapterToGoOn } from "../features/c1-book/book";
import type { ChapterLink } from "../features/lessons/lessons";
import type { DayStore } from "./day-store";
import type { ProgressStore } from "./progress";
import type { Server } from "./server";

/** The interactive C1 book as one of the books: where the student goes on, and which chapters are done. */
export function bookInApp(progress: BookProgress, chapters: number): BookState[] {
  const begun = Object.entries(progress).filter(
    ([number, chapter]) => Number(number) > 0 && Object.keys(chapter?.st ?? {}).length > 0,
  );
  if (!begun.length) return [];
  const finished = begun.filter(([, chapter]) => chapter?.done).map(([number]) => Number(number));
  return [{ band: "C1", kap: chapterToGoOn(progress, chapters), done: finished.length, dk: finished }];
}

export interface BooksOfLevel {
  map: BookMap;
  states: BookState[];
}
export interface LessonBooks {
  inApp: () => Promise<BookState[]>;
  /** The books of a level and how far the student is in them; null when it has none. */
  ofLevel: (level: string) => Promise<BooksOfLevel | null>;
  /** The chapters about a grammar topic. */
  chaptersAbout: (topic: string, level: string) => Promise<ChapterLink[]>;
}

const C1_CHAPTERS = 16;
/** Chapters shown beside a grammar lesson. */
const SHOWN = 4;

export function createLessonBooks({
  progress,
  server,
  day,
  isTrial,
  hasPlan,
}: {
  progress: ProgressStore;
  server: Pick<Server, "load">;
  day: Pick<DayStore, "chapterDays">;
  isTrial: boolean;
  /** A subscription or the team: the server knows the progress in the books. */
  hasPlan: boolean;
}): LessonBooks {
  const inApp = async () => {
    await progress.ready;
    return bookInApp(progress.data.book ?? {}, C1_CHAPTERS);
  };
  const ofLevel = async (level: string) => {
    const [map, own, answer] = await Promise.all([
      loadBookMap().catch((): BookMap => ({ lv: {}, b: {}, pub: {}, ch: {}, gram: {} })),
      inApp(),
      hasPlan ? server.load<{ items?: BookState[] }>("/api/me/continue").catch(() => null) : null,
    ]);
    return map.lv[level]?.length ? { map, states: [...own, ...(answer?.items ?? [])] } : null;
  };
  return {
    inApp,
    ofLevel,
    chaptersAbout: async (topic, level) => {
      const books = await ofLevel(level).catch(() => null);
      const all = books?.map.gram[topic] ?? [];
      // a trial has the first two chapters of the first book
      const chapters = (isTrial ? all.filter(([book, chapter]) => book === 1 && chapter <= 2) : all).slice(0, SHOWN);
      if (!books || !chapters.length) return [];
      const days = await day.chapterDays().catch(() => null);
      const isDone = (book: BookId, chapter: number) =>
        books.states.findLast(({ band }) => band === book)?.dk?.includes(chapter) ?? false;
      return chapters.map(([book, chapter]): ChapterLink => {
        const done = isDone(book, chapter);
        const opens = days?.days[`${book}/${chapter}`] ?? 0;
        return {
          title: books.map.ch[book]?.[chapter - 1]?.[0] ?? "",
          code: books.map.b[book]?.[0] ?? "",
          chapter,
          isDone: done,
          ...(!done && days && opens > days.reach ? { opensOn: opens } : {}),
          ...chapterAddress(book, chapter),
        };
      });
    },
  };
}
