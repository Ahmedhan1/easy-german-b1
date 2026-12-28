import { and, asc, eq, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf, type StudentApi } from "../api/context";
import { refuse } from "../api/refuse";
import type { Database } from "../db/client";
import { readingArticles, readingProgress, reports } from "../db/schema";
import { anything, integer, text } from "../shared/fields";
import { json } from "../shared/http";
import { isLimited } from "../shared/rate-limit";
import { parseJson, timestamp, today, toInteger } from "../shared/values";
import { cardOf, paragraphsOf, questionsOf, wordsOf } from "./article";
import { awardQueries, dayEvent, streakOf, streakQuery } from "./experience";
import { articleVisit } from "./visit";

const DAY_SECONDS = 86_400;
const MAX_BODY = 8000;

/** The same text at every level. */
const versionsOf = (db: Database, topic: string) =>
  db
    .select({ id: readingArticles.id, lv: readingArticles.lv })
    .from(readingArticles)
    .where(and(eq(readingArticles.topic, topic), eq(readingArticles.status, "published")))
    .orderBy(asc(readingArticles.lv));

/** One article with its word records and its questions; their answers only after the quiz is passed. */
export async function readArticle(c: Context<StudentApi>) {
  const { db } = c.var;
  const { student, rules, article, progress, open } = await articleVisit(c, toInteger(c.req.query("id")));
  const { topic, status } = article;
  const [versions] = await Promise.all([
    topic?.startsWith("mag:") ? versionsOf(db, topic) : [],
    !progress &&
      status === "published" &&
      db
        .insert(readingProgress)
        .values({ userId: student.id, articleId: article.id, opened: timestamp() })
        .onConflictDoNothing(),
  ]);
  const isDone = Boolean(progress?.done);
  return json({
    ok: true,
    a: {
      ...cardOf(article, progress),
      pack: parseJson(article.pack),
      sib: versions,
      status,
      expired: !open,
      paras: paragraphsOf(article),
      words: wordsOf(article),
      src: parseJson(article.src) ?? {},
      quiz: questionsOf(article).map(({ q, o, a, x }) => (isDone ? { q, o, a: o[a], x: x || "" } : { q, o })),
      xp: rules.xp,
    },
  });
}

const MOST_TRIES = 60;
const TRIES_WINDOW = 6 * 3600;
const answersSchema = z.object({ id: integer(), ans: anything });

/** Marks the quiz of an article. */
export async function finishArticle(c: Context<StudentApi>) {
  const { db } = c.var;
  const body = await bodyOf(c, MAX_BODY, answersSchema);
  const { student, access, rules, article, progress, open } = await articleVisit(c, body.id);
  if (await isLimited(db, `rdq:${student.id}:${article.id}`, MOST_TRIES, TRIES_WINDOW)) return refuse("tries", 429);
  const questions = questionsOf(article);
  const answers: unknown[] = Array.isArray(body.ans) ? body.ans : [];
  const right = questions.map(({ o, a }, index) => typeof answers[index] === "string" && answers[index] === o[a]);
  const hits = right.filter(Boolean).length;
  const score = questions.length ? Math.floor((hits * 100) / questions.length) : 100;
  const pass = hits * 100 >= rules.pass * questions.length;
  const save = db
    .insert(readingProgress)
    .values({
      userId: student.id,
      articleId: article.id,
      opened: timestamp(),
      done: pass ? timestamp() : null,
      best: score,
      tries: 1,
    })
    .onConflictDoUpdate({
      target: [readingProgress.userId, readingProgress.articleId],
      set: {
        tries: sql`${readingProgress.tries} + 1`,
        best: sql`MAX(COALESCE(${readingProgress.best}, 0), excluded.best)`,
        done: sql`COALESCE(${readingProgress.done}, excluded.done)`,
      },
    });
  const { xp } = rules;
  const { id } = article;
  const awards = [
    { event: `read:${id}`, points: xp.read, reason: "reading", isEarned: true },
    { event: `quiz:${id}`, points: xp.quiz, reason: "reading quiz", isEarned: questions.length > 0 },
    {
      event: `perfect:${id}`,
      points: xp.perfect,
      reason: "reading quiz 100%",
      isEarned: questions.length > 0 && hits === questions.length,
    },
    { event: dayEvent(today()), points: xp.day, reason: "streak day", isEarned: true },
  ];
  // only while the article is open; an event counts once, also after another try or on a second device
  const counts = pass && open && article.status === "published" && !access.all;
  const earned = counts ? awards.filter(({ isEarned, points }) => isEarned && points > 0) : [];
  const [, days, ...given] = await db.batch([
    save,
    streakQuery(db, student.id),
    ...earned.flatMap((award) => awardQueries(db, student.id, award)),
  ]);
  const added = given.flatMap((rows) => (Array.isArray(rows) ? (rows as { points: number }[]) : []));
  const isNewDay = counts && xp.day > 0;
  return json({
    ok: true,
    score,
    pass,
    need: rules.pass,
    right,
    keys: pass || progress?.done ? questions.map(({ o, a, x }) => ({ a: o[a], x: x || "" })) : null,
    xp: added.reduce((sum, { points }) => sum + points, 0),
    expired: !open,
    streak: streakOf(isNewDay ? [...days, { event: dayEvent(today()) }] : days),
  });
}

const MOST_REPORTS = 20;
const reportSchema = z.object({ a: integer(), pi: integer(), ti: integer(), note: text(300) });

/** A student says that the meaning of a word is wrong. */
export async function reportWord(c: Context<StudentApi>) {
  const { db } = c.var;
  const body = await bodyOf(c, MAX_BODY, reportSchema);
  const { student, article } = await articleVisit(c, body.a);
  if (await isLimited(db, `rdrep:${student.id}`, MOST_REPORTS, DAY_SECONDS)) return refuse("many", 429);
  const ref = `${article.id}:${body.pi}:${body.ti}`;
  await db.insert(reports).values({ userId: student.id, kind: "word", ref, note: body.note, created: timestamp() });
  return json({ ok: true });
}
