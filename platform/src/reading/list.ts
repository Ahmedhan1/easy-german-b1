import { and, desc, eq, gt, gte, isNotNull, or, sql } from "drizzle-orm";
import type { Context } from "hono";
import type { StudentApi } from "../api/context";
import type { Database } from "../db/client";
import { magazineDays, readingArticles, readingProgress, readingRuns, xpEvents } from "../db/schema";
import { publishTopic } from "../magazine/publish";
import { json } from "../shared/http";
import { today } from "../shared/values";
import { cardOf, isPublished, openSince, PRACTICE } from "./article";
import { RUN_MS, writeToday } from "./daily-run";
import { streakOf, streakQuery } from "./experience";
import { addPracticeText } from "./practice";
import { readerVisit } from "./visit";
import { workshopOf } from "./workshop";

const MOST_ARTICLES = 90;
const LONGEST_HISTORY = 100;

const cardColumns = {
  id: readingArticles.id,
  lv: readingArticles.lv,
  cat: readingArticles.cat,
  title: readingArticles.title,
  summary: readingArticles.summary,
  img: readingArticles.img,
  alt: readingArticles.alt,
  minutes: readingArticles.minutes,
  publishedAt: readingArticles.publishedAt,
  src: readingArticles.src,
  status: readingArticles.status,
  topic: readingArticles.topic,
  ar: sql<string | null>`json_extract(${readingArticles.pack}, '$.ar')`,
  recordings: sql<number | null>`json_array_length(${readingArticles.pack}, '$.audio')`,
};

const openArticles = (db: Database, days: number) =>
  db
    .select(cardColumns)
    .from(readingArticles)
    .where(
      and(
        eq(readingArticles.status, "published"),
        gt(readingArticles.publishedAt, openSince(days)),
        or(sql`COALESCE(${readingArticles.by}, '') <> ${PRACTICE}`, gte(readingArticles.publishedAt, today())),
      ),
    )
    .orderBy(desc(readingArticles.publishedAt), readingArticles.lv)
    .limit(MOST_ARTICLES);

const history = (db: Database, userId: number) =>
  db
    .select({ ...cardColumns, done: readingProgress.done, best: readingProgress.best })
    .from(readingProgress)
    .innerJoin(readingArticles, eq(readingArticles.id, readingProgress.articleId))
    .where(eq(readingProgress.userId, userId))
    .orderBy(desc(readingProgress.opened))
    .limit(LONGEST_HISTORY);

/** What tells whether somebody has already been here today: the first visit of a day publishes its texts. */
const preparations = (db: Database) =>
  [
    db.select({ day: magazineDays.day }).from(magazineDays).where(eq(magazineDays.day, today())),
    db
      .select({ day: readingRuns.day })
      .from(readingRuns)
      .where(
        and(
          eq(readingRuns.day, today()),
          or(isNotNull(readingRuns.finished), gt(readingRuns.started, new Date(Date.now() - RUN_MS).toISOString())),
        ),
      ),
  ] as const;

/** The articles that are open, the ones this student has opened, and their streak. */
export async function readingList(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { rules, rows } = await readerVisit(
    c,
    ...preparations(db),
    history(db, session.userId),
    streakQuery(db, session.userId),
    db
      .select({ sum: sql<number>`COALESCE(SUM(${xpEvents.pts}), 0)` })
      .from(xpEvents)
      .where(eq(xpEvents.userId, session.userId)),
  );
  const [published, run, opened, days, [earned]] = rows;
  if (rules.daily && !run.length) {
    const work = workshopOf(c).then((workshop) => writeToday(workshop, false));
    c.executionCtx.waitUntil(work.catch((error: unknown) => console.error("daily reading", error)));
  }
  // the cron publishes the magazine; whoever comes before it, or while it is down, does it here
  if (rules.mag && !published.length) {
    await publishTopic(db, c.env.ASSETS).catch((error: unknown) => console.error("magazine", error));
  }
  let open = await openArticles(db, rules.days);
  // a practice text has a negative number; it only stands in for a day without an article
  const editorial = open.filter(({ id }) => id > 0);
  if (!open.length && rules.practice) {
    await addPracticeText(db);
    open = await openArticles(db, rules.days);
  }
  const items = editorial.length || !rules.practice ? editorial : open;
  const progress = new Map(opened.map((one) => [one.id, one]));
  return json({
    ok: true,
    days: rules.days,
    xp: rules.xp,
    earned: earned?.sum ?? 0,
    need: rules.pass,
    items: items.map((article) => cardOf(article, progress.get(article.id))),
    history: opened.map((article) => ({ ...cardOf(article, article), expired: !isPublished(article, rules.days) })),
    streak: streakOf(days),
  });
}

const RECENT = 20;

export async function experience(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const mine = eq(xpEvents.userId, session.userId);
  const { rows } = await readerVisit(
    c,
    db
      .select({ sum: sql<number>`COALESCE(SUM(${xpEvents.pts}), 0)` })
      .from(xpEvents)
      .where(mine),
    db
      .select({ ev: xpEvents.ev, pts: xpEvents.pts, created: xpEvents.created })
      .from(xpEvents)
      .where(mine)
      .orderBy(desc(xpEvents.created))
      .limit(RECENT),
    streakQuery(db, session.userId),
  );
  const [[total], recent, days] = rows;
  return json({ ok: true, total: total?.sum ?? 0, streak: streakOf(days), recent });
}
