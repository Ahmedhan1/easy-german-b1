import { and, eq, inArray, isNotNull, isNull, lt, ne, notInArray, or, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { availOff, hits, messages, notices, serviceState, settings, slots } from "../db/schema";
import { cairoDay } from "../shared/cairo";
import { ago, clamp, parseJson, timestamp, toInteger } from "../shared/values";

/**
 * Once a day what nobody needs any more goes, in small portions: voice messages that were heard, uploads that no record
 * names, and short-lived rows. What a student handed in and the corrections of the trainers stay.
 */
export const RETENTION_SETTING = "retention";
const DAY_MS = 86_400_000;
const USUAL_DAYS = 7;
const NOTICE_DAYS = 60;
const VOICES_AT_ONCE = 100;
const FILES_AT_ONCE = 500;
const FOLDERS = ["hw/", "tests/", "notes/", "msgs/"] as const;
/** Topics of questions: their recordings stay until the question is solved. */
const QUESTIONS = ["hw", "book", "tech"];

const FEWEST_DAYS = 3;
const MOST_DAYS = 365;
/** After how many days; 0, or something that is no number, means never. */
export const daysToKeep = (value: unknown) => (toInteger(value) ? clamp(toInteger(value), FEWEST_DAYS, MOST_DAYS) : 0);
export function savedDays(setting: string | undefined): number {
  const days = parseJson<{ days?: unknown }>(setting ?? null)?.days;
  return days === undefined ? USUAL_DAYS : daysToKeep(days);
}

interface Result {
  days: number;
  voice: number;
  files: number;
  bytes: number;
  rows: number;
}
const saveState = (db: Database, k: string, v: string) => {
  const row = { v, at: timestamp() };
  return db
    .insert(serviceState)
    .values({ k, ...row })
    .onConflictDoUpdate({ target: serviceState.k, set: row });
};

/** Runs once a day, or at once when an administrator asks for it. Returns null when there was nothing to do yet. */
export async function cleanUp(db: Database, uploads: R2Bucket, { atOnce = false } = {}): Promise<Result | null> {
  const [setting] = await db.select().from(settings).where(eq(settings.key, RETENTION_SETTING));
  const days = savedDays(setting?.value);
  if (!days || !(atOnce || (await isDue(db)))) return null;
  const before = ago(days * DAY_MS);
  const voice = await removeVoices(db, uploads, before);
  const { files, bytes } = await removeFiles(db, uploads, before);
  const result = { days, voice, files, bytes, rows: await removeRows(db, before) };
  await saveState(db, "clean", JSON.stringify(result));
  return result;
}

/** Whoever moves the time forward does the work: two timers never do it together. */
async function isDue(db: Database): Promise<boolean> {
  const taken = await db
    .insert(serviceState)
    .values({ k: "clean", v: "{}", at: timestamp() })
    .onConflictDoUpdate({
      target: serviceState.k,
      set: { at: sql`excluded.at` },
      setWhere: lt(serviceState.at, ago(DAY_MS)),
    })
    .returning({ k: serviceState.k });
  return taken.length > 0;
}

/** The sound of messages somebody has heard; the message itself stays. */
async function removeVoices(db: Database, uploads: R2Bucket, before: string): Promise<number> {
  const heard = await db
    .select({ id: messages.id, key: messages.audioKey })
    .from(messages)
    .where(
      and(
        ...[isNotNull(messages.audioKey), eq(messages.seen, 1), lt(messages.created, before)],
        or(
          ...[isNull(messages.topic), notInArray(messages.topic, QUESTIONS), isNotNull(messages.solved)],
          ne(messages.sender, "student"),
        ),
      ),
    )
    .limit(VOICES_AT_ONCE);
  if (!heard.length) return 0;
  await uploads.delete(heard.flatMap(({ key }) => key ?? []));
  const ids = sql`(SELECT value FROM json_each(${JSON.stringify(heard.map(({ id }) => id))}))`;
  await db.update(messages).set({ audioKey: null, voiceGone: 1 }).where(inArray(messages.id, ids));
  return heard.length;
}

/** One portion of a folder every time; the next run goes on where this one stopped. */
async function removeFiles(db: Database, uploads: R2Bucket, before: string) {
  const nothing = { files: 0, bytes: 0 };
  const [place] = await db.select({ v: serviceState.v }).from(serviceState).where(eq(serviceState.k, "clean_at"));
  const [savedFolder, cursor] = (place?.v ?? "").split("|");
  const folder = FOLDERS.find((one) => one === savedFolder) ?? FOLDERS[0];
  const list = await uploads
    .list({ prefix: folder, limit: FILES_AT_ONCE, ...(cursor && { cursor }) })
    .catch((error: unknown) => console.error("clean-up: the uploads cannot be listed", error));
  if (!list) return nothing;
  const old = list.objects.filter(({ uploaded }) => uploaded.toISOString() < before);
  const unused = new Set(
    await unusedOf(
      db,
      folder,
      old.map(({ key }) => key),
    ),
  );
  const removed = old.filter(({ key }) => unused.has(key));
  if (removed.length) await uploads.delete(removed.map(({ key }) => key));
  const following = FOLDERS[(FOLDERS.indexOf(folder) + 1) % FOLDERS.length];
  await saveState(db, "clean_at", list.truncated ? `${folder}|${list.cursor}` : `${following}|`);
  return { files: removed.length, bytes: removed.reduce((sum, { size }) => sum + size, 0) };
}

const FILE_COLUMN = /\b(\w*(?:audio|speaking|receipt|r2)_key)\b/g;
/**
 * Which of these uploads no record names. The columns come from the database itself, so a table that was added later
 * counts as well; an exam names its recordings inside its details.
 */
async function unusedOf(db: Database, folder: (typeof FOLDERS)[number], keys: string[]): Promise<string[]> {
  if (!keys.length) return [];
  const tables = await db.all<{ name: string; sql: string | null }>(
    sql`SELECT name, sql FROM sqlite_master WHERE type = 'table'`,
  );
  const columns = tables.flatMap(({ name, sql: text }) =>
    [...new Set(text?.match(FILE_COLUMN))].map((column) => ({ name, column })),
  );
  if (!columns.length) return [];
  const isInFolder = `${folder}%`;
  const named = columns.map(
    ({ name, column }) =>
      sql`value NOT IN (SELECT ${sql.identifier(column)} FROM ${sql.identifier(name)}
        WHERE ${sql.identifier(column)} LIKE ${isInFolder})`,
  );
  const inExams = sql`value NOT IN (SELECT j.atom FROM exams x,
    json_tree(CASE WHEN json_valid(x.detail) THEN x.detail ELSE '{}' END) j WHERE j.atom LIKE ${isInFolder})`;
  const unused = await db.all<{ k: string }>(
    sql`SELECT value k FROM json_each(${JSON.stringify(keys)}) WHERE ${and(...named, inExams)}`,
  );
  return unused.map(({ k }) => k);
}

async function removeRows(db: Database, before: string): Promise<number> {
  const removed = await db.batch([
    db.delete(hits).where(lt(hits.exp, Math.floor(Date.now() / 1000))),
    // free hours that passed without anybody booking them
    db
      .delete(slots)
      .where(
        and(
          eq(slots.own, 1),
          eq(slots.booked, 0),
          lt(slots.startsAt, before),
          sql`id NOT IN (SELECT slot_id FROM bookings)`,
        ),
      ),
    db.delete(availOff).where(lt(availOff.toDay, cairoDay(ago(DAY_MS)))),
    db.delete(notices).where(and(isNotNull(notices.seen), lt(notices.created, ago(NOTICE_DAYS * DAY_MS)))),
  ]);
  return removed.reduce((sum, { meta }) => sum + (meta.changes ?? 0), 0);
}
