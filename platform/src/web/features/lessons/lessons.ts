import type { Language } from "../../../shared/languages";
import { isWrittenRight } from "../../../shared/typed-answer";
import type { BookProgress, ChapterProgress } from "../c1-book/book";
import type { HireProgress, UnitProgress as HireUnitProgress } from "../hire/hire";
import type { KidsProgress, UnitProgress } from "../kids/kids";
import type { LearningPath } from "../path/path";
import type { SpeakingFeedbackData, WritingFeedbackData } from "../student/feedback-data";
import type { MockAnswers } from "./mock-exam";
import type { DeckWord, NewWord } from "./vocabulary";

export type Explained = Partial<Record<Language, string>>;

export interface Question {
  /** Without a kind: one answer out of several. "rf": right or wrong. "order": bring the parts into order. "gap": write the form. */
  t?: "mc" | "rf" | "order" | "gap";
  q?: string;
  /** The options; "rf" has none, because they are always the same two. Of a gap: the accepted forms, unless the server marks it. */
  o?: (string | [text: string, number: number])[];
  /** The number of the right answer; missing when the server marks the lesson. */
  a?: number;
  x?: Explained;
  /** A sentence out of its words, with its meaning. */
  w?: number;
  m?: { ar: string; en: string };
}

export interface GrammarTopic {
  id: string;
  lv: string;
  de: string;
  en: string;
  ar?: string;
  /** Example sentences: statement, negative, question; "–" stands for none. */
  f: string[][];
  /** Their translations: [Arabic, English]. */
  e?: [string, string][][];
  lb?: string[];
  /** Typical mistakes: wrong, right, why (Arabic, English, German). */
  x: [string, string, string, string, string?][];
  q: Question[];
  /** The rule in detail, in short, and step by step. */
  r: Explained;
  a?: Explained;
  s?: Explained[];
  t?: { h: Cell[]; r: Cell[][] };
  /** Exceptions and distinctions, and how Arabic differs (in Arabic only). */
  n?: Explained[];
  y?: string;
  v: { y: string; ch: string; t: string; d: string }[];
  /** Passages out of texts; id is the reading text. */
  pl?: { id?: string; t: string; p: string }[];
  /** An extra exercise for this topic, outside the weeks of the course. */
  xt?: string;
  /** The server marks the exercise. */
  kx?: unknown;
  quiz_version?: string;
}
export type Cell = string | [ar: string, en: string, de?: string];

/**
 * A lesson in a list. Of one the course opens later the server sends the title only, and how many questions, lines or
 * videos it has.
 */
type Listed<T, Title extends keyof T> =
  | (T & { lock?: undefined; cnt?: undefined })
  | (Pick<T, Title> & { [Rest in Exclude<keyof T, Title>]?: undefined } & {
      lock: 1;
      cnt?: Record<string, number>;
    });
export type ListedTopic = Listed<GrammarTopic, "id" | "lv" | "de" | "ar" | "en" | "xt">;
export type ListedDialogue = Listed<Dialogue, "id" | "lv" | "t" | "kind">;
export type ListedText = Listed<ReadingText, "id" | "lv" | "title" | "ar" | "en" | "de" | "img" | "min" | "words">;

/** How many questions, lines or videos a lesson has. */
export const countOf = (lesson: { cnt?: Record<string, number> | undefined }, what: string): number => {
  const list = (lesson as Record<string, unknown>)[what];
  return lesson.cnt?.[what] ?? (Array.isArray(list) ? list.length : 0);
};

/** A German word or phrase with its meaning in Arabic and English. */
export type Word = [german: string, arabic: string, english: string];

interface Lesson {
  id: string;
  lv: string;
  /** The server marks the exercise. */
  kx?: unknown;
  quiz_version?: string;
}

/** A lesson that can bring videos: their address, title and length. */
export interface WithVideos {
  vid?: [id: string, title: string, seconds: number][];
  t?: unknown;
  title?: string;
}

export interface ReadingText extends Lesson, WithVideos {
  title: string;
  ar?: string;
  en: string;
  de?: string;
  img?: string;
  min: number;
  words: number;
  paras?: string[];
  q: Question[];
  /** The key words, as numbers of the dictionary. */
  voc?: number[];
  /** Words for the video. */
  vw?: Word[];
  /** Useful phrases. */
  ex?: Word[];
  gram?: string;
}

