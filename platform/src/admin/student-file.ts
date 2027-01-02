import { asc, desc, eq, sql } from "drizzle-orm";
import { type CourseIndex, courseIndex } from "../course/lessons";
import type { Database, RowsOf } from "../db/client";
import {
  activity,
  assignments,
  bookProgress,
  courseCycles,
  courseProgress,
  exams,
  learnProgress,
  officialResults,
  readingArticles,
  readingProgress,
  studentWork,
  submissions,
  users,
  userVocab,
  workNotes,
} from "../db/schema";
import { shownReview } from "../marking/review";
import { noteRow } from "../notes/student-notes";
import { homeworkText } from "../notes/work";
import { LESSON_PARTS } from "../plan/finished";
import { fieldsOf } from "../progress/merge";
import { bookLicence, licenceOfUser, savedLicence } from "../shared/book-licence";
import { UNIT_NAMES } from "../shared/kids-units";
import { isLevel } from "../shared/levels";
import { parseJson } from "../shared/values";
import { bandsOf, bookOf, PUBLISHER_BOOKS } from "../shop/books";

/** The file of a student: everything they ever did, in every part of the platform and in the books. */
export const fileQueries = (db: Database, userId: number) =>
  [
    db
      .select()
      .from(courseProgress)
      .where(sql`${courseProgress.userId} = ${userId} AND ${courseProgress.k} <> 'exam'`)
      .orderBy(desc(courseProgress.last))
      .limit(400),
    db.select().from(activity).where(eq(activity.userId, userId)).orderBy(desc(activity.id)).limit(1500),
    db
      .select({ band: bookProgress.band, data: bookProgress.data, updated: bookProgress.updated })
      .from(bookProgress)
      .where(eq(bookProgress.licKey, licenceOfUser(userId)))
      .orderBy(desc(bookProgress.updated)),
    db
      .select({
        ...{ id: studentWork.id, at: studentWork.at, k: studentWork.k, lv: studentWork.lv },
        ...{ item: studentWork.item, score: studentWork.score },
      })
      .from(studentWork)
      .where(eq(studentWork.userId, userId))
      .orderBy(desc(studentWork.id))
      .limit(400),
    db
      .select({
        ...{ id: submissions.id, created: submissions.created, text: submissions.text },
        ...{ audio_key: submissions.audioKey, ai: submissions.ai, grade: submissions.grade },
        ...{ feedback: submissions.feedback, status: submissions.status, late: submissions.late },
        ...{ title: assignments.title, level: assignments.level, task: assignments.task, ref: assignments.ref },
      })
      .from(submissions)
      .leftJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(eq(submissions.userId, userId))
      .orderBy(desc(submissions.id))
      .limit(200),
    db
      .select({
        ...{ id: exams.id, created: exams.created, level: exams.level, score: exams.score },
        ...{ passed: exams.passed, detail: exams.detail },
      })
      .from(exams)
      .where(eq(exams.userId, userId))
      .orderBy(desc(exams.id))
      .limit(30),
    db
      .select({
        ...{ title: readingArticles.title, lv: readingArticles.lv, opened: readingProgress.opened },
        ...{ done: readingProgress.done, best: readingProgress.best },
      })
      .from(readingProgress)
      .innerJoin(readingArticles, eq(readingArticles.id, readingProgress.articleId))
      .where(eq(readingProgress.userId, userId))
      .orderBy(desc(readingProgress.opened))
      .limit(100),
    db
      .select({
        saved: sql<number>`COUNT(*)`.as("saved"),
        known: sql<number | null>`SUM(${userVocab.box} >= 4)`.as("known"),
      })
      .from(userVocab)
      .where(eq(userVocab.userId, userId)),
    db.select({ data: learnProgress.data }).from(learnProgress).where(eq(learnProgress.userId, userId)),
    db.select().from(courseCycles).where(eq(courseCycles.userId, userId)).orderBy(desc(courseCycles.since)),
    // the books under the licence a level had before it was started again
    db
      .select({
        cycle: sql<number>`${courseCycles.id}`.as("cycle"),
        ...{ band: bookProgress.band, data: bookProgress.data },
      })
      .from(courseCycles)
      .innerJoin(
        bookProgress,
        sql`${bookProgress.licKey} = ${savedLicence(courseCycles.licKey)} AND ${bookProgress.band} > 0`,
      )
      .where(eq(courseCycles.userId, userId)),
    db.select().from(workNotes).where(eq(workNotes.userId, userId)).orderBy(asc(workNotes.id)),
    db
      .select({
        ...{ level: officialResults.level, inst: officialResults.inst, day: officialResults.day },
        ...{ score: officialResults.score, passed: officialResults.passed },
      })
      .from(officialResults)
      .where(eq(officialResults.userId, userId))
      .orderBy(desc(officialResults.day)),
    db.select().from(users).where(eq(users.id, userId)),
  ] as const;
