import { counted } from "./count";
import type { Finished } from "./student";

/** What a student does, as the follow-up names it. */
const KINDS: Record<string, [icon: string, name: string]> = {
  gram: ["📘", "قواعد"],
  voc: ["🔤", "كلمات"],
  read: ["📖", "قراءة"],
  dict: ["✍️", "إملاء"],
  hear: ["🎧", "استماع"],
  speak: ["🎙️", "كلام"],
  write: ["📝", "كتابة"],
  fun: ["🎬", "فيديو"],
  test: ["📊", "اختبار دوري"],
  mock: ["🧪", "امتحان تجريبي"],
  exam: ["🏆", "امتحان المستوى"],
  hw: ["📤", "سلّم واجب"],
  sess: ["👥", "جلسة مباشرة"],
  msg: ["💬", "أرسل رسالة"],
  cert: ["🎓", "حصل على شهادة"],
  book: ["📚", "كتاب تفاعلي"],
  beruf: ["💼", "ألماني للعمل"],
  hire: ["☎️", "Train to Hire"],
  kids: ["⭐", "كورس الأطفال"],
  interview: ["🎥", "إجابة مقابلة"],
};
export const kindOf = (kind: string) => KINDS[kind] ?? (["•", kind] as const);

const PACKAGES: Record<string, string> = {
  a1: "A1",
  a2: "A2",
  b1: "B1",
  b2: "B2",
  c1: "C1",
  pro: "Pro + ترينر",
  ziel: "Ziel Deutschland",
  komplett: "Komplett",
  exam: "تدريب امتحان",
  club: "Speaking Club",
  private: "خاص 1:1",
  kids: "أطفال",
  kids_pro: "أطفال + ترينر",
};
export const packageName = (name: string | null | undefined) => (name ? (PACKAGES[name] ?? name) : "");

const DAY = 86_400_000;
/** The school's day as the server counts it: UTC+3 all year. */
const schoolDay = (iso: string) => new Date(Date.parse(iso) + 3 * 3_600_000).toISOString().slice(0, 10);
/** The last days up to this one, the oldest first. */
export const lastDays = (today: string, count: number) =>
  Array.from({ length: count }, (_, place) =>
    new Date(Date.parse(`${today}T12:00:00Z`) - (count - 1 - place) * DAY).toISOString().slice(0, 10),
  );

// ---- all students

export interface FollowedStudent {
  id: number;
  name: string;
  package: string;
  current_level: string | null;
  trainer: string | null;
  last: string | null;
  last_seen: string | null;
  to_grade: number;
  unread: number;
  next_session: string | null;
  /** By day: the number of things done, and the sum and number of the results. */
  days: Record<string, { n: number; s: number; c: number } | undefined>;
  tot: { les: number; hw: number; ex: number; kb: number } | null;
}
export interface FollowList {
  ok: boolean;
  error?: string;
  today: string;
  students: FollowedStudent[];
  /** Where the next part begins, when there are more students. */
  more?: number;
}
/** The table of the last two weeks, from this student on. */
export const followPath = (offset = 0) => `follow?days=14${offset ? `&o=${offset}` : ""}`;
export type Activity = "on" | "mid" | "off";
const AWAY = 3;
export function activityOf({ days, last }: FollowedStudent, today: string, now = Date.now()): Activity {
  if (days[today]) return "on";
  return last && now - Date.parse(last) < AWAY * DAY ? "mid" : "off";
}
const ORDER: Record<Activity, number> = { off: 0, mid: 1, on: 2 };
/** Who has been away longest comes first. */
export const byAbsence = ({ students, today }: FollowList): FollowedStudent[] =>
  students.toSorted(
    (one, other) =>
      ORDER[activityOf(one, today)] - ORDER[activityOf(other, today)] ||
      (one.last ?? "").localeCompare(other.last ?? ""),
  );

// ---- one student

