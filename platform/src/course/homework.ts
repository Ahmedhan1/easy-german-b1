import type { submissions } from "../db/schema";
import { parseJson } from "../shared/values";

/** The percentage from which a lesson, a homework or an exam part counts as passed. */
export const PASS_MARK = 80;

export type HandedIn = Pick<typeof submissions.$inferSelect, "id" | "status" | "grade" | "ai">;

export interface Mark {
  /** wait: the trainer's grade decides and is not there yet. */
  st: "todo" | "redo" | "pass" | "low" | "wait";
  g?: number | null;
  by?: "trainer" | "practice" | "ai";
  /** The row of the hand-in. */
  sub?: number;
}

interface AssistantReview {
  writing?: { copied?: unknown; score?: unknown };
  speaking?: Record<string, unknown>;
}
const SPEAKING_PARTS = ["fluency", "grammar", "vocabulary", "task"];
// the review comes from a language model: a mark may be a text or missing
const numbers = (values: unknown[]) => values.map(Number).filter(Number.isFinite);

/** The mark of the assistant: the lower one of writing and speaking. */
export function assistantMark(review: string | null): number | null {
  const { writing, speaking } = parseJson<AssistantReview>(review) ?? {};
  // the sample answer handed in as it stands says nothing about the learner
  if (writing?.copied) return null;
  const marks = numbers([writing?.score]);
  if (speaking && typeof speaking === "object") {
    const [score] = numbers([speaking.score]);
    const parts = numbers(SPEAKING_PARTS.map((part) => speaking[part]));
    if (score !== undefined) marks.push(score);
    else if (parts.length) marks.push(parts.reduce((sum, part) => sum + part, 0) / parts.length);
  }
  return marks.length ? Math.round(Math.min(...marks)) : null;
}

/** Where a homework stands, from its last hand-in. With `needsTrainer` only the grade of the trainer counts. */
export function homeworkMark(handedIn: HandedIn | undefined, needsTrainer = false): Mark {
  if (!handedIn) return { st: "todo" };
  const { id: sub, status, grade } = handedIn;
  if (status === "redo") return { st: "redo", g: grade, by: "trainer", sub };
  if (status === "reviewed") {
    const isPassed = grade !== null && grade >= PASS_MARK && grade <= 100;
    return { st: isPassed ? "pass" : "low", g: grade, by: "trainer", sub };
  }
  if (needsTrainer) return { st: "wait", sub };
  if (status === "done") return { st: "pass", by: "practice", sub };
  const mark = assistantMark(handedIn.ai);
  if (mark === null) return { st: "wait", sub };
  return { st: mark >= PASS_MARK ? "pass" : "low", g: mark, by: "ai", sub };
}
