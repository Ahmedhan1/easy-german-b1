import type { Language } from "../../../shared/languages";
import { read, write } from "../../lib/storage";

/** The contents of the interview simulator have no German translation: German readers get the English one. */
export interface Translated {
  ar: string;
  en: string;
}
export type Voice = "A" | "B";
type FollowUp = "elab" | "example" | "why" | "challenge";
/** What the interviewer can say besides the questions. */
type Reaction = FollowUp | "repeat" | "slow" | "noinput";

export interface Question {
  id: string;
  /** The longest answer, in seconds. */
  sec: number;
  de: string;
  t: Translated;
  why: Translated;
  tip: Translated;
  model: string;
  /** What the interviewer hopes to hear. */
  kw: string[];
  /** Only for students who manage the others. */
  hard?: boolean;
  /** Never followed by another question. */
  nofu?: boolean;
  starter?: string;
  outline?: string[];
}
export interface Track {
  id: string;
  icon: string;
  lv: string;
  de: string;
  t: Translated;
  x: Translated;
  iv: { name: string; role: Translated; voice: Voice };
  dress: { ar: string[]; en: string[] };
  open: string;
  close: string;
  q: Question[];
}
export interface Guide {
  id: string;
  track: string;
  icon: string;
  t: Translated;
  x: Translated;
  note: Translated;
  sections: {
    h: Translated;
    li?: Translated[];
    ol?: Translated[];
    /** Companies. */
    co?: { n: string; x: Translated; src: string }[];
    /** Sentences to listen to. */
    rp?: { de: string; t: Translated }[];
    /** A list to tick off. */
    ck?: Translated[];
    src?: string[];
  }[];
}
export interface Bank {
  tracks: Track[];
  guides: Guide[];
  /** Said between the questions. */
  fillers: Record<Voice, string[]>;
  live: { follow: Record<Voice, Record<Reaction, string>>; t: Record<Reaction, Translated> };
}

export const translated = <T>(text: { ar: T; en: T }, language: Language): T => (language === "ar" ? text.ar : text.en);

let bank: Promise<Bank> | undefined;
export function loadBank(): Promise<Bank> {
  bank ??= fetch("/learn/lv/paid/interview.json").then((response) => {
    if (response.ok) return response.json() as Promise<Bank>;
    throw new Error(`locked ${response.status}`);
  });
  // asked for again the next time
  bank.catch(() => {
    bank = undefined;
  });
  return bank;
}

interface Result {
  n: number;
  best: number;
  last?: number;
}
const kept = (account: number) => read<Record<string, Result | number>>(() => localStorage, `dd_iv_u${account}`) ?? {};
const keep = (account: number, name: string, value: Result | number) =>
  write(() => localStorage, `dd_iv_u${account}`, { ...kept(account), [name]: value });

export function bestScore(account: number, track: string): number | undefined {
  const result = kept(account)[track];
  return typeof result === "object" ? result.best : undefined;
}
export function keepScore(account: number, track: string, score: number) {
  const before = kept(account)[track];
  const { n, best } = typeof before === "object" ? before : { n: 0, best: 0 };
  keep(account, track, { n: n + 1, last: score, best: Math.max(best, score) });
}
const tickName = (guide: string, item: number) => `ck:${guide}:${item}`;
export const isTicked = (account: number, guide: string, item: number) => !!kept(account)[tickName(guide, item)];
export const tick = (account: number, guide: string, item: number, on: boolean) =>
  keep(account, tickName(guide, item), on ? 1 : 0);

/** How long an interview takes, with the questions themselves. */
export const minutesOf = ({ q }: Track) => Math.round(q.reduce((sum, { sec }) => sum + sec, 0) / 60 + q.length * 0.4);

const REASON = /\b(weil|denn|deshalb|deswegen|darum|daher|da ich|aus diesem grund|damit)\b/i;
const EXAMPLE =
  /\b(zum beispiel|z\.?\s?b\.?|beispielsweise|einmal|letztes jahr|letzten monat|als ich|damals|in meinem praktikum|in meiner arbeit)\b/i;
const LINK =
  /\b(weil|denn|deshalb|dass|wenn|obwohl|damit|außerdem|trotzdem|zuerst|danach|dann|zum beispiel|aber|sondern|also)\b/gi;
// \b does not count ä as a letter
const HESITATION = /(?<!\p{L})(äh+m*|öhm+|m?hm+)(?!\p{L})/giu;
const REPEAT = /\b(wiederholen|wie bitte|noch ?(ein)?mal|nicht verstanden|langsamer)\b/i;
const ASKS_FOR_EXAMPLE = /\b(situation|stärke|schwäche|schwierigkeit|team|stress|erfahrung|beispiel)\b/i;
const WHY = /^\s*(warum|wieso|weshalb)\b/i;

