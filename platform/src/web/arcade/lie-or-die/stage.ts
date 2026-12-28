import type { Line, Translated } from "../story";

/** stage.json of LIE OR DIE. Which answer is right is only known to the server. */
export type Camera = "push" | "pull" | "left" | "right" | "rise" | "orbit" | "still";

export interface Shot {
  img: string;
  cam: Camera;
  /** Names with commas between them. */
  fx?: string;
  lines: Line[];
}
interface Identified extends Translated {
  id: string;
}
export interface Card {
  id: string;
  img: string;
  title: Translated;
  doc: Translated[];
}
interface Question {
  id: string;
  q: Translated;
  lines: Line[];
}
export interface Note extends Translated {
  after?: string;
}
export type Verdict = "WAHR" | "LUEGE" | "IRRTUM";
export const VERDICTS: readonly Verdict[] = ["WAHR", "LUEGE", "IRRTUM"];
export interface Statement extends Line {
  id: string;
}

interface Task {
  img: string;
  hints: Translated[];
  ask?: Translated;
}
export interface Cinema {
  type: "cine";
  shots: Shot[];
}
export interface Inspection extends Task {
  type: "inspect";
  cards: Card[];
}
export interface Interview extends Task {
  type: "interview";
  who: string;
  bg: string;
  intro: Line[];
  qs: Question[];
  notes: Note[];
  /** How many questions have to be asked. */
  need?: number;
}
export interface Comparison extends Task {
  type: "compare";
  docs: { id: string; title: Translated; lines: Identified[] }[];
}
export interface Rhythm extends Task {
  type: "rhythm";
  sec: string;
  bpm: string;
  stmts: Statement[];
}
export interface Choice extends Task {
  type: "choice";
  opts: Identified[];
}
export interface Ordering extends Task {
  type: "order";
  items: Identified[];
}
export interface Matching extends Task {
  type: "match";
  left: Identified[];
  right: Identified[];
}
export interface Debrief {
  type: "debrief";
  reveal: Translated[];
  phrases: Translated[];
  words: Translated[];
}
export type JudgedTask = Inspection | Comparison | Choice | Ordering | Matching;
export type StageStep = Cinema | Interview | Rhythm | Debrief | JudgedTask;

export interface Stage {
  id: string;
  meta: {
    level: number;
    n: number;
    cefr: string;
    title: string;
    title_ar: string;
    title_en: string;
    case: string;
  };
  cast: Record<string, { name: string }>;
  steps: StageStep[];
  total: number;
}

/** What is stored of a run by the player … */
export interface StageProgress {
  i: number;
  notes: Note[];
  asked?: Record<string, string[]>;
  /** Seconds won for the round against the clock. */
  focus?: number;
  ver: number;
}
/** … and by the server, which judges every answer. */
export interface StageResult {
  earned: number;
  total: number;
  score: number;
  stars: number;
  clean: number;
  hints: number;
  wrong: number;
  secs: number;
}
export interface StageJudged {
  steps?: Record<string, { done?: boolean; tries?: number; pts?: number; st?: Record<string, unknown> }>;
  final?: StageResult;
}
export interface Judgement {
  correct: boolean;
  /** The step is over: solved, or no attempts left. */
  done: boolean;
  pts?: number;
  tries?: number;
  why?: Translated;
  /** The right verdict on a statement. */
  answer?: Verdict;
  score?: number;
  final?: StageResult;
}

/** The words of the debrief by how they stand in a text. */
export const glossaryOf = (stage: Stage): ReadonlyMap<string, Translated> =>
  new Map(
    stage.steps
      .flatMap((step) => (step.type === "debrief" ? step.words : []))
      .map((word) => [word.de.replace(/^(?:der|die|das|den|dem)\s+/i, "").toLowerCase(), word]),
  );

export const spokenLines = (stage: Stage): Line[] =>
  stage.steps.flatMap((step) => {
    if (step.type === "cine") return step.shots.flatMap((shot) => shot.lines);
    return step.type === "interview" ? [...step.intro, ...step.qs.flatMap((question) => question.lines)] : [];
  });