type FileRows = RowsOf<ReturnType<typeof fileQueries>>;

const LONGEST_ANSWER = 1500;

interface SavedBook {
  opened?: Record<string, unknown>;
  done?: Record<string, unknown>;
  ex?: Record<string, { got?: number; max?: number; at?: number } | null>;
  notes?: Record<string, unknown>;
  /** The words of the word bank; `x`: taken out again. */
  w?: Record<string, { x?: unknown } | null>;
  kb?: { at?: { p?: unknown }; a?: Record<string, unknown>; d?: Record<string, unknown> };
}

const nameOf = (band: number) => {
  const book = bookOf(band);
  const { code = "", title = `Band ${band}`, level = "" } = book ?? PUBLISHER_BOOKS[band] ?? {};
  return { band, code, title, level, ch: book?.ch ?? 0 };
};

/** The words of a sorted exercise are saved as rows of three. */
const sortedWords = (value: string) => {
  const words = (parseJson<unknown[][]>(value) ?? []).map((row) => row[2]).filter(Boolean);
  return words.join(" · ");
};
function answersIn({ kb, notes }: SavedBook): [place: string, text: string][] {
  const inCourseBook = Object.entries(kb?.a ?? {}).map(([place, answer]): [string, string] => {
    const text = String(answer || "");
    return [place, place.endsWith(":w") && parseJson(text) ? sortedWords(text) : text];
  });
  const written = Object.entries(notes ?? {}).map(([place, note]): [string, string] => [place, String(note || "")]);
  return [...inCourseBook, ...written]
    .filter(([, text]) => text.trim())
    .map(([place, text]) => [place, text.slice(0, LONGEST_ANSWER)]);
}

function openedBook({ band, data, updated }: FileRows[2][number]) {
  const saved = parseJson<SavedBook>(data) ?? {};
  const { kb = {}, ex = {}, opened = {}, done = {} } = saved;
  return {
    at: kb.at?.p || null,
    ...nameOf(band),
    ...{ updated, opened, done },
    ex: Object.entries(ex)
      .map(([key, exercise]) => [key, exercise?.got, exercise?.max, exercise?.at])
      .slice(0, 600),
    kbDone: Object.values(kb.d ?? {}).filter(Boolean).length,
    ans: answersIn(saved).slice(0, 400),
  };
}

/** The parts of a chapter in the C1 book of the app. */
const PARTS_OF_CHAPTER: Record<string, string> = {
  ...{ start: "Start", text: "Lesen und Hören", words: "Wörter", gram: "Grammatik", ex: "Übungen" },
  ...{ speak: "Sprechen und Schreiben", memo: "Meine Meinung", write: "Schreibaufgabe", exam: "Prüfungstraining" },
};
/** The C1 book inside the app, as one more opened book. */
function bookOfApp(learn: Record<string, unknown>) {
  const chapters = Object.entries(fieldsOf(learn.book)).flatMap(([chapter, value]) => {
    const { st, done, at } = fieldsOf(value);
    return /^\d+$/.test(chapter) && st ? [{ chapter, parts: fieldsOf(st), done, at: Number(at) || 0 }] : [];
  });
  if (!chapters.length) return [];
  return [
    {
      ...{ band: "C1", code: "C1", title: "Interaktives C1-Buch", level: "C1", ch: 16 },
      updated: Math.max(...chapters.map(({ at }) => at)) || Date.now(),
      opened: Object.fromEntries(chapters.map(({ chapter }) => [chapter, 1])),
      done: Object.fromEntries(chapters.filter(({ done }) => done).map(({ chapter, done }) => [chapter, done])),
      ex: chapters.flatMap(({ chapter, parts }) =>
        Object.entries(parts).map(([part, result]) => {
          return [`${chapter}:${PARTS_OF_CHAPTER[part] ?? part}`, result, 100, 0];
        }),
      ),
      ...{ kbDone: 0, ans: [] },
    },
  ];
}

