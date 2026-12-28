import { sql } from "drizzle-orm";
import type { Context } from "hono";
import { studentVisit, subscriptionRefusal } from "../access/visit";
import type { StudentApi } from "../api/context";
import { existingWorker } from "../api/existing-worker";
import { assignmentsOf } from "../course/assignments";
import { courseOf, courseRefusal } from "../course/routes";
import { courseQueries } from "../course/state";
import type { Database, RowsOf } from "../db/client";
import { hits } from "../db/schema";
import { homeworkList, homeworkQueries, usesReceipts } from "../homework/list";
import { dayAnswer } from "../plan/day";
import { evidenceQueries } from "../plan/evidence";
import { booksInProgress, booksQuery } from "../progress/books";
import { savedProgressQuery, savedProgressText } from "../progress/learn";
import { sendParentMail } from "../progress/parent-mail";
import { isLanguage, readyJson } from "../shared/http";
import { isLevel } from "../shared/levels";
import { currentLevelOf, currentLevelQuery } from "../shared/subscription";
import { today } from "../shared/values";
import { OVERVIEW_SETTINGS, overviewAnswer, overviewQueries, teamSession } from "./overview";

const KEEP_COUNT_SECONDS = 40 * 86_400;
const countVisit = (db: Database) =>
  db
    .insert(hits)
    .values({ k: `m:activity_visit:${today()}`, n: 1, exp: Math.floor(Date.now() / 1000) + KEEP_COUNT_SECONDS })
    .onConflictDoUpdate({ target: hits.k, set: { n: sql`${hits.n} + 1` } });

/**
 * /api/me?pre=1: the account together with the answers its first screen needs (`pre`: address → answer). One request of
 * the Worker and one way to the database instead of six of each.
 */
export async function firstScreen(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { userId } = session;
  const team = await teamSession(c);
  const read = [
    overviewQueries(db, userId, team),
    [savedProgressQuery(db, userId), booksQuery(db, userId)],
    evidenceQueries(db, userId),
    courseQueries(db, userId, currentLevelQuery(userId)),
    homeworkQueries(db, userId),
  ] as const;
  const { rows, ...visit } = await studentVisit(c, { settings: OVERVIEW_SETTINGS, queries: read.flat() });
  const [overviewRows, progressRows, evidence, courseRows, homeworkRows] = inGroups(read, rows);
  const [saved, books] = progressRows;

  const url = new URL(c.req.url);
  const asked = url.searchParams;
  if (asked.get("v") === "1") c.executionCtx.waitUntil(countVisit(db).then(ignore, ignore));
  const ofExistingWorker = (path: string) =>
    existingWorker(new Request(new URL(path, url).href, c.req.raw), c.env, c.executionCtx);
  sendParentMail(c);

  const { student, subscription } = visit;
  const pre: Record<string, string> = { "/api/me/learn": savedProgressText(saved) };
  const add = (path: string, answer: unknown) => {
    pre[path] = JSON.stringify(answer);
  };
  const settingsOfSite = asked.get("c") === "1" ? ofExistingWorker("/api/config") : null;
  const own = await overviewAnswer(c, visit, overviewRows, team);
  if (subscription) {
    const wanted = asked.get("l") || student.lang;
    const language = isLanguage(wanted) ? wanted : "ar";
    add("/api/me/continue", { ok: true, items: booksInProgress(student, books) });
    add(`/api/me/day?l=${language}`, await dayAnswer(c.env.ASSETS, visit, evidence, { language }));
    const level = currentLevelOf(subscription);
    if (isLevel(level)) {
      const [progress, overrides, handedIn] = courseRows;
      const [course, tasks] = await Promise.all([
        courseOf(c, visit, level, { progress, overrides, handedIn }, evidence),
        assignmentsOf(db, c.env.ASSETS, level),
      ]);
      if (!courseRefusal(visit, level)) add(`/api/me/course?lv=${level}`, course);
      if (!subscriptionRefusal(visit)) {
        const rules = { level, tasks, course, withReceipts: usesReceipts(c) };
        add("/api/me/assignments", homeworkList({ ...visit, subscription }, rules, homeworkRows));
      }
    }
  }
  const siteAnswer = await settingsOfSite;
  if (siteAnswer?.ok) pre["/api/config"] = await siteAnswer.text();
  // the parts are ready text, so that nothing is read and written twice
  const parts = Object.entries(pre).map(([path, answer]) => `${JSON.stringify(path)}:${answer}`);
  return readyJson(`${JSON.stringify(own).slice(0, -1)},"pre":{${parts.join(",")}}}`);
}

const ignore = () => undefined;
type Groups<T extends readonly (readonly unknown[])[]> = { readonly [K in keyof T]: RowsOf<T[K]> };

/** The rows of one batch in the groups of queries they were asked for. */
function inGroups<const T extends readonly (readonly unknown[])[]>(queries: T, rows: readonly unknown[]): Groups<T> {
  const ends = queries.map((_, index) => queries.slice(0, index + 1).flat().length);
  return ends.map((end, index) => rows.slice(ends[index - 1] ?? 0, end)) as unknown as Groups<T>;
}
