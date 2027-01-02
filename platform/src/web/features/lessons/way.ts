import type { Language } from "../../../shared/languages";
import type { Dialogue, LessonKeeper, Question, SpeakingTask, Word, WorkTask } from "./lessons";

type Everywhere = Record<Language, string>;

export interface WayFact {
  /** open: the official page was read; seen: only its extract in a search; open-question: no official confirmation found. */
  s: "open" | "seen" | "open-question";
  d: string;
  t: Everywhere;
  src: string;
  url: string;
}

interface Job {
  id: string;
  t: Everywhere;
  years: string;
  lv: string;
  tags: string[];
  /** The field with the words and dialogues of the occupation. */
  f: string;
}
export interface Case {
  t: Everywhere;
  ok: boolean;
  x: Everywhere;
}
export interface Ask {
  t: Everywhere;
  model: string;
  x: Everywhere;
}
export type WayTool =
  | { k: "match"; rows: Job[] }
  | { k: "case"; rows: Case[] }
  | { k: "ask"; rows: Ask[] }
  | { k: "cv" | "plan"; rows: [] };

export interface WayUnit {
  id: string;
  lv: string;
  t: Everywhere;
  img: string;
  goals: Everywhere[];
  info: Record<Language, string[]>;
  facts: string[];
  w: Word[];
  p: Word[];
  checks: Everywhere[];
  see: { to: string[]; t: Everywhere }[];
  links: [name: string, address: string][];
  tools: WayTool[];
  talk?: Dialogue;
  read?: { id: string; t: string; text: string[]; q: Dialogue["q"] };
  write?: WorkTask;
  say?: SpeakingTask;
}

/** The course "Your way to an Ausbildung", from the first question to the first weeks in the company. */
export interface Way {
  stages: { lv: string; t: Everywhere; units: string[] }[];
  units: WayUnit[];
  facts: Record<string, WayFact>;
}

export const tickOf = (unit: Pick<WayUnit, "id">, check: number) => `weg/${unit.id}/${check}`;

type Keeper = Pick<LessonKeeper, "best" | "ticked">;
/** From this result on, the questions of a text or a dialogue are done. */
const PASSED = 60;

/** The exercises of a unit in their order, and whether each is done. */
export function exercisesOf(unit: WayUnit, keeper: Keeper) {
  const scored = (id: string) => keeper.best("beruf", id) ?? 0;
  return [
    ...(unit.talk ? [{ kind: "talk" as const, id: unit.talk.id, done: scored(unit.talk.id) >= PASSED }] : []),
    ...(unit.read ? [{ kind: "read" as const, id: unit.read.id, done: scored(unit.read.id) >= PASSED }] : []),
    ...(unit.write ? [{ kind: "write" as const, id: unit.write.id, done: scored(unit.write.id) > 0 }] : []),
    ...(unit.say ? [{ kind: "say" as const, id: unit.say.id, done: !!keeper.best("speak", unit.say.id) }] : []),
  ];
}

export function unitProgress(unit: WayUnit, keeper: Keeper) {
  const exercises = exercisesOf(unit, keeper);
  const open = unit.checks.flatMap((check, number) => (keeper.ticked(tickOf(unit, number)) ? [] : [check]));
  const done = exercises.filter((one) => one.done).length + unit.checks.length - open.length;
  return { done, of: exercises.length + unit.checks.length, exercises, open };
}

/** What has to be ready before each of the three big steps: applying, signing, travelling. */
const MILESTONES = [
  { id: "apply", stages: [0, 1] },
  { id: "sign", stages: [2] },
  { id: "travel", stages: [3, 4] },
] as const;

/** The student's own ticks and exercises, counted honestly: ready only when nothing is missing. */
export const readiness = (way: Way, keeper: Keeper) =>
  MILESTONES.map(({ id, stages }) => {
    const units = way.units.filter((unit) => stages.some((number) => way.stages[number]?.units.includes(unit.id)));
    const open = units.flatMap((unit) => {
      const progress = unitProgress(unit, keeper);
      const exercises = progress.exercises.filter((one) => !one.done);
      return progress.open.length || exercises.length ? [{ unit, checks: progress.open, exercises }] : [];
    });
    return { id, units: units.length, open };
  });

/** Occupations by the interests they meet; what the student does not want to do is named. */
export const CONDITIONS = ["shift", "body"];
export function matchingJobs(jobs: Job[], chosen: string[]) {
  const interests = chosen.filter((tag) => !CONDITIONS.includes(tag));
  if (!interests.length) return [];
  return jobs
    .map((job) => ({
      job,
      fits: interests.filter((tag) => job.tags.includes(tag)),
      against: CONDITIONS.filter((tag) => job.tags.includes(tag) && !chosen.includes(tag)),
    }))
    .filter(({ fits }) => fits.length > 0)
    .sort((one, other) => other.fits.length - one.fits.length || one.against.length - other.against.length)
    .slice(0, 4);
}

/** The hours our own daily plans need for each level. */
const HOURS: Record<string, number> = { A1: 120, A2: 150, B1: 150 };
const LEVELS_TO_B1 = ["A1", "A2", "B1"];
const DAY = 86_400_000;
const LEARNING_DAYS = 6;
/** Weeks for the registration, the exam itself and its result. */
const EXAM_WEEKS = 6;

