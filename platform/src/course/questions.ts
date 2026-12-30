import { hmac } from "../auth/crypto";
import { contentFile } from "../shared/content";
import type { Language } from "../shared/languages";
import type { Level } from "../shared/levels";
import { isWrittenRight } from "../shared/typed-answer";
import { shuffled } from "./shuffle";

/** Lessons with questions that the server marks. */
const QUIZ_KINDS = ["gram", "voc", "read", "hear", "fun", "test"] as const;
export type QuizKind = (typeof QUIZ_KINDS)[number];
export const isQuizKind = (kind: string): kind is QuizKind => (QUIZ_KINDS as readonly string[]).includes(kind);

type Explanation = Partial<Record<Language, string>>;
interface Choice {
  t?: "mc";
  q: string;
  o: string[];
  /** The place of the right answer. */
  a: number;
  x?: Explanation;
}
interface TrueOrFalse {
  t: "rf";
  q: string;
  /** 0: richtig, 1: falsch. */
  a: number;
  x?: Explanation;
}
/** Pieces to put in order; `o` is the right order. `w`: the words of one sentence, `m` its meaning. */
interface Order {
  t: "order";
  q?: string;
  o: string[];
  w?: number;
  m?: { ar: string; en: string };
  x?: Explanation;
}
/** A form to write into the gap; `o` are the accepted ones, the first is shown as the answer. */
interface Gap {
  t: "gap";
  q: string;
  o: string[];
  x?: Explanation;
}
export type Question = Choice | TrueOrFalse | Order | Gap;
/** Most files hold a choice as a list: question, options, place of the right answer, explanation. */
export type StoredQuestion = Question | [string, string[], number, Explanation?];

export const questionsOf = (stored: StoredQuestion[] | undefined): Question[] =>
  (stored ?? []).map((question) => {
    if (!Array.isArray(question)) return question;
    const [q, o, a, x] = question;
    return { t: "mc", q, o, a, x } as Choice;
  });

interface StoredLesson {
  id: string;
  q?: StoredQuestion[];
  items?: StoredQuestion[];
  /** The key words of a text: places in the word list. */
  voc?: number[];
}
type Word = [word: string, withArticle: string, arabic: string, english: string];

const FILE_OF: Record<QuizKind, string> = {
  gram: "grammar",
  read: "reading",
  hear: "listening",
  fun: "fun",
  test: "exams",
  voc: "reading",
};
const LIST_OF = { gram: "topics", read: "texts", voc: "texts", hear: "items", fun: "items" } as const;

async function storedLesson(assets: Fetcher, level: Level, kind: QuizKind, id: string) {
  type File = Record<string, StoredLesson[] | undefined> & { tests?: Record<string, StoredLesson[] | undefined> };
  const file = await contentFile<File>(assets, `/learn/lv/${level}/${FILE_OF[kind]}.json`);
  const lessons = kind === "test" ? file?.tests?.[level] : file?.[LIST_OF[kind]];
  return lessons?.find((lesson) => lesson.id === id);
}

/** The questions of a lesson with their answers. */
export async function lessonQuestions(
  assets: Fetcher,
  lesson: { level: Level; kind: QuizKind; id: string },
  language: Language,
): Promise<Question[]> {
  const { level, kind, id } = lesson;
  const stored = await storedLesson(assets, level, kind, id);
  if (kind !== "voc") return questionsOf(kind === "test" ? stored?.items : stored?.q);
  const list = await contentFile<{ lex?: Word[] }>(assets, "/learn/lv/common/reading.json");
  const words = (stored?.voc ?? []).map((place) => list?.lex?.[place]).filter((word) => word !== undefined);
  return wordQuestions(words, id, language);
}

const WRONG_ANSWERS = 3;
const meaningsIn = (text: string) =>
  text
    .replace(/\(.*?\)/g, "")
    .split(/[/;,،]/)
    .map((meaning) => meaning.trim())
    .filter(Boolean);
/** «flawless» and «perfect, flawless» are never offered side by side. */
const sayTheSame = (first: string, second: string) =>
  first === second || meaningsIn(first).some((meaning) => meaningsIn(second).includes(meaning));