/** The titles of the lessons by their ids. */
function lessonTitles({ grammar, reading, listening, fun, speaking, writing, exams: tests }: CourseIndex) {
  const entries = [
    ...[grammar?.topics, reading?.texts, listening?.items, fun?.items, speaking?.units, writing?.tasks],
    ...Object.values(tests?.tests ?? {}),
  ];
  const titleOf = ({ title, t, de }: { title?: unknown; t?: unknown; de?: unknown }) =>
    String(title || (typeof t === "string" ? t : "") || de || "")
      .trim()
      .slice(0, 90);
  return new Map(entries.flatMap((list = []) => list.map((entry): [string, string] => [entry.id, titleOf(entry)])));
}

function titleOfWork(kind: string, item: string, titles: Map<string, string>): string {
  const [, chapter, part = ""] = (kind === "book" && /^(\d+)-(\w+)$/.exec(item)) || [];
  if (chapter) return `C1 · Kapitel ${chapter} · ${PARTS_OF_CHAPTER[part] ?? part}`;
  const unit = kind === "kids" ? item.replace(/-read$/, "") : "";
  if (UNIT_NAMES[unit]) return UNIT_NAMES[unit] + (unit === item ? "" : " · 2");
  const [, level, number] = /^([ABC][12])#(\d)$/.exec(item) ?? [];
  return level ? `Probeprüfung ${level} · ${number}` : titles.get(item) || item;
}