export interface StudyEvent {
  at: string;
  /** The kind, and the lesson, chapter or page. */
  k: string;
  id: string | number | null;
  st?: string | null;
  score?: number | null;
  /** Solved exercises or written answers. */
  n?: number;
  band?: number;
  /** The name of the book. */
  nm?: string;
  late?: unknown;
}
interface CourseItem {
  k: string;
  id: string;
  t: string;
  opt?: unknown;
  /** "pass", "wait", "redo" … */
  st: string;
  g?: number | null;
  best?: number | null;
}
export interface Followed {
  ok: boolean;
  error?: string;
  user: { id: number; name: string; phone: string | null; last_seen: string | null };
  pkg: string | null;
  start: string | null;
  end: string | null;
  sessions_total: number;
  sessions_used: number;
  vols: string[];
  sum: Finished | null;
  plan: { n: number; N: number } | null;
  level: string | null;
  course: { weeks: { w: number; items: CourseItem[] }[] } | null;
  /** The units a child began. */
  kids: Record<string, unknown> | null;
  /** Homework that is late. */
  hw: string[];
  events: StudyEvent[];
}

export const GOOD = 80;
const average = (values: number[]) => Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
const isNeeded = ({ opt, k }: CourseItem) => !opt && k !== "exam";
const isOpen = (item: CourseItem) => isNeeded(item) && item.st !== "pass";
const notLessons = new Set(["msg", "sess", "cert", "hw", "book"]);
const different = (events: StudyEvent[]) => new Set(events.map(({ k, id }) => `${k}|${id}`)).size;

interface Skill {
  k: string;
  /** Tries, and their average. */
  n: number;
  average: number;
}
/** What the last days come to: the figures of the page and of the report. */
export function followUp(followed: Followed, days: number, now = Date.now()) {
  const { events, course, sum, sessions_used } = followed;
  const today = schoolDay(new Date(now).toISOString());
  const past = events.filter(({ at }) => Date.parse(at) <= now + 60_000);
  const byDay = new Map<string, StudyEvent[]>();
  for (const event of past) byDay.set(schoolDay(event.at), [...(byDay.get(schoolDay(event.at)) ?? []), event]);

  // nobody can study before the subscription begins
  const first = [followed.start ? schoolDay(followed.start) : today, ...byDay.keys()].sort()[0] ?? today;
  const sinceStart = Math.round((Date.parse(today) - Date.parse(first)) / DAY) + 1;
  const range = lastDays(today, days);
  const active = range.filter((day) => byDay.has(day)).length;
  let streak = 0;
  for (const [back, day] of range.toReversed().entries()) {
    if (byDay.has(day)) streak++;
    // the day is not over yet
    else if (back > 0) break;
  }

  const rated = past.flatMap(({ k, score }) => (score != null && k !== "hw" && k !== "exam" ? [{ k, score }] : []));
  const byKind = new Map<string, number[]>();
  for (const { k, score } of rated) byKind.set(k, [...(byKind.get(k) ?? []), score]);
  const skills: Skill[] = [...byKind]
    .map(([k, scores]) => ({ k, n: scores.length, average: average(scores) }))
    .sort((one, other) => one.average - other.average);

  const needed = (course?.weeks ?? []).flatMap(({ items }) => items.filter(isNeeded));
  const week = course?.weeks.find(({ items }) => items.some(isOpen));
  const attended = past.filter(({ k, st }) => k === "sess" && st === "attended").length;
  return {
    today,
    range,
    byDay,
    active,
    span: Math.max(1, Math.min(days, sinceStart)),
    streak,
    skills,
    average: rated.length ? average(rated.map(({ score }) => score)) : null,
    lessons: different(past.filter(({ k }) => !notLessons.has(k))),
    exercises: past.reduce((all, { st, n }) => all + (st === "ex" ? (n ?? 0) : 0), 0),
    homework: different(past.filter(({ k }) => k === "hw")),
    sessions: Math.max(sessions_used, attended),
    steps: sum?.steps?.[1]
      ? { done: sum.steps[0], all: sum.steps[1], share: Math.round((sum.steps[0] / sum.steps[1]) * 100) }
      : null,
    course: needed.length ? { done: needed.filter(({ st }) => st === "pass").length, all: needed.length } : null,
    /** The first week with something open, and what is open in it. */
    week: week?.w,
    open: week?.items.filter(isOpen) ?? [],
  };
}
export type FollowUp = ReturnType<typeof followUp>;

