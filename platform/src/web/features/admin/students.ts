import { cairoDay } from "./cairo";
import { LEVELS } from "./content";
import type { Package } from "./plan-text";
import type { Row } from "./xlsx";

/** What the learning pages wrote down, as JSON. */
interface Learned {
  gram?: number;
  read?: number;
  tests?: number;
  /** The average of the tests, in percent. */
  avg?: number | null;
  write?: number;
  fun?: number;
  words?: number;
  hear?: number;
  speak?: number;
  beruf?: number;
  dict?: number;
  streak?: number;
  /** The last day something was learned. */
  last?: string;
}
type Flag = 0 | 1 | null;

export interface Student {
  id: number;
  name: string;
  phone: string | null;
  email: string | null;
  email_verified?: Flag;
  status: string;
  note: string | null;
  /** Marked by the team, or only looking like one. */
  is_test?: Flag;
  looks_test?: boolean;
  trainer_id: number | null;
  trainer_name: string | null;
  lic_key: string | null;
  last_seen: string | null;
  /** The last subscription. */
  levels: string | null;
  current_level: string | null;
  start: string | null;
  end: string | null;
  package: string | null;
  sessions_total: number | null;
  pts: number;
  subs: number;
  unread: number;
  book_ex: number;
  book_sync_fail?: Flag;
  learn: string | null;
  fam_kind: "child" | "parent" | null;
  fam_login: string | null;
  fam_age: string | number | null;
  fam_parents: string | null;
  fam_children: string | null;
}
interface Trainer {
  id: number;
  name: string;
}
export interface StudentList {
  /** How many there are; the list holds the newest ones. */
  total: number;
  students: Student[];
  trainers: Trainer[];
  plans: Package[];
  rules: Record<string, { pkgs: "*" | string[] }>;
}

const parsed = <T>(text: string | null | undefined): T | undefined => {
  try {
    return text ? (JSON.parse(text) as T) : undefined;
  } catch {
    return undefined;
  }
};
export const levelsOf = ({ levels }: Pick<Student, "levels">) => parsed<string[]>(levels) ?? [];

/** أحمد = احمد, ة = ه, ى = ي, ٠١٢ = 012. The server does the same with its search. */
export const folded = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/\s+/g, " ")
    .trim();

/** A number is found with or without +20, 0 and spaces. */
export function matcher(search: string): (student: Pick<Student, "name" | "phone" | "email">) => boolean {
  const wanted = folded(search);
  const digits = /^[\d\s+()-]{5,}$/.test(wanted) ? wanted.replace(/\D/g, "").replace(/^0+/, "").slice(-9) : "";
  return (student) => {
    const text = searchText(student);
    return folded(text).includes(wanted) || (digits.length > 4 && text.replace(/\D/g, "").includes(digits));
  };
}
export const searchText = ({ name, phone, email }: Pick<Student, "name" | "phone" | "email">) =>
  `${name} ${phone ?? ""} ${email ?? ""}`.toLowerCase();

export const isTest = ({ is_test, looks_test }: Pick<Student, "is_test" | "looks_test">) => !!is_test || !!looks_test;

export type Kind = "all" | "trial" | "active" | "test";
export function isOfKind(student: Student, kind: Kind): boolean {
  const subscribed = student.status === "active" && !!student.levels;
  return kind === "all" || (kind === "test" ? isTest(student) : subscribed === (kind === "active"));
}

/** What was learned, in one line. */
export function learnedText(learn: string | null): string {
  const learned = parsed<Learned>(learn);
  if (!learned) return "";
  const { gram, read = 0, tests, avg, write, fun, words = 0, hear, speak, beruf, dict, streak } = learned;
  return [
    gram && `📘 ${gram} قاعدة`,
    `📖 ${read} نص`,
    tests && `✅ ${tests} اختبار${avg != null ? ` (${avg}%)` : ""}`,
    write && `✍️ ${write} كتابة`,
    fun && `🎬 ${fun}`,
    `🔤 ${words} كلمة`,
    hear && `👂 ${hear}`,
    speak && `🎙 ${speak}`,
    beruf && `💼 ${beruf}`,
    dict && `🎧 ${dict}`,
    streak && `🔥 ${streak} يوم`,
  ]
    .filter(Boolean)
    .join(" · ");
}

/** What is filled in when a student is given a subscription. Numbers stay as they were typed. */
export interface Subscription {
  /** Empty: put together by hand. */
  plan: string;
  package: string;
  levels: string[];
  months: string;
  days: string;
  sessions: string;
}

/** The form for one of the packages; without one, what the student has is filled in. */
export function subscriptionFor(student: Student, plan: Package | undefined): Subscription {
  const has = levelsOf(student);
  const start = { plan: plan?.id ?? "", package: plan?.id ?? student.package ?? "", days: "" };
  if (!plan) return { ...start, levels: has, months: "3", sessions: String(student.sessions_total ?? 12) };
  const { pick, levels = [], months, sessions } = plan.ent ?? {};
  return {
    ...start,
    levels: pick ? pick.filter((level) => has.includes(level)).slice(-1) : levels,
    months: String(months ?? ""),
    sessions: String(sessions ?? ""),
  };
}

