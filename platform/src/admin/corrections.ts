import { and, asc, eq } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { messages, users, workNotes } from "../db/schema";
import { noticeQueries } from "../notes/notice";
import { noteRow } from "../notes/student-notes";
import { voice } from "../notes/voice";
import { findWork, type Work } from "../notes/work";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { timestamp, toInteger } from "../shared/values";
import { nameOf } from "./audit";
import type { AdminApi } from "./staff";
import { notYours, studentsOf } from "./students";

/** What the team writes and says about a piece of work of a student. */
const MAX_BODY = 9000;
const BYTES = { min: 800, max: 3e6 };
const QUOTE_SHOWN = 80;

const visibleNotes = (c: Context<AdminApi>, id: number) =>
  c.var.db
    .select({ id: workNotes.id, audioKey: workNotes.audioKey })
    .from(workNotes)
    .innerJoin(users, eq(users.id, workNotes.userId))
    .where(and(eq(workNotes.id, id), studentsOf(c.var.member)));

export async function correctionVoice(c: Context<AdminApi>) {
  const [note] = await visibleNotes(c, toInteger(c.req.query("id")));
  return note ? voice(c.req.raw, c.env.UPLOADS, note.audioKey) : notYours();
}

export async function voiceOfMessage(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const [message] = await db
    .select({ audioKey: messages.audioKey })
    .from(messages)
    .innerJoin(users, eq(users.id, messages.userId))
    .where(and(eq(messages.id, toInteger(c.req.query("id"))), studentsOf(member)));
  return message ? voice(c.req.raw, c.env.UPLOADS, message.audioKey) : json({ ok: false }, 403);
}

/** Stores the voice for a correction or, with ?kind=msg, for a message; it is sent with the next request. */
export async function uploadCorrection(c: Context<AdminApi>) {
  const [type = ""] = (c.req.header("Content-Type") ?? "").split(";");
  const format = /^audio\/(webm|ogg|mp4|mpeg|wav|x-m4a|aac)$/.exec(type)?.[1];
  if (!format) return failure("نوع الملف غير مدعوم", 415);
  const tooLarge = () => failure("التسجيل طويل أو قصير جدًا", 413);
  if (Number(c.req.header("Content-Length")) > BYTES.max) return tooLarge();
  const recording = await c.req.arrayBuffer();
  if (recording.byteLength > BYTES.max || recording.byteLength < BYTES.min) return tooLarge();
  const folder = c.req.query("kind") === "msg" ? "msgs" : "notes";
  const key = `${folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${format.replace("x-", "")}`;
  const who = nameOf(c.var.member);
  await c.env.UPLOADS.put(key, recording, {
    httpMetadata: { contentType: type },
    customMetadata: { staff: who, who },
  });
  return json({ ok: true, key });
}

export async function correctionList(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { src = "", id = "", user } = c.req.query();
  const userId = toInteger(user);
  const [student, notes] = await db.batch([
    db
      .select({ id: users.id })
      .from(users)
      .where(and(eq(users.id, userId), studentsOf(member))),
    db
      .select()
      .from(workNotes)
      .where(and(eq(workNotes.userId, userId), eq(workNotes.src, src), eq(workNotes.srcId, id)))
      .orderBy(asc(workNotes.id)),
  ]);
  return student.length ? json({ ok: true, notes: notes.map(noteRow) }) : notYours();
}

const place = anything.transform((value) => Math.max(0, Number(value) || 0));
const correctionSchema = z.object({
  ...{ del: anything, user: integer(), src: anything, id: text(80), part: anything, a: place, b: place },
  ...{ fix: text(500), body: text(1500), title: text(120), audio_key: anything },
});
type Correction = z.output<typeof correctionSchema>;

/** What a correction belongs to: some words, a question, a moment of the recording, or the whole work. */
function targetOf(work: Work, { part, a, b }: Correction): { a: number; b: number; quote: string } | Response {
  const [from, to] = [Math.floor(a), Math.floor(b)];
  if (part === "t") {
    const isMarked = to > from && to <= work.text.length;
    return isMarked ? { a: from, b: to, quote: work.text.slice(from, to) } : failure("ظلّل الكلمة أو الجملة الأول", 400);
  }
  if (part === "q") {
    const question = Array.isArray(work.q) ? (work.q as unknown[][])[from] : undefined;
    if (!question) return failure("السؤال غير موجود", 400);
    return {
      a: from,
      b,
      quote: String(question[0] ?? "")
        .trim()
        .slice(0, 300),
    };
  }
  if (part === "a") return work.audio ? { a: Math.round(a * 10) / 10, b: 0, quote: "" } : failure("لا يوجد تسجيل", 400);
  return part === "w" ? { a, b, quote: "" } : json({ ok: false }, 400);
}

/** Writes a correction, or takes one back. */
export async function correct(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const { UPLOADS } = c.env;
  const body = await bodyOf(c, MAX_BODY, correctionSchema);
  if (body.del) {
    const [note] = await visibleNotes(c, toInteger(body.del));
    if (!note) return notYours();
    await db.delete(workNotes).where(eq(workNotes.id, note.id));
    if (note.audioKey) await UPLOADS.delete(note.audioKey).catch(() => undefined);
    return json({ ok: true });
  }
  const [student] = await db
    .select()
    .from(users)
    .where(and(eq(users.id, body.user), studentsOf(member)));
  if (!student) return notYours();
  const src = String(body.src || "");
  const work = await findWork(db, student, src, body.id);
  if (!work) return failure("هذا العمل غير موجود", 404);
  const target = targetOf(work, body);
  if (target instanceof Response) return target;
  const { fix, body: said } = body;
  const key = /^notes\/[\w.-]+$/.test(String(body.audio_key || "")) ? String(body.audio_key) : null;
  if (!fix && !said && !key) return failure("اكتب التصحيح أو سجّل صوتك", 400);
  if (key && (await UPLOADS.head(key))?.customMetadata?.staff !== nameOf(member)) {
    return failure("التسجيل غير موجود", 400);
  }
  const title = (work.title || body.title).trim().slice(0, 120);
  const quote = target.quote.trim();
  const [[note]] = await db.batch([
    db
      .insert(workNotes)
      .values({
        ...{ userId: student.id, created: timestamp(), byId: member.userId, byRole: member.role },
        ...{ src, srcId: body.id, part: String(body.part), a: target.a, b: target.b },
        ...{ quote: quote.slice(0, 600), fix, body: said, audioKey: key, title },
      })
      .returning(),
    ...noticeQueries(db, student.id, {
      kind: "note",
      ref: `${src}/${body.id}`,
      detail: { t: title, q: quote.slice(0, QUOTE_SHOWN), v: key ? 1 : 0 },
      go: `#fix/${src}/${encodeURIComponent(body.id)}`,
    }),
  ]);
  return json({ ok: true, note: note && noteRow(note) });
}