const monthsBefore = (date: Date, months: number) =>
  new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - months, date.getUTCDate()));

/** The next first of September that leaves about nine months. */
export function usualStart(today: Date): string {
  const year = today.getUTCFullYear() + (today.getUTCMonth() >= 11 ? 1 : 0);
  return `${year}-09-01`;
}

/** The way counted backwards from the first day at work. `done`: the levels the student already has. */
export function timetable(start: Date, today: Date, done: number, hoursADay: number) {
  const hours = LEVELS_TO_B1.slice(done).reduce((sum, level) => sum + (HOURS[level] ?? 0), 0);
  const weeksOf = (perDay: number) => Math.ceil(hours / (perDay * LEARNING_DAYS)) + (hours ? EXAM_WEEKS : 0);
  const certificate = new Date(today.getTime() + weeksOf(hoursADay) * 7 * DAY);
  const contract = monthsBefore(start, 5);
  const steps = [
    { id: "apply", date: monthsBefore(start, 12) },
    { id: "papers", date: monthsBefore(start, 10) },
    { id: "contract", date: contract },
    { id: "visa", date: monthsBefore(start, 4) },
    { id: "room", date: monthsBefore(start, 2) },
    { id: "travel", date: new Date(start.getTime() - 10 * DAY) },
  ] as const;
  const weeks = (contract.getTime() - today.getTime()) / (7 * DAY) - (hours ? EXAM_WEEKS : 0);
  const needed = weeks > 0 ? hours / (weeks * LEARNING_DAYS) : Number.POSITIVE_INFINITY;
  const fit = certificate <= contract ? "good" : certificate <= monthsBefore(start, 4) ? "tight" : "late";
  return {
    hours,
    certificate,
    fit: fit as "good" | "tight" | "late",
    /** Hours a day that would bring the certificate in time; more than four are not realistic. */
    needed: needed <= 4 ? Math.ceil(needed * 2) / 2 : null,
    steps: steps.map((step) => ({ ...step, past: step.date < today })),
  };
}

export interface CvRow {
  time: string;
  what: string;
  more: string;
}
export interface Cv {
  name: string;
  born: string;
  place: string;
  phone: string;
  mail: string;
  goal: string;
  work: CvRow[];
  school: CvRow[];
  languages: string;
  computer: string;
  interests: string;
}
export const EMPTY_ROW: CvRow = { time: "", what: "", more: "" };
export const EMPTY_CV: Cv = {
  ...{ name: "", born: "", place: "", phone: "", mail: "", goal: "", languages: "", computer: "", interests: "" },
  work: [EMPTY_ROW],
  school: [EMPTY_ROW],
};

/** "06/2024 – heute" in months since the year 0. */
function spanOf(time: string, now: Date): [number, number] | null {
  const dates = [...time.matchAll(/(\d{1,2})\s*[./]\s*(\d{4})/g)].map(
    ([, month, year]) => +(year ?? 0) * 12 + +(month ?? 0),
  );
  const [from, to] = dates;
  if (from === undefined) return null;
  const open = /heute|jetzt/i.test(time) ? now.getFullYear() * 12 + now.getMonth() + 1 : from;
  return [from, to ?? open];
}

const written = (month: number) => `${String(((month - 1) % 12) + 1).padStart(2, "0")}/${Math.floor((month - 1) / 12)}`;

/** Times of more than three months of which the CV says nothing: an interviewer asks about them. */
export function gapsOf(cv: Pick<Cv, "work" | "school">, now: Date): string[] {
  const spans = [...cv.work, ...cv.school]
    .flatMap(({ time }) => {
      const span = spanOf(time, now);
      return span ? [span] : [];
    })
    .sort(([one], [other]) => one - other);
  const gaps: string[] = [];
  let end = spans[0]?.[1];
  for (const [from, to] of spans.slice(1)) {
    if (end !== undefined && from - end > 3) gaps.push(`${written(end)} – ${written(from)}`);
    end = Math.max(end ?? to, to);
  }
  return gaps;
}

const filled = (rows: CvRow[]) => rows.filter(({ time, what }) => time.trim() || what.trim());

export const sectionsOf = (cv: Cv) =>
  [
    { title: "Berufserfahrung und Praktika", rows: filled(cv.work) },
    { title: "Schule und Studium", rows: filled(cv.school) },
    { title: "Sprachen", text: cv.languages.trim() },
    { title: "Computer", text: cv.computer.trim() },
    { title: "Interessen", text: cv.interests.trim() },
  ].filter((section) => section.rows?.length || section.text);

/** The CV as plain text, to paste into a document. */
export const cvText = (cv: Cv): string =>
  [
    `Lebenslauf\n${cv.name}`,
    [cv.born && `geboren am ${cv.born}`, cv.place, cv.phone, cv.mail].filter(Boolean).join("\n"),
    cv.goal && `Berufsziel\n${cv.goal}`,
    ...sectionsOf(cv).map(({ title, rows, text }) =>
      [title, ...(rows ?? []).map(({ time, what, more }) => `${time}\t${what}${more ? `\n\t${more}` : ""}`), text]
        .filter(Boolean)
        .join("\n"),
    ),
  ]
    .filter(Boolean)
    .join("\n\n");

export const questionsOf = (questions: Dialogue["q"]): Question[] =>
  questions.map(([q, o, a, x]) => ({ t: "mc" as const, q, o, a, x }));
