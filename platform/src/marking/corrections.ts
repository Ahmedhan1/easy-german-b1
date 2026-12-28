import { cleanText } from "../shared/http";
import { germanSentences, missingCommas, plainGerman } from "./german";

/** One mistake of the learner, as the assistant found it. */
export interface Correction {
  original: string;
  corrected: string;
  explanation: string;
}
/** What the school itself says about a task. */
export interface TaskText {
  /** Phrases of the lesson; "…" is a gap. */
  say?: readonly string[] | undefined;
  /** The sample answer. */
  model?: string | null | undefined;
  /** The text the learner read or heard. */
  src?: string | undefined;
}

export const MAX_CORRECTIONS = 8;
/** An explanation about taste, politeness or a nicer word: no mistake. */
const ABOUT_STYLE =
  /أكثر (رسمية|لباقة|شيوعًا|شيوعا|دقة|طبيعية|تهذيب)|رسمية أعلى|يُ?فضَّ?ل|الأفضل أن|صحيح لكن|حسب الأسلوب|لا تحتاج إلى تصحيح|more (formal|polite|natural|common)|sounds better|höflicher|natürlicher|klingt besser|besserer Stil/i;
const INFORMAL = /^(liebe|lieber|hallo|hi|viele grüße|liebe grüße|schöne grüße|beste grüße|herzliche grüße|bis )/;
const FORMAL = /^(sehr geehrte|mit freundlichen|guten tag|freundliche)/;

const contains = (text: string, phrase: string) => ` ${text} `.includes(` ${phrase} `);
const lettersOf = (text: string) => text.replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const wordsOf = (text: string) => text.split(" ").length;

/** The corrections of the assistant that may be shown: real mistakes in words the learner wrote, each one once. */
export function realMistakes(list: unknown, text: string, task: TaskText, isSpeech: boolean): Correction[] {
  const written = plainGerman(text);
  const sentences = germanSentences(text);
  const say = task.say ?? [];
  const phrases = [...say.flatMap((phrase) => phrase.split("…")), ...(task.model ?? "").split(/\n+/)];
  const taught = phrases.map(plainGerman).filter(Boolean);
  const complete = say.filter((phrase) => !phrase.includes("…")).map(plainGerman);
  const right = new Set([...complete, ...germanSentences(task.model), ...germanSentences(task.src)]);
  const isFormal = /^\s*(Sehr geehrte|Guten Tag)/.test(text) || /Sehr geehrte/.test(say.join(" "));

  /** «Fußballspielen» as a noun. */
  const isNounInOneWord = (original: string, from: string, to: string) =>
    from.replaceAll(" ", "") === to.replaceAll(" ", "") && /^\p{Lu}\p{L}*en$/u.test(original);
  const isOnlyTone = (from: string, to: string) => !isFormal && INFORMAL.test(from) && FORMAL.test(to);
  const isTaught = (phrase: string) =>
    taught.includes(phrase) || (wordsOf(phrase) >= 3 && taught.some((one) => contains(one, phrase)));
  /** Right after «Liebe …,» a small letter is right. */
  const isFirstLetterAfterComma = (from: string, to: string) => {
    const place = text.indexOf(from);
    const before = place < 0 ? "" : text.slice(0, place).trimEnd().slice(-1);
    return /^\p{Ll}/u.test(from) && /^\p{Lu}/u.test(to) && before === ",";
  };

  const seen: string[] = [];
  const isMistake = (row: Partial<Correction> | null): boolean => {
    if (!row || typeof row !== "object") return false;
    const original = String(row.original || "").trim();
    const corrected = String(row.corrected || "").trim();
    const from = plainGerman(original);
    const to = plainGerman(corrected);
    if (!from || !to || original === corrected || !contains(written, from)) return false;
    if (seen.some((one) => one.includes(from) || from.includes(one))) return false;
    if (/\[[^\]]*\]|…|\.\.\./.test(corrected) || ABOUT_STYLE.test(String(row.explanation || ""))) return false;
    const isPunctuation = lettersOf(original) === lettersOf(corrected);
    const isComma = !isSpeech && missingCommas(original).length > 0 && !missingCommas(corrected).length;
    if (isPunctuation && !isComma) return false;
    if (from === to) {
      if (!isPunctuation && (isSpeech || isFirstLetterAfterComma(original, corrected))) return false;
    } else {
      if (isNounInOneWord(original, from, to) || isOnlyTone(from, to) || isTaught(from)) return false;
      const home = sentences.filter((sentence) => contains(sentence, from));
      if (home.length > 0 && home.every((sentence) => right.has(sentence))) return false;
    }
    seen.push(from);
    return true;
  };
  return (Array.isArray(list) ? (list as (Partial<Correction> | null)[]) : [])
    .filter(isMistake)
    .slice(0, MAX_CORRECTIONS)
    .map((row) => ({
      original: cleanText(row?.original, 200).trim(),
      corrected: cleanText(row?.corrected, 200).trim(),
      explanation: cleanText(row?.explanation, 300).trim(),
    }));
}

const SMALL_WORDS =
  /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein\w*|mein\w*|dein\w*|sein\w*|ihr\w*|unser\w*|euer|eure\w*|ich|du|er|sie|es|wir|mich|mir|dich|dir|ihn|ihm|ihnen|uns|euch|in|im|ins|an|am|auf|aus|zu|zum|zur|nach|von|vom|bei|beim|mit|um|habe|hast|hat|haben|habt|bin|bist|ist|sind|seid)$/;

/** How many letters have to change to make one word from the other. */
function distance(from: string, to: string): number {
  let row = Array.from({ length: to.length + 1 }, (_, index) => index);
  for (let i = 1; i <= from.length; i++) {
    const next = [i];
    for (let j = 1; j <= to.length; j++) {
      const swap = (row[j - 1] ?? 0) + (from[i - 1] === to[j - 1] ? 0 : 1);
      next[j] = Math.min((row[j] ?? 0) + 1, (next[j - 1] ?? 0) + 1, swap);
    }
    row = next;
  }
  return row[to.length] ?? 0;
}

const isSameWord = (from: string, to: string) => {
  const allowed = Math.max(1, Math.min(3, Math.floor(Math.max(from.length, to.length) / 3)));
  return from === to || (SMALL_WORDS.test(from) && SMALL_WORDS.test(to)) || distance(from, to) <= allowed;
};

/** A wrong form, spelling or word order: never another word, an added or a dropped one. */
export function isSmallFix({ original, corrected }: Correction): boolean {
  const from = plainGerman(original).split(" ");
  const to = plainGerman(corrected).split(" ");
  if (from.length !== to.length) return false;
  if (from.toSorted().join(" ") === to.toSorted().join(" ")) return true;
  return from.every((word, index) => isSameWord(word, to[index] ?? ""));
}

/** The learner's own text with exactly these corrections in it. */
export const withCorrections = (text: string, corrections: readonly Correction[]) =>
  corrections.reduce((result, { original, corrected }) => {
    const place = result.indexOf(original);
    return place < 0 ? result : result.slice(0, place) + corrected + result.slice(place + original.length);
  }, text);
