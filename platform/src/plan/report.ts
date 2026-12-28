import { and, asc, desc, eq, gt, inArray, sql } from "drizzle-orm";
import type { Database, RowsOf } from "../db/client";
import { bookProgress, courseTries, studentWork, submissions, users } from "../db/schema";
import { savedLicence } from "../shared/book-licence";
import { cleanText } from "../shared/http";
import { parseJson, toInteger } from "../shared/values";
import { bookExerciseNumber } from "../shop/books";
import type { Evidence } from "./evidence";
import { type PlanPosition, sessionsBefore, shownSteps } from "./position";
import { chapterOf, chapterState, Steps } from "./steps";
import { loadVolume, type PlanStep } from "./volumes";

/** The plan of one student so far, for the trainer: every step with its result, its tries and the wrong answers. */
export const reportQueries = (db: Database, userId: number) =>
  [
    db.select().from(courseTries).where(eq(courseTries.userId, userId)).orderBy(asc(courseTries.id)).limit(3000),
    db.select().from(studentWork).where(eq(studentWork.userId, userId)).orderBy(desc(studentWork.id)).limit(400),
    db
      .select({ assignmentId: submissions.assignmentId, n: sql<number>`COUNT(*)`.as("n") })
      .from(submissions)
      .where(eq(submissions.userId, userId))
      .groupBy(submissions.assignmentId),
    db
      .select({
        band: bookProgress.band,
        mistakes: sql<string | null>`json_extract(${bookProgress.data}, '$.er')`.as("mistakes"),
        notes: sql<string | null>`json_extract(${bookProgress.data}, '$.notes')`.as("notes"),
      })
      .from(users)
      .innerJoin(bookProgress, and(eq(bookProgress.licKey, savedLicence()), gt(bookProgress.band, 0)))
      .where(inArray(users.id, [userId])),
  ] as const;
type ReportRows = RowsOf<ReturnType<typeof reportQueries>>;

interface Tries {
  n: number;
  first: number;
  best: number;
  at: string;
}
function triesByLesson(rows: ReportRows[0]) {
  const lessons = new Map<string, Tries>();
  for (const { level, k, item, score, created } of rows) {
    const place = `${level}/${k}/${item}`;
    const tries = lessons.get(place) ?? { n: 0, first: score, best: 0, at: "" };
    lessons.set(place, { ...tries, n: tries.n + 1, best: Math.max(tries.best, score), at: created });
  }
  return lessons;
}

/** Question, the wrong answer, the right one, and 1 when a later try had it right. */
type Mistake = [question: string, given: string, right: string, isFixed: 0 | 1];
interface Exercise {
  n: number;
  at: string;
  mistakes: Mistake[];
}
/** The wrong answers of the exercises: of every question the newest one. */
function mistakesByExercise(rows: ReportRows[1]) {
  const exercises = new Map<string, Exercise & { seen: Set<string>; good: Set<string> }>();
  // the newest try comes first
  for (const { k, item, at, data } of rows) {
    const place = `${k}/${item}`;
    const exercise = exercises.get(place) ?? { n: 0, at, mistakes: [], seen: new Set(), good: new Set() };
    exercises.set(place, exercise);
    exercise.n++;
    for (const answer of parseJson<{ q?: unknown[] }>(data)?.q ?? []) {
      if (!Array.isArray(answer)) continue;
      const [asked, given, isRight, right] = answer as unknown[];
      const question = String(asked);
      if (isRight) exercise.good.add(question);
      else if (!exercise.seen.has(question)) {
        exercise.seen.add(question);
        const isFixed = exercise.good.has(question) ? 1 : 0;
        exercise.mistakes.push([question, String(given ?? ""), String(right ?? ""), isFixed]);
      }
    }
  }
  return exercises;
}

interface BookMistakes {
  /** Question, the wrong answer, the right one. */
  w?: unknown[][];
  ok?: unknown;
}
interface BookNotes {
  mistakes: Record<string, BookMistakes | undefined>;
  notes: Record<string, unknown>;
}

const MISTAKES_SHOWN = 30;
const MISTAKES_IN_BOOK_SHOWN = 12;

interface Sources {
  evidence: Evidence;
  tries: Map<string, Tries>;
  exercises: Map<string, Exercise>;
  handIns: Map<number, number>;
  books: Map<number, BookNotes>;
}

/** How a lesson went: the homework of it when there is one, otherwise the tries. */
function lessonResult({ evidence, tries, exercises, handIns }: Sources, [level, kind, id]: [string, string, string]) {
  const place = `${level}/${kind}/${id}`;
  const homework = evidence.homeworkByPlace.get(place);
  const tried = tries.get(place);
  const exercise = exercises.get(`${kind}/${id}`);
  const saved = evidence.learn[kind]?.[id];
  const mistakes = exercise?.mistakes.length ? { er: exercise.mistakes.slice(0, MISTAKES_SHOWN) } : null;
  if (homework) {
    const { id: hw, status, grade, created, asg } = homework;
    return { tries: handIns.get(asg) || 1, best: grade, at: created, hw, st: status, ...mistakes };
  }
  const isSaved = saved !== null && saved !== undefined;
  const count = Math.max(tried?.n ?? 0, exercise?.n ?? 0) || (isSaved ? 1 : 0);
  const savedScore = typeof saved === "number" && saved > 1 ? saved : null;
  return {
    tries: count,
    best: tried ? tried.best : savedScore,
    ...(tried && tried.n > 1 && { first: tried.first }),
    at: tried?.at ?? exercise?.at ?? null,
    ...mistakes,
    // done before the answers were kept
    ...(!exercise && count > 0 && { noer: 1 }),
  };
}

