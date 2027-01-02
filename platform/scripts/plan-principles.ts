/**
 * Compares the daily plans (10_platform/public/learn/daily) with the principles of docs/content/LEARNING_STRATEGY.md:
 * what was learnt comes back after days and weeks, every skill comes every week, the load stays within limits, the first
 * week starts gently, nothing is asked before it was taught, the exam comes after a mock exam.
 * `bun scripts/plan-principles.ts` prints a table and every fault; tests/unit/plan-principles.test.ts keeps it that way.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { type CourseIndex, courseWeeks } from "../src/course/lessons";
import type { Level } from "../src/shared/levels";
import type { PlanDay, PlanStep, PlanVolume } from "../src/web/features/plan/volume";

const LEARN = join(import.meta.dirname, "../../10_platform/public/learn");
const readJson = <T>(file: string) => JSON.parse(readFileSync(join(LEARN, file), "utf8")) as T;

interface Step extends PlanStep {
  p?: [level: string, kind: string, id: string];
}
interface Topic {
  id: string;
  de: string;
  q: { q: string }[];
}
export const volumeNames = () =>
  readdirSync(join(LEARN, "daily"))
    .filter((file) => file.endsWith(".en.json"))
    .map((file) => file.slice(0, -".en.json".length));

const topicsOfQuestion = new Map<string, string[]>();
const topicOfTitle = new Map<string, string>();
for (const { id, de, q } of readJson<{ topics: Topic[] }>("grammar.json").topics) {
  topicOfTitle.set(de, id);
  for (const { q: question } of q) topicsOfQuestion.set(question, [...(topicsOfQuestion.get(question) ?? []), id]);
}
const index = readJson<CourseIndex>("index.json");

/** The lessons of no week (`xt`), such as read/a2-konzert, with their level. */
const extraLessons = new Map(
  Object.entries({
    read: index.reading?.texts ?? [],
    hear: index.listening?.items ?? [],
    write: index.writing?.tasks ?? [],
  }).flatMap(([kind, all]) => all.filter(({ xt }) => xt).map(({ id, lv }) => [`${kind}/${id}`, lv] as const)),
);

/** Steps that explain themselves: the certificate, a message to the school. */
const WITHOUT_ADVICE = new Set(["cert", "hw", "mis", "sess"]);

const LIMIT = { day: 120, firstDays: 95, firstWeek: 105, kids: 40, studyDaysInARow: 6 };
/** After the lesson a topic is asked again within these days. */
const RETURNS: [name: string, from: number, to: number][] = [
  ["days", 1, 4],
  ["a week", 4, 13],
  ["three weeks", 14, 35],
];
const isCourse = (name: string) => /^[abc]\d-/.test(name);
const stepsOf = (day: PlanDay) => day.tasks as Step[];
const isRequired = (step: Step) => !step.o;
const weeksOf = (days: PlanDay[]) =>
  Array.from({ length: Math.floor(days.length / 7) }, (_, week) => days.slice(week * 7, week * 7 + 7));
const count = (days: PlanDay[], ...kinds: string[]) =>
  days.flatMap(stepsOf).filter((step) => isRequired(step) && kinds.includes(step.k)).length;

/** The days of the first lesson of every grammar topic, and all days on which it is asked. */
function grammarContacts(days: PlanDay[]) {
  const lesson = new Map<string, number>();
  const asked = new Map<string, number[]>();
  for (const day of days) {
    for (const { p } of stepsOf(day)) if (p?.[1] === "gram" && !lesson.has(p[2])) lesson.set(p[2], day.n);
    for (const { q } of day.quiz ?? [])
      for (const id of topicsOfQuestion.get(q) ?? []) asked.set(id, [...(asked.get(id) ?? []), day.n]);
  }
  return { lesson, asked };
}

