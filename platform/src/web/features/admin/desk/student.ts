import type { BookProgress } from "../../day/day";
import type { MachineMarks } from "../queue";
import type { StaffNote } from "../work-place";
import { counted } from "./count";

/** What a student has finished since the start: the same numbers on every page of the team. */
export interface Finished {
  /** Steps of the plan up to today. */
  steps: [done: number, all: number] | null;
  les: number;
  hw: number;
  /** Exercises in our books, and their result in percent. */
  ex: number;
  pc: number | null;
  /** Answers in Netzwerk. */
  kb: number;
}

/** A place in the app (`go`) or in a book (`u`). */
export interface Target {
  go?: (string | number)[] | null | undefined;
  u?: string | null | undefined;
}
/** The address the platform opens for a student: "#gram/A1/…" or "/band3/#k4". */
export function addressOf({ go, u }: Target): string {
  if (!u) return go ? `#${go.join("/")}` : "";
  try {
    const { pathname, hash } = new URL(u, "https://dabeideutsch.com");
    return pathname + hash;
  } catch {
    return "";
  }
}

export interface Task {
  id: number;
  at: string;
  by: string;
  title: string;
  note: string;
  go: string;
  due: string | null;
  done: string | null;
  answer: string;
  /** When the trainer looked at it. */
  ok: string | null;
}
export interface PlanDay {
  /** Volume, its level, the day shown and the number of days. */
  v: string;
  lv: string;
  n: number;
  N: number;
  /** The day the student is at; 0 after the last one. */
  pos: number;
  fin: unknown;
  /** The day reached and the day of the calendar, over all volumes. */
  all: number;
  due: number;
  vols: { v: string; lv: string; n: number }[];
  map: { n: number; d: number }[];
  /** For every day which of its steps are done, as "1011". */
  each?: string[];
  day: {
    title: string;
    goal: string;
    w: number;
    tasks: ({ k: string; s: string; t: string; x?: string; o?: unknown; ok?: boolean; giv?: string } & Target & {
        pr?: BookProgress | null;
      })[];
  };
}
export interface Version {
  id: number;
  at: string;
  text: string | null;
  audio_key: string | null;
  ai: MachineMarks | null;
  grade: number | null;
  feedback: string | null;
  status: string;
  notes: StaffNote[];
}
export interface Homework {
  asg: number;
  title: string;
  task: string | null;
  week: number | null;
  skill: string | null;
  model: string | null;
  ref: unknown;
  /** The newest version first. */
  v: [Version, ...Version[]];
}
export interface MissingHomework {
  asg: number;
  title: string;
  week: number | null;
  skill: string | null;
  /** Of this week or an earlier one. */
  now: boolean;
}
export interface Booking {
  /** The session, and the booking of this student. */
  id: number;
  bid: number;
  starts_at: string;
  minutes: number | null;
  title: string | null;
  link: string | null;
}
export interface Sessions {
  used: number;
  total: number;
  /** The number of the next one. */
  n: number;
  log: {
    id: number;
    n: number | null;
    at: string;
    by_name: string | null;
    note: string | null;
    slot_id: number | null;
  }[];
  booked: Booking[];
}
/** Everything a trainer works with on the page of a student (/api/admin/student). */
export interface Student {
  user: { id: number; name: string; phone: string | null };
  pkg: string | null;
  level: string | null;
  day: PlanDay | null;
  sum: Finished | null;
  tasks: Task[];
  hw: Homework[];
  todo: MissingHomework[];
  unread: number;
  sessions: Sessions;
}

export type Tone = "good" | "attention" | "bad" | "plain";
export interface Pace {
  tone: Tone;
  text: string;
}
/** Late, early or on time, by the calendar of the plan. */
export function paceOf(
  { all, due, isFinished }: { all: number; due: number; isFinished: boolean },
  start?: { inWords: string },
): Pace {
  if (start) return { tone: "attention", text: `اشتراكه لسه هيبدأ يوم ${start.inWords}` };
  if (isFinished) return { tone: "good", text: "خلّص الخطة كلها 🎉" };
  const late = due - all;
  if (late > 1) return { tone: late > 6 ? "bad" : "attention", text: `متأخر ${counted(late, "day")}` };
  return { tone: "good", text: late < -1 ? `سابق ${counted(-late, "day")}` : "ماشي في معاده" };
}

/** Where a number leads: the report, the student's own file, or the homework. */
export type Destination = "report" | "file" | "hw";
export interface Achievement {
  icon: string;
  value: string;
  text: string;
  to: Destination;
}
export function achievementsOf({ steps, les, hw, ex, pc, kb }: Finished): Achievement[] {
  const list: Achievement[] = [];
  if (steps?.[1]) {
    const share = Math.round((steps[0] / steps[1]) * 100);
    const text = `خطوة في خطته لحد دلوقتي (${share}%)`;
    list.push({ icon: "✅", value: `${steps[0]} من ${steps[1]}`, text, to: "report" });
  }
  const inBooks = `تمرين في الكتب${pc === null ? "" : ` (${pc}%)`}`;
  list.push(
    { icon: "📘", value: String(les), text: "درس وتدريب", to: "file" },
    { icon: "📤", value: String(hw), text: "واجب سلّمه", to: "hw" },
    { icon: "📚", value: String(ex), text: inBooks, to: "file" },
  );
  if (kb) list.push({ icon: "📗", value: String(kb), text: "إجابة في Netzwerk", to: "file" });
  return list;
}

/** How far a step in a book is, in words; empty when it was not begun and has nothing to count. */
export function bookProgressText({ pg, q, n = 0, of = 0, pc = 0, miss = [] }: BookProgress): string {
  if (pg) {
    const [done, all] = pg;
    const pages = done ? `خلّص ${done} من ${all} صفحات` : "فتح الكتاب ولسه ما علّمش على أي صفحة إنه خلّصها";
    if (done < all || q === undefined) return pages;
    return `${pages} · ${q === null ? "باقي أسئلة الصفحات" : `أسئلة الصفحات ${q}% (المطلوب 80%)`}`;
  }
  if (!n) return of ? "لسه ما بدأش تمارين الفصل" : "";
  if (!of) return `حل ${counted(n, "exercise")} (${pc}%)`;
  const left = miss.length ? ` · باقي تمرين رقم ${miss.join("، ")}` : "";
  return `حل ${n} من ${of} (${pc}%)${left}`;
}

/** Work that waits for the trainer. */
export const waitingHomework = ({ hw }: Student) => hw.filter(({ v }) => v[0].status === "submitted");

export const TABS = ["day", "prog", "hw", "rep", "ses", "msg", "file"] as const;
export type Tab = (typeof TABS)[number];
export const tabOf = (name: string | undefined): Tab => TABS.find((tab) => tab === name) ?? "day";
