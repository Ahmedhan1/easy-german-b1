import { and, eq, gt, inArray, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { bookProgress, users } from "../db/schema";
import { fieldsOf } from "../progress/merge";
import { savedLicence } from "../shared/book-licence";
import { parseJson } from "../shared/values";
import type { Evidence } from "./evidence";

/** The parts of the progress whose entries are lessons of the course. */
export const LESSON_PARTS = ["read", "hear", "gram", "voc", "dict", "speak", "write", "fun", "beruf", "test", "mock"];

/** What the evidence of the plan does not hold: written answers in the books, and when a book was last worked in. */
export const bookAnswersQuery = (db: Database, ...ids: readonly number[]) =>
  db
    .select({
      userId: sql<number>`${users.id}`.as("user_id"),
      answers: sql<string | null>`json_extract(${bookProgress.data}, '$.kb.a')`.as("answers"),
      updated: bookProgress.updated,
    })
    .from(users)
    .innerJoin(bookProgress, and(eq(bookProgress.licKey, savedLicence()), gt(bookProgress.band, 0)))
    .where(inArray(users.id, ids));
export type BookAnswers = Awaited<ReturnType<typeof bookAnswersQuery>>;

const isWritten = (answer: unknown) => String(answer || "").trim() !== "";

/** What a student has finished since the start: the same numbers on every page of the team. */
export function finishedWork(evidence: Evidence, books: BookAnswers, position: { sofar: [number, number] } | null) {
  const passed = [...evidence.passed].map((place) => place.split("/")).filter(([, kind]) => kind !== "exam");
  const lessons = new Set(passed.map(([, ...lesson]) => lesson.join("/")));
  for (const part of LESSON_PARTS) {
    for (const id of Object.keys(fieldsOf(evidence.learn[part]))) lessons.add(`${part}/${id}`);
  }
  const units = Object.values(fieldsOf(evidence.learn.kids)).filter((unit) => fieldsOf(unit).st);
  const opened = [...evidence.books.values()];
  const solved = opened.flatMap(({ exercises }) => Object.values(exercises)).filter((exercise) => exercise?.max);
  const sum = (key: "got" | "max") => solved.reduce((total, exercise) => total + (exercise?.[key] || 0), 0);
  const pages = opened.flatMap((book) => Object.values(book.pages)).filter(Boolean);
  const written = books.flatMap(({ answers }) => Object.values(parseJson<object>(answers) ?? {})).filter(isWritten);
  return {
    steps: position?.sofar ?? null,
    les: lessons.size + units.length,
    hw: evidence.homework.length,
    ex: solved.length,
    pc: solved.length ? Math.round((sum("got") / sum("max")) * 100) : null,
    kb: pages.length + written.length,
    books: opened.length,
  };
}
