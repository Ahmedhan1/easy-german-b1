import { type Assistant, ask, objectIn } from "../ai/assistant";
import type { Turn } from "../ai/providers";
import { cleanText } from "../shared/http";
import type { Language } from "../shared/languages";
import type { Texts } from "../shared/texts";
import { clamp } from "../shared/values";
import { type Correction, MAX_CORRECTIONS, realMistakes, withCorrections } from "./corrections";
import { wordsBehind } from "./evidence";
import { germanSentences, missingCommas, plainGerman } from "./german";
import { checkerPrompt, markerPrompt } from "./prompts";
import type { SchoolTask } from "./school-task";
import { isTooShort, summaryOf } from "./summary";

/**
 * Marks a text or the transcript of a recording. The language model only looks for candidates; what the student sees is
 * decided here: a second look confirms every correction and every point, and the marks and the summary are counted from
 * what is left. Without a usable answer there is no mark, and the trainer decides: a number is never made up.
 */
export interface Work {
  language: Language;
  /** The task as it is shown to the student. */
  task: string;
  level: string;
  /** What the learner wrote or said. */
  text: string;
  school: SchoolTask | null;
  isSpeech: boolean;
}

interface MarkerAnswer {
  german?: unknown;
  cefr?: unknown;
  points?: unknown[];
  corrections?: unknown[];
  vocabulary?: unknown;
  coherence?: unknown;
  fluency?: unknown;
  // only the ready answers of the local tests set these themselves
  score?: unknown;
  grammar?: unknown;
  task?: unknown;
  task_fulfilment?: unknown;
}

interface Point {
  t: string;
  ok: boolean;
  /** The words of the learner that deal with it. */
  q?: string;
}

const RULES_VERSION = 2;
const isNumeric = (value: unknown) =>
  (typeof value === "number" || (typeof value === "string" && value.trim() !== "")) && Number.isFinite(Number(value));

type Problem = "no answer" | "corrections" | "numbers" | "contradiction" | "points" | "evidence";
const LOWEST = 15;
const LOWEST_WITHOUT_MISTAKES = 40;

/** Why an answer of the marker cannot be used; null when it can. */
function problemOf(answer: MarkerAnswer | null, points: number, { text, isSpeech }: Work): Problem | null {
  if (!answer || Array.isArray(answer)) return "no answer";
  if (answer.german === false) return null;
  const { corrections, vocabulary, coherence, fluency, points: quotes } = answer;
  if (!Array.isArray(corrections)) return "corrections";
  const marks = isSpeech ? [vocabulary, coherence, fluency] : [vocabulary, coherence];
  if (!marks.every((mark) => isNumeric(mark) && Number(mark) >= 0 && Number(mark) <= 100)) return "numbers";
  // the marker names every point as done and finds no mistake, but gives 12 of 100: it is asked again, never rounded up
  const isFaultless = !corrections.length && (!points || (Array.isArray(quotes) && quotes.every(Boolean)));
  const lowest = isFaultless ? LOWEST_WITHOUT_MISTAKES : LOWEST;
  if (marks.some((mark) => Number(mark) < lowest)) return "contradiction";
  if (!points) return null;
  if (!Array.isArray(quotes) || quotes.length !== points) return "points";
  const isHonest = (quote: unknown) => !quote || (typeof quote === "string" && wordsBehind(quote, text) !== "");
  return quotes.every((quote) => quote !== 0 && quote !== undefined && isHonest(quote)) ? null : "evidence";
}

function askAgainFor(problem: Problem, points: number, { level, isSpeech }: Work): string {
  switch (problem) {
    case "evidence":
      return "At least one entry of «points» is not in the learner's text. Copy the learner's own words exactly, or give \"\" when the text does not deal with the point.";
    case "points":
      return `«points» must have exactly ${points} entries, in order.`;
    case "contradiction":
      return `The numbers do not fit your own findings. They are relative to level ${level}: 0-100, 85-100 for a learner of this level who does the task well. If the text is weaker than that, name the mistakes in «corrections».`;
    case "numbers":
      return `vocabulary, coherence${isSpeech ? " and fluency" : ""} must be numbers from 0 to 100.`;
    default:
      return "The answer was not complete. Return the whole JSON object.";
  }
}

const userTurn = (content: string): readonly Turn[] => [{ role: "user", content }];
const learnerPart = ({ isSpeech, text }: Work) => `${isSpeech ? "Transcript" : "Learner text"}:\n${text}`;
const numbered = (lines: readonly string[]) => lines.map((line, index) => `${index + 1}. ${line}`).join("\n");
/** The task without its Arabic translation, which stands behind a slash. */
const germanTask = (task: string) => task.replace(/\s*\/\s*[^/]*[\u0600-\u06FF][^/]*$/, "");
const taskText = ({ school, task }: Work) => cleanText(school?.task || germanTask(task), 900);

