import { and, asc, desc, eq, gt, gte, inArray, isNull, ne, or } from "drizzle-orm";
import type { Context } from "hono";
import { assignmentsOf } from "../course/assignments";
import { type CourseIndex, courseIndex } from "../course/lessons";
import type { Database, RowsOf } from "../db/client";
import {
  assignments,
  bookings,
  courseTries,
  messages,
  sessionLog,
  slots,
  studentWork,
  submissions,
  users,
  workNotes,
} from "../db/schema";
import { shownReview } from "../marking/review";
import type { Evidence } from "../plan/evidence";
import type { PlanPosition } from "../plan/position";
import { loadVolume } from "../plan/volumes";
import { cairoDay } from "../shared/cairo";
import { failure, json } from "../shared/http";
import { subscriptionQuery } from "../shared/subscription";
import { ago, parseJson, timestamp, toInteger } from "../shared/values";
import type { AdminApi } from "./staff";
import { planOfStudent, planQueries } from "./student-plan";
import { notYours, studentsOf } from "./students";
import { adviceFor, praiseFor, SKILLS, sessionPlan } from "./week-advice";

/** The last seven days of a student: what went well, mistakes, questions, targets, and a plan for the next session. */
const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
const DAYS = 7;
const OPEN_QUESTION_DAYS = 60;
const MOST_MISTAKES = 10;
const USUAL_MINUTES = 45;

const weekQueries = (db: Database, id: number, from: string) =>
  [
    db
      .select({
        ...{ k: courseTries.k, item: courseTries.item, created: courseTries.created, score: courseTries.score },
      })
      .from(courseTries)
      .where(and(eq(courseTries.userId, id), gte(courseTries.created, from)))
      .orderBy(desc(courseTries.id))
      .limit(400),
    db
      .select()
      .from(studentWork)
      .where(and(eq(studentWork.userId, id), gte(studentWork.at, from)))
      .orderBy(desc(studentWork.id))
      .limit(60),
    db
      .select({
        ...{ id: submissions.id, created: submissions.created, grade: submissions.grade, status: submissions.status },
        ...{ ai: submissions.ai, text: submissions.text, title: assignments.title },
      })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(and(eq(submissions.userId, id), gte(submissions.created, from)))
      .orderBy(desc(submissions.id))
      .limit(60),
    db
      .select({ quote: workNotes.quote, fix: workNotes.fix, body: workNotes.body })
      .from(workNotes)
      .where(and(eq(workNotes.userId, id), gte(workNotes.created, from), ne(workNotes.fix, "")))
      .orderBy(desc(workNotes.id))
      .limit(12),
    db
      .select()
      .from(messages)
      .where(
        and(
          ...[eq(messages.userId, id), eq(messages.sender, "student")],
          or(
            gte(messages.created, from),
            and(
              inArray(messages.topic, ["hw", "book", "tech"]),
              isNull(messages.solved),
              gte(messages.created, ago(OPEN_QUESTION_DAYS * DAY_MS)),
            ),
          ),
        ),
      )
      .orderBy(desc(messages.id))
      .limit(20),
    db
      .select({ at: sessionLog.at, n: sessionLog.n, note: sessionLog.note, by_name: sessionLog.byName })
      .from(sessionLog)
      .where(eq(sessionLog.userId, id))
      .orderBy(desc(sessionLog.id))
      .limit(1),
    db
      .select({ id: slots.id, starts_at: slots.startsAt, minutes: slots.minutes, title: slots.title })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .where(
        and(
          ...[eq(bookings.userId, id), eq(bookings.status, "booked"), eq(slots.kind, "session")],
          gt(slots.startsAt, ago(HOUR_MS)),
        ),
      )
      .orderBy(asc(slots.startsAt))
      .limit(1),
  ] as const;
type WeekRows = RowsOf<ReturnType<typeof weekQueries>>;
type Try = WeekRows[0][number];
type Work = WeekRows[1][number];
type HandIn = WeekRows[2][number];

