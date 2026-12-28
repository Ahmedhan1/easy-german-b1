import { and, desc, eq, lt, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { accountVisit } from "../access/visit";
import { bodyOf, type StudentApi } from "../api/context";
import { coachChat } from "../db/schema";
import { text } from "../shared/fields";
import { json } from "../shared/http";
import { timestamp, toInteger } from "../shared/values";

/** What a student has asked the assistant, on every device. */
const DAY = 86_400_000;
const PER_DAY = 400;
const KEPT_DAYS = 400;
const CLEAN_UP_SHARE = 0.01;
const PAGE = 50;

const chatSchema = z.object({ q: text(1500), a: text(6000) });

/** Keeps a question that the page answered by itself. */
export async function saveChat(c: Context<StudentApi>) {
  const { db } = c.var;
  const { q, a } = await bodyOf(c, 20_000, chatSchema);
  const { student } = await accountVisit(c);
  if (student.role === "student" && q) {
    const dayAgo = new Date(Date.now() - DAY).toISOString();
    const mine = eq(coachChat.userId, student.id);
    await db
      .insert(coachChat)
      .select(
        sql`SELECT NULL, ${student.id}, ${timestamp()}, ${q}, ${a || null} WHERE (SELECT COUNT(*) FROM ${coachChat} WHERE ${mine} AND ${coachChat.at} > ${dayAgo}) < ${PER_DAY}`,
      );
    if (Math.random() < CLEAN_UP_SHARE) {
      const oldest = new Date(Date.now() - KEPT_DAYS * DAY).toISOString();
      c.executionCtx.waitUntil(db.delete(coachChat).where(lt(coachChat.at, oldest)));
    }
  }
  return json({ ok: true });
}

/** One page of the conversation, the newest first; ?before= goes on from there. */
export async function chatHistory(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const before = toInteger(c.req.query("before")) || Number.MAX_SAFE_INTEGER;
  const { rows } = await accountVisit(
    c,
    db
      .select({ id: coachChat.id, at: coachChat.at, q: coachChat.q, a: coachChat.a })
      .from(coachChat)
      .where(and(eq(coachChat.userId, session.userId), lt(coachChat.id, before)))
      .orderBy(desc(coachChat.id))
      .limit(PAGE + 1),
  );
  const [list] = rows;
  return json({ ok: true, more: list.length > PAGE, items: list.slice(0, PAGE).reverse() });
}