/** Every word of the reading texts: the entry of each form, and the entries. */
export interface Dictionary {
  forms: Record<string, number>;
  lex: [word: string, grammar: string, arabic: string, english: string][];
}

/** A speaking task in the format of an exam. */
export interface SpeakingTask extends Pick<Lesson, "id" | "lv">, WithVideos {
  title: string;
  kind: string;
  exam: string;
  t: { de: string; ar?: string; en: string };
  img?: string;
  /** Points to prepare, and useful phrases. */
  prep: string[];
  phr: Word[];
  /** The model answer: who speaks, and the lines. */
  who: Record<string, string>;
  lines: [speaker: string, text: string][];
  /** Key words of a good answer. */
  need: string[];
  check: string[];
  ck?: Partial<Record<Language, string[]>>;
}

/** A writing task in the format of an exam. */
export interface WritingTask extends Pick<Lesson, "id" | "lv">, WithVideos {
  t: string;
  /** Its short name. */
  n?: Record<Language, string>;
  ar: string;
  exam: string;
  /** Mediation: the message whose content has to be passed on in German. */
  src?: { ar: string; en: string };
  img?: string;
  min: number;
  words: [least: number, most: number];
  points: string[];
  voc?: Word[];
  /** Phrases to put into the text; "…" stands for words of one's own. */
  red: string[];
  model: string;
  check: string[];
  ck?: Partial<Record<Language, string[]>>;
}

/** A lesson that is a homework of this student, as the server sees it. */
export interface LessonHomework {
  k: string;
  id: string;
  st: "todo" | "wait" | "low" | "redo" | "pass";
  /** The mark in percent. */
  g?: number | null;
  /** Its number on the server. */
  asg?: unknown;
}

/** An answer on its way; the upload and the number of the job are kept for a second attempt. */
export interface HandInAnswer {
  text?: string;
  blob?: Blob;
  type?: string;
  key?: string;
  job?: string;
}
interface Feedback {
  writing?: WritingFeedbackData | null;
  speaking?: SpeakingFeedbackData | null;
}
type HandedIn =
  | { ok: true; homework: LessonHomework; feedback: Feedback | null }
  /** "type": the file cannot be used. Otherwise it can be sent again, and `reason` says more when the server does. */
  | { ok: false; problem: "type" | "failed"; reason?: string };

/** Why something is not open: outside the subscription, or only a sample of it during the trial. */
export type LevelNote =
  | { kind: "sample" }
  | { kind: "level"; open: string[] }
  | { kind: "trial" }
  | { kind: "none" }
  | { kind: "work"; mayTry: boolean };

/** A chapter of an interactive book. */
export interface ChapterLink {
  title: string;
  /** The volume it is in. */
  code: string;
  chapter: number;
  href: string;
  place?: (string | number)[];
  isDone: boolean;
  /** The day of the plan on which it opens. */
  opensOn?: number;
}

export interface NextStep {
  label: "day" | "next" | "last";
  /** Goes there; ends when the way is known. */
  go: () => Promise<void>;
}

export interface Dialogue extends Lesson, WithVideos {
  t: string;
  kind?: string;
  /** The situation, and what to think about before listening. */
  sit: Explained;
  pre?: Explained;
  who: Record<string, string>;
  lines: [speaker: string, text: string][];
  words: Word[];
  q: [question: string, options: string[], right?: number, why?: Explained][];
}

/** A writing task of the section about work. */
export interface WorkTask {
  id: string;
  lv: string;
  t: string;
  task: Explained;
  /** Words the text has to contain. */
  need: string[];
  model: string;
}

export type LessonKind =
  "gram" | "read" | "hear" | "dict" | "speak" | "write" | "voc" | "test" | "fun" | "beruf" | "book" | "kids" | "hire";

/** Which lesson a quiz belongs to. */
export interface LessonPlace {
  k: LessonKind;
  lv: string;
  id: string;
  version?: string;
}