function pointsOf({ school, task }: Work): string[] {
  const own = germanTask(task);
  const listed = own.split("\n").filter((line) => /^–\s/.test(line));
  const points = [...(school?.points ?? listed.map((line) => line.replace(/^–\s*/, "")))];
  // without a list of points, the text has to be about the task at least
  return points.length || !own.trim() ? points : ["Thema der Aufgabe"];
}

/** The first look; asked twice at most. */
async function firstLook(assistant: Assistant, work: Work, points: readonly string[]) {
  const { school, level, language, isSpeech } = work;
  const parts = [
    `Target level: ${level}\nTask: ${taskText(work)}`,
    points.length > 0 && `Points:\n${numbered(points)}`,
    school?.say?.length && `Taught phrases: ${school.say.join(" | ")}`,
    school?.model && `Sample answer:\n${cleanText(school.model, 2500)}`,
    school?.src &&
      `The text the learner read or heard (its sentences are right German; content is judged against it):\n${cleanText(school.src, 3500)}`,
    `\n${learnerPart(work)}`,
  ];
  const question = parts.filter(Boolean).join("\n");
  const system = markerPrompt(language, isSpeech);
  let problem: Problem | null = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    const hint = problem ? `\n\n(${askAgainFor(problem, points.length, work)})` : "";
    const { text, provider } = await ask(assistant, { system, turns: userTurn(question + hint), json: true });
    const answer = objectIn<MarkerAnswer>(text);
    problem = problemOf(answer, points.length, work);
    if (answer && !problem) return { answer, provider };
  }
  throw new Error(`mark: ${problem}`);
}

interface Verdict {
  ok?: unknown;
  /** Why the correction is right, in the language of the learner. */
  why?: unknown;
  /** What the words of the learner say about the point. */
  says?: unknown;
}
interface CheckerAnswer {
  about?: unknown;
  k?: (Verdict | boolean)[];
  p?: (Verdict | boolean)[];
}
const isRefused = (verdict: Verdict | boolean | null) =>
  verdict === false || (typeof verdict === "object" && verdict?.ok === false);
/** Yes, no, or null for an answer that says neither. */
function confirms(verdict: Verdict | boolean | null): boolean | null {
  if (isRefused(verdict)) return false;
  return verdict === true || (typeof verdict === "object" && verdict?.ok === true) ? true : null;
}
/** For a point, a yes needs its evidence: what the words say. */
function proves(verdict: Verdict | boolean | null): boolean | null {
  if (isRefused(verdict)) return false;
  if (!verdict || typeof verdict !== "object" || verdict.ok !== true || typeof verdict.says !== "string") return null;
  return verdict.says.trim() !== "";
}
/** One clear verdict for each entry; null when any of them is missing. */
function verdicts(list: unknown, wanted: number, read: (verdict: Verdict | boolean | null) => boolean | null) {
  if (!Array.isArray(list) || list.length !== wanted) return null;
  const all = list.map(read);
  return all.every((verdict) => verdict !== null) ? all : null;
}

interface Claim {
  /** Its place in the list of points. */
  index: number;
  point: string;
  /** The words of the learner that are said to deal with it. */
  words: string;
}
const SECOND_LOOKS = 3;

/** The second look, independent of the first. Both halves count on their own: a repetition only brings what is missing. */
async function secondLook(assistant: Assistant, work: Work, found: Correction[], claims: readonly Claim[]) {
  let corrections = found.length ? null : found;
  let proved = claims.length ? null : new Set<number>();
  const pairs = found.map(({ original, corrected }) => `original: «${original}» -> corrected: «${corrected}»`);
  const statements = claims.map(({ point, words }) => `point: «${point}» | learner's words: «${words}»`);
  const question = [
    `Level: ${work.level}\nTask: ${taskText(work)}\n${learnerPart(work)}`,
    `Corrections:\n${numbered(pairs) || "(none)"}`,
    `Claims:\n${numbered(statements) || "(none)"}`,
  ].join("\n\n");
  const hint = `\n\n(Return the whole JSON object. «about» must be true or false. «k» must have exactly ${found.length} entries, each with "ok": true or false. «p» must have exactly ${claims.length} entries, each with "says" and "ok": true or false.)`;
  const system = checkerPrompt(work.language);
  for (let look = 0; look < SECOND_LOOKS && !(corrections && proved); look++) {
    const turns = userTurn(question + (look ? hint : ""));
    // one that fails is asked again as well
    const reply = await ask(assistant, { system, turns, json: true }).catch(() => null);
    const answer = reply && objectIn<CheckerAnswer>(reply.text);
    if (!answer) continue;
    const { about, k, p } = answer;
    const points = typeof about === "boolean" ? verdicts(p, claims.length, proves) : null;
    if (!proved && points)
      proved = new Set(claims.filter((_, place) => about && points[place]).map(({ index }) => index));
    const confirmed = verdicts(k, found.length, confirms);
    if (!corrections && confirmed) {
      corrections = found
        .map((correction, index) => {
          const why = (k?.[index] as Verdict | undefined)?.why;
          return why ? { ...correction, explanation: cleanText(why, 300) } : correction;
        })
        .filter((_, index) => confirmed[index]);
    }
  }
  if (!proved) throw new Error("mark: relevance");
  if (!corrections) throw new Error("mark: corrections");
  return { corrections, proved };
}

