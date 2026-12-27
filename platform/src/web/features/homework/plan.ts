import type { SpeakingFeedbackData, WritingFeedbackData } from "../student/feedback-data";

export type HomeworkStatus = "open" | "late" | "submitted" | "reviewed" | "redo" | "done";
/** Section, level and lesson in the app. */
type LessonPlace = [section: string, level: string, lesson: string];

interface Version {
  id: number;
  created: string;
  text: string | null;
  status: HomeworkStatus;
  grade: number | null;
  feedback: string | null;
  /** Number of corrections the trainer marked in the text. */
  notes: number;
}
interface Submission extends Version {
  audio_key: string | null;
  ai: { writing?: WritingFeedbackData; speaking?: SpeakingFeedbackData } | null;
}
export interface Homework {
  id: number;
  title: string;
  task: string;
  kind: "text" | "audio" | "both";
  week: number;
  skill: string;
  required: number;
  ref: LessonPlace | null;
  due: string;
  status: HomeworkStatus;
  lock: { r: "week"; w: number } | { r: "prev"; t: string } | null;
  mark: { st: string; g: number | null; by: string | null } | null;
  model: string | null;
  has_model: boolean;
  submission: Submission | null;
  history: Version[];
}
export interface BookHandIn extends Version {
  title: string;
  to: string;
}
export interface HomeworkAnswer {
  level: string;
  week: number;
  course: { cur: number; gate: boolean } | null;
  /** The server recognises a hand-in that is sent a second time. */
  receipts: boolean;
  before: { since: string } | null;
  items: Homework[];
  books?: BookHandIn[];
}

export const isWaiting = (item: Homework) => item.submission?.status === "submitted";
export const isDone = (item: Homework) => ["submitted", "reviewed", "done"].includes(item.status);
const wordsOf = (text: string | null | undefined) =>
  String(text ?? "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** Earlier versions, without those that only repeat a newer one and have no answer of the trainer. */
export function distinctHistory({ submission, history }: Homework): Version[] {
  const seen = [wordsOf(submission?.text)];
  return history.filter((version) => {
    if (version.feedback || version.grade != null || version.notes || !version.text) return true;
    const words = wordsOf(version.text);
    if (seen.some((other) => other.startsWith(words))) return false;
    seen.push(words);
    return true;
  });
}

export function groupHomework(answer: HomeworkAnswer, wanted: string | undefined) {
  // reading and listening are lessons of the course with their own questions: they are not asked for a second time here
  const items = answer.items.filter(
    (item) =>
      !(
        item.ref &&
        ["read", "hear"].includes(item.ref[0]) &&
        !item.required &&
        !item.submission &&
        String(item.id) !== wanted
      ),
  );
  const week = Math.max(answer.week || 1, answer.course?.cur ?? 1);
  const reached = (item: Homework) => !item.lock && (item.week || 1) <= week;
  const groupOf = (item: Homework) => {
    if (!item.lock && item.status === "redo") return "now";
    if (item.required && !isDone(item) && reached(item)) return "now";
    if (isWaiting(item)) return "waiting";
    if (isDone(item)) return "done";
    return !item.required && reached(item) ? "extra" : "next";
  };
  const groups: Record<ReturnType<typeof groupOf>, Homework[]> = {
    now: [],
    waiting: [],
    done: [],
    extra: [],
    next: [],
  };
  for (const item of items) groups[groupOf(item)].push(item);
  groups.now.sort((a, b) => Number(b.status === "redo") - Number(a.status === "redo") || (a.week || 1) - (b.week || 1));
  const required = items.filter((item) => item.required);
  return { items, groups, required: required.length, requiredDone: required.filter(isDone).length };
}

/** The part of the study plan that leads into the books. */
export interface BookPlan {
  day: number;
  days: { n: number; tasks: { k: string; u?: string; t: string; kb?: [book: unknown, from: number, to: number] }[] }[];
  /** Book → chapter → number and title of its writing exercise. */
  exercises: Record<string, Record<string, [number: number, title: string]>>;
}
export type BookExercise = { to: string; chapter: string } & (
  | { exercise: [number: number, title: string] }
  | { pages: [from: number, to: number] }
);

/** The last writing exercises and pages the plan has reached and that are not handed in yet. */
export function openBookExercises({ day, days, exercises }: BookPlan, handedIn: BookHandIn[], limit = 4) {
  const taken = new Set(handedIn.map(({ to }) => to));
  const found: BookExercise[] = [];
  const reached = days.filter(({ n }) => n <= day).reverse();
  for (const task of reached.flatMap(({ tasks }) => tasks)) {
    if (found.length === limit) break;
    if (!task.u) continue;
    const url = new URL(task.u);
    const to = url.pathname + url.hash;
    if (taken.has(to)) continue;
    const [, book = "", chapter = ""] = /^\/band(\d+)\/#k(\d+)$/.exec(to) ?? [];
    const exercise = exercises[book]?.[chapter];
    if (task.k === "book" && exercise) found.push({ to: `${to}/practice`, chapter: task.t, exercise });
    else if (task.k === "kb" && task.kb) found.push({ to, chapter: task.t, pages: [task.kb[1], task.kb[2]] });
    else continue;
    taken.add(to);
  }
  return found;
}

/** A task is German, with the Arabic explanation after a slash. */
export function splitTask(task: string): { german: string; arabic?: string } {
  const match = /\s*\/\s*([^/]*[\u0600-\u06FF][\s\S]*)$/.exec(task);
  return match?.[1] ? { german: task.slice(0, match.index), arabic: match[1] } : { german: task };
}
