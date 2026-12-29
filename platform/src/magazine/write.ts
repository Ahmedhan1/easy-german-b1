import { asc, eq, ne, sql } from "drizzle-orm";
import * as z from "zod";
import { usedTokenShare } from "../admin/capacity";
import { type Assistant, ask, isAvailable, objectIn } from "../ai/assistant";
import type { Database } from "../db/client";
import { magazineBank, magazineTopics } from "../db/schema";
import { isBlocked, pageText, type Source, wikipediaSource } from "../reading/sources";
import type { Workshop } from "../reading/workshop";
import { issuesOf, wordsIn, writeArticle } from "../reading/writing";
import { text } from "../shared/fields";
import { LEVELS } from "../shared/levels";
import { parseJson, timestamp } from "../shared/values";
import { BY_MODEL, type KeyWord, type MagazineText } from "./publish";
import { TOPICS } from "./topics";

/**
 * Keeps the bank of the magazine filled. One call does one small step: it collects the facts of a new topic, or writes the
 * topic in work at one level. Whatever fails a check is thrown away.
 */
const TOPICS_IN_STOCK = 5;
/** The rest of the free tokens of a day is for the students. */
const TOKENS_FOR_WRITING = 0.6;
const ATTEMPTS = 12;
const LONGEST_TEXT = 5000;
const SHORTEST_TEXT = 400;
const LATIN: Record<string, string> = { ä: "ae", ö: "oe", ü: "ue", ß: "ss", é: "e" };

const keyOf = (title: string) =>
  title
    .toLowerCase()
    .replace(/[äöüßé]/g, (letter) => LATIN[letter] ?? letter)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);

interface NewTopic {
  /** The page of the German Wikipedia. */
  page: string;
  category: string;
  picture: string;
  arabic: string;
}
export async function addTopic({ env, db }: Assistant, { page, category, picture, arabic }: NewTopic) {
  const facts = env.AI_MOCK
    ? `Das Thema ${page}${" ist in Deutschland sehr bekannt. ".repeat(12)}`
    : (await pageText(page)).slice(0, LONGEST_TEXT);
  const isUsable = facts.length >= SHORTEST_TEXT && !isBlocked(facts);
  const key = keyOf(page);
  await db
    .insert(magazineTopics)
    .values({
      ...{ key, title: page, ar: arabic, cat: category, img: picture, facts },
      src: JSON.stringify(wikipediaSource(page)),
      status: isUsable ? "writing" : "failed",
      reason: isUsable ? null : "no usable page",
      created: timestamp(),
    })
    .onConflictDoNothing();
  return { key, topic: isUsable };
}

