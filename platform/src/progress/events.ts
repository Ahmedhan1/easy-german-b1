import { and, desc, eq, gt, gte } from "drizzle-orm";
import type { Database, RowsOf } from "../db/client";
import {
  activity,
  assignments,
  bookings,
  bookProgress,
  certificates,
  courseTries,
  exams,
  messages,
  slots,
  submissions,
} from "../db/schema";
import { licenceOfUser } from "../shared/book-licence";
import { parseJson } from "../shared/values";
import { bookOf, PUBLISHER_BOOKS } from "../shop/books";

/** Something a student did; the names of the fields are short because hundreds go to the page of the team. */
export interface StudentEvent {
  at: string;
  /** what it was: a part of the progress, or hw, sess, exam, msg, cert, book */
  k: string;
  id?: string;
  lv?: string;
  score?: number | null;
  st?: string | null;
  late?: number | null;
  min?: number | null;
  band?: number;
  /** the name of the book */
  nm?: string;
  /** how many exercises or answers */
  n?: number;
}

const HOUR_MS = 3_600_000;
const CAIRO_MS = 3 * HOUR_MS;
/** Smaller numbers in the saved progress of a book are no moments. */
const FIRST_MOMENT = 1e12;
/** From here on the course books of other publishers. */
const LAST_OWN_BOOK = 100;

const handedInQuery = (db: Database, userId: number, from: string) =>
  db
    .select({
      created: submissions.created,
      status: submissions.status,
      grade: submissions.grade,
      late: submissions.late,
      title: assignments.title,
      assignmentId: submissions.assignmentId,
    })
    .from(submissions)
    .leftJoin(assignments, eq(assignments.id, submissions.assignmentId))
    .where(and(eq(submissions.userId, userId), gte(submissions.created, from)))
    .orderBy(desc(submissions.id))
    .limit(300);
const booksQuery = (db: Database, userId: number) =>
  db
    .select({ band: bookProgress.band, data: bookProgress.data, updated: bookProgress.updated })
    .from(bookProgress)
    .where(and(eq(bookProgress.licKey, licenceOfUser(userId)), gt(bookProgress.band, 0)));

/** Homework and work in the books: the study that the progress of the app does not know of. */
export const workQueries = (db: Database, userId: number, from: string) =>
  [handedInQuery(db, userId, from), booksQuery(db, userId)] as const;

/** Everything a student did since `from`. */
export const eventQueries = (db: Database, userId: number, from: string) =>
  [
    ...workQueries(db, userId, from),
    db
      .select({
        level: courseTries.level,
        k: courseTries.k,
        item: courseTries.item,
        created: courseTries.created,
        score: courseTries.score,
      })
      .from(courseTries)
      .where(and(eq(courseTries.userId, userId), gte(courseTries.created, from)))
      .orderBy(desc(courseTries.id))
      .limit(1500),
    db
      .select({ at: activity.at, items: activity.items })
      .from(activity)
      .where(and(eq(activity.userId, userId), gte(activity.at, from)))
      .orderBy(desc(activity.id))
      .limit(1500),
    db
      .select({
        startsAt: slots.startsAt,
        title: slots.title,
        minutes: slots.minutes,
        attended: bookings.attended,
        status: bookings.status,
      })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .where(and(eq(bookings.userId, userId), gte(slots.startsAt, from)))
      .orderBy(desc(slots.startsAt))
      .limit(100),
    db
      .select({ created: exams.created, level: exams.level, score: exams.score, passed: exams.passed })
      .from(exams)
      .where(and(eq(exams.userId, userId), gte(exams.created, from)))
      .orderBy(desc(exams.id))
      .limit(50),
    db
      .select({ created: messages.created })
      .from(messages)
      .where(and(eq(messages.userId, userId), gte(messages.created, from), eq(messages.sender, "student")))
      .orderBy(desc(messages.id))
      .limit(200),
    db
      .select({ issued: certificates.issued, level: certificates.level, type: certificates.type })
      .from(certificates)
      .where(and(eq(certificates.userId, userId), gte(certificates.issued, from)))
      .orderBy(desc(certificates.issued))
      .limit(20),
  ] as const;

type WorkRows = RowsOf<ReturnType<typeof workQueries>>;
type BookRow = WorkRows[1][number];

const nameOfBook = (band: number) => {
  const own = bookOf(band);
  return own ? `${own.code} ${own.title}` : PUBLISHER_BOOKS[band]?.title;
};
const moment = (time: number) => new Date(time).toISOString();

interface SavedBook {
  opened?: Record<string, unknown>;
  done?: Record<string, unknown>;
  ex?: Record<string, { at?: unknown; got?: number; max?: number } | null>;
  kb?: { at?: { p?: unknown }; a?: Record<string, unknown>; d?: Record<string, unknown> };
}

