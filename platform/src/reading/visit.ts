import { and, eq } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import type { Context } from "hono";
import { studentVisit } from "../access/visit";
import type { StudentApi } from "../api/context";
import { refuse } from "../api/refuse";
import type { Database } from "../db/client";
import { readingArticles, readingProgress } from "../db/schema";
import { isOpen } from "./article";
import { mayRead, READING_SETTING, readingRules } from "./rules";

/** A student who may use the daily reading, and the rows of `queries`. */
export async function readerVisit<const Queries extends readonly BatchItem<"sqlite">[]>(
  c: Context<StudentApi>,
  ...queries: Queries
) {
  const visit = await studentVisit(c, { settings: [READING_SETTING], queries });
  const rules = readingRules(visit.setting(READING_SETTING));
  if (!mayRead(rules, visit.access)) refuse("off", 403);
  return { ...visit, rules };
}

const articleQueries = (db: Database, userId: number, articleId: number) =>
  [
    db.select().from(readingArticles).where(eq(readingArticles.id, articleId)),
    db
      .select()
      .from(readingProgress)
      .where(and(eq(readingProgress.userId, userId), eq(readingProgress.articleId, articleId))),
  ] as const;

/** One article, if this student may open it: an open one, or one they opened while it was; the team also sees drafts. */
export async function articleVisit(c: Context<StudentApi>, articleId: number) {
  const { rows, ...visit } = await readerVisit(c, ...articleQueries(c.var.db, c.var.session.userId, articleId));
  const [[article], [progress]] = rows;
  if (!article) return refuse("gone", 404);
  const open = isOpen(article, visit.rules);
  const wasOpened = Boolean(progress) && ["published", "archived"].includes(article.status);
  if (!visit.access.all && !open && !wasOpened) return refuse("gone", 404);
  return { ...visit, article, progress, open };
}
