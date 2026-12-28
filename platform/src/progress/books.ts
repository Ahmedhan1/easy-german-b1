import { and, desc, eq, gt, sql } from "drizzle-orm";
import type { Context } from "hono";
import { accountVisit } from "../access/visit";
import type { StudentApi } from "../api/context";
import type { Student } from "../auth/student";
import type { Database } from "../db/client";
import { bookProgress } from "../db/schema";
import { licenceOfUser } from "../shared/book-licence";
import { json } from "../shared/http";
import { parseJson } from "../shared/values";

const BOOKS_SHOWN = 40;
/** From here on the course books of other publishers. */
const LAST_OWN_BOOK = 100;
const part = (name: string, path: string) => sql<string | null>`json_extract(${bookProgress.data}, ${path})`.as(name);
const record = <T>(text: string | null) => parseJson<Record<string, T>>(text) ?? {};

/** The books a student has opened, the last one first; only the parts that are shown, not the answers themselves. */
export const booksQuery = (db: Database, userId: number) =>
  db
    .select({
      band: bookProgress.band,
      updated: bookProgress.updated,
      opened: part("opened", "$.opened"),
      done: part("done", "$.done"),
      answers: sql<number>`(SELECT COUNT(*) FROM json_each(${bookProgress.data}, '$.kb.a'))`,
      pages: part("pages", "$.kb.d"),
    })
    .from(bookProgress)
    .where(and(eq(bookProgress.licKey, licenceOfUser(userId)), gt(bookProgress.band, 0)))
    .orderBy(desc(bookProgress.updated))
    .limit(BOOKS_SHOWN);
/** The chapters of our own books and whether they are finished. */
export const finishedChaptersQuery = (db: Database, userId: number) =>
  db
    .select({ band: bookProgress.band, done: part("done", "$.done") })
    .from(bookProgress)
    .where(and(eq(bookProgress.licKey, licenceOfUser(userId)), gt(bookProgress.band, 0)));
export const countFinished = (done: string | null) => Object.values(record(done)).filter(Boolean).length;

type BookRow = Awaited<ReturnType<typeof booksQuery>>[number];

function placeIn({ band, updated, opened, done, answers, pages }: BookRow) {
  if (band > LAST_OWN_BOOK) {
    const read = Object.values(record(pages)).filter(Boolean).length;
    return answers || read ? { band, kap: 0, done: read, updated } : null;
  }
  const openedAt = record<number>(opened);
  const finished = record<unknown>(done);
  const chapters = Object.keys(openedAt).sort((first, second) => (openedAt[second] ?? 0) - (openedAt[first] ?? 0));
  const chapter = chapters.find((one) => !finished[one]) ?? chapters[0];
  if (chapter === undefined) return null;
  const isFinished = Object.keys(finished).filter((one) => finished[one]);
  return {
    band,
    kap: Number(chapter),
    done: isFinished.length,
    dk: isFinished.map(Number),
    opened: chapters.length,
    updated,
  };
}

const mayReadOn = ({ licKey, status }: Pick<Student, "licKey" | "status">) => Boolean(licKey) && status === "active";

/** Where to read on: the first unfinished of the chapters opened last. */
export const booksInProgress = (student: Student, rows: BookRow[]) =>
  mayReadOn(student) ? rows.map(placeIn).filter((place) => place !== null) : [];

export async function readOn(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { student, rows } = await accountVisit(c, booksQuery(db, session.userId));
  return json({ ok: true, items: booksInProgress(student, rows[0]) });
}

interface SavedWord {
  de?: string;
  /** Deleted. */
  x?: unknown;
  /** When it is asked again, when it was changed, how well it is known (5: learned), its book. */
  due?: number;
  u?: number;
  box?: number;
  b?: number;
}
const LEARNED = 5;

/** The words saved in the books (kept as "book" 0): how many there are and how many to review now. */
export async function wordBank(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { student, rows } = await accountVisit(
    c,
    db
      .select({ data: bookProgress.data })
      .from(bookProgress)
      .where(and(eq(bookProgress.licKey, licenceOfUser(session.userId)), eq(bookProgress.band, 0))),
  );
  if (!mayReadOn(student)) return json({ ok: true, total: 0, due: 0, learned: 0 });
  const [[row]] = rows;
  const saved = parseJson<{ w?: Record<string, SavedWord | null> }>(row?.data)?.w ?? {};
  const words = Object.values(saved).filter((word) => word !== null && !word.x && Boolean(word.de)) as SavedWord[];
  const changed = (word: SavedWord | undefined) => word?.u ?? 0;
  const last = words.reduce<SavedWord | undefined>(
    (one, word) => (changed(word) > changed(one) ? word : one),
    undefined,
  );
  return json({
    ok: true,
    total: words.length,
    due: words.filter((word) => (word.due ?? 0) <= Date.now()).length,
    learned: words.filter((word) => (word.box ?? 0) >= LEARNED).length,
    band: last?.b || null,
  });
}
