import type { StaffNote } from "./work-place";

/** What the automatic correction found, before a trainer looks at it. */
export interface MachineMarks {
  writing?: { score?: number | null; cefr?: string; summary?: string; copied?: unknown } | null;
  speaking?: { cefr?: string; transcript?: string } | null;
}
export interface HandIn {
  id: number;
  user_id: number;
  name: string;
  level: string;
  title: string;
  week: number | null;
  /** How often it was handed in before. */
  tries: number;
  created: string;
  late: unknown;
  text: string | null;
  audio_key: string | null;
  /** The answer to compare with. */
  model: string | null;
  ref: unknown;
  ai: MachineMarks | null;
  notes: StaffNote[];
}
export interface LateStudent {
  id: number;
  name: string;
  phone: string | null;
  current_level: string;
  overdue: string[];
}
export interface Queue {
  items: HandIn[];
  overdue: LateStudent[];
  /** So many students were looked through for late homework, when there are more. */
  checked?: number;
  total: number;
  oldest: string | null;
}

const PARTS = ["Lesen", "Hören", "Schreiben", "Sprechen"] as const;
export interface LevelExam {
  id: number;
  user_id: number;
  name: string;
  level: string;
  created: string;
  score: number;
  /** 2 while a trainer still has to mark it. */
  passed: 0 | 1 | 2;
  detail: {
    detail?: Partial<Record<(typeof PARTS)[number], number>>;
    writing?: string;
    audio_key?: string;
    ai?: MachineMarks | null;
    form?: number;
  } | null;
  notes: StaffNote[];
}

/** From here on the official exam is realistic, in every part. */
const READY = 60;
export const partsNotReady = ({ detail }: LevelExam) =>
  PARTS.filter((part) => !((detail?.detail?.[part] ?? 0) >= READY));

/** A grade from 0 to 100, as it was typed. */
export function gradeOf(typed: string): number | undefined {
  const grade = Number(typed);
  return typed.trim() !== "" && grade >= 0 && grade <= 100 ? grade : undefined;
}

/** Below this the trainer is asked whether a new version would be better. */
export const GOOD_GRADE = 80;
export const SHORTEST_REQUEST = 5;
