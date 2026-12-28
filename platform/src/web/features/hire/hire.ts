import type { Language } from "../../../shared/languages";
import type { LessonKeeper, Question } from "../lessons/lessons";

/** Contents of the course are in German and Arabic; English and German pages show the German. */
interface Explained {
  de: string;
  ar: string;
}
/** A question whose first option is the right one. */
interface ChoiceQuestion {
  q: string;
  o: string[];
  x?: string;
}
/** A line of the transcript: when it begins and ends in seconds, and when each word begins in milliseconds after that. */
export interface TranscriptLine {
  t: number;
  e: number;
  x: string;
  w: number[];
}
type CourseWord = [german: string, arabic: string, english: string, example: string];
export type DialogueLine = [speaker: string, german: string, arabic: string];
type Phrase = [use: string, german: string, arabic: string];

export interface UnitOutline {
  id: string;
  n: number;
  lv: string;
  t: Record<Language, string>;
}

/** A unit as tools/hire_build.py writes it. */
export interface Unit extends UnitOutline {
  goal: Explained[];
  warm: Explained[];
  hw: Explained[];
  vpre: Explained;
  video: { id: string; a: number; b: number; t: string; auto: boolean; tx: TranscriptLine[] };
  vq: ChoiceQuestion[];
  more: { id: string; t: string; ch: string; ar: string }[];
  listen: { n: string; url: string; ar: string }[];
  w: CourseWord[];
  /** The dialogue: its situation, who speaks, the lines and the questions; "rf" is right (0) or wrong (1). */
  sit: Explained;
  who: Record<string, Explained | undefined>;
  lines: DialogueLine[];
  q: ChoiceQuestion[];
  rf: { q: string; a: number; x?: string }[];
  r: Phrase[];
  g: Record<Language, string>;
  gr: { ar: string; en: string }[];
  /** A table; its first row is the heading. */
  gt: string[][];
  gx: [german: string, arabic: string][];
  mist: [wrong: string, right: string, why: string][];
  gq: ChoiceQuestion[];
  tr: Explained[];
  /** The lines of the dialogue to write and to repeat, counted from 1. */
  dict: number[];
  shadow: number[];
  role: { r: string; t: string; de: string; ar: string }[];
  write: Explained & { min: number; max: number };
  model: string[];
  speak: Explained & { sec: number };
}

export interface Course {
  title: Record<Language, string>;
  sub: Record<Language, string>;
  facts: [name: string, german: string, arabic: string][];
  honest: [german: string, arabic: string][];
  rules: [german: string, arabic: string][];
  phases: (Explained & { id: string; lv: string; units: string; goal: Explained })[];
  week: (Explained & { s: string; min: number })[];
  listen: [name: string, address: string, arabic: string][];
}

/** The steps of a unit with the score that is enough: 1 means done once, 0 that there is nothing to do. */
const STEPS = {
  start: 0,
  video: 60,
  words: 70,
  dialog: 60,
  phrases: 70,
  grammar: 70,
  translate: 1,
  dict: 1,
  shadow: 1,
  role: 1,
  write: 1,
  speak: 1,
  test: 70,
} as const;
export type StepName = keyof typeof STEPS;
export const STEP_NAMES = Object.keys(STEPS) as StepName[];
/** The steps that count: all but the first page. */
export const TASKS = STEP_NAMES.slice(1);
export const isStep = (name: string | undefined): name is StepName => name !== undefined && name in STEPS;

export type Scores = Record<string, number>;
export interface UnitProgress {
  st?: Partial<Record<StepName, number>>;
  done?: number;
  /** The dialogue was heard, so its text may be read. */
  heard?: number;
  /** The best result of each sentence: repeated ones, translations and dictation. */
  sh?: Scores;
  ty?: { translate?: Scores; dict?: Scores };
}
export type HireProgress = Record<string, UnitProgress | undefined>;

/** The text ("w") or the voice message ("s") of a unit, as the trainer has it. */
export interface HandIn {
  unit: string;
  part: "w" | "s";
  status: "submitted" | "reviewed" | "redo";
  grade?: number | null;
  feedback?: string | null;
}
export interface HandIns {
  items: HandIn[];
  /** The unit of the next live session, and those whose homework is missing for it. */
  next: { unit: string; miss: string[] } | null;
}

