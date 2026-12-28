import { and, asc, desc, eq, isNull, max, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { accountVisit } from "../access/visit";
import { bodyOf, type StudentApi } from "../api/context";
import type { Database } from "../db/client";
import { messages, notices, workNotes } from "../db/schema";
import { flag, integer } from "../shared/fields";
import { cleanText, failure, json } from "../shared/http";
import { parseJson, timestamp, toInteger } from "../shared/values";
import { voice } from "./voice";
import { findWork } from "./work";

/** What the trainers correct in the work of a student, and the notices about it. */
const MAX_BODY = 2000;
const NOTICES_SHOWN = 30;
const WORKS_SHOWN = 60;

export const noticesQuery = (db: Database, userId: number) =>
  db
    .select({
      id: notices.id,
      created: notices.created,
      k: notices.k,
      d: notices.d,
      go: notices.go,
      seen: notices.seen,
    })
    .from(notices)
    .where(eq(notices.userId, userId))
    .orderBy(desc(notices.id))
    .limit(NOTICES_SHOWN);

export const noticeRows = (rows: Awaited<ReturnType<typeof noticesQuery>>) =>
  rows.map((row) => ({ ...row, d: parseJson(row.d) ?? {} }));

/** Messages of the team that the student has not opened yet. */
export const unreadQuery = (db: Database, userId: number) =>
  db
    .select({ n: sql<number>`COUNT(*)` })
    .from(messages)
    .where(and(eq(messages.userId, userId), sql`${messages.sender} <> 'student'`, eq(messages.seen, 0)));

export async function noticeList(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { rows } = await accountVisit(c, noticesQuery(db, session.userId), unreadQuery(db, session.userId));
  const [list, [unread]] = rows;
  return json({ ok: true, notices: noticeRows(list), unread: unread?.n ?? 0 });
}

const seenSchema = z.object({ all: flag, id: integer() });

export async function noticeSeen(c: Context<StudentApi>) {
  const body = await bodyOf(c, MAX_BODY, seenSchema);
  const { student } = await accountVisit(c);
  if (body.all || body.id) {
    const one = body.all ? undefined : eq(notices.id, body.id);
    await c.var.db
      .update(notices)
      .set({ seen: timestamp() })
      .where(and(eq(notices.userId, student.id), isNull(notices.seen), one));
  }
  return json({ ok: true });
}

export const noteRow = (note: typeof workNotes.$inferSelect) => ({
  id: note.id,
  at: note.created,
  by: note.byRole,
  part: note.part,
  a: note.a,
  b: note.b,
  quote: note.quote,
  fix: note.fix,
  body: note.body,
  voice: Boolean(note.audioKey),
  done: note.done,
  seen: note.seen,
});

/** The corrected works of a student, or with ?src=&id= one of them with its corrections. */
export async function notes(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { src = "", id = "" } = c.req.query();
  return src ? correctedWork(c, src, id) : json({ ok: true, items: await correctedWorks() });

  async function correctedWorks() {
    const newest = max(workNotes.created);
    const { rows } = await accountVisit(
      c,
      db
        .select({
          src: workNotes.src,
          src_id: workNotes.srcId,
          title: workNotes.title,
          n: sql<number>`COUNT(*)`,
          open: sql<number>`SUM(${workNotes.done} IS NULL)`,
          at: newest,
          q: sql<string | null>`GROUP_CONCAT(NULLIF(${workNotes.quote}, ''), ' · ')`,
        })
        .from(workNotes)
        .where(eq(workNotes.userId, session.userId))
        .groupBy(workNotes.src, workNotes.srcId)
        .orderBy(desc(newest))
        .limit(WORKS_SHOWN),
    );
    return rows[0].map((row) => ({ ...row, q: cleanText(row.q, 160) }));
  }
}

async function correctedWork(c: Context<StudentApi>, src: string, id: string) {
  const { db, session } = c.var;
  const ofWork = and(eq(workNotes.userId, session.userId), eq(workNotes.src, src), eq(workNotes.srcId, id));
  const { student, rows } = await accountVisit(c, db.select().from(workNotes).where(ofWork).orderBy(asc(workNotes.id)));
  const [list] = rows;
  const work = await findWork(db, student, src, id);
  if (!work) return failure("gone", 404);
  if (list.some((note) => !note.seen)) {
    await db
      .update(workNotes)
      .set({ seen: timestamp() })
      .where(and(ofWork, isNull(workNotes.seen)));
  }
  return json({
    ok: true,
    src,
    id,
    title: work.title || list[0]?.title || "",
    task: work.task,
    text: work.text,
    audio: Boolean(work.audio),
    q: work.q,
    grade: work.grade,
    status: work.status,
    feedback: work.feedback,
    asg: work.asg || null,
    go: work.go,
    book: work.book || null,
    at: work.at,
    notes: list.map(noteRow),
  });
}

const doneSchema = z.object({ done: integer(), off: flag });

/** The student has understood a correction, or opens it again. */
export async function noteDone(c: Context<StudentApi>) {
  const body = await bodyOf(c, MAX_BODY, doneSchema);
  const { student } = await accountVisit(c);
  await c.var.db
    .update(workNotes)
    .set({ done: body.off ? null : timestamp(), seen: sql`COALESCE(${workNotes.seen}, ${timestamp()})` })
    .where(and(eq(workNotes.id, body.done), eq(workNotes.userId, student.id)));
  return json({ ok: true });
}

/** The voice of a correction (?id=), or the student's own recording of a work (?src=&sid=). */
export async function noteVoice(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { id, src, sid = "" } = c.req.query();
  const { student, rows } = await accountVisit(
    c,
    db
      .select({ audioKey: workNotes.audioKey })
      .from(workNotes)
      .where(and(eq(workNotes.id, toInteger(id)), eq(workNotes.userId, session.userId))),
  );
  const [[note]] = rows;
  if (note) return voice(c.req.raw, c.env.UPLOADS, note.audioKey);
  return voice(c.req.raw, c.env.UPLOADS, (await findWork(db, student, src, sid))?.audio);
}