/** Exercises count as soon as they are solved, not only with the whole chapter: one line for a chapter and a day. */
function exercisesIn({ ex }: SavedBook, from: number) {
  const days = new Map<string, { chapter: string; at: number; n: number; got: number; max: number }>();
  for (const [key, exercise] of Object.entries(ex ?? {})) {
    const at = Number(exercise?.at);
    if (!(at > FIRST_MOMENT) || at < from || !exercise?.max) continue;
    const [chapter = ""] = key.split(":");
    const name = chapter + moment(at + CAIRO_MS).slice(0, 10);
    const day = days.get(name) ?? { chapter, at: 0, n: 0, got: 0, max: 0 };
    day.at = Math.max(day.at, at);
    day.n++;
    day.got += exercise.got || 0;
    day.max += exercise.max;
    days.set(name, day);
  }
  return [...days.values()];
}

function eventsInBook({ band, data, updated }: BookRow, from: number): StudentEvent[] {
  const saved = parseJson<SavedBook>(data) ?? {};
  const book = { k: "book", band, nm: nameOfBook(band) };
  // the books keep the moment in which a chapter was opened and finished
  const chapters = (["opened", "done"] as const).flatMap((st) =>
    Object.entries(saved[st] ?? {})
      .map(([id, time]) => ({ id, time: Number(time) }))
      .filter(({ time }) => time > FIRST_MOMENT && time >= from)
      .map(({ id, time }) => ({ ...book, at: moment(time), id, st })),
  );
  const exercises = exercisesIn(saved, from).map(({ chapter, at, n, got, max }) => {
    return { ...book, at: moment(at), id: chapter, st: "ex", n, score: Math.round((got / max) * 100) };
  });
  const { at, a: answers = {}, d: pages = {} } = saved.kb ?? {};
  const wasRead = at || Object.keys(answers).length || Object.keys(pages).length;
  if (!(band > LAST_OWN_BOOK && wasRead && updated >= from)) return [...chapters, ...exercises];
  const n = Object.values(answers).filter((answer) => String(answer || "").trim()).length;
  return [...chapters, ...exercises, { ...book, at: moment(updated), id: String(at?.p || ""), st: "page", n }];
}

export const workEvents = ([handedIn, books]: WorkRows, from: string): StudentEvent[] => [
  ...handedIn.map(({ created, title, grade, late, status }) => {
    return { at: created, k: "hw", id: title || "", score: grade, late, st: status };
  }),
  ...books.flatMap((book) => eventsInBook(book, Date.parse(from))),
];

type EventRows = RowsOf<ReturnType<typeof eventQueries>>;

/** The saved changes of the progress, without those that a try of the same exercise already shows. */
function changesWithoutTry(tries: EventRows[2], changes: EventRows[3]): StudentEvent[] {
  const triedAt = new Map<string, number[]>();
  for (const { k, item, created } of tries) {
    const name = `${k}|${item}`;
    triedAt.set(name, [...(triedAt.get(name) ?? []), Date.parse(created)]);
  }
  return changes.flatMap(({ at, items }) => {
    const time = Date.parse(at);
    const isTry = (k: string, id: string) =>
      triedAt.get(`${k}|${id}`)?.some((tried) => Math.abs(tried - time) < HOUR_MS);
    const saved = parseJson<[string, string, number | null][]>(items) ?? [];
    return saved.filter(([k, id]) => !isTry(k, id)).map(([k, id, score]) => ({ at, k, id, score }));
  });
}

function statusOfSession({ startsAt, attended, status }: EventRows[4][number]) {
  if (status !== "booked") return status;
  if (attended) return "attended";
  return Date.parse(startsAt) < Date.now() ? "missed" : "booked";
}

/** What a student did, newest first. */
export function eventsOf(rows: EventRows, from: string): StudentEvent[] {
  const [handedIn, books, tries, changes, sessions, examRows, questions, awards] = rows;
  const events: StudentEvent[] = [
    ...tries.map(({ created, k, level, item, score }) => ({ at: created, k, lv: level, id: item, score })),
    ...changesWithoutTry(tries, changes),
    ...sessions.map((session) => {
      const { startsAt, title, minutes } = session;
      return { at: startsAt, k: "sess", id: title || "", min: minutes, st: statusOfSession(session) };
    }),
    ...examRows.map(({ created, level, score, passed }) => {
      return { at: created, k: "exam", lv: level, id: `Prüfung ${level}`, score, st: passed ? "passed" : "failed" };
    }),
    ...questions.map(({ created }) => ({ at: created, k: "msg", id: "" })),
    ...awards.map(({ issued, level, type }) => ({ at: issued, k: "cert", id: level || "", st: type })),
    ...workEvents([handedIn, books], from),
  ];
  return events.sort((one, other) => (one.at < other.at ? 1 : -1));
}
/** The days on which a student handed in homework or worked in a book, and how much. */
export function daysOfWork(events: StudentEvent[]) {
  const days = new Map<string, number>();
  for (const { at, st, n } of events) {
    const day = at.slice(0, 10);
    days.set(day, (days.get(day) ?? 0) + (st === "ex" ? (n ?? 0) : 1));
  }
  return days;
}
