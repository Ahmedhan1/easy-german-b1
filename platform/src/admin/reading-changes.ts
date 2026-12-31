import { and, eq, inArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { magazineBank, magazineTopics, readingArticles, readingBriefs, reports } from "../db/schema";
import { publishTopic } from "../magazine/publish";
import { addTopic, fillBank } from "../magazine/write";
import { CATEGORIES } from "../reading/article";
import { writeToday } from "../reading/daily-run";
import { isAllowedSource, isBlocked, licenceAddress } from "../reading/sources";
import { analyse } from "../reading/word-analysis";
import { workshopOf } from "../reading/workshop";
import { anything, integer, text } from "../shared/fields";
import { failure, json } from "../shared/http";
import { isLevel } from "../shared/levels";
import { timestamp } from "../shared/values";
import { auditEntry } from "./audit";
import type { AdminApi } from "./staff";

/** What an administrator changes in the daily reading; every change is in the log. */
const MAX_BODY = 120_000;
const MOST_PARAGRAPHS = 40;
const MOST_QUESTIONS = 12;
const MOST_OPTIONS = 5;
const WORDS_PER_MINUTE = 120;
const SHORTEST_NAME = 3;
const SHORTEST_FACTS = 200;
const LONGEST_FACTS = 8000;

const TEXTS = {
  incomplete: "المستوى والعنوان والنص مطلوب",
  noTopic: "اكتب اسم صفحة ويكيبيديا بالألماني وعنوان عربي",
  blocked: "هذا الموضوع ليس من المواضيع التي ننشرها",
  noPage: "لم نجد صفحة مناسبة بهذا الاسم في ويكيبيديا الألمانية",
  source:
    "استخدم رابط مقال ‎/wiki/…‎ من ويكيبيديا الألمانية (CC BY-SA 4.0) أو ويكي الأخبار الألمانية (CC BY 2.5) واتأكد من رابط الرخصة.",
  brief: "المستوى والموضوع والحقائق (200 حرف على الأقل) والمصدر برخصته مطلوب",
};

const address = (maxLength: number) =>
  text(maxLength).transform((value) => (value.startsWith("https://") ? value : ""));
const EMPTY_SOURCE = { name: "", url: "", lic: "", lic_url: "" };
const source = z
  .object({ name: text(120), url: address(400), lic: text(80), lic_url: address(300) })
  .catch(EMPTY_SOURCE);
const longText = anything.transform((value) => (typeof value === "string" ? value.replace(/\r/g, "") : ""));
const list = anything.transform((value): unknown[] => (Array.isArray(value) ? value : []));
const question = z
  .object({ q: text(300), o: list.pipe(z.array(text(160))), a: integer(), x: text(400) })
  .transform(({ o, ...rest }) => ({ ...rest, o: o.filter(Boolean).slice(0, MOST_OPTIONS) }))
  .catch({ q: "", o: [], a: 0, x: "" });
const category = anything.transform((value) => (CATEGORIES.includes(String(value)) ? String(value) : "Gesellschaft"));

const changeSchema = z.object({
  ...{ action: text(12), id: integer(), lv: text(3), title: text(160), cat: category, src: source },
  // an article
  ...{ text: longText, summary: text(400), img: text(300), alt: text(300), quiz: list.pipe(z.array(question)) },
  // the magazine
  ...{ op: text(10), key: text(60), ar: text(90) },
  // a brief
  ...{ topic: text(160), facts: longText },
});
type Change = z.output<typeof changeSchema>;
type Work = (c: Context<AdminApi>, change: Change) => Promise<Response>;

const log = ({ var: { db, member } }: Context<AdminApi>, action: string, target: string | number, detail?: object) =>
  auditEntry(db, member, `reading.${action}`, target, detail);

const saveArticle: Work = async (c, change) => {
  const { db } = c.var;
  const { lv, title, id, summary, alt, cat, src } = change;
  const paragraphs = change.text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .slice(0, MOST_PARAGRAPHS);
  if (!isLevel(lv) || title.length < SHORTEST_NAME || !paragraphs.length) return failure(TEXTS.incomplete, 400);
  const quiz = change.quiz
    .slice(0, MOST_QUESTIONS)
    .filter(({ q, o, a }) => q && o.length >= 2 && a >= 0 && a < o.length)
    .map(({ q, o, a, x }) => ({ q, o, a, x }));
  const { assistant } = await workshopOf(c);
  const { paras, words, stats } = await analyse(c.env.ASSETS, paragraphs, { level: lv, assistant });
  const now = timestamp();
  const row = {
    ...{ lv, cat, title, summary, alt, img: /^(\/|https:\/\/)/.test(change.img) ? change.img : "" },
    ...{ paras: JSON.stringify(paras), words: JSON.stringify(words), quiz: JSON.stringify(quiz) },
    ...{ src: JSON.stringify(src), checks: JSON.stringify(stats) },
    minutes: Math.max(1, Math.round(paragraphs.join(" ").split(/\s+/).length / WORDS_PER_MINUTE)),
  };
  let saved = id;
  if (id) {
    // the recordings of a magazine text belong to its old wording
    const pack = sql`CASE WHEN ${readingArticles.pack} IS NOT NULL AND ${readingArticles.paras} <> ${row.paras}
      THEN json_set(${readingArticles.pack}, '$.audio', json('[]')) ELSE ${readingArticles.pack} END`;
    await db
      .update(readingArticles)
      .set({ ...row, pack, updated: now })
      .where(eq(readingArticles.id, id));
  } else {
    const [added] = await db
      .insert(readingArticles)
      .values({ ...row, created: now, status: "draft", by: "admin" })
      .returning({ id: readingArticles.id });
    saved = added?.id ?? 0;
  }
  await log(c, "save", saved, { title, lv, words: stats });
  return json({ ok: true, id: saved, stats });
};

const magazineWork: Record<string, (c: Context<AdminApi>, change: Change) => Promise<object | string>> = {
  today: ({ env, var: { db } }, { key }) => publishTopic(db, env.ASSETS, key),
  hold: setStatus,
  ready: setStatus,
  async topic(c, { title, ar, cat }) {
    const page = title.slice(0, 80).trim();
    if (page.length < SHORTEST_NAME || !ar) return TEXTS.noTopic;
    if (isBlocked(page)) return TEXTS.blocked;
    const { assistant } = await workshopOf(c);
    const added = await addTopic(assistant, { page, category: cat, picture: "", arabic: ar });
    return added.topic ? added : TEXTS.noPage;
  },
  step: async (c) => fillBank(await workshopOf(c)),
  async drop({ var: { db } }, { key }) {
    await db.update(magazineTopics).set({ status: "failed", reason: "stopped" }).where(eq(magazineTopics.key, key));
    return {};
  },
};
/** Holds a topic back, or lets it be published again. */
async function setStatus({ var: { db } }: Context<AdminApi>, { key, op }: Change) {
  await db.update(magazineBank).set({ status: op }).where(eq(magazineBank.key, key));
  return {};
}

const changeMagazine: Work = async (c, change) => {
  const { op, key, title } = change;
  const work = Object.hasOwn(magazineWork, op) ? magazineWork[op] : undefined;
  if (!work) return json({ ok: false }, 400);
  const result = await work(c, change);
  if (typeof result === "string") return failure(result, 400);
  await log(c, `mag.${op}`, key || title.slice(0, 80));
  return "error" in result ? json({ ok: false, error: result.error }, 400) : json({ ok: true, ...result });
};

const addBrief: Work = async (c, change) => {
  const { db } = c.var;
  const { lv, topic, cat, src } = change;
  const facts = change.facts.trim().slice(0, LONGEST_FACTS);
  if (!isAllowedSource(src)) return failure(TEXTS.source, 400);
  if (!isLevel(lv) || topic.length < SHORTEST_NAME || facts.length < SHORTEST_FACTS || !src.name) {
    return failure(TEXTS.brief, 400);
  }
  const [brief] = await db
    .insert(readingBriefs)
    .values({
      ...{ created: timestamp(), topic, cat, lv, facts },
      src: JSON.stringify({ ...src, lic_url: src.lic_url || licenceAddress(src.lic) }),
    })
    .returning({ id: readingBriefs.id });
  const id = brief?.id ?? 0;
  await log(c, "brief", id, { topic, lv });
  return json({ ok: true, id });
};

const now = () => timestamp();
/** Publishing keeps the first day of an article; publishing it again starts a new life of some days. */
const STATES: Record<string, () => object> = {
  publish: () => ({ status: "published", publishedAt: sql`COALESCE(${readingArticles.publishedAt}, ${now()})` }),
  republish: () => ({ status: "published", publishedAt: now() }),
  archive: () => ({ status: "archived" }),
};
const changeState: Work = async (c, { id, action }) => {
  const { db } = c.var;
  const isIt = eq(readingArticles.id, id);
  if (!(await db.$count(readingArticles, isIt))) return json({ ok: false }, 404);
  const state = Object.hasOwn(STATES, action) ? STATES[action] : undefined;
  if (!state) return failure("action", 400);
  await db.batch([
    db
      .update(readingArticles)
      .set({ ...state(), updated: now() })
      .where(isIt),
    log(c, action, id),
  ]);
  return json({ ok: true });
};

const ACTIONS: Record<string, Work> = {
  save: saveArticle,
  mag: changeMagazine,
  brief: addBrief,
  async report(c, { id }) {
    const { db } = c.var;
    await db.batch([
      db
        .update(reports)
        .set({ status: "done" })
        .where(and(eq(reports.id, id), eq(reports.kind, "word"))),
      log(c, "report", id),
    ]);
    return json({ ok: true });
  },
  /** Closes a doubted question of a film for all students who reported it. */
  async film(c, { id }) {
    const { db } = c.var;
    const same = db.select({ ref: reports.ref }).from(reports).where(eq(reports.id, id));
    await db.batch([
      db
        .update(reports)
        .set({ status: "done" })
        .where(and(eq(reports.status, "open"), eq(reports.kind, "film"), inArray(reports.ref, same))),
      log(c, "film", id),
    ]);
    return json({ ok: true });
  },
  async skip(c, { id }) {
    const { db } = c.var;
    await db.batch([
      db
        .update(readingBriefs)
        .set({ status: "skipped" })
        .where(and(eq(readingBriefs.id, id), eq(readingBriefs.status, "new"))),
      log(c, "skip", id),
    ]);
    return json({ ok: true });
  },
  async run(c) {
    const result = await writeToday(await workshopOf(c), true);
    const { made, published, short } = "made" in result ? { short: undefined, ...result } : {};
    await log(c, "run", "", { made, published, short });
    return json(result);
  },
};

export async function changeReading(c: Context<AdminApi>) {
  const change = await bodyOf(c, MAX_BODY, changeSchema);
  const work = Object.hasOwn(ACTIONS, change.action) ? ACTIONS[change.action] : changeState;
  return (work ?? changeState)(c, change);
}
