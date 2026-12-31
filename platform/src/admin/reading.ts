import { and, asc, countDistinct, desc, eq, gt, gte, lte, max, ne, type SQL, sql } from "drizzle-orm";
import type { Context } from "hono";
import type { Database } from "../db/client";
import {
  magazineBank,
  magazineDays,
  magazineTopics,
  readingArticles,
  readingBriefs,
  readingProgress,
  readingRuns,
  reports,
  serviceState,
  settings,
  users,
} from "../db/schema";
import { CATEGORIES, isPublished, openSince, paragraphsOf, questionsOf, wordsOf } from "../reading/article";
import { READING_SETTING, type ReadingRules, readingRules } from "../reading/rules";
import { cleanText, json } from "../shared/http";
import { storedRow } from "../shared/stored-row";
import { parseJson, toInteger } from "../shared/values";
import type { AdminApi } from "./staff";

/** The daily reading in the admin area: the articles, what the program writes, the magazine, and reports of words. */
const SHOWN = 100;
const DAYS = 14;
const TOPICS = 20;

async function article(db: Database, rules: ReadingRules, id: number) {
  const [row] = await db.select().from(readingArticles).where(eq(readingArticles.id, id));
  if (!row) return json({ ok: false }, 404);
  const contents = {
    ...{ paras: paragraphsOf(row), words: wordsOf(row), quiz: questionsOf(row) },
    ...{ src: parseJson(row.src) ?? {}, checks: parseJson(row.checks) ?? {} },
  };
  return json({
    ok: true,
    a: { ...storedRow(readingArticles, row), ...contents, active: isPublished(row, rules.days) },
  });
}

async function pipeline(db: Database, { auto, daily, target }: ReadingRules) {
  const [briefs, runs] = await db.batch([
    db
      .select({
        ...{ id: readingBriefs.id, created: readingBriefs.created, topic: readingBriefs.topic, cat: readingBriefs.cat },
        ...{ lv: readingBriefs.lv, status: readingBriefs.status, reason: readingBriefs.reason },
        article_id: readingBriefs.articleId,
        chars: sql<number>`length(${readingBriefs.facts})`.as("chars"),
      })
      .from(readingBriefs)
      .orderBy(desc(readingBriefs.id))
      .limit(SHOWN),
    db.select().from(readingRuns).orderBy(desc(readingRuns.day)).limit(DAYS),
  ]);
  const days = runs.map((run) => ({ ...run, state: parseJson(run.state) ?? {} }));
  return json({ ok: true, auto, daily, target, briefs, runs: days });
}

async function magazine(db: Database, rules: ReadingRules) {
  const { key, lv, by, used, status, cat, data, id } = magazineBank;
  const field = (name: string) => sql`json_extract(${data}, ${sql.raw(`'$.${name}'`)})`;
  const opened = sql<string>`substr(${readingProgress.opened}, 1, 10)`;
  const [rows, [tick], days, topics, reads] = await db.batch([
    db
      .select({
        key,
        by: sql<string>`MAX(${by})`.as("by"),
        used: sql<string | null>`MAX(${used})`.as("used"),
        n: sql<number>`COUNT(*)`.as("n"),
        ok: sql<number>`MIN(${status} = 'ready')`.as("ok"),
        title: sql<string | null>`MAX(CASE WHEN ${lv} = 'B1' THEN ${field("title")} END)`.as("title"),
        ar: sql<string | null>`MAX(${field("ar")})`.as("ar"),
        cat: sql<string | null>`MAX(${cat})`.as("cat"),
        au: sql<number>`SUM(COALESCE(json_array_length(${data}, '$.audio'), 0) > 0)`.as("au"),
        id: sql<number>`MIN(${id})`.as("id"),
      })
      .from(magazineBank)
      .groupBy(key)
      .orderBy(sql`MIN(${id})`),
    db.select().from(serviceState).where(eq(serviceState.k, "tick")),
    db
      .select({ day: magazineDays.day, key: magazineDays.key })
      .from(magazineDays)
      .orderBy(desc(magazineDays.day))
      .limit(DAYS),
    db
      .select({
        ...{ key: magazineTopics.key, title: magazineTopics.title, status: magazineTopics.status },
        ...{ tries: magazineTopics.tries, reason: magazineTopics.reason, updated: magazineTopics.updated },
      })
      .from(magazineTopics)
      .where(ne(magazineTopics.status, "done"))
      .orderBy(desc(magazineTopics.created))
      .limit(TOPICS),
    db
      .select({
        day: opened.as("day"),
        readers: sql<number>`COUNT(DISTINCT ${readingProgress.userId})`.as("readers"),
        opened: sql<number>`COUNT(*)`.as("opened"),
        done: sql<number>`COUNT(${readingProgress.done})`.as("done"),
      })
      .from(readingProgress)
      .where(gte(readingProgress.opened, openSince(DAYS)))
      .groupBy(opened)
      .orderBy(desc(opened)),
  ]);
  return json({ ok: true, on: rules.mag, ai: rules.mag_ai, rows, days, topics, tick: tick ?? null, reads });
}