const COMMA_BEFORE: Record<Language, (word: string) => string> = {
  ar: (word) => `نضع فاصلة قبل «${word}» لأن جملة جديدة تبدأ هنا.`,
  en: (word) => `A comma stands before «${word}», because a new clause starts here.`,
  de: (word) => `Vor «${word}» steht ein Komma, weil hier ein Nebensatz beginnt.`,
};
const COMMA_BEHIND: Texts = {
  ar: "الجملة الفرعية انتهت هنا، فنضع فاصلة قبل فعل الجملة الرئيسية.",
  en: "The subordinate clause ends here: a comma stands before the verb of the main clause.",
  de: "Hier endet der Nebensatz: Vor dem Verb des Hauptsatzes steht ein Komma.",
};

/** The commas are counted here and not left to the marker. */
function addCommas(corrections: readonly Correction[], text: string, language: Language): Correction[] {
  const all = [...corrections];
  for (const { original, corrected, why } of missingCommas(text)) {
    const index = all.findIndex((correction) => correction.original.includes(original));
    const same = all[index];
    if (!same) {
      const explanation = why ? COMMA_BEFORE[language](why) : COMMA_BEHIND[language];
      if (all.length < MAX_CORRECTIONS) all.push({ original, corrected, explanation });
    } else if (!same.corrected.includes(corrected)) {
      all[index] = { ...same, corrected: same.corrected.replace(original, corrected) };
    }
  }
  return all;
}
const isOnlyComma = ({ original, corrected }: Correction) =>
  plainGerman(original) === plainGerman(corrected) && missingCommas(original).length > 0;

const COPIED: Texts = {
  ar: "هذا نموذج الإجابة نفسه، وهو صحيح. لا نعطيه درجة لأن الدرجة لما تكتبه أنت.",
  en: "This is the sample answer itself, and it is right. It gets no points: points are for what you write yourself.",
  de: "Das ist die Musterlösung selbst, sie ist richtig. Punkte gibt es dafür nicht: Punkte gibt es für das, was du selbst schreibst.",
};
/** The sample answer as it stands is right, but no proof that the learner can do it. */
function isSampleAnswer(text: string, school: SchoolTask | null): boolean {
  if (!school?.model) return false;
  const complete = (school.say ?? []).filter((phrase) => !phrase.includes("…")).map(plainGerman);
  const right = new Set([...germanSentences(school.model), ...complete]);
  const sentences = germanSentences(text);
  return sentences.length > 2 && sentences.every((one) => right.has(one) || one.split(" ").length <= 3);
}

const countWords = (text: string) => text.match(/[\p{L}\p{N}-]+/gu)?.length ?? 0;
const OFF_TOPIC_LIMIT = 30;
/** A missing comma weighs less than another mistake. */
const COMMA_DISCOUNT = 0.7;

interface Found {
  isGerman: boolean;
  corrections: readonly Correction[];
  points: readonly Point[];
  words: number;
  wanted: number;
}

