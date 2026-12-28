import { and, eq, inArray, like, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { PLAN_SETTING } from "../access/sections";
import type { StudentAccess } from "../access/student-access";
import { accountVisit, studentVisit } from "../access/visit";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import type { Student } from "../auth/student";
import type { Database } from "../db/client";
import { type enrollments, learnProgress, messages, studentTasks } from "../db/schema";
import { bookPageOf } from "../notes/work";
import { anything, integer, text } from "../shared/fields";
import { cleanText, failure, isLanguage, json } from "../shared/http";
import type { Language } from "../shared/languages";
import { isLimited } from "../shared/rate-limit";
import { TOO_MANY } from "../shared/texts";
import { parseJson, timestamp, toInteger } from "../shared/values";
import { bookOf, PUBLISHER_BOOKS } from "../shop/books";
import { type EvidenceRows, evidenceOf, evidenceQueries, type HomeworkEvidence } from "./evidence";
import { type PlanPosition, planPosition } from "./position";
import { loadVolume, type PlanVolume, stepKey, volumesOf } from "./volumes";

const DAY_SECONDS = 86_400;
/** A task that is done stays in the list for three days. */
const SHOW_DONE_MS = 3 * DAY_SECONDS * 1000;

interface Visit {
  student: Student;
  access: StudentAccess;
  subscription: typeof enrollments.$inferSelect | undefined;
  setting: (key: string) => string | undefined;
}

/** The subscription whose plan counts; the preview account of the team sees that of the complete package. */
function planOwner({ student, access, subscription }: Visit) {
  const owner = subscription && student.role === "preview" ? { ...subscription, package: "komplett" } : subscription;
  const hasPlan = owner && student.status === "active" && access.paid && volumesOf(owner).length > 0;
  return hasPlan ? owner : null;
}

async function evidenceFor(assets: Fetcher, visit: Visit, packageName: string | null, rows: EvidenceRows) {
  const isPreview = visit.student.role === "preview";
  return evidenceOf(assets, rows, { packageName, planSetting: visit.setting(PLAN_SETTING), isPreview });
}

export const taskRow = (task: typeof studentTasks.$inferSelect) => ({
  id: task.id,
  at: task.created,
  by: task.byName ?? "",
  title: task.title,
  note: task.note ?? "",
  go: task.go ?? "",
  due: task.due || null,
  done: task.done || null,
  answer: task.answer ?? "",
  ok: task.ok || null,
});

/** What the trainer sent back (`redo`), what waits for the trainer, what came back graded. */
export function homeworkCounts(homework: HomeworkEvidence[]) {
  const isShadowing = (row: HomeworkEvidence) => row.src === "shadow";
  const graded = homework.filter((row) => !isShadowing(row));
  return {
    redo: graded
      .filter(({ status }) => status === "redo")
      .map(({ id, asg, title, src, ref }) => ({
        id: asg,
        t: title,
        sub: id,
        hire: src === "hire",
        ...(src === "book" && { to: bookPageOf(parseJson(ref)) }),
      })),
    wait: homework.filter(({ status }) => status === "submitted").length,
    back: graded.filter(({ status }) => status === "reviewed").length,
  };
}

interface WantedDay {
  language: Language;
  volume?: string | undefined;
  day?: number;
}

/** "My day": the day the student is at (or the wanted one), the trainer's tasks and the state of the homework. */
export async function dayAnswer(assets: Fetcher, visit: Visit, rows: EvidenceRows, wanted: WantedDay) {
  const owner = planOwner(visit);
  if (!owner) return { ok: true, day: null, tasks: [], hw: { redo: [], wait: 0, back: 0 } };
  const evidence = await evidenceFor(assets, visit, owner.package, rows);
  const position = await planPosition(assets, owner, evidence, wanted.language, wanted);
  const shownSince = new Date(Date.now() - SHOW_DONE_MS).toISOString();
  return {
    ok: true,
    ...(position ?? { day: null }),
    tasks: evidence.tasks.filter(({ done }) => !done || done > shownSince).map(taskRow),
    hw: homeworkCounts(evidence.homework),
  };
}

const shownLanguage = (c: Context<StudentApi>, { lang }: Student): Language => {
  const wanted = c.req.query("l") || lang;
  return isLanguage(wanted) ? wanted : "ar";
};

export async function day(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const visit = await studentVisit(c, { queries: evidenceQueries(db, session.userId) });
  const { v, n } = c.req.query();
  const wanted = { language: shownLanguage(c, visit.student), volume: v, day: toInteger(n) };
  return json(await dayAnswer(c.env.ASSETS, visit, visit.rows, wanted));
}

const MAX_TASK_BODY = 6000;
const TASKS_PER_DAY = 200;
const taskSchema = z.object({ id: integer(), done: anything, answer: anything });

/** A task of the trainer: the student ticks it, with an answer if they like. */
export async function finishTask(c: Context<StudentApi>) {
  const { db } = c.var;
  const body = await bodyOf(c, MAX_TASK_BODY, taskSchema);
  const { student } = await accountVisit(c);
  if (await isLimited(db, `task:${student.id}`, TASKS_PER_DAY, DAY_SECONDS)) {
    return failure(TOO_MANY[languageOf(c)], 429);
  }
  const isOpenAgain = body.done === false || body.done === 0;
  const [task] = await db
    .update(studentTasks)
    .set({
      done: isOpenAgain ? null : sql`COALESCE(${studentTasks.done}, ${timestamp()})`,
      ...(body.answer !== undefined && { answer: cleanText(body.answer, 4000) || null }),
    })
    .where(and(eq(studentTasks.id, body.id), eq(studentTasks.userId, student.id)))
    .returning({ id: studentTasks.id });
  return task ? json({ ok: true }) : json({ ok: false }, 404);
}

/** Which day of the plan a chapter or page of a book belongs to, and the first and last day of the book. */
interface BookDays {
  ch: Record<string, number>;
  pg: [from: number, to: number, day: number][];
  first: number;
  last: number;
}
const bookDays = new WeakMap<PlanVolume, Map<number, BookDays>>();
function daysOfBooks(volume: PlanVolume): Map<number, BookDays> {
  const known = bookDays.get(volume);
  if (known) return known;
  const books = new Map<number, BookDays>();
  const bookAt = (band: number, day: number) => {
    const book = books.get(band) ?? { ch: {}, pg: [], first: day, last: day };
    books.set(band, book);
    book.first = Math.min(book.first, day);
    book.last = Math.max(book.last, day);
    return book;
  };
  for (const { n, tasks } of volume.d) {
    for (const { u, kb, xc = [] } of tasks) {
      const [, band, chapter] = /band(\d+)\/#k(\d+)/.exec(u ?? "") ?? [];
      const chapters: [number, number][] = band ? [[Number(band), Number(chapter)], ...xc] : xc;
      for (const [book, number] of chapters) {
        const { ch } = bookAt(book, n);
        ch[number] = Math.min(ch[number] ?? n, n);
      }
      if (kb) bookAt(kb[0], n).pg.push([kb[1], kb[2], n]);
    }
  }
  bookDays.set(volume, books);
  return books;
}

/** A step of the plan as the books show it. */
interface BookStep {
  k: string;
  t: string;
  s?: string;
  u?: string;
  kb?: unknown;
  pr?: unknown;
}
const withoutHost = (address: string) => address.replace(/^https?:\/\/[^/]+/, "");
const pagesOf = ({ kb, pr }: BookStep) => ({ ...(kb ? { kb } : {}), ...(pr ? { pr } : {}) });

const bookQueries = (db: Database, userId: number, band: number) => {
  const inBook = like(messages.go, `/band${band}/%`);
  const ofTeam = and(eq(messages.userId, userId), sql`${messages.sender} <> 'student'`);
  const aboutBook = db
    .select({ id: messages.id })
    .from(messages)
    .where(and(eq(messages.userId, userId), inBook));
  return [
    db
      .select({ n: sql<number>`COUNT(*)` })
      .from(messages)
      .where(and(ofTeam, eq(messages.seen, 0), or(inBook, inArray(messages.re, aboutBook)))),
    db.selectDistinct({ go: messages.go }).from(messages).where(and(ofTeam, inBook)).limit(60),
  ] as const;
};

/** The student's day inside a book: its steps there, what earlier days left open, which chapters are for later days. */
async function dayInBook(
  c: Context<StudentApi>,
  visit: Visit,
  rows: EvidenceRows,
  { band, language, unread, places }: { band: number; language: Language; unread: number; places: (string | null)[] },
) {
  const assets = c.env.ASSETS;
  const owner = planOwner(visit);
  if (!owner) return { ok: true, day: null };
  const evidence = await evidenceFor(assets, visit, owner.package, rows);
  const position = await planPosition(assets, owner, evidence, language);
  const volume = position && (await loadVolume(assets, position.v, language));
  if (!position || !volume) return { ok: true, day: null };

  const isGuided = /^[abc]\d-\d/.test(position.v) && position.pos > 0;
  const books = isGuided ? daysOfBooks(volume) : new Map<number, BookDays>();
  const book = books.get(band);
  const level = (bookOf(band) ?? PUBLISHER_BOOKS[band])?.level ?? "";
  // the names of the levels are in the order of the alphabet
  const isLater = isGuided && level > position.lv;
  const handedIn = evidence.homework.filter(({ src }) => src === "book");
  const free = [
    ...evidence.tasks.map(({ go }) => go),
    ...places,
    ...handedIn.map(({ ref }) => bookPageOf(parseJson(ref))),
  ];
  return {
    ok: true,
    day: stepsForBook(position, new URL(c.req.url).origin),
    left: band
      ? (position.open ?? []).filter((step) => String(step.u ?? "").includes(`/band${band}/`)).map(leftStep)
      : [],
    gate: isGuided,
    later: isLater ? level : "",
    ch: book?.ch ?? null,
    pg: book?.pg ?? null,
    /** Pages somebody of the team pointed to are open whatever the day is. */
    free: free.filter((place) => place && band && place.startsWith(`/band${band}/`)),
    hand: handedIn.map(handInOf).filter(({ b }) => b === band),
    un: unread,
    tr: Boolean(visit.student.trainerId || (owner.sessionsTotal ?? 0) > 0),
    ...(isGuided &&
      !band && { books: Object.fromEntries([...books].map(([one, { first, last }]) => [one, [first, last]])) }),
  };
}

function stepsForBook({ v, lv, n, N, pos, reach, day: shown, fin }: PlanPosition, origin: string) {
  const steps = shown.tasks.map((step) => {
    const inApp = step.go ? `${origin}/app/#${step.go.map(encodeURIComponent).join("/")}` : "";
    return {
      i: step.i,
      k: step.k,
      t: step.t,
      s: step.s,
      ok: step.ok,
      o: Boolean(step.o),
      p: Boolean(step.p),
      man: step.man,
      ...pagesOf(step),
      u: step.u ? withoutHost(step.u) : inApp,
    };
  });
  return { v, lv, n, N, pos, reach, title: shown.title, fin: Boolean(fin), steps };
}

/** A step of an earlier day that is still open: the book treats it like a step of today. */
const leftStep = (step: BookStep & { n: number }) => ({
  ...{ i: -1, d: step.n, k: step.k, t: step.t, s: "" },
  ...{ ok: false, o: false, p: false, man: false },
  ...pagesOf(step),
  u: withoutHost(step.u ?? ""),
});

function handInOf({ ref, id, status, grade, created }: HomeworkEvidence) {
  const place = parseJson<unknown[]>(ref) ?? [];
  return { b: toInteger(place[1]), r: place[2], id, st: status, g: grade, at: created };
}

async function bookVisit(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const band = toInteger(c.req.query("band"));
  const queries = [...bookQueries(db, session.userId, band), ...evidenceQueries(db, session.userId)] as const;
  const visit = await studentVisit(c, { queries });
  const [[unread], places, ...evidence] = visit.rows;
  const language = shownLanguage(c, visit.student);
  const about = { band, language, unread: band ? (unread?.n ?? 0) : 0, places: places.map(({ go }) => go) };
  return dayInBook(c, visit, evidence, about);
}

export const dayOfBook = async (c: Context<StudentApi>) => json(await bookVisit(c));

const MAX_TICK_BODY = 500;
const TICKS_PER_DAY = 400;
const tickSchema = z.object({ v: text(14), n: integer(), i: integer() });
/** Lessons, chapters and pages count by their own work only. */
const COUNTED_BY_WORK = new Set(["book", "kb", "sess"]);

/** Ticks a step without an exercise from inside a book. */
export async function tickInBook(c: Context<StudentApi>) {
  const { db } = c.var;
  const body = await bodyOf(c, MAX_TICK_BODY, tickSchema);
  const visit = await studentVisit(c, { queries: [] });
  const { student, subscription } = visit;
  if (await isLimited(db, `bkd:${student.id}`, TICKS_PER_DAY, DAY_SECONDS)) {
    return failure(TOO_MANY[languageOf(c)], 429);
  }
  const isPreview = student.role === "preview";
  const owner = subscription && isPreview ? { ...subscription, package: "komplett" } : subscription;
  const isOwn = owner && volumesOf(owner).includes(body.v);
  const chosen = isOwn ? (await loadVolume(c.env.ASSETS, body.v, "ar"))?.d[body.n - 1] : undefined;
  const step = chosen?.tasks[body.i];
  if (!chosen || !step || ((step.p || COUNTED_BY_WORK.has(step.k)) && !isPreview)) return json({ ok: false }, 400);
  await tick(db, student.id, `${body.v}/${stepKey(chosen, body.i)}`);
  return json(await bookVisit(c));
}

/** Sets one tick without reading and writing back the whole progress. */
function tick(db: Database, userId: number, key: string) {
  const { data, updated } = learnProgress;
  const plan = sql`json(COALESCE(json_extract(${data}, '$.plan'), '{}'))`;
  return db
    .insert(learnProgress)
    .values({ userId, data: JSON.stringify({ plan: { [key]: 1 } }), summary: "{}", updated: Date.now() })
    .onConflictDoUpdate({
      target: learnProgress.userId,
      set: {
        data: sql`json_set(json_set(${data}, '$.plan', ${plan}), ${`$.plan."${key}"`}, 1)`,
        updated: sql`MAX(excluded.updated, ${updated} + 1)`,
      },
    });
}
