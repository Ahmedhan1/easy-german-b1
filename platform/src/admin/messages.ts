import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { messages, users } from "../db/schema";
import { isRecordedBy } from "../messages/recordings";
import { noticeQueries } from "../notes/notice";
import { anything, flag, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { placeOf } from "../shared/places";
import { storedRow } from "../shared/stored-row";
import { timestamp, toInteger } from "../shared/values";
import { nameOf } from "./audit";
import type { AdminApi } from "./staff";
import { mayWorkWith, notYours, seesEverybody, studentsOf } from "./students";

/** The conversations with the students. */
const CONVERSATIONS_SHOWN = 200;
/** Who sees every student finds the newest conversations among so many messages, instead of adding up all there are. */
const MESSAGES_SEARCHED = 5000;
const MAX_BODY = 5000;

/** Everybody who has written, the newest first; with ?user= the whole conversation, which counts as read then. */
export async function conversations(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const userId = toInteger(c.req.query("user"));
  if (userId) {
    if (!(await mayWorkWith(db, member, userId))) return notYours();
    const ofStudent = eq(messages.userId, userId);
    const [, rows] = await db.batch([
      db
        .update(messages)
        .set({ seen: 1 })
        .where(and(ofStudent, eq(messages.sender, "student"), eq(messages.seen, 0))),
      db.select().from(messages).where(ofStudent).orderBy(asc(messages.id)),
    ]);
    return json(rows.map((row) => storedRow(messages, row)));
  }
  const recent = db
    .select({ userId: messages.userId })
    .from(messages)
    .orderBy(desc(messages.id))
    .limit(MESSAGES_SEARCHED);
  const last = sql<string>`MAX(${messages.created})`.as("last");
  const isUnread = sql`${messages.sender} = 'student' AND ${messages.seen} = 0`;
  return json(
    await db
      .select({
        ...{ id: users.id, name: users.name, phone: users.phone, last },
        unread: sql<number>`SUM(CASE WHEN ${isUnread} THEN 1 ELSE 0 END)`.as("unread"),
      })
      .from(messages)
      .innerJoin(users, eq(users.id, messages.userId))
      .where(and(studentsOf(member), seesEverybody(member) ? inArray(messages.userId, recent) : undefined))
      .groupBy(users.id)
      .orderBy(desc(last))
      .limit(CONVERSATIONS_SHOWN),
  );
}

const messageSchema = z.object({
  ...{ solve: integer(), off: flag, user: integer(), body: text(3000), re: integer() },
  ...{ audio_key: anything, go: anything, q: text(160) },
});

/** Answers a student, or marks a question as settled. */
export async function writeToStudent(c: Context<AdminApi>) {
  const { db, member } = c.var;
  const body = await bodyOf(c, MAX_BODY, messageSchema);
  if (body.solve) {
    const question = and(eq(messages.id, body.solve), eq(messages.sender, "student"));
    const [found] = await db.select({ userId: messages.userId }).from(messages).where(question);
    if (!found || !(await mayWorkWith(db, member, found.userId))) return notYours();
    await db
      .update(messages)
      .set({ solved: body.off ? null : timestamp() })
      .where(question);
    return json({ ok: true });
  }
  const answered = and(eq(messages.id, body.re), eq(messages.userId, body.user));
  const [student, [question]] = await db.batch([
    db
      .select({ id: users.id })
      .from(users)
      .where(and(eq(users.id, body.user), studentsOf(member))),
    db.select({ id: messages.id, go: messages.go }).from(messages).where(answered),
  ]);
  if (!student.length) return notYours();
  const key = body.audio_key ? String(body.audio_key) : "";
  const audioKey = key && (await isRecordedBy(c.env.UPLOADS, key, nameOf(member))) ? key : null;
  if (!body.body && !audioKey) return failure(key ? "التسجيل ما وصلش. سجّل تاني." : "اكتب الرسالة الأول", 400);
  const go = placeOf(body.go);
  const place = go ?? question?.go;
  await db.batch([
    db.insert(messages).values({
      ...{ userId: body.user, created: timestamp(), sender: member.role, body: body.body, audioKey },
      ...{ re: question?.id ?? null, go, q: body.q || null },
    }),
    ...noticeQueries(db, body.user, {
      kind: "msg",
      ref: "msg",
      detail: { q: body.body.slice(0, 90) || "🎙️" },
      go: place?.startsWith("/band") ? `/api/me/books?to=${encodeURIComponent(place)}` : "#msgs",
    }),
  ]);
  return json({ ok: true });
}