/** Whether a level can be chosen in this package. */
export const canChoose = (level: string, plan: Package | undefined): boolean => {
  const { pick, levels = [] } = plan?.ent ?? {};
  return pick ? pick.includes(level) : !levels.length;
};
export const withLevel = ({ levels }: Subscription, level: string, on: boolean): string[] =>
  LEVELS.filter((one) => (one === level ? on : levels.includes(one)));

/** How many days a subscription lasts: a month has 30, a year five more, as the server counts. */
export function lengthInDays({ plan, days, months }: Pick<Subscription, "plan" | "days" | "months">): number {
  if (!plan && Number(days) > 0) return Math.round(Number(days));
  const count = Number(months) > 0 ? Number(months) : 3;
  return Math.round(count * 30) + 5 * Math.floor(count / 12);
}

/** A line of the export. */
export interface Exported {
  name: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  country: string | null;
  city: string | null;
  created: string;
  last_seen: string | null;
  status: string;
  is_test: Flag;
  looks_test: boolean;
  placement: string | null;
  trial_until: string | null;
  learn: string | null;
  books_used: number;
  hw: number;
  hw_done: number;
  exams: number;
  exam_best: number | null;
  package: string | null;
  levels: string | null;
  start: string | null;
  end: string | null;
  /** State, sum, date and currency, with "|" between them. */
  last_order: string | null;
  paid_total: number;
  paid_usd: number;
  paid_other: string | null;
  note: string | null;
}

const COLUMNS: [name: string, value: (one: Exported, learned: Learned) => Row[number]][] = [
  ["الاسم", (one) => [one.first_name, one.last_name].filter(Boolean).join(" ") || one.name],
  ["الإيميل", (one) => one.email],
  ["الموبايل", (one) => one.phone],
  ["البلد / المدينة", (one) => [one.country, one.city].filter(Boolean).join(" / ")],
  ["تاريخ التسجيل", (one) => cairoDay(one.created)],
  ["آخر دخول", (one) => cairoDay(one.last_seen)],
  ["حالة الحساب", (one) => one.status],
  ["حساب تجربة؟", (one) => (one.is_test ? "نعم" : one.looks_test ? "غالبًا" : "")],
  ["نتيجة اختبار المستوى", (one) => one.placement],
  ["التجربة المجانية", (one) => trialText(one.trial_until)],
  ["استخدم المنصة؟", (one, learned) => (hasLearned(one, learned) ? "نعم" : "لأ")],
  ["أيام نشاط (آخر يوم)", (_, { last, streak = 0 }) => (last ? `${streak} متتالي (${last})` : "")],
  ["نصوص قراءة", (_, { read = 0 }) => read],
  ["اختبارات (متوسط)", (_, { tests, avg }) => (tests ? `${tests}${avg != null ? ` (${avg}%)` : ""}` : 0)],
  ["كتابة", (_, { write = 0 }) => write],
  ["استماع", (_, { hear = 0 }) => hear],
  ["كلام", (_, { speak = 0 }) => speak],
  ["قواعد", (_, { gram = 0 }) => gram],
  ["كلمات محفوظة", (_, { words = 0 }) => words],
  ["كتب اتفتحت", (one) => one.books_used],
  ["واجبات (اتصححت)", (one) => `${one.hw} (${one.hw_done})`],
  ["امتحانات (أعلى درجة)", (one) => (one.exams ? `${one.exams} (${one.exam_best ?? ""})` : 0)],
  ["الباقة", (one) => one.package],
  ["المستويات", (one) => levelsOf(one).join(" + ")],
  ["الاشتراك من", (one) => cairoDay(one.start)],
  ["الاشتراك لحد", (one) => cairoDay(one.end)],
  ["آخر طلب دفع", (one) => orderText(one.last_order)],
  ["المدفوع EGP", (one) => one.paid_total],
  ["المدفوع USD", (one) => (one.paid_other ? `${one.paid_usd} + ${one.paid_other}` : one.paid_usd)],
  ["ملاحظات", (one) => one.note],
];
const trialText = (until: string | null) =>
  until ? `${Date.parse(until) > Date.now() ? "شغالة لحد" : "خلصت"} ${cairoDay(until)}` : "ماستخدمهاش";
const hasLearned = ({ hw, books_used }: Exported, { read, tests, write, hear, speak, gram }: Learned) =>
  [read, tests, write, hear, speak, gram, hw, books_used].some(Boolean);
function orderText(order: string | null): string {
  const [state, total, created, currency] = order?.split("|") ?? [];
  return state ? `${state} · ${total} ${currency || "EGP"} · ${cairoDay(created)}` : "";
}

export const studentTable = (students: Exported[]): Row[] => [
  COLUMNS.map(([name]) => name),
  ...students.map((one) => COLUMNS.map(([, value]) => value(one, parsed<Learned>(one.learn) ?? {}))),
];