export interface Checked {
  ok?: boolean;
  error?: string;
  wait_ms?: number;
  lock?: unknown;
  res?: boolean[];
  keys?: ({ a: string | number | string[]; x?: Explained } | null)[];
  pass?: boolean;
  score?: number;
  right?: number;
  n?: number;
  next?: { k: string; go: (string | null)[] };
  course?: unknown;
}

export interface WordsQuiz {
  questions: Question[];
  place: LessonPlace;
}

/** What learn.js hands over: the contents, the progress and the course around the lessons stay there. */
export interface LessonKeeper {
  /** The course of a level week by week, its lessons by skill, and what comes next. */
  learningPath: (level: string | undefined) => Promise<LearningPath>;
  /** A file of contents, with the parts this account may read. */
  contents: <T>(name: string) => Promise<T>;
  /** Asked for together, the files travel in one request. */
  announce: (...names: string[]) => void;
  levelOf: (level: string | undefined) => string;
  best: (kind: LessonKind, id: string) => number | undefined;
  /** The progress of the account has arrived from the server (or takes too long). */
  ready: () => Promise<unknown>;
  /** Keeps a result and tells the rest of the app; `words`: how long the text or the recording was. */
  mark: (kind: LessonKind, id: string, score: number, words?: number) => void;
  /** What was read and heard since Monday. */
  wordsThisWeek: () => { words: number; texts: number };
  say: (german: string, rate?: number) => void;
  /** The levels, and which of them this account may open. */
  levels: () => { name: string; open: boolean }[];
  /** Why this level is not (completely) open; null with a subscription that has it. */
  levelNote: (level: string) => LevelNote | null;
  sayParts: (
    parts: [speaker: string, text: string][],
    rate: number,
    on?: { onPart: (number: number, sentence: string) => void; onEnd: () => void },
  ) => void;
  stopSpeaking: () => void;
  /** There is a recording or a German voice for this sentence. */
  canSay: (sentence: string) => boolean;
  sentencesOf: (text: string) => string[];
  /** The sentences of a text that are short enough to be written or repeated; at most eight. */
  practiceSentences: (text: ReadingText) => string[];
  /** The lines of a dialogue with the voices that speak them. */
  voicesOf: (dialogue: Pick<Dialogue, "lv" | "lines">) => [speaker: string, text: string][];
  /** The student's words: is it one of them, and add these (how many were new). */
  isSaved: (word: string) => boolean;
  saveWords: (words: Word[]) => number;
  addWords: (words: NewWord[]) => number;
  /** Saves a word, or takes it out of the list again; true when it is in the list now. */
  toggleWord: (word: Word, grammar?: string) => boolean;
  deck: () => DeckWord[];
  /** Known: the word comes back later than the last time. Not known: at once. */
  gradeWord: (word: string, known: boolean) => void;
  /** The end of a repetition counts for the day; the words of a reading text count as practised. */
  wordsReviewed: (text?: string) => void;
  /** The picture of a word, for the words that have one. */
  wordPicture: (german: string, english: string) => string | undefined;
  /** The course runs for this level: the server marks its lessons. */
  runsCourse: (level: string) => boolean;
  /** The questions about the words of a text; null when the course does not ask for them (any more). */
  wordsQuiz: (level: string, text: string) => Promise<WordsQuiz | null>;
  /** Says when the course opens this text. */
  explainLock: (level: string, text: string) => void;
  chooseLevel: (level: string, view: string) => void;
  /** The chapters of the interactive books about a grammar topic. */
  bookChapters: (topic: string, level: string) => Promise<ChapterLink[]>;
  /** The picture of a lesson; some borrow one of the same level. */
  picture: (id: string) => string;
  /** The places of the answers: the right ones spread evenly, the same for the same name. */
  orderOf: (questions: { o: unknown[]; a?: number | undefined }[], name: string) => number[][];
  shuffled: (parts: string[], name: string) => [text: string, number: number][];
  /** The course has moved on after a passed lesson. */
  passed: (level: string, result: Checked) => void;
  lockText: (lock: unknown) => string;
  /** A point of a check list the student ticked, and a change of it. It does not count as an exercise. */
  ticked: (point: string) => boolean;
  tick: (point: string, done: boolean) => void;
  /** Puts what was answered into the student's file, where the trainer can read it: question, answer, right, solution. */
  keepAnswers: (place: LessonPlace, score: number, answers: [string, string, boolean, string][]) => void;
  /** The same for a free text or speech. */
  keepText: (place: LessonPlace, task: string, text: string) => void;
  /** The course of a level has arrived: what is open, and which lessons are homework. */
  courseReady: (level: string) => Promise<unknown>;
  /** Undefined for staff, a trial and extra lessons, which have nothing to hand in. */
  homeworkOf: (place: LessonPlace) => LessonHomework | undefined;
  /** A homework is done when the server has it, any other lesson when it was practised. */
  isDone: (place: LessonPlace) => boolean;
  /** Hands a homework in. The same answer sent again after a lost connection counts once. */
  handIn: (
    place: LessonPlace,
    homework: LessonHomework,
    answer: HandInAnswer,
    onStep: (step: "upload" | "marking") => void,
  ) => Promise<HandedIn>;
  /** The lesson after a homework; "hw": the homework page, null: back to the path. */
  lessonAfter: (level: string, homework: LessonHomework) => (string | null)[] | "hw" | null;
  /** The best result of a mock exam. An old one contains points the students gave themselves. */
  bestMock: (level: string, number: number) => { v: number; old?: 1 } | null;
  /** Keeps the result of a mock exam; one that was worked on is a done step of the plan. */
  mockDone: (level: string, number: number, score: number, workedOn: boolean, answers: MockAnswers) => void;
  /** The progress in the C1 book, and a chapter of it with a new result, which also counts for the day. */
  bookProgress: () => BookProgress;
  keepChapter: (chapter: number, progress: ChapterProgress) => void;
  /** The progress in the kids' course, and a unit of it with a new result, which also counts for the day. */
  kidsProgress: () => KidsProgress;
  keepUnit: (unit: string, progress: UnitProgress) => void;
  /** The progress in Train to Hire, and a unit of it; `counts`: a step has a result, which also counts for the day. */
  hireProgress: () => HireProgress;
  keepHire: (unit: string, progress: HireUnitProgress, counts: boolean) => void;
  /** The part (0 to 1) of the recording that has been played; undefined while none plays. */
  playedPart: () => number | undefined;
  /** The name of the recording of a sentence. */
  recordingOf: (speaker: string, sentence: string) => string;
  /** The days in a row on which something was learned. */
  dayStreak: () => number;
  /** The titles of the lessons of a list that a trial does not have; empty for everybody else. */
  lockedTitles: (view: string, level: string | undefined) => Promise<string[]>;
  /** The subscription does not contain German for work. */
  workLocked: () => LevelNote | null;
  /** Texts can be corrected at once. */
  corrects: boolean;
  /** Where the draft of a text is kept in this browser, for each account. */
  draftKey: (name: string) => string;
  /** The way on in the plan of the day; null without one. */
  nextStep: (place: LessonPlace) => NextStep | null;
}