export const handedIn = (items: HandIn[], unit: string, part: HandIn["part"]): HandIn | undefined =>
  items.findLast((item) => item.unit === unit && item.part === part);

/** Text and voice message are done when the trainer has them, the other steps with a sufficient score. */
export function isStepDone(unit: string, progress: UnitProgress | undefined, items: HandIn[], step: StepName): boolean {
  if (step === "write") return !!handedIn(items, unit, "w");
  if (step === "speak") return !!handedIn(items, unit, "s");
  return (progress?.st?.[step] ?? 0) >= STEPS[step];
}
export const openSteps = (unit: string, progress: UnitProgress | undefined, items: HandIn[]): StepName[] =>
  TASKS.filter((step) => !isStepDone(unit, progress, items, step));

/** Only a better score counts; with the last step the unit is finished. */
export function withScore(
  unit: string,
  progress: UnitProgress | undefined,
  items: HandIn[],
  step: StepName,
  score: number,
  now = Date.now(),
): UnitProgress {
  const next: UnitProgress = { ...progress, st: { ...progress?.st } };
  next.st = { ...next.st, [step]: Math.max(next.st?.[step] ?? 0, score) };
  if (!next.done && !openSteps(unit, next, items).length) next.done = now;
  return next;
}

/** The units open one after the other. */
export const isUnitOpen = (units: UnitOutline[], unit: UnitOutline, progress: HireProgress, all: boolean): boolean =>
  all || unit.n === 1 || !!progress[units[unit.n - 2]?.id ?? ""]?.done;

export const clock = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** The line and the word that are spoken at this second of the video; line -1 in a longer silence. */
export function spokenAt(lines: TranscriptLine[], seconds: number): { line: number; word: number } {
  const line = lines.findLastIndex(({ t }) => t <= seconds + 0.05);
  const spoken = lines[line];
  if (!spoken || seconds > spoken.e + 1.5) return { line: -1, word: -1 };
  const past = (seconds - spoken.t) * 1000;
  return {
    line,
    word: Math.max(
      0,
      spoken.w.findLastIndex((start, word) => word === 0 || start <= past),
    ),
  };
}

export const wordsOf = (text: string): string[] => text.split(/\s+/).filter(Boolean);

/** The word at this part (0 to 1) of a recording: a longer word takes longer to say. */
export function wordAt(words: string[], part: number): number {
  const lengths = words.map((word) => word.length + 1);
  const place = part * lengths.reduce((sum, length) => sum + length, 0);
  let end = 0;
  const found = lengths.findIndex((length) => {
    end += length;
    return place < end;
  });
  return found < 0 ? words.length - 1 : found;
}

/** The sentences of a dialogue as they are recorded: their line, their words, and how many words of the line come before. */
export function sentencesOf(lines: DialogueLine[], split: (text: string) => string[]) {
  return lines.flatMap(([, german], line) => {
    let before = 0;
    return split(german).map((sentence) => {
      const words = wordsOf(sentence);
      const start = before;
      before += words.length;
      return { line, words, before: start };
    });
  });
}

type Shuffler = Pick<LessonKeeper, "shuffled">;

/** The things in a mixed order, which is the same for the same name. */
function mixed<T>(keeper: Shuffler, things: T[], name: string): T[] {
  const order = keeper.shuffled(
    things.map(() => ""),
    name,
  );
  return order.map(([, number]) => things[number] as T);
}

export const choice = ({ q, o, x }: ChoiceQuestion): Question => ({
  q,
  o: o.map((option, number) => [option, number]),
  a: 0,
  ...(x && { x: { ar: x, en: x } }),
});

const rightAndWrong = (right: string, wrong: string[]): Question["o"] =>
  [right, ...wrong].map((option, number) => [option, number]);