function courseFaults(name: string, days: PlanDay[]): string[] {
  const level = name.slice(0, 2).toUpperCase() as Level;
  const faults: string[] = [];
  const { lesson, asked } = grammarContacts(days);
  const lastTaught = days.findLast(({ kind }) => kind !== "final")?.n ?? days.length;

  // nothing before it was taught (the topics of the level before are known)
  for (const day of days) {
    for (const { q } of day.quiz ?? []) {
      const own = (topicsOfQuestion.get(q) ?? []).filter((id) => id.startsWith(level.toLowerCase()));
      const isKnown = own.some((id) => (lesson.get(id) ?? Number.POSITIVE_INFINITY) <= day.n);
      if (own.length && !isKnown) faults.push(`day ${day.n}: asks «${q}» before its lesson`);
    }
    const rule = topicOfTitle.get((day.rule as { de?: string } | undefined)?.de ?? "");
    if (rule && (lesson.get(rule) ?? Number.POSITIVE_INFINITY) > day.n)
      faults.push(`day ${day.n}: rule before ${rule}`);
  }

  // it comes back
  for (const [id, at] of lesson)
    for (const [when, from, to] of RETURNS) {
      const isBack = (asked.get(id) ?? []).some((day) => day - at >= from && day - at <= to);
      if (!isBack && at + to <= lastTaught) faults.push(`${id} (day ${at}) does not come back after ${when}`);
    }

  // the lessons in the order of the course, each with its words first
  const wanted = courseWeeks(index, level)
    .flat()
    .filter(({ k, opt }) => !opt && k !== "exam")
    .map(({ k, id }) => `${k}/${id}`);
  const planned = [...new Set(days.flatMap(stepsOf).flatMap(({ p }) => (p ? [`${p[1]}/${p[2]}`] : [])))].filter((id) =>
    wanted.includes(id),
  );
  if (planned.join() !== wanted.join()) faults.push("the lessons are not those of the course, in its order");

  // extra lessons: each one once, optional, after the first two weeks, on no day of a test
  const places = new Map<string, number[]>();
  for (const day of days)
    for (const step of stepsOf(day)) {
      const extra = step.p && (`${step.p[1]}/${step.p[2]}` as const);
      if (!extra || !extraLessons.has(extra)) continue;
      places.set(extra, [...(places.get(extra) ?? []), day.n]);
      if (isRequired(step) || day.n <= 14 || count([day], "test", "mock", "exam"))
        faults.push(`day ${day.n}: the extra lesson ${extra} is in the way`);
    }
  for (const [extra, ofLevel] of extraLessons)
    if (ofLevel === level && places.get(extra)?.length !== 1)
      faults.push(`extra lesson ${extra} is on ${places.get(extra)?.length ?? 0} days`);

  // every step says how long it takes, and a step for learning says how and what for
  for (const day of days)
    for (const { k, t, m, h } of stepsOf(day))
      if (!t || !m || (!h && !WITHOUT_ADVICE.has(k))) faults.push(`day ${day.n}: «${t}» does not say how or how long`);

  // every skill, every week
  const weeks = weeksOf(days.filter(({ kind }) => kind !== "final"));
  weeks.forEach((week, at) => {
    const spoken = week.filter(({ say }) => say).length;
    const quizzes = week.filter(({ quiz }) => quiz?.length).length;
    const cards = count(week, "words");
    if (Math.min(spoken, quizzes, cards) < 5)
      faults.push(`week ${at + 1}: ${spoken} spoken, ${quizzes} quick checks, ${cards} card days`);
    if (count(week, "read", "book", "kb") < 3) faults.push(`week ${at + 1}: too little to read`);
    if (count(week, "hear", "fun", "dict", "book") < 3) faults.push(`week ${at + 1}: too little to hear`);
    for (const kind of ["speak", "write"])
      if (at > 0 && count([...week, ...(weeks[at - 1] ?? [])], kind) === 0)
        faults.push(`weeks ${at} and ${at + 1}: nothing of the kind «${kind}»`);
    if (week[6]?.kind !== "rev") faults.push(`week ${at + 1}: no review on day 7`);
  });

  // a gentle start
  for (const { n, min } of days.slice(0, 7))
    if (min > (n <= 3 ? LIMIT.firstDays : LIMIT.firstWeek)) faults.push(`day ${n}: ${min} minutes in the first week`);
  if (level === "A1") {
    const sounds = days.filter(({ tasks }) => tasks.some(({ go, k, o }) => k === "mis" && o && go?.[0] === "learn"));
    if (sounds.length !== 12 || (sounds[11]?.n ?? 99) > 21)
      faults.push("the pronunciation course is not in the first three weeks");
  }

  // a whole mock exam shortly before the exam, never on its day
  const dayOf = (kind: string) => days.findLast((day) => count([day], kind) > 0)?.n ?? 0;
  const pause = dayOf("exam") - dayOf("mock");
  if (!dayOf("exam") || !dayOf("mock") || pause < 1 || pause > 7)
    faults.push("no mock exam in the week before the exam");
  return faults;
}

export function faultsOf(name: string): string[] {
  const { d: days } = readJson<PlanVolume>(`daily/${name}.en.json`);
  const faults = isCourse(name) ? courseFaults(name, days) : [];
  const most = name.startsWith("kids") ? LIMIT.kids : LIMIT.day;
  let row = 0;
  for (const { n, min, kind } of days) {
    row = kind === "study" ? row + 1 : 0;
    if (min > most) faults.push(`day ${n}: ${min} minutes`);
    if (row > LIMIT.studyDaysInARow && !name.startsWith("kids"))
      faults.push(`day ${n}: study day number ${row} in a row`);
  }
  if (name.startsWith("exam-"))
    weeksOf(days).forEach((week, at) => {
      for (const kind of ["read", "hear", "speak", "write"])
        if (!count(week, kind, "mock")) faults.push(`week ${at + 1}: nothing of the kind «${kind}»`);
    });
  // the three languages differ in words only
  const shape = (language: string) =>
    JSON.stringify(
      readJson<PlanVolume>(`daily/${name}.${language}.json`).d.map((day) => [
        day.kind,
        day.min,
        day.quiz?.map(({ q, o }) => [q, o]),
        stepsOf(day).map(({ k, m, o, go, u, p }) => [k, m, o, go, u, p]),
      ]),
    );
  if (new Set(["ar", "en", "de"].map(shape)).size !== 1) faults.push("the languages do not have the same steps");
  return faults;
}

if (import.meta.main) {
  for (const name of volumeNames()) {
    const { d: days } = readJson<PlanVolume>(`daily/${name}.en.json`);
    const hours = Math.round(days.reduce((sum, { min }) => sum + min, 0) / 60);
    const extra = days.flatMap(stepsOf).reduce((sum, step) => sum + (isRequired(step) ? 0 : step.m), 0);
    const { lesson, asked } = grammarContacts(days);
    const returns = RETURNS.map(([when, from, to]) => {
      const back = [...lesson].filter(([id, at]) => asked.get(id)?.some((day) => day - at >= from && day - at <= to));
      return `${when} ${back.length}/${lesson.size}`;
    });
    const faults = faultsOf(name);
    console.log(
      `${name.padEnd(11)} ${days.length} days, ${hours} h and ${Math.round(extra / 60)} h extra; first week ${days
        .slice(0, 7)
        .map(({ min }) => min)
        .join(
          " ",
        )}${isCourse(name) ? `; back after ${returns.join(", ")}` : ""}${faults.length ? `; ${faults.length} FAULTS` : ""}`,
    );
    for (const fault of faults) console.log(`   ${fault}`);
  }
}
