import { and, count, eq, gt, lt, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { accountVisit } from "../access/visit";
import { bodyOf, type StudentApi } from "../api/context";
import type { Database } from "../db/client";
import { studentWork } from "../db/schema";
import { anything, text } from "../shared/fields";
import { cleanText, json } from "../shared/http";
import { clamp, timestamp } from "../shared/values";

const DAY_MS = 86_400_000;
const PER_DAY = 300;
const MAX_LENGTH = 24_000;
const KEEP_DAYS = 400;
const CLEAN_UP_SHARE = 0.01;
const ROWS = 80;
const TEXT = 300;

/** [question, answer, right, right answer] */
type AnswerRow = [string, string, 0 | 1, string];

/** The answers of an exercise, as a page sent them or as they were marked here. */
export const answerRows = (rows: unknown): AnswerRow[] =>
  (Array.isArray(rows) ? rows : []).slice(0, ROWS).map((row: unknown) => {
    const [question, answer, right, key] = Array.isArray(row) ? (row as unknown[]) : [];
    return [cleanText(question, TEXT), cleanText(answer, TEXT), right ? 1 : 0, cleanText(key, TEXT)];
  });

interface Work {
  userId: number;
  kind: string;
  level: string;
  item: string;
  score: number | null;
  data: unknown;
}

const daysAgo = (days: number) => new Date(Date.now() - days * DAY_MS).toISOString();

/** Keeps what a student answered, so that the trainer sees every wrong answer; at most 300 a day. */
export async function saveWork(db: Database, { userId, kind, level, item, score, data }: Work): Promise<void> {
  const text = JSON.stringify(data);
  if (text.length > MAX_LENGTH) return;
  const lately = db
    .select({ n: count() })
    .from(studentWork)
    .where(and(eq(studentWork.userId, userId), gt(studentWork.at, daysAgo(1))));
  await db.run(sql`INSERT INTO ${studentWork} (user_id, at, k, lv, item, score, data)
    SELECT ${userId}, ${timestamp()}, ${kind}, ${level}, ${item}, ${score}, ${text} WHERE (${lately}) < ${PER_DAY}`);
  if (Math.random() < CLEAN_UP_SHARE) await db.delete(studentWork).where(lt(studentWork.at, daysAgo(KEEP_DAYS)));
}

/** Exercises marked in the browser, or marked here (course/routes.ts). */
const KINDS = [
  ...["gram", "voc", "read", "hear", "fun", "test", "mock", "write", "speak", "dict"],
  ...["beruf", "interview", "kids", "hire", "book"],
];
const MAX_BODY = 30_000;
const workSchema = z.object({
  k: text(12),
  lv: text(4),
  id: text(80),
  score: anything,
  q: anything,
  text: text(5000),
  task: text(600),
});

/** What the student wrote or said in an exercise that the browser marks. */
export async function handInWork(c: Context<StudentApi>) {
  const body = await bodyOf(c, MAX_BODY, workSchema);
  const { student } = await accountVisit(c);
  const { k: kind, lv: level, id: item } = body;
  if (!KINDS.includes(kind) || !item) return json({ ok: false }, 400);
  const mark = Number(body.score ?? Number.NaN);
  const score = Number.isFinite(mark) ? clamp(Math.round(mark), 0, 100) : null;
  const answers = body.q ? answerRows(body.q) : null;
  if ((answers || body.text) && student.role === "student") {
    const data = {
      ...(answers && { q: answers }),
      ...(body.text && { text: body.text }),
      ...(body.task && { task: body.task }),
    };
    await saveWork(c.var.db, { userId: student.id, kind, level, item, score, data });
  }
  return json({ ok: true });
}