/** The marks from 0 to 100, counted from what was confirmed. */
function marksOf(answer: MarkerAnswer, { isGerman, corrections, points, words, wanted }: Found, isMock: boolean) {
  const rounded = (value: unknown, fallback: number) =>
    isNumeric(value) ? clamp(Math.round(Number(value)), 0, 100) : fallback;
  // the local tests set the marks themselves
  const own = (
    name: "score" | "grammar" | "vocabulary" | "coherence" | "fluency" | "task" | "task_fulfilment",
    value: number,
  ) => (isMock ? rounded(answer[name], value) : value);
  const isGood = !corrections.length && !isTooShort(words, wanted);
  const commas = corrections.filter(isOnlyComma).length;
  const perWord = (7 * (corrections.length - commas * COMMA_DISCOUNT) * 30) / Math.max(30, words);
  const atLeast = (lowest: number, value: unknown) => (isGerman ? Math.max(lowest, rounded(value, 80)) : 0);
  const grammar = isGerman ? Math.max(30, 100 - Math.round(perWord)) : 0;
  const vocabulary = atLeast(isGood ? 90 : 60, answer.vocabulary);
  const coherence = atLeast(isGood ? 90 : 60, answer.coherence);
  const fluency = atLeast(isGood && words > 12 ? 85 : 50, answer.fluency);

  const done = points.filter(({ ok }) => ok).length;
  const content = points.length ? Math.round((100 * done) / points.length) : isGood ? 95 : 85;
  const missing = wanted && words < wanted * 0.7 ? 20 : isTooShort(words, wanted) ? 5 : 0;
  const task = isGerman ? Math.max(0, content - missing) : 0;
  // as in the official exams, good German about something else does not pass
  const limit = points.length > 0 && !done ? OFF_TOPIC_LIMIT : 100;
  const total = Math.round(task * 0.4 + grammar * 0.4 + vocabulary * 0.1 + coherence * 0.1);
  return {
    written: {
      score: own("score", Math.min(limit, total)),
      task_fulfilment: own("task_fulfilment", task),
      grammar: own("grammar", grammar),
      vocabulary: own("vocabulary", vocabulary),
      coherence: own("coherence", coherence),
    },
    spoken: {
      fluency: own("fluency", Math.min(limit, fluency)),
      grammar: own("grammar", Math.min(limit, grammar)),
      vocabulary: own("vocabulary", Math.min(limit, vocabulary)),
      task: own("task", task),
    },
  };
}

async function mark(assistant: Assistant, work: Work) {
  const { language, level, text, school, isSpeech } = work;
  const words = countWords(text);
  const wanted = isSpeech ? 0 : (school?.words?.[0] ?? 0);
  if (!isSpeech && words >= wanted && isSampleAnswer(text, school)) {
    const nothing = { score: null, copied: true, points: [], corrections: [] };
    return { v: RULES_VERSION, cefr: level, ...nothing, summary: COPIED[language], provider: "school" };
  }
  const tasks = pointsOf(work);
  const { answer, provider } = await firstLook(assistant, work, tasks);
  const isGerman = answer.german !== false;
  const claims = tasks.map((point, index) => {
    const quote = isGerman ? answer.points?.[index] : "";
    return { index, point, words: typeof quote === "string" ? wordsBehind(quote, text) : "" };
  });
  const found = realMistakes(answer.corrections, text, school ?? {}, isSpeech);
  const checked = await secondLook(
    assistant,
    work,
    found,
    claims.filter((claim) => claim.words),
  );
  const isWriting = !isSpeech && isGerman;
  const corrections = isWriting ? addCommas(checked.corrections, text, language) : checked.corrections;
  const points = claims.map(({ index, point, words: said }): Point => {
    const ok = said !== "" && checked.proved.has(index);
    return { t: point, ok, ...(ok && { q: cleanText(said, 160) }) };
  });

  const result = { isGerman, corrections, points, words, wanted };
  const { written, spoken } = marksOf(answer, result, Boolean(assistant.env.AI_MOCK));
  const summary = { isGerman, mistakes: corrections.length, points: points.map(({ ok }) => ok), words, wanted };
  const [vocabulary, coherence, fluency] = [answer.vocabulary, answer.coherence, answer.fluency].map(Number);
  return {
    v: RULES_VERSION,
    cefr: /^[ABC][12]$/.test(String(answer.cefr)) ? answer.cefr : level,
    points,
    corrections,
    summary: summaryOf(language, summary),
    ...(corrections.length > 0 && !isSpeech && { improved_text: withCorrections(text, corrections) }),
    provider,
    // what the marker gave, kept beside what is reported
    raw: { vocabulary, coherence, ...(isSpeech && { fluency }) },
    ...(isSpeech ? spoken : written),
  };
}

export const markWriting = (assistant: Assistant, work: Omit<Work, "isSpeech">) =>
  mark(assistant, { ...work, isSpeech: false });

/** `text` is the transcript of the recording. */
export const markSpeaking = async (assistant: Assistant, work: Omit<Work, "isSpeech">) => ({
  ...(await mark(assistant, { ...work, isSpeech: true })),
  transcript: work.text,
});