export const PERIODS: [days: number, name: string, inReport: string][] = [
  [7, "أسبوع", "الأسبوع"],
  [30, "شهر", "الشهر"],
  [90, "3 شهور", "3 شهور"],
];
export const periodName = (days: number) => PERIODS.find(([length]) => length === days)?.[2] ?? `${days} يوم`;

const ENOUGH = 0.6;
/** The report for WhatsApp or paper. */
export function reportText({ user, level, plan, sessions_total }: Followed, figures: FollowUp, days: number): string {
  const { steps, active, span, skills, open } = figures;
  const strongest = skills.at(-1);
  const weak = skills.filter((skill) => skill.average < GOOD).slice(0, 2);
  const next = open[0];
  const lines = [
    `📊 تقرير ${periodName(days)} – ${user.name}`,
    level && `المستوى: ${level}${plan ? ` · اليوم ${plan.n} من ${plan.N}` : ""}`,
    steps && `خطوات الخطة حتى الآن: ${steps.done} من ${steps.all} (${steps.share}%)`,
    `أيام المذاكرة: ${active} من ${span}`,
    `دروس وتدريبات: ${figures.lessons}`,
    figures.exercises > 0 && `تمارين محلولة في الكتب: ${figures.exercises}`,
    figures.average !== null && `متوسط الدرجات: ${figures.average}%`,
    `واجبات مسلّمة: ${figures.homework}`,
    figures.sessions > 0 && `الحصص التي تمت: ${figures.sessions} من ${sessions_total}`,
    strongest && `الأقوى: ${kindOf(strongest.k)[1]} (${strongest.average}%)`,
    weak.length > 0 && `يحتاج تدريبًا أكثر: ${weak.map(({ k }) => kindOf(k)[1]).join("، ")}`,
    next && `الخطوة القادمة: ${kindOf(next.k)[1]} – ${next.t}`,
  ];
  const last =
    active >= span * ENOUGH
      ? "عمل ممتاز، استمر على نفس الإيقاع 👏"
      : "نحتاج إلى أيام مذاكرة أكثر: خمسة أيام في الأسبوع، وساعة واحدة تكفي 💪";
  return [...lines.filter(Boolean), "", last].join("\n");
}

/** The name of a thing that was done: the title of the lesson, or the place in a book. */
export function eventName({ k, id, band, nm, st }: StudyEvent, course: Followed["course"]): string {
  if (k === "msg") return "";
  if (k === "book") {
    if (!band) return `C1 · Kapitel ${id}`;
    const book = nm || `Band ${band}`;
    if (st !== "page") return `${book} · Kapitel ${id}`;
    return id ? `${book} · Seite ${id}` : book;
  }
  const items = (course?.weeks ?? []).flatMap((week) => week.items);
  const item = items.find((one) => one.id === id && one.k === k) ?? items.find((one) => one.id === id);
  return item?.t ?? String(id ?? "");
}

export interface EventResult {
  text: string;
  score?: number;
}
export function eventResult({ k, st, score, n = 0, band, late }: StudyEvent): EventResult {
  if (k === "sess")
    return { text: { attended: "حضر ✅", missed: "لم يُسجَّل حضوره", booked: "محجوزة" }[st ?? ""] ?? st ?? "" };
  if (k === "book") {
    if (!band) return { text: "ذاكر في الفصل" };
    if (st === "done") return { text: "أنهى الفصل ✅" };
    if (st === "ex") return { text: `حل ${counted(n, "exercise")} · `, score: score ?? 0 };
    if (st === "page") return { text: n ? `كتب ${n} إجابة` : "وصل لهنا" };
    return { text: "فتح الفصل" };
  }
  if (k === "hw") {
    const state = { submitted: "ينتظر التصحيح", redo: "طُلب تعديله" }[st ?? ""];
    return { text: `${state ?? (score == null ? "تم ✅" : `${score}%`)}${late ? " · متأخر" : ""}` };
  }
  return score == null ? { text: "" } : { text: "", score };
}
