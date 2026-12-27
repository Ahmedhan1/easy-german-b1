import type { SpeakingFeedbackData, WritingFeedbackData } from "../student/feedback-data";

export interface Question {
  q: string;
  /** Answers in the order of the exam; `s` is the order they are shown in. */
  o: string[];
  s?: number[];
}
export interface Exam {
  level: string;
  grammar: Question[];
  reading: { text: string; items: Question[] };
  listening: { lines: [speaker: string, text: string][]; items: Question[] }[];
  writing: string;
  speaking: string;
}
export interface Attempt {
  id: number;
  /** Times of the server. */
  deadline: number;
  now: number;
  grace_ms?: number;
}
export interface ExamState {
  status: {
    passed?: boolean;
    pending?: boolean;
    wait_ms?: number;
    open: number;
    unseen?: number;
    last_score?: number | null;
    weak?: string[];
  };
  exam: Exam | null;
  attempt: Attempt | null;
  startable?: boolean;
}
export interface ExamResult {
  /** The trainer still marks writing and speaking. */
  pending?: boolean;
  preview?: boolean;
  late?: boolean;
  passed: boolean;
  score: number;
  detail: Record<string, number>;
  cert?: string;
  weak?: string[];
  ai?: { writing?: WritingFeedbackData; speaking?: SpeakingFeedbackData };
}

/**
 * An attempt as it is kept in this browser: a reload, a lost connection or opening another page does not lose it, does not
 * restart the clock and does not give back the two plays of a recording.
 */
export interface Sheet {
  att?: number;
  ans: Record<string, number>;
  w: string;
  plays: Record<string, number>;
  /** End of the time on the clock of this device. */
  end: number;
  /** The uploaded recording. */
  ak?: string | null;
}

const EXAM_MINUTES = 60;
export const PLAYS = 2;
/** After the time is over the exam goes again by itself this often, as long as the server takes it. */
export const RETRY = 20_000;

/** The time left is counted from the deadline of the server, so a wrong clock on the device changes nothing. */
const endOf = (attempt: Attempt | null, now = Date.now()) =>
  now + (attempt ? attempt.deadline - attempt.now : EXAM_MINUTES * 60_000);

/** What is kept belongs to this attempt, or there is no attempt (preview) and its time is not long over. */
export function keptSheet(kept: Sheet | null, attempt: Attempt | null, now = Date.now()): Sheet | null {
  if (!kept) return null;
  if (attempt) return !kept.att || kept.att === attempt.id ? kept : null;
  return kept.end > now - 5 * 60_000 ? kept : null;
}

export function openSheet(kept: Sheet | null, attempt: Attempt | null, now = Date.now()): Sheet {
  const { ans = {}, w = "", plays = {}, end = endOf(null, now), ak } = keptSheet(kept, attempt, now) ?? {};
  return {
    ans,
    w,
    plays,
    ...(ak && { ak }),
    end: attempt ? endOf(attempt, now) : end,
    ...(attempt && { att: attempt.id }),
  };
}

export const questionNames = (exam: Exam) => [
  ...exam.grammar.map((_, index) => `g${index}`),
  ...exam.reading.items.map((_, index) => `r${index}`),
  ...exam.listening.flatMap(({ items }, dialogue) => items.map((_, index) => `h${dialogue}_${index}`)),
];

export const clock = (milliseconds: number) => {
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

/** An empty part counts as nothing: said before the hand-in, not after it. */
export function emptyParts(sheet: Sheet, hasRecording: boolean): "writing" | "speaking" | "both" | null {
  const noText = sheet.w.trim().length <= 10;
  if (noText && !hasRecording) return "both";
  return noText ? "writing" : hasRecording ? null : "speaking";
}
