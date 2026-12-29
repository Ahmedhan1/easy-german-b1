import * as z from "zod";
import { type Assistant, ask, objectIn } from "../ai/assistant";
import { anything, text } from "../shared/fields";
import type { Level } from "../shared/levels";
import type { Question } from "./article";
import { mockArticle } from "./mock-article";

/** Writes an article from a brief, and decides whether it may be published. */
export interface Brief {
  lv: string;
  topic: string;
  cat: string | null;
  /** All the article may say. */
  facts: string;
}

const LONGEST_OPTION = 160;
const options = z.array(z.string().max(LONGEST_OPTION).catch("")).catch([]);
const question = z
  .object({ q: text(300), o: options, a: z.int().catch(-1), x: text(400) })
  .catch({ q: "", o: [], a: -1, x: "" });
const paragraph = z.unknown().transform((value) => String(value).replace(/\s+/g, " ").trim());
/** What the model answered. Whatever is missing or of another kind stays empty and fails a check. */
const draftSchema = z.object({
  ...{ title: text(160), summary: text(400), alt: text(300) },
  paras: z
    .array(paragraph)
    .catch([])
    .transform((all) => all.filter(Boolean)),
  quiz: z.array(question).catch([]),
});
export type Draft = z.output<typeof draftSchema> & {
  /** A second reading: whether every statement is supported by the brief. */
  factcheck: { ok: boolean; issues: string[] };
};
const draftOf = (answer: unknown) => draftSchema.parse(answer ?? {});

const LONGEST_FACTS = 6000;
const EASY = ["A1", "A2"];
const verdictSchema = z.object({
  ok: anything.transform((value) => value === true),
  issues: z.array(z.coerce.string()).catch(["not confirmed"]),
});

export async function writeArticle(assistant: Assistant, { lv, topic, cat, facts }: Brief): Promise<Draft> {
  if (assistant.env.AI_MOCK) return mockArticle({ topic, facts });
  const style = EASY.includes(lv)
    ? "Short main clauses, present tense and Perfekt, everyday words."
    : "Clear structure, connectors, a few subordinate clauses.";
  const system = `You are an editor of a German learning magazine for Arabic speakers. Write an ORIGINAL German article at CEFR ${lv} using only the facts in the brief (no other facts, numbers, names or quotes). Do not copy sentences from the brief; use your own words. ${style} Then 4 comprehension questions answerable only from the article, each with 3 options (one right) and a one-sentence German explanation. Reply JSON only: {"title":"","summary":"","paras":["",""],"quiz":[{"q":"","o":["","",""],"a":0,"x":""}],"alt":"short German description of a suitable illustration"}`;
  const source = facts.slice(0, LONGEST_FACTS);
  const content = `Topic: ${topic}\nCategory: ${cat}\nBrief (facts from the source):\n${source}`;
  const written = await ask(assistant, { system, turns: [{ role: "user", content }], json: true });
  const draft = draftOf(objectIn(written.text));

  const checker =
    'You check a German article against its source brief. Reply JSON only: {"ok":true|false,"issues":["…"]}. ok is false if any statement in the article is not supported by the brief or contradicts it.';
  const pair = `BRIEF:\n${source}\n\nARTICLE:\n${draft.paras.join("\n\n")}`;
  const turns = [{ role: "user", content: pair } as const];
  const checked = await ask(assistant, { system: checker, turns, json: true }).catch(() => null);
  const verdict = checked && objectIn(checked.text);
  // no answer is no confirmation
  const factcheck = verdict ? verdictSchema.parse(verdict) : { ok: false, issues: ["fact check did not answer"] };
  return { ...draft, factcheck };
}

/** The fewest and the most words of a text, and how long its sentences may be on average. */
const LENGTHS: Record<Level, [fewest: number, most: number, sentence: number]> = {
  A1: [70, 260, 11],
  A2: [110, 340, 13],
  B1: [180, 500, 17],
  B2: [240, 680, 22],
  C1: [300, 900, 28],
};
const FEWEST_QUESTIONS = 3;
const OPTIONS = 3;
/** So many words in a row are no accident. */
const COPIED_WORDS = 12;
/** From this share of common words two titles are about the same. */
const SAME_TITLE = 0.6;

export const wordsIn = (value: string) => value.toLowerCase().match(/[a-zäöüß]{2,}/g) ?? [];
const runsOf = (words: readonly string[]) =>
  words.slice(COPIED_WORDS - 1).map((_, start) => words.slice(start, start + COPIED_WORDS).join(" "));

function questionIssue({ q, o, a }: Question, inText: ReadonlySet<string>): string | null {
  const right = o[a]?.trim();
  const different = new Set(o.map((option) => option.trim().toLocaleLowerCase("de")));
  if (!right || !q || o.length !== OPTIONS || different.has("") || different.size !== OPTIONS) {
    return "three different options with one answer";
  }
  const isSupported = wordsIn(right).some((word) => word.length >= 4 && inText.has(word));
  return isSupported ? null : "the answer is not supported by the text";
}

function isSameTitle(one: string, other: string): boolean {
  const wordsOf = (title: string) => new Set(wordsIn(title).filter((word) => word.length > 3));
  const [mine, theirs] = [wordsOf(one), wordsOf(other)];
  const all = new Set([...mine, ...theirs]).size;
  const common = [...mine].filter((word) => theirs.has(word)).length;
  return all > 0 && common / all >= SAME_TITLE;
}

/** Why an article may not be published; empty when it passes every check. */
export function issuesOf(draft: Draft, brief: Pick<Brief, "lv" | "facts">, recentTitles: readonly string[]): string[] {
  const { title, paras, quiz, factcheck } = draft;
  const whole = paras.join(" ");
  const words = wordsIn(whole);
  const [fewest, most, longest] = LENGTHS[brief.lv as Level] ?? LENGTHS.B1;
  const sentences = whole.split(/(?<=[.!?])\s+/).filter((sentence) => sentence.trim()).length;
  const average = sentences ? words.length / sentences : Number.POSITIVE_INFINITY;
  const inText = new Set(words);
  const copied = new Set(runsOf(wordsIn(brief.facts)));
  const repeated = recentTitles.find((recent) => isSameTitle(title, recent));
  const range = `(${brief.lv}: ${fewest}–${most})`;
  return [
    ...(title && paras.length >= 2 ? [] : ["structure: title and at least 2 paragraphs"]),
    ...(words.length < fewest || words.length > most ? [`length: ${words.length} words ${range}`] : []),
    ...(average > longest
      ? [`sentences: ${average.toFixed(1)} words on average (${brief.lv}: at most ${longest})`]
      : []),
    ...(quiz.length < FEWEST_QUESTIONS ? ["quiz: at least 3 questions"] : []),
    ...quiz.flatMap((one, index) => {
      const issue = questionIssue(one, inText);
      return issue ? [`quiz ${index + 1}: ${issue}`] : [];
    }),
    ...(runsOf(words).some((run) => copied.has(run))
      ? [`wording: ${COPIED_WORDS} or more words in a row copied from the source`]
      : []),
    ...(repeated ? [`duplicate: a recent article has nearly the same title: ${repeated}`] : []),
    ...(factcheck.ok ? [] : [`facts: ${factcheck.issues.slice(0, 3).join("; ")}`]),
  ];
}