const ARABIC_TEXT = /^[\u0600-\u06FF\s\d.,:;!?؟،؛«»"'()\-–/A-Za-zÄÖÜäöüß%&+’…“”]+$/;
const ARABIC = /[\u0600-\u06FF]/;
const FEWEST_KEY_WORDS = 5;
const MOST_KEY_WORDS = 12;
const keyWord = z
  .tuple([text(60), text(60), z.unknown(), text(80), text(80)])
  .transform(([form, l, article, ar, en]): KeyWord => {
    const g = typeof article === "string" && /^(der|die|das)$/.test(article) ? article : "";
    return { s: [form], l, g, ar, en };
  })
  .nullable()
  .catch(null);
const notesSchema = z.object({
  sum_ar: text(500),
  gloss: z.array(keyWord).catch([]),
  gram: z.object({ t: text(90), ar: text(400), en: text(400), ex: text(200) }).catch({ t: "", ar: "", en: "", ex: "" }),
  talk: text(300),
});

/** What belongs to a text for studying it, and what is wrong with it. */
function studyNotes(answer: unknown, article: string) {
  const { gloss, ...notes } = notesSchema.parse(answer ?? {});
  const inText = new Set(wordsIn(article));
  const words = gloss
    .filter((word) => word !== null)
    .filter(
      ({ s: [form = ""], l, ar }) => l && inText.has(form.toLowerCase()) && ARABIC_TEXT.test(ar) && ARABIC.test(ar),
    )
    .slice(0, MOST_KEY_WORDS);
  const { sum_ar, gram, talk } = notes;
  const issues = [
    ...(words.length < FEWEST_KEY_WORDS ? ["words: fewer than 5 usable key words"] : []),
    ...(ARABIC_TEXT.test(sum_ar) && /[\u0600-\u06FF]{3}/.test(sum_ar)
      ? []
      : ["arabic: the summary is missing or has foreign letters"]),
    ...(gram.t && gram.ex && ARABIC_TEXT.test(gram.ar) ? [] : ["grammar: name, explanation and example are needed"]),
    ...(talk ? [] : ["prompt: missing"]),
  ];
  return { notes: { ...notes, gloss: words }, issues };
}

/** Local tests: notes that pass the checks. */
const mockNotes = (paragraphs: readonly string[]) => ({
  sum_ar: "ملخص قصير للنص بالعربية.",
  gloss: [...new Set(wordsIn(paragraphs.join(" ")).filter((word) => word.length > 4))]
    .slice(0, 8)
    .map((word) => [word, word, "", "معنى", "meaning"]),
  gram: {
    ...{ t: "Hauptsatz", ar: "الفعل في المكان الثاني.", en: "The verb is second.", ex: paragraphs[0]?.slice(0, 90) },
  },
  talk: "Was denkst du darüber?",
});

async function askForNotes(assistant: Assistant, level: string, paragraphs: readonly string[]) {
  if (assistant.env.AI_MOCK) return mockNotes(paragraphs);
  const system = `You make the study notes for a German reading text (CEFR ${level}) for Arabic-speaking learners. Arabic = clear, simple Modern Standard Arabic, correct, no other script mixed in. Reply JSON only: {"sum_ar":"2 short Arabic sentences: what the text is about","gloss":[["the word exactly as in the text","dictionary form without article","der|die|das or empty","short Arabic meaning IN THIS TEXT","English meaning"], … 10 important words of the text],"gram":{"t":"name of ONE grammar point used in the text (German)","ar":"one-sentence rule in Arabic","en":"same in English","ex":"example sentence copied from the text"},"talk":"one German question at level ${level} that invites the learner to give their own opinion or experience"}`;
  const turns = [{ role: "user", content: paragraphs.join("\n\n") } as const];
  return objectIn((await ask(assistant, { system, turns, json: true })).text);
}

type Topic = typeof magazineTopics.$inferSelect;

/** Writes a topic at one level; the reasons when that did not work. */
async function writeLevel({ assistant }: Workshop, topic: Topic, lv: (typeof LEVELS)[number]): Promise<string[]> {
  const { db } = assistant;
  const { key, title, facts, ar, img } = topic;
  const cat = topic.cat ?? "";
  const brief = { lv, topic: title, cat, facts: facts ?? "" };
  const draft = await writeArticle(assistant, brief);
  const article = draft.paras.join(" ");
  const others = await db
    .select({ title: sql<string>`json_extract(${magazineBank.data}, '$.title')` })
    .from(magazineBank)
    .where(ne(magazineBank.key, key));
  const issues = issuesOf(
    draft,
    brief,
    others.map((other) => String(other.title)),
  );
  if (isBlocked(`${draft.title} ${article}`)) issues.push("content: a topic we do not publish");
  if (issues.length) return issues;

  const study = studyNotes(await askForNotes(assistant, lv, draft.paras), article);
  if (study.issues.length) return study.issues;
  // the right answers stand at different places
  const quiz = draft.quiz.slice(0, 5).map(({ q, o, a, x = "" }, index) => {
    const place = (index * 2 + LEVELS.indexOf(lv)) % 3;
    return { q, o: o.toSpliced(a, 1).toSpliced(place, 0, o[a] ?? ""), a: place, x };
  });
  const data: MagazineText = {
    ...{ key, lv, cat, img: img ?? "", ar: ar ?? "", title: draft.title, summary: draft.summary, paras: draft.paras },
    ...{ quiz, ...study.notes, src: parseJson<Source>(topic.src) ?? {} },
  };
  const row = { key, lv, cat, data: JSON.stringify(data), by: BY_MODEL, created: timestamp() };
  await db.insert(magazineBank).values(row).onConflictDoNothing();
  return [];
}

const stockQuery = (db: Database) =>
  db.select({ n: sql<number>`COUNT(*)`.as("n") }).from(
    sql`(SELECT key FROM ${magazineBank} WHERE status = 'ready' AND used IS NULL
        GROUP BY key HAVING COUNT(*) = ${LEVELS.length})`,
  );

/** The next step; what it answers is shown to the team. */
export async function fillBank(workshop: Workshop): Promise<object> {
  const { assistant, rules } = workshop;
  const { db } = assistant;
  if (!rules.mag_ai) return { off: true };
  const [[stock], [topic]] = await db.batch([
    stockQuery(db),
    db
      .select()
      .from(magazineTopics)
      .where(eq(magazineTopics.status, "writing"))
      .orderBy(asc(magazineTopics.created))
      .limit(1),
  ]);
  const left = stock?.n ?? 0;
  if (!topic && left >= TOPICS_IN_STOCK) return { stock: left };
  if (!isAvailable(assistant) || (await usedTokenShare(assistant)) >= TOKENS_FOR_WRITING) {
    return { wait: "the AI allowance is kept for the students" };
  }
  if (!topic) return newTopic(assistant, left);
  const { key } = topic;
  const isTopic = eq(magazineTopics.key, key);
  const written = await db.select({ lv: magazineBank.lv }).from(magazineBank).where(eq(magazineBank.key, key));
  const lv = LEVELS.find((level) => !written.some((one) => one.lv === level));
  if (!lv) {
    await db.update(magazineTopics).set({ status: "done", updated: timestamp() }).where(isTopic);
    return { key, done: true };
  }
  const issues = await writeLevel(workshop, topic, lv).catch((error: unknown) => [
    (error instanceof Error ? error.message : String(error)).slice(0, 200),
  ]);
  if (!issues.length) return { key, lv, written: true };
  await db
    .update(magazineTopics)
    .set({
      tries: sql`${magazineTopics.tries} + 1`,
      reason: `${lv}: ${issues.join(" | ")}`.slice(0, 500),
      updated: timestamp(),
      status: sql`CASE WHEN ${magazineTopics.tries} >= ${ATTEMPTS - 1} THEN 'failed' ELSE ${magazineTopics.status} END`,
    })
    .where(isTopic);
  return { key, lv, issues };
}

async function newTopic(assistant: Assistant, left: number) {
  const { db } = assistant;
  const [topics, texts] = await db.batch([
    db.select({ key: magazineTopics.key }).from(magazineTopics),
    db.selectDistinct({ key: magazineBank.key }).from(magazineBank),
  ]);
  const known = new Set([...topics, ...texts].map(({ key }) => key));
  const next = TOPICS.find(([page]) => !known.has(keyOf(page)));
  if (!next) return { stock: left, note: "the topic list is used up" };
  const [page, category, picture, arabic] = next;
  return addTopic(assistant, { page, category, picture: `/learn/img/${picture}.webp`, arabic });
}
