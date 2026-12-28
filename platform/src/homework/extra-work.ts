import { and, desc, eq, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { entitlementsOf, lateWorkQuery } from "../access/entitlements";
import { requireSubscription, studentVisit, subscriptionInUse } from "../access/visit";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { refuse } from "../api/refuse";
import type { Database } from "../db/client";
import { assignments, bookings, learnProgress, slots, submissions } from "../db/schema";
import { finishedUnits, type Progress } from "../progress/merge";
import { integer, text } from "../shared/fields";
import { cleanText, failure, json } from "../shared/http";
import { isLevel, type Level } from "../shared/levels";
import { countUse } from "../shared/rate-limit";
import { currentLevelOf } from "../shared/subscription";
import { NOTHING_TO_SEND, TOO_MANY } from "../shared/texts";
import { clamp, parseJson, timestamp } from "../shared/values";
import { bookOf, PUBLISHER_BOOKS } from "../shop/books";
import { isRecordingOf, recordingKey } from "./recordings";

/**
 * Work for the trainers from outside the homework list: recordings and chapters from the books, and the units of Train to
 * Hire. Each belongs to a hidden homework (`active` 0), so it stands in the trainers' queue but in no list of open tasks.
 */
const DAY_SECONDS = 86_400;

type HiddenHomework = Pick<typeof assignments.$inferInsert, "level" | "title" | "task" | "kind" | "skill"> & {
  src: string;
  sort: number;
  ref: string | null;
  required: 0 | 1;
};
interface Work {
  userId: number;
  text: string;
  audioKey: string | null;
}

/** Stores the work, and its hidden homework when it is the first of its kind. */
async function store(db: Database, homework: HiddenHomework, { userId, text: written, audioKey }: Work) {
  const { level, src, ref, sort, title, task, kind, skill, required } = homework;
  const place = sql`level = ${level} AND src = ${src} AND ref IS ${ref}`;
  const [, [row]] = await db.batch([
    // the columns stand in the order of the table: due_days 0, active 0, no week, no model
    db.insert(assignments).select(sql`
      SELECT NULL, ${level}, ${sort}, ${title}, ${task}, ${kind}, 0, 0, NULL, ${skill}, NULL, ${ref}, ${required}, ${src}
      WHERE NOT EXISTS (SELECT 1 FROM ${assignments} WHERE ${place})`),
    db
      .insert(submissions)
      .values({
        ...{ userId, created: timestamp(), text: written, audioKey, late: 0, status: "submitted" },
        assignmentId: sql`(SELECT MIN(id) FROM ${assignments} WHERE ${place})`,
      })
      .returning({ id: submissions.id }),
  ]);
  return json({ ok: true, id: row?.id });
}

const usedToday = (db: Database, name: string) => countUse(db, name, DAY_SECONDS);
const tooMany = (c: Context<StudentApi>) => failure(TOO_MANY[languageOf(c)], 429);

/** The student's own recording that was not handed in yet; anything else ends the request. */
async function newRecording(c: Context<StudentApi>, key: string): Promise<string> {
  if (!key) return refuse("audio", 400);
  const { db, session } = c.var;
  const [recording, [known]] = await Promise.all([
    c.env.UPLOADS.head(key),
    db.select({ id: submissions.id }).from(submissions).where(eq(submissions.audioKey, key)).limit(1),
  ]);
  if (!isRecordingOf(recording, session.userId)) return refuse("audio", 403);
  return known ? refuse("duplicate", 409) : key;
}

const RECORDINGS_SHOWN = 30;
/** What the student said along with the videos of the books. */
export async function shadowing(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { rows, ...visit } = await studentVisit(c, {
    queries: [
      db
        .select({
          ...{ id: submissions.id, created: submissions.created, text: submissions.text, status: submissions.status },
          ...{ grade: submissions.grade, feedback: submissions.feedback, reviewed: submissions.reviewed },
        })
        .from(submissions)
        .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
        .where(and(eq(submissions.userId, session.userId), eq(assignments.src, "shadow")))
        .orderBy(desc(submissions.id))
        .limit(RECORDINGS_SHOWN),
    ],
  });
  requireSubscription(visit);
  return json({ ok: true, items: rows[0] });
}

const LAST_OWN_BOOK = 99;
const shadowSchema = z.object({
  audio_key: recordingKey,
  /** The number of the book, its name, and the place in it. */
  band: integer(),
  book: text(20),
  chapter: text(120),
  video: text(160),
  range: text(30),
});

export async function sendShadowing(c: Context<StudentApi>) {
  const body = await bodyOf(c, 4000, shadowSchema);
  const { db, session } = c.var;
  const { rows, ...visit } = await studentVisit(c, { queries: [usedToday(db, `shd:${session.userId}`)] });
  const subscription = subscriptionInUse(c, visit);
  if (visit.student.role === "preview") return failure("preview", 403);
  if ((rows[0][0]?.uses ?? 0) > 200) return tooMany(c);
  const audioKey = await newRecording(c, body.audio_key);
  const band = clamp(body.band, 0, LAST_OWN_BOOK);
  const places = [
    band && `Buch ${body.book} (Band ${band})`,
    body.chapter,
    body.video && `Video: ${body.video}`,
    body.range && `Stelle: ${body.range}`,
  ];
  const homework: HiddenHomework = {
    level: currentLevelOf(subscription) ?? "",
    title: "Shadowing aus den Büchern",
    task: "Shadowing mit den Videos der interaktiven Bücher: Aufnahme anhören, Aussprache, Rhythmus und Betonung bewerten und kurz Feedback geben.",
    ...{ kind: "audio", skill: "sprechen", src: "shadow", sort: 999, ref: null, required: 0 },
  };
  const place = places.filter(Boolean).join(" · ").slice(0, 600);
  return store(db, homework, { userId: session.userId, text: place, audioKey });
}

const bookName = (band: number): { level: Level; name: string } | null => {
  const own = bookOf(band);
  if (own && isLevel(own.level)) return { level: own.level, name: `${own.code} ${own.title}` };
  const bought = PUBLISHER_BOOKS[band];
  return bought ? { level: bought.level, name: bought.title } : null;
};

const PREVIEW_ONLY = "وضع المعاينة: زر التسليم يعمل عند الطالب ويصل لمدرّبه. من هنا لا يُرسل شيء.";
const bookWorkSchema = z.object({
  band: integer(),
  /** A chapter of our own books, or the pages of a unit in a course book. */
  k: integer(),
  from: integer(),
  to: integer(),
  unit: text(200).transform((value) => (/^[A-Z0-9-]{3,20}$/i.test(value) ? value : "")),
  /** The pages as the reader shows them. */
  label: text(20).transform((value) => value.replace(/[^\d–-]/g, "")),
  text: text(30_000),
  lang: text(2),
});

/** A chapter or some pages of a book, handed in from the book. A new version replaces the old one. */
export async function sendBookWork(c: Context<StudentApi>) {
  const body = await bodyOf(c, 90_000, bookWorkSchema);
  const { db, session } = c.var;
  const { rows, ...visit } = await studentVisit(c, { queries: [usedToday(db, `bkw:${session.userId}`)] });
  subscriptionInUse(c, visit);
  if (visit.student.role === "preview") return json({ ok: false, preview: true, error: PREVIEW_ONLY });
  if ((rows[0][0]?.uses ?? 0) > 60) return tooMany(c);
  const { band, k: chapter, from, to, unit, text: written } = body;
  const book = bookName(band);
  const hasPages = unit !== "" && from > 0 && to >= from;
  if (!book || !visit.access.levels.includes(book.level) || !(chapter || hasPages)) return json({ ok: false }, 400);
  if (written.length < 2) return failure(NOTHING_TO_SEND[languageOf(c, body.lang)], 400);
  const pages = `${from}-${to}`;
  const ref = chapter ? ["book", String(band), `k${chapter}`] : ["book", String(band), pages, unit];
  const homework: HiddenHomework = {
    level: book.level,
    title: `${book.name} · ${chapter ? `Kapitel ${chapter}` : `Seite ${body.label || pages}`}`,
    task: "Aufgaben im interaktiven Buch: Antworten und Notizen ansehen, Fehler kommentieren und kurz Feedback geben.",
    ...{ kind: "text", skill: "schreiben", src: "book", sort: 998, ref: JSON.stringify(ref), required: 0 },
  };
  return store(db, homework, { userId: session.userId, text: written, audioKey: null });
}

/** Train to Hire: 24 units, 8 for each level, with a text and a voice message each. */
const HIRE_LEVELS = ["b1", "b2", "c1"];
const UNITS_PER_LEVEL = 8;
const UNITS = HIRE_LEVELS.flatMap((level) =>
  Array.from({ length: UNITS_PER_LEVEL }, (_, index) => `${level}-${String(index + 1).padStart(2, "0")}`),
);
const PARTS = {
  w: {
    ...{ name: "Schreiben", kind: "text", skill: "schreiben" },
    task: "Schreibaufgabe der Einheit (Aufgabe und Musterlösung: Trainerhandbuch / App → Train to Hire). Bitte korrigieren und kurz Feedback geben.",
  },
  s: {
    ...{ name: "Sprachnachricht", kind: "audio", skill: "sprechen" },
    task: "Sprachnachricht der Einheit (Aufgabe: Trainerhandbuch / App → Train to Hire). Aussprache, Struktur, Wortschatz und Freundlichkeit bewerten.",
  },
};

const hireVisit = async (c: Context<StudentApi>, canStart: "now" | "later") => {
  const { db, session } = c.var;
  const { userId } = session;
  const queries = [
    lateWorkQuery(db, userId),
    db
      .select({
        ...{ ref: assignments.ref, id: submissions.id, created: submissions.created, status: submissions.status },
        ...{ grade: submissions.grade, feedback: submissions.feedback },
      })
      .from(submissions)
      .innerJoin(assignments, eq(assignments.id, submissions.assignmentId))
      .where(and(eq(submissions.userId, userId), eq(assignments.src, "hire")))
      .orderBy(submissions.id),
    db.select({ data: learnProgress.data }).from(learnProgress).where(eq(learnProgress.userId, userId)),
    db
      .select({ n: sql<number>`COUNT(*)`.as("n") })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .where(and(eq(bookings.userId, userId), eq(slots.level, "HIRE"), eq(bookings.status, "booked"))),
  ] as const;
  const { rows, ...visit } = await studentVisit(c, { queries });
  if (canStart === "now") subscriptionInUse(c, visit);
  else requireSubscription(visit);
  const { access, subscription, setting, student } = visit;
  const account = { access, subscription, setting, isActive: student.status === "active" };
  const [worked, handedIn, [progress], [booked]] = rows;
  if (!access.all && !entitlementsOf(account, worked).sec.includes("hire")) return refuse("plan", 403);
  return { student, handedIn, progress: parseJson<Progress>(progress?.data) ?? {}, booked: booked?.n ?? 0 };
};

/** The units handed in, those that are ready, and what the next live session still needs. */
export async function hireWork(c: Context<StudentApi>) {
  const { handedIn, progress, booked } = await hireVisit(c, "later");
  const items = handedIn.map(({ ref, ...work }) => {
    const [unit, part] = parseJson<string[]>(ref) ?? [];
    return { unit, part, ...work };
  });
  const isHandedIn = (unit: string, part: string) => items.some((item) => item.unit === unit && item.part === part);
  // the exercises of the unit are done, and both of its works are handed in
  const ready = finishedUnits(progress).filter((unit) => isHandedIn(unit, "w") && isHandedIn(unit, "s"));
  // two live sessions for each unit; the next one needs every unit before its own
  const next = Math.ceil((booked + 1) / 2);
  const miss = UNITS.slice(0, next - 1).filter((unit) => !ready.includes(unit));
  return json({ ok: true, items, ready, booked, next: { unit: UNITS[Math.min(UNITS.length, next) - 1], miss } });
}

const FEWEST_WORDS = 20;
const hireSchema = z.object({
  unit: text(20),
  part: text(2),
  text: text(5000),
  audio_key: recordingKey,
  lang: text(2),
});

export async function sendHireWork(c: Context<StudentApi>) {
  const body = await bodyOf(c, 12_000, hireSchema);
  const { db, session } = c.var;
  const { userId } = session;
  const { student } = await hireVisit(c, "now");
  if (student.role === "preview") return failure("preview", 403);
  const [today] = await usedToday(db, `hire:${userId}`);
  if ((today?.uses ?? 0) > 400) return tooMany(c);
  const { unit, part } = body;
  const number = UNITS.indexOf(unit);
  if (number < 0 || (part !== "w" && part !== "s")) return json({ ok: false }, 400);
  const isText = part === "w";
  if (isText && body.text.split(/\s+/).filter(Boolean).length < FEWEST_WORDS) {
    return failure(NOTHING_TO_SEND[languageOf(c, body.lang)], 400);
  }
  const audioKey = isText ? body.audio_key || null : await newRecording(c, body.audio_key);
  const { name, ...kind } = PARTS[part];
  const homework: HiddenHomework = {
    ...kind,
    title: `Train to Hire · ${unit.toUpperCase()} · ${name}`,
    // behind the homework of the plan, in the order of the course
    sort: 900 + (number + 1) * 2 + (isText ? 0 : 1),
    ...{ level: "HIRE", src: "hire", ref: JSON.stringify([unit, part]), required: 1 },
  };
  return store(db, homework, { userId, text: isText ? body.text : cleanText(body.text, 300), audioKey });
}