/** The titles of all lessons, by their id. */
function titlesOf({ grammar, reading, listening, fun, speaking, writing, exams }: CourseIndex) {
  type Titled = { id: string; title?: string; t?: string | number; de?: string };
  const lists: (readonly Titled[] | undefined)[] = [
    ...[grammar?.topics, reading?.texts, listening?.items, fun?.items, speaking?.units, writing?.tasks],
    ...Object.values(exams?.tests ?? {}),
  ];
  const entries = lists.flatMap((list) => list ?? []);
  const titleOf = ({ title, t, de }: Titled) =>
    String(title || (typeof t === "string" ? t : "") || (de ?? "")).slice(0, 90);
  return new Map(entries.map((entry) => [entry.id, titleOf(entry)]));
}

export interface Lesson {
  k: string;
  id: string;
  t: string;
  best: number;
  n: number;
  first: number;
}
/** The lessons of the week: the best try is the result, the first one shows what was hard. */
function lessonsOf(tries: Try[], work: Work[], titles: Map<string, string>): Lesson[] {
  const lessons = new Map<string, Lesson>();
  const titleOf = (id: string) => titles.get(id) || id;
  const add = (k: string, id: string, score: number, isLater: boolean) => {
    const place = `${k}/${id}`;
    const known = lessons.get(place);
    if (!known) return lessons.set(place, { k, id, t: titleOf(id), best: Math.max(0, score), n: 1, first: score });
    known.best = Math.max(known.best, score);
    known.n++;
    if (!isLater) known.first = score;
  };
  // the newest try comes first in the list, so the last one counted is the first one made
  for (const { k, item, score } of tries) if (k !== "exam") add(k, item, score, false);
  // a lesson solved outside the order of the course has no try, but its answers are there
  const tried = new Set(lessons.keys());
  for (const { k, item, score } of work.toReversed()) {
    if (score !== null && k !== "exam" && item !== null && !tried.has(`${k}/${item}`)) add(k, item, score, true);
  }
  return [...lessons.values()];
}

export interface Mistake {
  bad: string;
  good: string;
  why: string;
}
/** Corrections of the trainer and of the assistant, each one once. */
function mistakesOf(notes: WeekRows[3], handIns: HandIn[]): Mistake[] {
  const mistakes = new Map<string, Mistake>();
  const add = (wrong: unknown, right: unknown, why: unknown) => {
    const bad = String(wrong || "").trim();
    const good = String(right || "").trim();
    if (!bad || !good || bad === good || mistakes.has(bad + good) || mistakes.size >= MOST_MISTAKES) return;
    mistakes.set(bad + good, {
      bad: bad.slice(0, 200),
      good: good.slice(0, 200),
      why: String(why || "").slice(0, 240),
    });
  };
  for (const { quote, fix, body } of notes) add(quote, fix, body);
  for (const { ai, text } of handIns) {
    const review = shownReview(ai, { text: text ?? "", language: "ar", model: null });
    const corrections = [review?.writing, review?.speaking].flatMap(
      (part) => (part?.corrections ?? []) as { original?: unknown; corrected?: unknown; explanation?: unknown }[],
    );
    for (const { original, corrected, explanation } of corrections.slice(0, 4)) add(original, corrected, explanation);
  }
  return [...mistakes.values()];
}

/** Questions answered wrong: [question, answer, right?, right answer]. */
const wrongAnswers = (work: Work[], titles: Map<string, string>) =>
  work
    .flatMap(({ id, item, data }) => {
      const rows = parseJson<{ q?: unknown }>(data)?.q;
      const wrong = (Array.isArray(rows) ? rows : []).filter((row) => Array.isArray(row) && row[2] === 0);
      return wrong.map(([question, answer, , right]) => ({
        q: String(question || "").slice(0, 200),
        a: String(answer || "—").slice(0, 120),
        good: String(right || "").slice(0, 160),
        t: titles.get(item ?? "") || item,
        work: id,
      }));
    })
    .slice(0, MOST_MISTAKES);

const homeworkOf = (handIns: HandIn[]) =>
  [...new Map(handIns.toReversed().map((row) => [row.title, row])).values()]
    .sort((one, other) => other.id - one.id)
    .map(({ id, title, grade, status }) => ({ id, t: title, grade, status }));

/** Required homework of the weeks up to now that was not handed in. */
async function missingHomework(
  { env, var: { db } }: Context<AdminApi>,
  evidence: Evidence,
  position: PlanPosition | null,
) {
  if (!position?.lv) return [];
  const handed = new Set(evidence.homework.map(({ asg }) => asg));
  const week = position.day.w;
  return (await assignmentsOf(db, env.ASSETS, position.lv))
    .filter(({ id, required, src, week: due }) => required && src !== "hire" && (due ?? 0) <= week && !handed.has(id))
    .map(({ title, week: due }) => ({ t: title, w: due }))
    .slice(0, 12);
}

