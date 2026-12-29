import { and, asc, count, eq, gte, isNull, lt, sql } from "drizzle-orm";
import { readingArticles, readingBriefs, readingRuns } from "../db/schema";
import { clamp, parseJson, timestamp, today, toInteger } from "../shared/values";
import { openSince } from "./article";
import { collectBriefs, isAllowedSource, type Source } from "./sources";
import { analyse } from "./word-analysis";
import type { Workshop } from "./workshop";
import { issuesOf, writeArticle } from "./writing";

/**
 * Writes the articles of a day: brief → article → checks → draft, or published when the team allows that and every check
 * passes. Fewer good briefs make fewer articles, never filler.
 */
const PIPELINE = "pipeline";
/** A run of the pipeline that has not finished after this time was cut off. */
export const RUN_MS = 120_000;
/** What goes on after an answer ends after 30 seconds: the next visit goes on. */
const WORKING_MS = 14_000;
const ATTEMPTS = 2;
const BRIEFS = 30;
const RECENT_DAYS = 30;
const WORDS_PER_MINUTE = 120;

type Brief = typeof readingBriefs.$inferSelect;

/** One run a day; one that was cut off is taken up again. */
async function claimDay({ assistant: { db } }: Workshop): Promise<boolean> {
  const started = timestamp();
  const wasCutOff = and(
    isNull(readingRuns.finished),
    lt(readingRuns.started, new Date(Date.now() - RUN_MS).toISOString()),
  );
  const claimed = await db
    .insert(readingRuns)
    .values({ day: today(), started, state: "{}" })
    .onConflictDoUpdate({ target: readingRuns.day, set: { started }, setWhere: wasCutOff })
    .returning({ day: readingRuns.day });
  return claimed.length > 0;
}

/** One brief of every category first, then the rest in their order. */
function varied(briefs: readonly Brief[]): Brief[] {
  const seen = new Set<string | null>();
  const first = briefs.filter(({ cat }) => !seen.has(cat) && seen.add(cat));
  return [...first, ...briefs.filter((brief) => !first.includes(brief))];
}

/** The article of a brief: its row, or why there is none. */
async function articleOf(
  { assistant, assets, rules }: Workshop,
  brief: Brief,
  source: Source,
  recent: readonly string[],
) {
  const wanted = { ...brief, lv: brief.lv ?? "" };
  let why = "";
  let draft: Awaited<ReturnType<typeof writeArticle>> | undefined;
  for (let attempt = 0; attempt < ATTEMPTS && !draft; attempt++) {
    draft = await writeArticle(assistant, wanted).catch((error: unknown) => {
      why = (error instanceof Error ? error.message : String(error)).slice(0, 200);
      return undefined;
    });
  }
  if (!draft) return { why };
  const issues = issuesOf(draft, wanted, recent);
  const { paras, words, stats } = await analyse(assets, draft.paras.slice(0, 40), { level: wanted.lv, assistant });
  const isPublished = rules.auto && !issues.length;
  const now = timestamp();
  const { pic } = source;
  return {
    issues,
    row: {
      ...{ lv: wanted.lv, cat: brief.cat, topic: brief.topic, created: now, by: PIPELINE },
      ...{ title: draft.title || brief.topic, summary: draft.summary, src: brief.src || "{}" },
      ...{ paras: JSON.stringify(paras), words: JSON.stringify(words), quiz: JSON.stringify(draft.quiz.slice(0, 8)) },
      ...{ img: pic?.url.slice(0, 400) ?? "", alt: pic ? source.name.replace(/^Wikipedia – /, "") : draft.alt },
      minutes: Math.max(1, Math.round(stats.words / WORDS_PER_MINUTE)),
      checks: JSON.stringify({ ...stats, issues }),
      status: isPublished ? "published" : "draft",
      publishedAt: isPublished ? now : null,
    } satisfies typeof readingArticles.$inferInsert,
  };
}

/** The run of a day, or one more that the team asked for (`isAsked`). */
export async function writeToday(workshop: Workshop, isAsked: boolean) {
  const { assistant, rules } = workshop;
  const { db } = assistant;
  const startedAt = Date.now();
  if (!(await claimDay(workshop)) && !isAsked) return { ok: true, skipped: "already ran today" };

  const target = clamp(toInteger(rules.target, 5), 1, 10);
  const openBriefs = db
    .select()
    .from(readingBriefs)
    .where(eq(readingBriefs.status, "new"))
    .orderBy(asc(readingBriefs.id))
    .limit(BRIEFS);
  const [[done], titles, waiting] = await db.batch([
    db
      .select({ n: count().as("n") })
      .from(readingArticles)
      .where(and(eq(readingArticles.by, PIPELINE), gte(readingArticles.created, today()))),
    db
      .select({ title: readingArticles.title })
      .from(readingArticles)
      .where(gte(readingArticles.created, openSince(RECENT_DAYS))),
    openBriefs,
  ]);
  const made = isAsked ? 0 : (done?.n ?? 0);
  const missing = target - made - waiting.length;
  const found = rules.collect && missing > 0 ? await collectBriefs(db, missing).catch(() => 0) : 0;
  const briefs = varied(found ? await openBriefs : waiting).slice(0, Math.max(0, target - made));

  const recent = titles.map(({ title }) => title);
  const failed: { brief: number; why: string }[] = [];
  const articles: { id: number; brief: number; status: string; issues: string[] }[] = [];
  const state = () => {
    const published = articles.filter(({ status }) => status === "published").length;
    return { target, made: articles.length, published, drafts: articles.length - published, failed, articles };
  };
  const giveUp = async (brief: number, why: string, reason = why) => {
    failed.push({ brief, why });
    await db.update(readingBriefs).set({ status: "failed", reason }).where(eq(readingBriefs.id, brief));
  };
  for (const brief of briefs) {
    if (!isAsked && Date.now() - startedAt > WORKING_MS) return { ok: true, ...state(), partial: true };
    const source = parseJson<Source>(brief.src);
    if (!source || !isAllowedSource(source)) {
      await giveUp(brief.id, "Check the source URL and reuse licence");
      continue;
    }
    const { row, issues, why } = await articleOf(workshop, brief, source, recent);
    if (!row) {
      await giveUp(brief.id, why, why || "no answer");
      continue;
    }
    const [[added]] = await db.batch([
      db.insert(readingArticles).values(row).returning({ id: readingArticles.id }),
      db
        .update(readingBriefs)
        .set({ status: "used", articleId: sql`last_insert_rowid()`, reason: issues.join(" | ").slice(0, 500) })
        .where(eq(readingBriefs.id, brief.id)),
    ]);
    recent.push(row.title);
    articles.push({ id: added?.id ?? 0, brief: brief.id, status: row.status, issues });
  }
  const short = Math.max(0, target - made - articles.length);
  const reason = failed.length ? "some briefs failed" : "not enough new briefs";
  const result = { ...state(), short, why_short: short ? reason : "", force: isAsked };
  await db
    .update(readingRuns)
    .set({ finished: timestamp(), state: JSON.stringify(result) })
    .where(eq(readingRuns.day, today()));
  return { ok: true, ...result };
}