/** The noun with its article, the verb with its «sich», unless the second field is something else. */
const shownWord = ([word, long]: Word) => {
  if (/^Verb: \S+ \S+ sich\b/.test(long)) return word.startsWith("sich ") ? word : `sich ${word}`;
  // «verbreiten» begins like the word «Verb»
  if (/^(Verb|Adjektiv|Adverb)\b/.test(long)) return word;
  return /^(der|die|das)\b/.test(long) || long.toLowerCase().startsWith(word.toLowerCase().slice(0, 4)) ? long : word;
};

/** "What does it mean?" with the meanings of the other words as wrong answers. */
function wordQuestions(words: Word[], id: string, language: Language): Question[] {
  const meaningOf = (word: Word) => String(language === "ar" ? word[2] : word[3]);
  const meanings = [...new Set(words.map(meaningOf))];
  return words
    .map((word, index): Choice => {
      const right = meaningOf(word);
      const others = meanings.filter((meaning) => !sayTheSame(meaning, right));
      const wrong = shuffled(others, `voc|${id}|${index}`).slice(0, WRONG_ANSWERS);
      return { t: "mc", q: `«${shownWord(word)}»`, o: [right, ...wrong], a: 0 };
    })
    .filter(({ o }) => o.length > 1);
}

/** What the browser gets of a question that is not passed yet: no answer, no explanation, the options in a secret order. */
export function withoutAnswer(question: Question, seed: string) {
  if (question.t === "rf" || question.t === "gap") return { t: question.t, q: question.q };
  const { t = "mc", q, o } = question;
  const sentence = question.t === "order" && question.w ? { w: 1, m: question.m } : {};
  return { t, q, o: shuffled(o, seed), ...sentence };
}

const LONGEST_FORM = 100;
export function isRight(question: Question, answer: unknown): boolean {
  if (question.t === "rf") return (answer === 0 || answer === 1) && answer === question.a;
  if (question.t === "gap") {
    return typeof answer === "string" && answer.length < LONGEST_FORM && isWrittenRight(question.q, question.o, answer);
  }
  if (question.t !== "order") return typeof answer === "string" && answer === question.o[question.a];
  const { o } = question;
  return Array.isArray(answer) && answer.length === o.length && o.every((piece, index) => answer[index] === piece);
}

/** Changes with the questions, so that answers to an older version of them are not marked. */
export const quizVersion = (seed: string, questions: Question[]) => hmac(seed, JSON.stringify(questions));

const rightAnswer = (question: Question) => {
  if (question.t === "order") return question.o;
  if (question.t === "rf") return question.a;
  return question.o[question.t === "gap" ? 0 : question.a];
};
/** The right answer, as the page shows it after a pass. */
export const answerKey = (question: Question) => ({
  a: rightAnswer(question),
  x: question.x ?? null,
});

const trueOrFalse = (answer: unknown) => (answer === 0 ? "Richtig" : answer === 1 ? "Falsch" : "");
const joined = (question: Order, pieces: unknown[]) => pieces.join(question.w ? " " : " / ");
const written = (question: Question, answer: unknown) => {
  if (question.t === "rf") return trueOrFalse(answer);
  if (Array.isArray(answer)) return question.t === "order" ? joined(question, answer) : answer.join(" / ");
  return String(answer ?? "").slice(0, LONGEST_FORM);
};
const titleOf = (question: Question, language: Language) => {
  if (question.t !== "order") return question.q;
  if (!question.w) return "Reihenfolge";
  return `Satz bauen: ${(language === "ar" ? question.m?.ar : question.m?.en) ?? ""}`;
};

/** One answer as the trainer reads it: question, answer, whether it was right, the right answer. */
export const answerForTrainer = (question: Question, answer: unknown, language: Language) =>
  [
    titleOf(question, language),
    written(question, answer),
    isRight(question, answer) ? 1 : 0,
    question.t === "order"
      ? joined(question, question.o)
      : question.t === "rf"
        ? trueOrFalse(question.a)
        : String(rightAnswer(question) ?? ""),
  ] as const;