/** How a chapter of one of our own books went, exercise by exercise. */
function chapterResult({ evidence, books }: Sources, { band, chapter }: { band: number; chapter: string }) {
  const state = chapterState(evidence, band, chapter);
  const numbers = new Map(
    (evidence.bookExercises[band]?.[chapter] ?? "")
      .split(" ")
      .filter(Boolean)
      .map((exercise) => exercise.split(":") as [id: string, number: string]),
  );
  const { mistakes = {}, notes = {} } = books.get(band) ?? {};
  const start = `${chapter}:`;
  const solved = Object.entries(evidence.books.get(band)?.exercises ?? {}).flatMap(([key, exercise]) =>
    key.startsWith(start) && exercise?.max
      ? [{ ...exercise, max: exercise.max, key, id: key.slice(start.length) }]
      : [],
  );
  const exs = solved.map(({ key, id, got, max, n, f, at }) => {
    const wrong = mistakes[key];
    return {
      ...{ id, no: Number(numbers.get(id) ?? 0), got, max, n: n || 1 },
      first: f !== null && f !== undefined && f !== got ? f : null,
      at: at || null,
      er: (wrong?.w ?? []).slice(0, MISTAKES_IN_BOOK_SHOWN).map(([question, given, right]) => {
        const solution = cleanText(right, 200).replace(/( … undefined)+$/, "");
        return [cleanText(question, 200), cleanText(given, 200), solution, wrong?.ok ? 1 : 0];
      }),
    };
  });
  const sum = (key: "got" | "max") => solved.reduce((total, exercise) => total + (exercise[key] || 0), 0);
  const last = Math.max(0, ...solved.map(({ at }) => Number(at) || 0));
  const written = Object.entries(notes).filter(([key, note]) => key.startsWith(start) && String(note || "").trim());
  return {
    ...{ of: state.of, n: state.n, miss: state.isDone ? [] : state.miss },
    exs: exs.sort((one, other) => (one.no || 99) - (other.no || 99) || (one.id < other.id ? -1 : 1)),
    ...(solved.length > 0 && { best: Math.round((sum("got") / sum("max")) * 100) }),
    ...(last > 0 && { at: new Date(last).toISOString() }),
    txt: written.slice(0, 12).map(([key, note]) => {
      const number = bookExerciseNumber(key.split(":")[1] ?? "");
      return (number ? `Übung ${number}: ` : "") + cleanText(note, 800);
    }),
  };
}

export async function planReport(
  assets: Fetcher,
  { position, evidence }: { position: PlanPosition; evidence: Evidence },
  [tryRows, workRows, handIns, bookRows]: ReportRows,
) {
  const { v, lv, N, pos, far, reach, due, all, sofar, vols, map } = position;
  const volume = await loadVolume(assets, v, "ar");
  if (!volume) return { days: [] };
  const record = <T>(text: string | null) => parseJson<Record<string, T>>(text) ?? {};
  const sources: Sources = {
    evidence,
    tries: triesByLesson(tryRows),
    exercises: mistakesByExercise(workRows),
    handIns: new Map(handIns.map(({ assignmentId, n }) => [assignmentId, n])),
    books: new Map(
      bookRows.map(({ band, mistakes, notes }) => [
        band,
        { mistakes: record<BookMistakes>(mistakes), notes: record(notes) },
      ]),
    ),
  };
  const result = (step: PlanStep) => {
    const chapter = chapterOf(step);
    return { ...(step.p && lessonResult(sources, step.p)), ...(chapter && chapterResult(sources, chapter)) };
  };
  const names = vols.map((one) => one.v);
  const steps = new Steps(v, volume, evidence, sessionsBefore(names, v));
  const at = pos || N;
  // `due` counts over all volumes, the list is this one
  const until = Math.max(at, far, Math.min(N, due - (all - at)));
  const days = volume.d.slice(0, until).map((day, dayIndex) => ({
    n: day.n,
    title: day.title,
    fin: map[dayIndex]?.d === 1,
    tasks: shownSteps(steps, evidence, day).map((step, index) => {
      const { q, k, s, t, x, go, u, ok, o, man, must, giv = "", pr } = step as typeof step & { x?: string };
      const raw = day.tasks[index] as PlanStep;
      return {
        ...{ q, k, s, t, x, go, u, ok, o: Boolean(o), man, must, giv },
        ...result(raw),
        ...(pr && "pg" in pr && { pg: pr.pg }),
        ...(pr && "q" in pr && { qz: pr.q }),
      };
    }),
  }));
  return { v, lv, N, pos, far, reach, open: toInteger(evidence.openedUpTo.get(v)), due, all, sofar, vols, days };
}