async function topicTexts(db: Database, key: string) {
  const texts = await db
    .select({ data: magazineBank.data })
    .from(magazineBank)
    .where(eq(magazineBank.key, key))
    .orderBy(asc(magazineBank.lv));
  return json({ ok: true, items: texts.map(({ data }) => JSON.parse(data)) });
}

async function openReports(db: Database) {
  const { id, ref, note, created, status } = reports;
  const rows = await db
    .select({ id, ref, note, created, status, name: users.name })
    .from(reports)
    .innerJoin(users, eq(users.id, reports.userId))
    .where(and(eq(status, "open"), eq(reports.kind, "word")))
    .orderBy(desc(id))
    .limit(SHOWN);
  return json({ ok: true, reports: rows });
}

/** The questions of films that students doubt: each once, those that most students doubt first. */
async function doubtedFilms(db: Database) {
  const { id, ref, note, created, userId } = reports;
  const rows = await db
    .select({ id: max(id), ref, note, created: max(created), students: countDistinct(userId) })
    .from(reports)
    .where(and(eq(reports.status, "open"), eq(reports.kind, "film")))
    .groupBy(ref)
    .orderBy(desc(countDistinct(userId)), desc(max(id)))
    .limit(SHOWN);
  return json({ ok: true, films: rows });
}

async function articles(db: Database, { days, enabled }: ReadingRules, wanted: string) {
  const { id, lv, cat, title, status, publishedAt, created, updated, minutes, img } = readingArticles;
  const since = openSince(days);
  const isPublic = eq(status, "published");
  const filters: Record<string, SQL | undefined> = {
    active: and(isPublic, gt(publishedAt, since)),
    expired: and(isPublic, lte(publishedAt, since)),
    draft: eq(status, "draft"),
    archived: eq(status, "archived"),
  };
  const [rows, [open]] = await db.batch([
    db
      .select({ id, lv, cat, title, status, publishedAt, created, updated, minutes, img })
      .from(readingArticles)
      .where(filters[wanted])
      .orderBy(desc(id))
      .limit(SHOWN),
    db
      .select({ n: sql<number>`COUNT(*)`.as("n") })
      .from(readingArticles)
      .where(filters.active),
  ]);
  const items = rows.map(({ publishedAt: published_at, ...row }) => ({
    ...{ ...row, published_at },
    active: isPublished({ status: row.status, publishedAt: published_at }, days),
  }));
  return json({ ok: true, days, enabled, active: open?.n ?? 0, cats: CATEGORIES, items });
}

export async function reading(c: Context<AdminApi>) {
  const { db } = c.var;
  const [setting] = await db.select().from(settings).where(eq(settings.key, READING_SETTING));
  const rules = readingRules(setting?.value);
  const { id, briefs, mag, magtext, reports: wantsReports, films, status } = c.req.query();
  if (id) return article(db, rules, toInteger(id));
  if (briefs) return pipeline(db, rules);
  if (mag) return magazine(db, rules);
  if (magtext) return topicTexts(db, cleanText(magtext, 60));
  if (wantsReports) return openReports(db);
  if (films) return doubtedFilms(db);
  return articles(db, rules, status ?? "");
}