/** What does this word mean? */
function wordQuestion(keeper: Shuffler, words: CourseWord[], word: CourseWord, language: Language, name: string) {
  const meaning = ([, arabic, english]: CourseWord) => (language === "ar" ? arabic : english);
  // some words of a unit mean the same
  const others = new Set(mixed(keeper, words, name).map(meaning));
  others.delete(meaning(word));
  return { q: word[0], o: rightAndWrong(meaning(word), [...others].slice(0, 3)), a: 0 } satisfies Question;
}

/** The Arabic asks for the German phrase; without it the use of the phrase does ("Nachfragen"). */
function phraseQuestion(
  keeper: Shuffler,
  phrases: Phrase[],
  [use, german, arabic]: Phrase,
  wrong: number,
  language: Language,
  name: string,
) {
  const others = phrases.filter((other) => (language === "ar" ? other[1] !== german : other[0] !== use));
  return {
    q: language === "ar" ? arabic : `${use} → ?`,
    o: rightAndWrong(
      german,
      mixed(keeper, others, name)
        .slice(0, wrong)
        .map((other) => other[1]),
    ),
    a: 0,
  } satisfies Question;
}

/** Ten words, others on another day. */
export const wordTest = (keeper: Shuffler, { id, w }: Unit, language: Language, day: string): Question[] =>
  mixed(keeper, w, id + day)
    .slice(0, 10)
    .map((word) => wordQuestion(keeper, w, word, language, word[0]));

export const phraseTest = (keeper: Shuffler, { id, r }: Unit, language: Language): Question[] =>
  mixed(keeper, r, `${id}r`)
    .slice(0, 6)
    .map((phrase) => phraseQuestion(keeper, r, phrase, 3, language, phrase[1]));

/** Questions about the dialogue, and some of its lines to put in order. */
export const dialogueTest = ({ q, rf, lines }: Unit): Question[] => [
  ...q.map(choice),
  ...rf.map(({ q: question, a, x }): Question => ({ t: "rf", q: question, a, ...(x && { x: { ar: x, en: x } }) })),
  {
    t: "order",
    o: (lines.length >= 7 ? lines.slice(2, 7) : lines.slice(0, 5)).map(([, german], number) => [german, number]),
  },
];

/** Twelve questions from the whole week, others on another day. */
export function weekTest(keeper: Shuffler, unit: Unit, language: Language, day: string): Question[] {
  const { id, w, r, gq, q } = unit;
  const some = <T>(things: T[], count: number, name: string) =>
    mixed(keeper, things, `${id}t${day}${name}`).slice(0, count);
  return [
    ...some(w, 4, "").map((word) => wordQuestion(keeper, w, word, language, `${word[0]}t`)),
    ...some(r, 2, "r").map((phrase) => phraseQuestion(keeper, r, phrase, 2, language, `${phrase[1]}t`)),
    ...some(gq, 4, "g").map(choice),
    ...some(q, 2, "d").map(choice),
  ];
}

/** The lines of the dialogue with these numbers, counted from 1. */
export const linesOf = ({ lines }: Unit, numbers: number[]): DialogueLine[] =>
  numbers.map((number) => lines[number - 1]).filter((line) => line !== undefined);

/** A text is long enough with most of the words it should have; the server wants twenty in any case. */
export const leastWords = ({ write }: Unit): number => Math.max(20, Math.round(write.min * 0.8));

interface LoadedCourse {
  course: Course;
  units: Unit[];
}
let course: Promise<LoadedCourse> | undefined;
export function loadCourse(): Promise<LoadedCourse> {
  course ??= fetch("/learn/lv/paid/hire.json").then((response) => {
    if (response.ok) return response.json() as Promise<LoadedCourse>;
    throw new Error(`locked ${response.status}`);
  });
  // asked for again the next time
  course.catch(() => {
    course = undefined;
  });
  return course;
}

let handIns: HandIns | undefined;
/** What the trainers have of this student. Without a connection the last known list stays. */
export async function loadHandIns(fresh: boolean): Promise<HandIns> {
  if (fresh || !handIns)
    handIns = await fetch("/api/me/hire")
      .then((response) => (response.ok ? (response.json() as Promise<HandIns>) : handIns))
      .catch(() => handIns);
  return handIns ?? { items: [], next: null };
}
