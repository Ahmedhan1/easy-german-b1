import type { Dialogue, Explained, ReadingText, SpeakingTask, WritingTask } from "./lessons";

export const MODULES = ["Lesen", "Hören", "Schreiben", "Sprechen"] as const;
export type Module = (typeof MODULES)[number];
/** The modules a computer can mark. */
export const MARKED = ["Lesen", "Hören"] as const;
type MarkedModule = (typeof MARKED)[number];

/** Minutes for each module. */
export const MINUTES: Record<string, Record<Module, number>> = {
  A1: { Lesen: 15, Hören: 10, Schreiben: 20, Sprechen: 8 },
  A2: { Lesen: 20, Hören: 12, Schreiben: 25, Sprechen: 10 },
  B1: { Lesen: 25, Hören: 15, Schreiben: 30, Sprechen: 12 },
  B2: { Lesen: 30, Hören: 15, Schreiben: 40, Sprechen: 15 },
  C1: { Lesen: 35, Hören: 20, Schreiben: 50, Sprechen: 15 },
};
export const MOCK_EXAMS = [1, 2, 3, 4];
export const PLAYS = 2;
export const TARGET = 60;

/** One mock exam as it is kept in this browser: a reload or a lost connection loses nothing. */
export interface MockSheet {
  v: 1;
  lv: string;
  no?: number;
  mod: Module;
  /** The texts and tasks of this exam. */
  items: { r: string[]; h: string[]; w: string; s: string };
  /** The chosen answers, by their number in the contents. */
  ans: Record<string, number>;
  /** When the time of a module is over; it starts when the module is opened. */
  end: Partial<Record<Module, number>>;
  plays: Record<string, number>;
  text: string;
  /** The points the student ticked: w0, w1 … for writing, s0 … for speaking. */
  chk: Record<string, boolean>;
  /** The places of the answers belong to the attempt. */
  sd?: string;
  started?: boolean;
  done: boolean;
  /** There is a recording, and the time in the name it is kept under. */
  rec?: 1;
  t0?: number;
}

/** Opens a module; its time starts the first time. */
export const enter = (sheet: MockSheet, module: Module, now = Date.now()): MockSheet => ({
  ...sheet,
  mod: module,
  end: { ...sheet.end, [module]: sheet.end[module] ?? now + (MINUTES[sheet.lv]?.[module] ?? 0) * 60_000 },
});

export const isOver = ({ end, mod }: MockSheet, now = Date.now()) => now >= (end[mod] ?? Number.POSITIVE_INFINITY);

/** The time of the open module is over: the exam goes on with the next one. */
export function moveOn(sheet: MockSheet, modules: Module[], now = Date.now()): MockSheet {
  const next = modules[modules.indexOf(sheet.mod) + 1];
  return next && isOver(sheet, now) ? moveOn(enter(sheet, next, now), modules, now) : sheet;
}

export const sheetName = (level: string, number: number) => `dd_mock_${level}${number > 1 ? `_${number}` : ""}`;

/** The exam a link without a number means: the one that is running, else the first one that is not done. */
export function wantedMock(sheets: (MockSheet | null)[]): number {
  const running = sheets.findIndex((sheet) => sheet?.started && !sheet.done);
  const open = sheets.findIndex((sheet) => !sheet?.done);
  return Math.max(running >= 0 ? running : open, 0) + 1;
}

export interface MockContents {
  texts: ReadingText[];
  dialogues: Dialogue[];
  writing: WritingTask[];
  speaking: SpeakingTask[];
}

type Closed = { lock?: unknown; kx?: unknown; xt?: unknown };
const isOpen = (level: string) => (lesson: { lv: string } & Closed) =>
  lesson.lv === level && !lesson.lock && !lesson.kx && !lesson.xt;

/** What the exams of a level can use, without the extra lessons: in a running course only passed lessons, because the server keeps the other answers. */
export const contentsFor = (level: string, all: MockContents): MockContents => ({
  texts: all.texts.filter(isOpen(level)).filter(({ q }) => q?.some(({ t }) => t === "mc" || t === "rf")),
  dialogues: all.dialogues.filter(isOpen(level)).filter(({ q }) => q?.length > 0),
  writing: all.writing.filter(isOpen(level)),
  speaking: all.speaking.filter(isOpen(level)).filter(({ t }) => t),
});

/** Exam 1 takes the first ones, exam 2 the next ones: the four exams share no text and no task. */
function pick<T extends { id: string }>(all: T[], count: number, set: number): string[] {
  const sorted = all.map(({ id }) => id).sort();
  return sorted.slice(0, count).flatMap((_, index) => sorted[(set * count + index) % sorted.length] ?? []);
}