const countOf = (text: string, what: RegExp) => text.match(what)?.length ?? 0;

/** What a microphone measured while the student spoke. */
export interface Spoken {
  speechMs: number;
  /** From the end of the question to the first word. */
  latencyMs?: number | undefined;
}
/** What an answer contained. The words are missing when nothing wrote them down. */
export function measure(text: string, { kw }: Pick<Question, "kw">, { speechMs, latencyMs }: Spoken) {
  const words = countOf(text, /[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*/g);
  const seconds = speechMs / 1000;
  const keyPoints = kw.filter((point) => text.toLowerCase().includes(point.toLowerCase()));
  return {
    words,
    seconds: Math.round(seconds * 10) / 10,
    wordsPerMinute: seconds >= 3 && words ? Math.round((words / seconds) * 60) : undefined,
    latencyMs,
    links: countOf(text, LINK),
    hesitations: countOf(text, HESITATION),
    reason: REASON.test(text),
    example: EXAMPLE.test(text),
    keyPoints,
    keyShare: kw.length ? keyPoints.length / kw.length : undefined,
    asksToRepeat: words <= 12 && REPEAT.test(text),
    heard: words > 0 || seconds >= 0.3,
  };
}
export type Measured = ReturnType<typeof measure>;

/** 0 to 1: how full an answer was. */
export function fullness({ words, seconds, links, keyShare }: Measured): number {
  const amount = Math.min(1, words ? words / 45 : seconds / 25);
  return Math.round((0.5 * amount + 0.25 * Math.min(1, links / 3) + 0.25 * (keyShare ?? amount)) * 100) / 100;
}

/** The question the interviewer adds to an answer that lacks something; undefined when it is enough. */
export function followUpTo(answer: Measured, question: Pick<Question, "de" | "nofu">): FollowUp | undefined {
  if (question.nofu) return;
  const { words, seconds, reason, example, keyShare } = answer;
  const why = WHY.test(question.de);
  // a missing reason or example comes before a longer answer
  if (words >= 5 && why && !reason) return "why";
  if (words >= 5 && ASKS_FOR_EXAMPLE.test(question.de) && !example) return "example";
  if (words ? words < 14 : seconds < 7)
    // a short answer can say everything
    return words >= 5 && keyShare === 1 && !why ? undefined : "elab";
  if (fullness(answer) >= 0.75 && ASKS_FOR_EXAMPLE.test(question.de)) return "challenge";
  return;
}

/** After two answers: a student who struggles gets slower questions, and not the hardest ones. */
export function paceAfter(answers: number[]): { rate: number; skipHard: boolean } {
  const struggles = answers.length > 1 && answers.reduce((sum, one) => sum + one, 0) / answers.length < 0.35;
  return { rate: struggles ? 0.9 : 1, skipHard: struggles };
}

/** The loudness (0 to 1) at a part (0 to 1) of a recording, evened out over its neighbours. */
export function loudnessAt(digits: string, part: number): number {
  const place = Math.floor(part * digits.length);
  const at = (one: number) => Number(digits[one] ?? 0) / 9;
  return place < digits.length ? (at(place - 1) + 2 * at(place) + at(place + 1)) / 4 : 0;
}

/** What to improve in a written draft. */
export function adviceFor(draft: Measured, { de }: Pick<Question, "de">): "sentence" | "reason" | "example" | "verb" {
  if (!draft.words) return "sentence";
  if (WHY.test(de) && !draft.reason) return "reason";
  if (ASKS_FOR_EXAMPLE.test(de) && !draft.example) return "example";
  return draft.words < 5 ? "sentence" : "verb";
}
/** What to check in one's own answer. */
export const checklistFor = ({ outline, de }: Pick<Question, "outline" | "de">): string[] =>
  outline?.length
    ? outline
    : [
        "Habe ich die Frage direkt beantwortet?",
        ASKS_FOR_EXAMPLE.test(de) ? "Habe ich eine konkrete Situation beschrieben?" : "Habe ich einen Grund genannt?",
        "Habe ich meine Antwort mit einem passenden Detail ergänzt?",
      ];

/** The assessment of one answer by the server. */
export interface Feedback {
  score?: number;
  transcript?: string;
  cefr?: string;
  content?: number;
  german?: number;
  politeness?: number;
  summary?: string;
  corrections?: { original: string; corrected: string; explanation?: string }[];
  better?: string;
  tips?: string[];
}
/** Without feedback: the student did not ask for it, said nothing, or it did not work. */
export type FeedbackResult = Feedback | "not wanted" | "nothing recorded" | "failed";
export const feedbackOf = (result: FeedbackResult): Feedback => (typeof result === "object" ? result : {});

export interface GivenAnswer extends Spoken {
  question: Question;
  /** The place of the question in the interview. */
  number: number;
  /** What the browser wrote down while the student spoke. */
  text: string;
  followedUp: boolean;
  recording: string;
  feedback: Promise<FeedbackResult>;
}
export interface LogEntry {
  who: "interviewer" | "student";
  german: string;
  /** Seconds since the start. */
  at: number;
  /** The part of the answer to a question; its words may only come with the feedback. */
  answer?: { number: number; part: number };
}
export interface Interview {
  answers: GivenAnswer[];
  log: LogEntry[];
  /** The number of hard questions that were left out. */
  skipped: number;
  followUps: number;
  startedAt: number;
  seconds: number;
}

const mean = (values: (number | undefined)[]): number | undefined => {
  const known = values.filter((value) => value !== undefined);
  return known.length ? known.reduce((sum, value) => sum + value, 0) / known.length : undefined;
};
export const roundedMean = (values: (number | undefined)[]) => {
  const value = mean(values);
  return value === undefined ? undefined : Math.round(value);
};

/** 0 needs work, 1 fair, 2 good. */
type Grade = 0 | 1 | 2;
const atLeast = (value: number, fair: number, good: number): Grade => (value >= good ? 2 : value >= fair ? 1 : 0);
const atMost = (value: number, fair: number, good: number): Grade => (value <= good ? 2 : value <= fair ? 1 : 0);

type Skill =
  | "content"
  | "german"
  | "politeness"
  | "latency"
  | "talking"
  | "tempo"
  | "links"
  | "reasons"
  | "keyPoints"
  | "hesitation";
export interface SkillResult {
  skill: Skill;
  value: string;
  grade: Grade;
}

export const clock = (seconds: number) =>
  [Math.floor(seconds / 60), Math.round(seconds) % 60].map((part) => String(part).padStart(2, "0")).join(":");

/** The table of the report: the scores of the server, and what was measured while the student spoke. */
export function assess(answers: Measured[], feedback: Feedback[]): SkillResult[] {
  const rows: SkillResult[] = [];
  const add = (
    skill: Skill,
    value: number | undefined,
    grade: (value: number) => Grade,
    shown: (value: number) => string = String,
  ) => {
    if (value !== undefined) rows.push({ skill, value: shown(value), grade: grade(value) });
  };
  for (const skill of ["content", "german", "politeness"] as const)
    add(skill, roundedMean(feedback.map((one) => one[skill])), (score) => atLeast(score, 55, 75));
  const latency = mean(answers.map(({ latencyMs }) => latencyMs));
  add(
    "latency",
    latency === undefined ? undefined : Math.round(latency / 100) / 10,
    (seconds) => atMost(seconds, 4, 2.5),
    (seconds) => `${seconds} s`,
  );
  const talking = answers.reduce((sum, { seconds }) => sum + seconds, 0);
  add("talking", talking, (seconds) => atLeast(answers.length ? seconds / answers.length : 0, 15, 30), clock);
  add("tempo", roundedMean(answers.map(({ wordsPerMinute }) => wordsPerMinute)), (tempo) =>
    tempo >= 80 && tempo <= 160 ? 2 : tempo >= 55 ? 1 : 0,
  );
  const written = answers.filter(({ words }) => words > 0);
  if (!written.length) return rows;
  const each = (sum: number) => sum / written.length;
  const total = (what: "links" | "hesitations") => written.reduce((sum, one) => sum + one[what], 0);
  add("links", total("links"), (links) => atLeast(each(links), 1, 2));
  add(
    "reasons",
    written.filter(({ reason }) => reason).length,
    (reasons) => atLeast(each(reasons), 0.3, 0.6),
    (reasons) => `${reasons}/${written.length}`,
  );
  const share = mean(written.map(({ keyShare }) => keyShare));
  add(
    "keyPoints",
    share === undefined ? undefined : Math.round(share * 100),
    (percent) => atLeast(percent, 30, 60),
    (percent) => `${percent}%`,
  );
  add("hesitation", total("hesitations"), (count) => atMost(each(count), 3, 1));
  return rows;
}
