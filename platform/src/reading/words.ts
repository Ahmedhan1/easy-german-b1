import { and, desc, eq, gte, like, lt, lte, or, type SQL, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf, type StudentApi } from "../api/context";
import type { Database } from "../db/client";
import { readingArticles, userVocab } from "../db/schema";
import { flag, integer } from "../shared/fields";
import { cleanText, failure, json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { parseJson, timestamp, toInteger } from "../shared/values";
import { type Article, type Paragraph, paragraphsOf, type Word, wordsOf } from "./article";
import { articleVisit, readerVisit } from "./visit";

/** The word list of a student and its repetition in growing distances. */
const DAY = 86_400_000;
const MOST_WORDS = 5000;
const KEY_WORDS = 15;
const PAGE = 50;
const MAX_BODY = 8000;
const LONGEST_LEMMA = 60;
const LONGEST_SENTENCE = 400;
/** A word in this box is learned. */
const LEARNED_BOX = 5;
/** Days until a word is asked again, by the box it has reached. */
const DISTANCES = [0, 1, 2, 4, 8, 16, 32];
const AFTER_MISTAKE_MS = 600_000;

const plainText = (paragraph: Paragraph) => paragraph.map((part) => (Array.isArray(part) ? part[0] : part)).join("");
const countOf = (db: Database, userId: number) => db.$count(userVocab, eq(userVocab.userId, userId));

/** The sentence around the place `at` of a text. */
function sentenceAt(text: string, at: number): string {
  const ends = [".", "!", "?"];
  const start = Math.max(0, ...ends.map((end) => text.lastIndexOf(end, at - 1) + 1));
  const next = ends.map((end) => text.indexOf(end, at)).filter((index) => index >= 0);
  return text.slice(start, next.length ? Math.min(...next) + 1 : text.length).trim();
}

const wordSchema = z.object({ a: integer(), pi: integer(), ti: integer(), all: flag });

export async function saveWord(c: Context<StudentApi>) {
  const body = await bodyOf(c, MAX_BODY, wordSchema);
  const { student, article } = await articleVisit(c, body.a);
  if (body.all) return saveKeyWords(c.var.db, student.id, article);
  // the record comes from the stored article, never from the browser
  const paragraph = paragraphsOf(article)[body.pi] ?? [];
  const part = paragraph[body.ti];
  const word = Array.isArray(part) ? wordsOf(article)[part[1]] : undefined;
  if (!word || !Array.isArray(part)) return failure("word", 400);
  if ((await countOf(c.var.db, student.id)) >= MOST_WORDS) return failure("full", 400);
  const sentence = sentenceAt(plainText(paragraph), plainText(paragraph.slice(0, body.ti)).length);
  const now = timestamp();
  await c.var.db
    .insert(userVocab)
    .values({
      userId: student.id,
      lemma: cleanText(word.l, LONGEST_LEMMA),
      info: JSON.stringify({ ...word, s: part[0], lv: article.lv }),
      sentence: sentence.slice(0, LONGEST_SENTENCE),
      articleId: article.id,
      created: now,
      box: 0,
      due: now,
    })
    .onConflictDoUpdate({
      target: [userVocab.userId, userVocab.lemma],
      set: { info: sql`excluded.info`, sentence: sql`excluded.sentence`, articleId: sql`excluded.article_id` },
    });
  return json({ ok: true, lemma: word.l });
}

/** All key words of a magazine text at once; words the student has already keep their record and their box. */
async function saveKeyWords(db: Database, userId: number, article: Article) {
  const keys = parseJson<{ key?: Word[] }>(article.pack)?.key;
  if (!Array.isArray(keys)) return failure("gone", 404);
  const paragraphs = paragraphsOf(article);
  const words = wordsOf(article);
  const sentences = paragraphs
    .map(plainText)
    .join(" ")
    .split(/(?<=[.!?])\s+/);
  const parts = paragraphs.flat().filter(Array.isArray) as [string, number][];
  const now = timestamp();
  const [first, ...others] = keys.slice(0, KEY_WORDS).map((key) => {
    const part = parts.find(([, index]) => words[index]?.l === key.l && words[index]?.k);
    const written = part?.[0] ?? key.l;
    const record = { ...(part ? words[part[1]] : key), s: written, lv: article.lv };
    const sentence = (sentences.find((one) => one.includes(written)) ?? "").slice(0, LONGEST_SENTENCE);
    return db
      .insert(userVocab)
      .select(
        sql`SELECT NULL, ${userId}, ${cleanText(key.l, LONGEST_LEMMA)}, ${JSON.stringify(record)}, ${sentence}, ${article.id}, ${now}, 0, ${now} WHERE (SELECT COUNT(*) FROM ${userVocab} WHERE ${userVocab.userId} = ${userId}) < ${MOST_WORDS}`,
      )
      .onConflictDoNothing();
  });
  if (first) await db.batch([first, ...others]);
  return json({ ok: true, n: keys.length });
}

function filterOf(userId: number, { q, lv, st }: Record<string, string | undefined>): SQL | undefined {
  const search = `%${cleanText(q, 40).replace(/[%_]/g, "")}%`;
  return and(
    eq(userVocab.userId, userId),
    cleanText(q, 40) ? or(like(userVocab.lemma, search), like(userVocab.info, search)) : undefined,
    isLevel(lv) ? like(userVocab.info, `%"lv":"${lv}"%`) : undefined,
    st === "due" ? and(lte(userVocab.due, timestamp()), lt(userVocab.box, LEARNED_BOX)) : undefined,
    st === "learned" ? gte(userVocab.box, LEARNED_BOX) : undefined,
  );
}

export async function wordList(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const query = c.req.query();
  const page = Math.max(0, toInteger(query.page));
  const { rows } = await readerVisit(
    c,
    db
      .select({
        id: userVocab.id,
        lemma: userVocab.lemma,
        info: userVocab.info,
        sentence: userVocab.sentence,
        article_id: userVocab.articleId,
        created: userVocab.created,
        box: userVocab.box,
        due: userVocab.due,
        title: readingArticles.title,
      })
      .from(userVocab)
      .leftJoin(readingArticles, eq(readingArticles.id, userVocab.articleId))
      .where(filterOf(session.userId, query))
      .orderBy(desc(userVocab.created))
      .limit(PAGE)
      .offset(page * PAGE),
    db
      .select({
        total: sql<number>`COUNT(*)`,
        learned: sql<number | null>`SUM(${userVocab.box} >= ${LEARNED_BOX})`,
        due: sql<number | null>`SUM(${userVocab.box} < ${LEARNED_BOX} AND ${userVocab.due} <= ${timestamp()})`,
      })
      .from(userVocab)
      .where(eq(userVocab.userId, session.userId)),
  );
  const [words, [count]] = rows;
  return json({
    ok: true,
    items: words.map((word) => ({ ...word, info: parseJson(word.info) ?? {} })),
    total: count?.total ?? 0,
    learned: count?.learned ?? 0,
    due: count?.due ?? 0,
    page,
  });
}

const reviewSchema = z.object({ id: integer(), ok: flag });

export async function reviewWord(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const body = await bodyOf(c, MAX_BODY, reviewSchema);
  const mine = and(eq(userVocab.id, body.id), eq(userVocab.userId, session.userId));
  const { rows } = await readerVisit(c, db.select({ box: userVocab.box }).from(userVocab).where(mine));
  const [[word]] = rows;
  if (!word) return json({ ok: false }, 404);
  const box = body.ok ? Math.min(DISTANCES.length - 1, word.box + 1) : 0;
  const wait = body.ok ? (DISTANCES[box] ?? 0) * DAY : AFTER_MISTAKE_MS;
  await db
    .update(userVocab)
    .set({ box, due: new Date(Date.now() + wait).toISOString() })
    .where(mine);
  return json({ ok: true, box });
}

export async function deleteWord(c: Context<StudentApi>) {
  const { id } = await bodyOf(c, MAX_BODY, z.object({ id: integer() }));
  const { student } = await readerVisit(c);
  await c.var.db.delete(userVocab).where(and(eq(userVocab.id, id), eq(userVocab.userId, student.id)));
  return json({ ok: true });
}
