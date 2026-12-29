import { asc, count, eq, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { magazineBank, magazineDays, readingArticles } from "../db/schema";
import type { Question, WordRecord } from "../reading/article";
import { analyse } from "../reading/word-analysis";
import { LEVELS } from "../shared/levels";
import { timestamp, today } from "../shared/values";

/**
 * The daily magazine: one topic a day, written at five levels. A bank of finished texts feeds it, written by hand or by
 * the language model (write.ts); an old topic returns before the page is empty.
 */
export interface KeyWord {
  /** How it stands in the text. */
  s: string[];
  l: string;
  g?: string;
  ar: string;
  en: string;
  au?: string;
}
/** A text of the bank at one level. */
export interface MagazineText {
  key: string;
  lv: string;
  cat: string;
  title: string;
  summary?: string;
  paras: string[];
  quiz: Question[];
  img?: string;
  /** The Arabic title and a summary. */
  ar?: string;
  sum_ar?: string;
  gloss?: KeyWord[];
  gram?: { t: string; ar: string; en?: string; ex: string } | null;
  /** A question to the reader. */
  talk?: string;
  audio?: string[];
  src?: { name?: string; url?: string; lic?: string; lic_url?: string };
}
/** Who wrote a text: the team, or the language model. */
export const BY_MODEL = "ai";
const topicOf = (key: string) => `mag:${key}`;
const WORDS_PER_MINUTE = 110;

/** The words of a text; the explanation of its key words comes before the lexicon. */
async function wordsOf(assets: Fetcher, { paras, lv, gloss = [] }: MagazineText, by: string) {
  const analysis = await analyse(assets, paras, { level: lv });
  const { words } = analysis;
  const own = new Map<string, WordRecord>();
  for (const { s, l, g = "", ar, en, au } of gloss) {
    const record = { l, p: g ? "Nomen" : "", g, pl: "", inf: "", sep: "", ar, en, src: by === BY_MODEL ? "ai" : "lex" };
    for (const form of s) own.set(form, { ...record, k: 1, ...(au && { au }) });
  }
  const places = new Map<WordRecord, number>();
  for (const part of analysis.paras.flat()) {
    if (!Array.isArray(part)) continue;
    const [form, place] = part;
    const record = own.get(form) ?? own.get(form.charAt(0).toLowerCase() + form.slice(1));
    if (!record) continue;
    const known = words[place];
    if (!places.has(record)) {
      if (known?.l === record.l) {
        Object.assign(record, { pl: known.pl, inf: known.inf, sep: known.sep, p: known.p || record.p });
      }
      places.set(record, words.push(record) - 1);
    }
    part[1] = places.get(record) ?? place;
  }
  return analysis;
}

async function articleOf(assets: Fetcher, text: MagazineText, by: string, now: string) {
  const { paras, words, stats } = await wordsOf(assets, text, by);
  const { gloss = [] } = text;
  const pack = {
    ...{ k: text.key, ar: text.ar || "", sum_ar: text.sum_ar || "", gram: text.gram || null, talk: text.talk || "" },
    audio: text.audio || [],
    key: gloss.map(({ l, g, ar, en, au }) => ({ l, g: g || "", ar, en, au: au || "" })),
    ai: by === BY_MODEL ? 1 : 0,
  };
  const length = text.paras.join(" ").split(/\s+/).length;
  return {
    ...{ lv: text.lv, cat: text.cat, title: text.title, summary: text.summary || "", img: text.img || "", alt: "" },
    ...{ paras: JSON.stringify(paras), words: JSON.stringify(words), quiz: JSON.stringify(text.quiz) },
    ...{ src: JSON.stringify(text.src ?? {}), checks: JSON.stringify(stats), pack: JSON.stringify(pack) },
    minutes: Math.max(1, Math.round(length / WORDS_PER_MINUTE)),
    ...{ created: now, status: "published", publishedAt: now, by: `mag-${by}`, topic: topicOf(text.key) },
  } satisfies typeof readingArticles.$inferInsert;
}

type Published =
  { day: string; done: true } | { day: string; error: string } | { day: string; key: string; published: true };

/** The topic of today at all five levels or not at all; `chosen`: the one the team wants instead. */
export async function publishTopic(db: Database, assets: Fetcher, chosen?: string): Promise<Published> {
  const day = today();
  const isDone = () => db.$count(magazineDays, eq(magazineDays.day, day));
  if (!chosen && (await isDone())) return { day, done: true };
  const isReady = eq(magazineBank.status, "ready");
  const lastUse = sql<string | null>`MAX(${magazineBank.used})`;
  const [next] = await db
    .select({ key: magazineBank.key })
    .from(magazineBank)
    .where(chosen ? sql`${isReady} AND ${magazineBank.key} = ${chosen}` : isReady)
    .groupBy(magazineBank.key)
    .having(eq(count(), LEVELS.length))
    .orderBy(sql`COALESCE(${lastUse}, '')`, sql`MIN(${magazineBank.id})`)
    .limit(1);
  if (!next) return { day, error: "the bank has no complete topic" };
  const { key } = next;
  const now = timestamp();
  const topic = eq(readingArticles.topic, topicOf(key));
  const entry = db.insert(magazineDays).values({ day, key, created: now });
  const marks = [
    chosen ? entry.onConflictDoUpdate({ target: magazineDays.day, set: { key, created: now } }) : entry,
    db.update(magazineBank).set({ used: now }).where(eq(magazineBank.key, key)),
  ] as const;
  try {
    const [[before], texts] = await db.batch([
      db
        .select({ n: count().as("n") })
        .from(readingArticles)
        .where(topic),
      db
        .select()
        .from(magazineBank)
        .where(sql`${isReady} AND ${magazineBank.key} = ${key}`)
        .orderBy(asc(magazineBank.id)),
    ]);
    if ((before?.n ?? 0) >= LEVELS.length) {
      await db.batch([
        ...marks,
        db.update(readingArticles).set({ status: "published", publishedAt: now }).where(topic),
      ]);
    } else {
      const rows = await Promise.all(
        texts.map(({ data, by }) => articleOf(assets, JSON.parse(data) as MagazineText, by, now)),
      );
      await db.batch([...marks, ...rows.map((row) => db.insert(readingArticles).values(row))]);
    }
  } catch (error) {
    // another visitor was faster
    if (await isDone()) return { day, done: true };
    throw error;
  }
  return { day, key, published: true };
}