/** The answer to one question: the number of an option, the numbers of the parts in the chosen order, or a written form. */
export type Answer = number | number[] | string | undefined;

export const isAnswered = (answer: Answer): boolean =>
  typeof answer === "number" || (answer !== undefined && answer.length > 0);

export const optionText = (question: Question, number: number): string => {
  const option = question.o?.[number];
  return Array.isArray(option) ? option[0] : (option ?? "");
};

export function isRight(question: Question, answer: Answer): boolean {
  if (question.t === "gap") {
    const forms = (question.o ?? []).map((_, number) => optionText(question, number));
    return typeof answer === "string" && isWrittenRight(question.q ?? "", forms, answer);
  }
  if (question.t !== "order") return answer === question.a;
  const texts = Array.isArray(answer) ? answer.map((number) => optionText(question, number)) : [];
  return texts.length === question.o?.length && texts.every((text, place) => text === optionText(question, place));
}

/** What the server wants to know: the texts, because the places differ from page to page. */
export function answerForServer(question: Question, answer: Answer): string[] | string | number | null {
  if (question.t === "order") return Array.isArray(answer) ? answer.map((number) => optionText(question, number)) : [];
  if (question.t === "gap") return typeof answer === "string" ? answer : null;
  if (typeof answer !== "number") return null;
  return question.t === "rf" ? answer : optionText(question, answer);
}
