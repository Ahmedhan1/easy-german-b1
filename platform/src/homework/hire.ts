import { and, eq, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { entitlementsOf, lateWorkQuery } from "../access/entitlements";
import { requireSubscription, studentVisit, subscriptionInUse } from "../access/visit";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { refuse } from "../api/refuse";
import type { Database, RowsOf } from "../db/client";
import { assignments, bookings, learnProgress, slots, submissions } from "../db/schema";
import { finishedUnits, type Progress } from "../progress/merge";
import { text } from "../shared/fields";
import { cleanText, failure, json } from "../shared/http";
import { NOTHING_TO_SEND } from "../shared/texts";
import { parseJson } from "../shared/values";
import { type HiddenHomework, newRecording, store, tooMany, usedToday } from "./extra-work";
import { recordingKey } from "./recordings";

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

/** What a student has handed in of Train to Hire, what they have practised, and how many of its sessions they booked. */
export const hireQueries = (db: Database, userId: number) =>
  [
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

/** The units handed in, those that are ready, and what the next live session still needs. */
export function hireStanding([handedIn, [learned], [sessions]]: RowsOf<ReturnType<typeof hireQueries>>) {
  const items = handedIn.map(({ ref, ...work }) => {
    const [unit, part] = parseJson<string[]>(ref) ?? [];
    return { unit, part, ...work };
  });
  const isHandedIn = (unit: string, part: string) => items.some((item) => item.unit === unit && item.part === part);
  // the exercises of the unit are done, and both of its works are handed in
  const finished = finishedUnits(parseJson<Progress>(learned?.data) ?? {});
  const ready = finished.filter((unit) => isHandedIn(unit, "w") && isHandedIn(unit, "s"));
  const booked = sessions?.n ?? 0;
  // two live sessions for each unit; the next one needs every unit before its own
  const next = Math.ceil((booked + 1) / 2);
  const miss = UNITS.slice(0, next - 1).filter((unit) => !ready.includes(unit));
  return { items, ready, booked, next: { unit: UNITS[Math.min(UNITS.length, next) - 1], miss } };
}

async function hireVisit(c: Context<StudentApi>, canStart: "now" | "later") {
  const { db, session } = c.var;
  const { userId } = session;
  const { rows, ...visit } = await studentVisit(c, {
    queries: [lateWorkQuery(db, userId), ...hireQueries(db, userId)],
  });
  if (canStart === "now") subscriptionInUse(c, visit);
  else requireSubscription(visit);
  const { access, subscription, setting, student } = visit;
  const account = { access, subscription, setting, isActive: student.status === "active" };
  const [worked, ...work] = rows;
  if (!access.all && !entitlementsOf(account, worked).sec.includes("hire")) return refuse("plan", 403);
  return { student, standing: hireStanding(work) };
}

export const hireWork = async (c: Context<StudentApi>) => json({ ok: true, ...(await hireVisit(c, "later")).standing });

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
