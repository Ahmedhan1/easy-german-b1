import type { Translated } from "../story";

/** chapter.json of the first chapter of THE LAST 60 SECONDS. */
export type Level = "a" | "b";
type ByLevel<T> = Record<Level, T>;
export type DocumentId = "notice" | "shift" | "map";
export type ClueId = DocumentId | "board" | "vm";

interface Train {
  id: string;
  zug: string;
  ziel: string;
  ab: string;
  gleis: number;
  info: string;
}
interface Decision extends Translated {
  id: string;
  /** The lines that follow. */
  then: string[];
}
export interface GlossaryWord extends Translated {
  gram: string;
}
export interface Chapter {
  title: Translated;
  teaser: Translated;
  cast: Record<string, { name: string; role: Translated }>;
  canon: { timetable: Train[]; platforms: number[]; closure: { gleis: number } };
  docs: Record<DocumentId, { title: Translated } & ByLevel<Record<keyof Translated, string[]>>>;
  lines: Record<string, { who: string } & ByLevel<Translated>>;
  glossary: GlossaryWord[];
  puzzle: {
    question: ByLevel<Translated>;
    required_clues: string[];
    answer: { train: string; gleis: number };
    feedback: Record<Verdict, string>;
    hints: Translated[];
  };
  decision: { seconds: number; options: Decision[]; timeout: string };
  debrief: { phrases: string[]; next: Translated };
  credits?: string[];
  audio: Record<string, { file: string }>;
  sfx: Record<string, string>;
  art: Record<string, string>;
}

const STEPS = ["level", "intro", "ask", "investigate", "solve", "sixty", "after", "debrief"] as const;
export type Step = (typeof STEPS)[number];
export type Question = "who" | "again" | "where";

/** What is stored of a run: another device goes on from here. */
export interface Progress {
  step: Step;
  lv: Level | null;
  seen: Partial<Record<ClueId, 1>>;
  asked: Partial<Record<Question, 1>>;
  taskSaid?: 1;
  tries: number;
  hints: number;
  choice: string | null;
  timedOut?: boolean;
  ms: number;
  ver: number;
}
export const NEW_PROGRESS: Progress = {
  step: "level",
  lv: null,
  seen: {},
  asked: {},
  tries: 0,
  hints: 0,
  choice: null,
  ms: 0,
  ver: 0,
};

export const CLUES: readonly ClueId[] = ["notice", "shift", "board", "map", "vm"];
export const requiredClues = ({ puzzle }: Pick<Chapter, "puzzle">): ClueId[] =>
  puzzle.required_clues.map((clue) => (clue === "voicemail" ? "vm" : (clue as ClueId)));

/** What a train and a platform are worth as a solution: the wrong place, the wrong time, the wrong platform, or right. */
export type Verdict = "dest" | "time" | "gleis" | "right";
export function judge(
  {
    canon: { timetable },
    puzzle: { answer },
  }: { canon: Pick<Chapter["canon"], "timetable"> } & {
    puzzle: Pick<Chapter["puzzle"], "answer">;
  },
  train: string,
  platform: number,
): Verdict {
  const destination = (id: string) => timetable.find((row) => row.id === id)?.ziel;
  if (destination(train) !== destination(answer.train)) return "dest";
  if (train !== answer.train) return "time";
  return platform === answer.gleis ? "right" : "gleis";
}

/** The words of the glossary inside a text: every word once, where it stands first. */
export function markWords(
  text: string,
  glossary: readonly { de: string }[],
): (string | { word: string; index: number })[] {
  const marks = glossary
    .flatMap(({ de }, index) => {
      const word = de.replace(/^(?:der|die|das) /, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const found = new RegExp(`(?<=^|[\\s„“(])${word}(?=[\\s.,!?;:…“)]|$)`, "i").exec(text);
      return found ? [{ start: found.index, word: found[0], index }] : [];
    })
    .sort((a, b) => a.start - b.start);
  const parts: ReturnType<typeof markWords> = [];
  let end = 0;
  for (const { start, word, index } of marks) {
    if (start < end) continue;
    if (start > end) parts.push(text.slice(end, start));
    parts.push({ word, index });
    end = start + word.length;
  }
  if (end < text.length) parts.push(text.slice(end));
  return parts;
}
