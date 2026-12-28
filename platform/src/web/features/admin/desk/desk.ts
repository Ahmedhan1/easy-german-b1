import type { Finished, Tab, Task } from "./student";

/** One of the trainer's students on the start page. */
export interface DeskStudent {
  id: number;
  name: string;
  level: string | null;
  trainer: string | null;
  start: string | null;
  /** The last work, the last visit. */
  last: string | null;
  seen: string | null;
  sum: Finished | null;
  to_grade: number;
  unread: number;
  exams: number;
  /** Homework the student does once more. */
  redo: number;
  next_session: string | null;
  sessions: [used: number, all: number | null];
  tasks: Task[];
  day: {
    n: number;
    N: number;
    lv: string | null;
    all: number;
    due: number;
    end: boolean;
    title: string;
    steps: { k: string; t: string; ok?: boolean }[];
  } | null;
}
export interface Desk {
  students: DeskStudent[];
  /** Where the next page begins. */
  more: number | null;
}

const SOON = 12;
interface NextStep {
  tab: Tab;
  text: string;
  /** Something waits for the trainer. */
  isDue: boolean;
}
/** The one thing to do next for a student. */
export function nextStep(student: DeskStudent, now = Date.now()): NextStep {
  const { to_grade, exams, unread, next_session, tasks } = student;
  const due = (tab: Tab, text: string): NextStep => ({ tab, text, isDue: true });
  if (to_grade) return due("hw", `صحّح ${to_grade === 1 ? "واجبه" : `${to_grade} واجبات`}`);
  if (exams) return due("hw", "صحّح امتحانه");
  if (unread) return due("msg", "رد على رسالته");
  if (next_session && Date.parse(next_session) - now < SOON * 3_600_000) return due("ses", "جهّز حصته");
  if (tasks.some(({ done }) => done)) return due("day", "شوف المهمة اللي خلّصها");
  return { tab: "day", text: "افتح صفحته", isDue: false };
}

const daysLate = ({ day }: DeskStudent) => (day && !day.end ? day.due - day.all : 0);
const isLate = (student: DeskStudent) => daysLate(student) > 1;

export const GROUPS = {
  "": { name: "كل الطلاب", has: () => true },
  do: { name: "مستنيين منك حاجة", has: (student) => nextStep(student).isDue },
  late: { name: "متأخرين عن خطتهم", has: isLate },
  ok: { name: "ماشيين في معادهم", has: (student) => student.day !== null && !isLate(student) },
} satisfies Record<string, { name: string; has: (student: DeskStudent) => boolean }>;
export type Group = keyof typeof GROUPS;

const urgency = (student: DeskStudent) => (nextStep(student).isDue ? 0 : isLate(student) ? 1 : 2);
/** First who waits for the trainer, then who is late, the latest first. */
export const byUrgency = (students: DeskStudent[]): DeskStudent[] =>
  students.toSorted((one, other) => urgency(one) - urgency(other) || daysLate(other) - daysLate(one));