const savedScore = (value: unknown) => (typeof value === "number" && value > 1 ? value : null);
const levelInId = (id: string) => /(?:^|-)([abc][12])(?:-|#|$)/i.exec(id)?.[1]?.toUpperCase() ?? "";

interface DoneWork {
  id: number | string;
  at: string | null;
  k: string;
  lv: string | null;
  item: string | null;
  score: number | null;
  old?: 1;
}
/**
 * Every exercise with its result. Work from before the answers were kept question by question is taken from the saved
 * progress.
 */
function doneWork(kept: DoneWork[], [lessons, changes]: FileRows, learn: Record<string, unknown>): DoneWork[] {
  const changedAt = new Map<string, string>();
  for (const { at, items } of changes) {
    for (const [kind, id] of parseJson<[string, string][]>(items) ?? []) {
      if (!changedAt.has(`${kind}/${id}`)) changedAt.set(`${kind}/${id}`, at);
    }
  }
  const fromProgress = LESSON_PARTS.flatMap((k) =>
    Object.entries(fieldsOf(learn[k])).map(([item, value]) => ({
      ...{ k, item, lv: levelInId(item), score: savedScore(value) },
      at: changedAt.get(`${k}/${item}`) ?? null,
    })),
  );
  const older = [
    ...lessons.map(({ k, item, best, last, level }) => ({ k, item, lv: level, score: best, at: last })),
    ...fromProgress,
  ];
  const seen = new Set(kept.map(({ k, item }) => `${k}/${item}`));
  const work = [...kept];
  for (const row of older) {
    const place = `${row.k}/${row.item}`;
    if (seen.has(place)) continue;
    seen.add(place);
    work.push({ id: `o${work.length}`, old: 1, ...row });
  }
  return work.sort((one, other) => String(other.at || "").localeCompare(String(one.at || "")));
}

interface SavedCycle {
  cp?: { k: string; item: string; best: number | null; last: string | null }[];
  learn?: Record<string, unknown>;
  hw?: number;
  ex?: number;
}
/** A level that was started again: the lessons and books of the first time. */
function finishedCycle(
  { level, since, data }: typeof courseCycles.$inferSelect,
  books: { band: number; data: string }[],
  titles: Map<string, string>,
) {
  const { cp = [], learn = {}, hw = 0, ex = 0 } = parseJson<SavedCycle>(data) ?? {};
  const lessons = cp
    .filter(({ k }) => k !== "exam")
    .map(({ k, item, best, last }) => ({ k, item, best, last }) as SavedLesson);
  const known = new Set(lessons.map(({ k, item }) => `${k}/${item}`));
  const others = LESSON_PARTS.flatMap((k) =>
    Object.entries(fieldsOf(learn[k])).flatMap(([item, value]): SavedLesson[] =>
      known.has(`${k}/${item}`) ? [] : [{ k, item, best: savedScore(value), last: null }],
    ),
  );
  const ofLevel = new Set(isLevel(level) ? bandsOf(level) : []);
  return {
    ...{ level, since, hw: hw || 0, ex: ex || 0 },
    les: [...lessons, ...others].map(({ k, item, best, last }) => [k, item, best, last, titles.get(item) || item]),
    books: books.filter(({ band }) => ofLevel.has(band)).map(finishedBook),
  };
}
interface SavedLesson {
  k: string;
  item: string;
  best: number | null;
  last: string | null;
}
function finishedBook({ band, data }: { band: number; data: string }) {
  const { ex = {}, done = {} } = parseJson<SavedBook>(data) ?? {};
  const solved = Object.values(ex).filter((exercise) => exercise?.max);
  const share = solved.reduce((sum, exercise) => sum + (exercise?.got || 0) / (exercise?.max || 1), 0);
  const { code, title, ch } = nameOf(band);
  const pc = solved.length ? Math.round((share / solved.length) * 100) : null;
  return { band, code, title, done: Object.keys(done).length, ch, ex: solved.length, pc };
}

export async function studentFile(assets: Fetcher, rows: FileRows) {
  const [, , bookRows, kept, handIns, examRows, reading, [words], [saved], cycles, olderBooks, notes, official] = rows;
  const [student] = rows[13];
  const learn = parseJson<Record<string, unknown>>(saved?.data) ?? {};
  const titles = lessonTitles(await courseIndex(assets));
  // number 0 holds the word bank of all books
  const wordBank = parseJson<SavedBook>(bookRows.find(({ band }) => !band)?.data)?.w ?? {};
  const licence = bookLicence(student?.licKey ?? "");
  const booksOfCycle = ({ id, licKey }: (typeof cycles)[number]) =>
    licKey && bookLicence(licKey) !== licence ? olderBooks.filter(({ cycle }) => cycle === id) : [];
  const byPlace = Map.groupBy(notes, ({ src, srcId }) => `${src}/${srcId}`);
  return {
    user: { id: student?.id, name: student?.name },
    cycles: cycles.map((cycle) => finishedCycle(cycle, booksOfCycle(cycle), titles)),
    notes: Object.fromEntries([...byPlace].map(([place, rowsOfPlace]) => [place, rowsOfPlace.map(noteRow)])),
    books: [...bookOfApp(learn), ...bookRows.filter(({ band }) => band).map(openedBook)],
    work: doneWork(kept, rows, learn).map((row) => ({ ...row, t: titleOfWork(row.k, row.item || "", titles) })),
    subs: handIns.map(({ text, ai, ref, ...row }) => ({
      ...row,
      ref,
      text: homeworkText(text, parseJson<unknown>(ref)),
      ai: shownReview(ai, { text: text ?? "", language: "ar", model: null }),
    })),
    exams: examRows.map((exam) => ({ ...exam, detail: parseJson<object>(exam.detail) ?? {} })),
    official,
    reading,
    words: {
      bank: Object.values(wordBank).filter((word) => word && !word.x).length,
      ...{ saved: words?.saved ?? 0, known: words?.known ?? 0, course: Object.keys(fieldsOf(learn.words)).length },
    },
  };
}
