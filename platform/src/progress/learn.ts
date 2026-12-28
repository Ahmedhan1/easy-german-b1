import { and, eq, lt, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { accountVisit, studentVisit } from "../access/visit";
import { bodyOf, languageOf, type StudentApi } from "../api/context";
import { courseIndex } from "../course/lessons";
import type { Database } from "../db/client";
import { activity, learnProgress } from "../db/schema";
import { dayAnswer } from "../plan/day";
import { evidenceQueries } from "../plan/evidence";
import { anything, integer } from "../shared/fields";
import { BadInput, failure, isLanguage, json, readyJson } from "../shared/http";
import type { Language } from "../shared/languages";
import type { Texts } from "../shared/texts";
import { parseJson } from "../shared/values";
import { booksInProgress, booksQuery } from "./books";
import { changesIn, mergeProgress, type Progress, restartsOf, savedParts, summaryOf, withoutOldMarks } from "./merge";

const MAX_BODY = 1_200_000;
const MAX_SAVED = 900_000;
const DAY_MS = 86_400_000;
const KEEP_ACTIVITY_DAYS = 400;
const CLEAN_UP_SHARE = 0.01;

/**
 * The weekly mail to parents still belongs to the existing Worker, which looks for due mails when somebody opens the app.
 * So it still answers this request now and then, as often as it looks (every ten minutes).
 */
const PARENT_MAIL_MS = 600_000;
let lastParentMail = 0;

/** The saved progress. It is passed on as it is stored: reading a large one costs a phone's worth of time. */
export async function savedProgress(c: Context<StudentApi>) {
  if (Date.now() - lastParentMail > PARENT_MAIL_MS) {
    lastParentMail = Date.now();
    return c.notFound();
  }
  const { db, session } = c.var;
  const { rows } = await accountVisit(
    c,
    db
      .select({
        data: sql<string>`CASE WHEN json_valid(${learnProgress.data}) THEN ${learnProgress.data} ELSE '{}' END`,
        updated: learnProgress.updated,
      })
      .from(learnProgress)
      .where(eq(learnProgress.userId, session.userId)),
  );
  const [[saved]] = rows;
  return readyJson(`{"ok":true,"data":${saved?.data ?? "{}"},"updated":${saved?.updated ?? 0}}`);
}

const TRY_AGAIN: Texts = {
  ar: "لم يُحفظ بعد. سنحاول مرة أخرى تلقائيًا.",
  en: "Not saved yet. We will try again automatically.",
  de: "Noch nicht gespeichert. Wir versuchen es automatisch noch einmal.",
};

const progressSchema = z.object({
  /** The account the page was opened with. */
  uid: integer(),
  data: anything,
});
async function sentProgress(c: Context<StudentApi>) {
  try {
    return await bodyOf(c, MAX_BODY, progressSchema);
  } catch (error) {
    if (error instanceof BadInput) return null;
    throw error;
  }
}

const ATTEMPTS = 12;
/** Longer from attempt to attempt, and never the same for two devices. */
const pause = (attempt: number) => new Promise((resolve) => setTimeout(resolve, 15 + Math.random() * 60 * attempt));

const progressQuery = (db: Database, userId: number) =>
  db.select().from(learnProgress).where(eq(learnProgress.userId, userId));
type Saved = typeof learnProgress.$inferSelect;

/**
 * Joins what a device sends with what is saved. Two devices may save in the same moment: the row is only written when it
 * is still the one that was read, otherwise it is read and joined again.
 */
export async function saveProgress(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const body = await sentProgress(c);
  const visit = await studentVisit(c, { queries: [progressQuery(db, session.userId)] });
  if (!body) return failure("too large", 413);
  const { student, rows } = visit;
  // a page of another account that is still open never writes here
  if (body.uid && body.uid !== student.id) return failure("account", 409);
  const { data } = body;
  if (!data || typeof data !== "object" || Array.isArray(data)) return json({ ok: false }, 400);
  const sent = data as Progress;
  const wanted = c.req.query("day");

  let [[saved]] = rows as [Saved[]];
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    if (attempt) {
      await pause(attempt);
      [saved] = await progressQuery(db, student.id);
    }
    const updated = Math.max(Date.now(), saved ? saved.updated + 1 : 0);
    const { progress, changes } = await joined(c.env.ASSETS, saved, sent);
    if (Math.random() < CLEAN_UP_SHARE) c.executionCtx.waitUntil(forgetOldActivity(db));
    const text = JSON.stringify(progress);
    if (text.length > MAX_SAVED) return failure("too large", 413);
    const row = { data: text, summary: JSON.stringify(summaryOf(progress)), updated };
    const isRecorded = saved && student.role === "student" && changes.length > 0;
    const save = [
      saved
        ? db
            .update(learnProgress)
            .set(row)
            .where(and(eq(learnProgress.userId, student.id), eq(learnProgress.updated, saved.updated)))
        : db
            .insert(learnProgress)
            .values({ userId: student.id, ...row })
            .onConflictDoNothing(),
      db.insert(activity).select(activityOf(student.id, updated, isRecorded ? changes : [])),
    ] as const;
    // the page needs the day right after this save: what it is worked out from is read in the same batch
    if (!wanted || !visit.subscription) {
      const [written] = await db.batch(save);
      if (!written.meta.changes) continue;
      return json({ ok: true, updated, ...(wanted && { pre: {} }) });
    }
    const [written, , books, ...evidence] = await db.batch([
      ...save,
      booksQuery(db, student.id),
      ...evidenceQueries(db, student.id),
    ]);
    if (!written.meta.changes) continue;
    const language: Language = isLanguage(wanted) ? wanted : "ar";
    const pre = {
      [`/api/me/day?l=${language}`]: await dayAnswer(c.env.ASSETS, visit, evidence, { language }),
      "/api/me/continue": { ok: true, items: booksInProgress(student, books) },
    };
    return json({ ok: true, updated, pre });
  }
  // the page keeps its copy and sends it again by itself
  return failure(TRY_AGAIN[languageOf(c)], 503);
}

async function joined(assets: Fetcher, saved: Saved | undefined, sent: Progress) {
  const parts = savedParts(sent);
  if (!saved) return { progress: parts, changes: [] };
  const before = parseJson<Progress>(saved.data) ?? {};
  const restarts = restartsOf(before);
  const current = restarts ? withoutOldMarks(parts, restarts, sent.rst, await courseIndex(assets)) : parts;
  const progress = { ...mergeProgress(before, current), ...(restarts && { rst: restarts }) };
  return { progress, changes: changesIn(before, progress) };
}

/** The line in the list of activities, only when the statement before it wrote the progress. */
const activityOf = (userId: number, at: number, changes: unknown[]) =>
  sql`SELECT NULL, ${userId}, ${new Date(at).toISOString()}, ${JSON.stringify(changes)}
    WHERE changes() > 0 AND ${changes.length} > 0`;

const forgetOldActivity = (db: Database) =>
  db.delete(activity).where(lt(activity.at, new Date(Date.now() - KEEP_ACTIVITY_DAYS * DAY_MS).toISOString()));