/** When exercises of the interactive books were solved this week. */
const bookExercisesOf = ({ books }: Evidence, from: string): number[] =>
  [...books.values()]
    .flatMap(({ exercises }) => Object.values(exercises))
    .flatMap((exercise) => (exercise?.max && Number(exercise.at) >= Date.parse(from) ? [Number(exercise.at)] : []));

export async function weekOfStudent(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { ASSETS } = c.env;
  const id = toInteger(c.req.query("user") ?? 0);
  const from = ago(DAYS * DAY_MS);
  const [[student], [subscription], ...rest] = await db.batch([
    db
      .select()
      .from(users)
      .where(and(eq(users.id, id), studentsOf(member))),
    subscriptionQuery(db, id),
    ...weekQueries(db, id, from),
    ...planQueries(db, id),
  ]);
  if (!student) return notYours();
  if (!subscription) return failure("الطالب ملوش اشتراك شغّال", 400);
  const [tries, work, handIns, notes, asked, [last], [nextSession], ...planRows] = rest;
  const { evidence, position } = await planOfStudent(ASSETS, { id, subscription }, planRows);
  const titles = titlesOf(await courseIndex(ASSETS));

  const lessons = lessonsOf(tries, work, titles);
  const skills = [...Map.groupBy(lessons, ({ k }) => k)]
    .map(([k, some]) => {
      const total = some.reduce((sum, { first }) => sum + first, 0);
      return { k, name: SKILLS[k]?.name ?? k, n: some.length, avg: Math.round(total / some.length) };
    })
    .sort((one, other) => one.avg - other.avg);
  const solved = bookExercisesOf(evidence, from);
  const moments = [
    ...[...tries, ...handIns].map(({ created }) => created),
    ...work.map(({ at }) => at),
    ...solved.map((at) => new Date(at).toISOString()),
  ];
  const days = new Set(moments.map(cairoDay)).size;
  const homework = homeworkOf(handIns);
  const todo = await missingHomework(c, evidence, position);
  const questions = asked.map(({ id: message, created, body, q, go, topic, solved: at }) => ({
    ...{ id: message, at: created, body: (body ?? "").slice(0, 300) || "🎙️ رسالة صوتية" },
    ...{ q, go, topic, solved: Boolean(at) },
  }));
  const open = position?.open ?? [];
  const openCount = position?.openN ?? 0;
  const late = position ? position.due - position.all : 0;

  const planDays = position ? ((await loadVolume(ASSETS, position.v, "ar"))?.d ?? []) : [];
  const day = position ? position.pos || position.N : 0;
  const next = planDays
    .filter(({ n }) => n >= day && n < day + DAYS)
    .map(({ n, title, tasks }) => ({
      ...{ n, t: title },
      min: tasks.filter((step) => !step.o).reduce((sum, { m }) => sum + (Number(m) || 0), 0),
    }));
  const live = planDays.find((one) => one.live && one.n >= day - 1) ?? planDays.findLast((one) => one.live);
  const minutes = nextSession?.minutes || USUAL_MINUTES;
  const mistakes = mistakesOf(notes, handIns);
  const wrong = wrongAnswers(work, titles);
  const weak = skills.filter(({ avg }) => avg < 80).slice(0, 2);
  return json({
    ...{ ok: true, user: { id, name: student.name }, from, at: timestamp() },
    lv: position ? position.lv : subscription.currentLevel,
    day: position && { n: day, N: position.N, v: position.v, late, openN: openCount },
    days,
    done: { les: lessons.length, hw: homework.length, ex: solved.length, tries: tries.length },
    ...{ skills, err: mistakes, wrong, hw: homework, todo, next, minutes, ask: questions },
    good: praiseFor({ days, lessons, homework }),
    open: open.slice(0, 8).map(({ n, t, lv }) => ({ n, t, lv })),
    advice: adviceFor({ weak, days, late, open: open[0], openCount: openCount || open.length }),
    last: last ?? null,
    session: nextSession ?? null,
    steps: sessionPlan({ minutes, live, homework, todo, mistakes, wrong, weak, questions, next }),
  });
}