export function newSheet(level: string, number: number, contents: MockContents, seed: string): MockSheet {
  const set = number - 1;
  return {
    v: 1,
    lv: level,
    no: number,
    mod: "Lesen",
    items: {
      r: pick(contents.texts, 2, set),
      h: pick(contents.dialogues, 2, set),
      w: pick(contents.writing, 1, set)[0] ?? "",
      s: pick(contents.speaking, 1, set)[0] ?? "",
    },
    ans: {},
    end: {},
    plays: {},
    text: "",
    chk: {},
    sd: seed,
    started: true,
    done: false,
  };
}

export interface MockQuestion {
  module: MarkedModule;
  key: string;
  /** The text or dialogue it belongs to. */
  source: string;
  q: string;
  o: string[];
  a: number;
  x?: Explained;
}

export interface MockExam {
  texts: ReadingText[];
  dialogues: Dialogue[];
  writing: WritingTask;
  speaking: SpeakingTask | undefined;
  questions: MockQuestion[];
}

/** The texts of an attempt, also when the course has closed one of them since. Null: there is not enough for an exam. */
export function examOf(sheet: MockSheet, all: MockContents): MockExam | null {
  const byId = <T extends { id: string }>(list: T[], id: string) => list.find((one) => one.id === id);
  const texts = sheet.items.r.flatMap((id) => byId(all.texts, id) ?? []);
  const dialogues = sheet.items.h.flatMap((id) => byId(all.dialogues, id) ?? []);
  const writing = byId(all.writing, sheet.items.w) ?? contentsFor(sheet.lv, all).writing[0];
  if (!writing) return null;
  const questions = [
    ...texts.flatMap(({ id, q }) =>
      (q ?? []).flatMap((question, index): MockQuestion[] => {
        if (question.t !== "mc" && question.t !== "rf") return [];
        const o = question.t === "rf" ? ["Richtig", "Falsch"] : (question.o ?? []).map(String);
        const { q: asked = "", a = -1, x } = question;
        return [{ module: "Lesen", key: `r:${id}:${index}`, source: id, q: asked, o, a, ...(x && { x }) }];
      }),
    ),
    ...dialogues.flatMap(({ id, q }) =>
      (q ?? []).map(
        ([asked, o, a = -1, x], index): MockQuestion => ({
          module: "Hören",
          key: `h:${id}:${index}`,
          source: id,
          q: asked,
          o,
          a,
          ...(x && { x }),
        }),
      ),
    ),
  ];
  return { texts, dialogues, writing, speaking: byId(all.speaking, sheet.items.s), questions };
}

export const wordsIn = (text: string) => text.match(/[A-Za-zÄÖÜäöüß]+/g)?.length ?? 0;

export const heard = (sheet: MockSheet, { dialogues }: MockExam) =>
  dialogues.filter(({ id }) => (sheet.plays[id] ?? 0) > 0).length;

/** Percent of reading and listening. Nobody has marked writing and speaking, so they have no number. */
export function resultOf(sheet: MockSheet, exam: MockExam) {
  const percent = (module: MarkedModule) => {
    const questions = exam.questions.filter((question) => question.module === module);
    const right = questions.filter(({ key, a }) => sheet.ans[key] === a).length;
    return questions.length ? Math.round((right / questions.length) * 100) : 0;
  };
  const parts: Record<MarkedModule, number> = { Lesen: percent("Lesen"), Hören: percent("Hören") };
  return {
    parts,
    total: Math.round((parts.Lesen + parts.Hören) / 2),
    reached: heard(sheet, exam) === exam.dialogues.length && MARKED.every((module) => parts[module] >= TARGET),
  };
}

/** Worked on, not handed in empty: half of the questions have an answer. Only then the step of the plan is done. */
export const isWorkedOn = (sheet: MockSheet, { questions }: MockExam) =>
  questions.filter(({ key }) => sheet.ans[key] !== undefined).length * 2 >= questions.length;

/** What the trainer can read: each question with the answer and the solution, the text, and what was heard and recorded. */
export interface MockAnswers {
  q: [question: string, answer: string, right: boolean, solution: string][];
  text: string;
  task: string;
  ev: [heard: number, dialogues: number, words: number, recorded: number];
}

export const answersOf = (sheet: MockSheet, exam: MockExam): MockAnswers => ({
  q: exam.questions.map(({ module, key, q, o, a }) => {
    const answer = sheet.ans[key];
    return [`${module}: ${q}`, answer === undefined ? "" : (o[answer] ?? ""), answer === a, o[a] ?? ""];
  }),
  text: sheet.text.trim(),
  task: exam.writing.t,
  ev: [heard(sheet, exam), exam.dialogues.length, wordsIn(sheet.text), sheet.rec ? 1 : 0],
});
