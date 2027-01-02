import type { Section } from "../access/sections";
import { contentFile } from "../shared/content";
import type { Level } from "../shared/levels";

/** How many weeks the course of a level has. */
export const COURSE_WEEKS: Record<Level, number> = { A1: 8, A2: 12, B1: 12, B2: 12, C1: 12 };

/** The order of the lessons inside a week. */
const ORDER = { gram: 1, voc: 2, read: 3, hear: 4, fun: 5, dict: 6, speak: 7, write: 8, test: 12, mock: 13, exam: 14 };
const OPTIONAL_LATER = 8;
export type LessonKind = keyof typeof ORDER;

export interface Lesson {
  k: LessonKind;
  id: string;
  /** The title. */
  t: string;
  /** Where the app opens it. */
  go: string[];
  opt?: boolean;
  /** Its homework belongs to the same week. */
  hw?: boolean;
}
interface Placed extends Lesson {
  order: number;
}

interface Entry {
  id: string;
  lv: string;
}
/** /learn/index.json. `xt` is extra practice, in the library but in no week: what there is in every level, without the lessons themselves. */
export interface CourseIndex {
  grammar?: { topics?: (Entry & { de: string; xt?: string })[] };
  reading?: { texts?: (Entry & { title: string; voc?: number[]; xt?: string })[] };
  listening?: { items?: (Entry & { t: string; xt?: number })[] };
  writing?: { tasks?: (Entry & { t: string; exam: string; optional?: boolean; xt?: number })[] };
  speaking?: { units?: (Entry & { title: string; t?: number })[] };
  fun?: { items?: (Entry & { t: string; opt?: number })[] };
  exams?: { tests?: Record<string, { id: string; t: string; optional?: boolean; xt?: number }[]> };
}

export const courseIndex = async (assets: Fetcher): Promise<CourseIndex> =>
  (await contentFile<CourseIndex>(assets, "/learn/index.json")) ?? {};

const firstSentence = (text: string) => /^.*?[.!?](?=\s|$)/.exec(text)?.[0];

/**
 * The weeks of a level with their lessons. A section outside the package is not part of the course; without `sections`
 * the whole course is meant.
 */
export function courseWeeks(index: CourseIndex, level: Level, sections?: readonly Section[] | null): Lesson[][] {
  const count = COURSE_WEEKS[level];
  const weeks: Placed[][] = Array.from({ length: count }, () => []);
  const lastWeek = count - 1;
  const add = (week: number, lesson: Lesson, order = ORDER[lesson.k] + (lesson.opt ? OPTIONAL_LATER : 0)) =>
    weeks[week]?.push({ ...lesson, order });
  const ofLevel = <T extends Entry & { xt?: unknown }>(section: Section, entries: T[] | undefined): T[] =>
    !sections || sections.includes(section) ? (entries ?? []).filter(({ lv, xt }) => lv === level && !xt) : [];

  /** Spread evenly over the weeks. */
  const evenly = (position: number, total: number) =>
    Math.min(lastWeek, Math.floor((position * count) / Math.max(1, total)));
  /** One in each week with its homework; what is left over is spread evenly as an extra. */
  const oneAWeek = (position: number, total: number) =>
    position < count
      ? position
      : Math.min(lastWeek, Math.floor(((position - count) * count) / Math.max(1, total - count)));
  const isExtra = (position: number) => position >= count;

  const topics = ofLevel("gram", index.grammar?.topics);
  topics.forEach(({ id, de }, position) => {
    add(evenly(position, topics.length), { k: "gram", id, t: de, go: ["gram", level, id] });
  });

  const texts = ofLevel("read", index.reading?.texts);
  texts.forEach(({ id, title, voc }, position) => {
    const week = oneAWeek(position, texts.length);
    const opt = isExtra(position);
    if (!opt && voc?.length) add(week, { k: "voc", id, t: title, go: ["words", level, `t:${id}`] });
    add(week, { k: "read", id, t: title, go: ["read", level, id], opt, hw: !opt });
    add(week, { k: "dict", id, t: title, go: ["dict", level, id], opt: true });
  });

  const recordings = ofLevel("hear", index.listening?.items);
  recordings.forEach(({ id, t }, position) => {
    const opt = isExtra(position);
    add(oneAWeek(position, recordings.length), { k: "hear", id, t, go: ["hear", level, id], opt, hw: !opt });
  });

  // the later videos of a level are extra: whoever already passed a week keeps it
  const videos = ofLevel("fun", index.fun?.items);
  for (const opt of [false, true]) {
    const group = videos.filter((video) => Boolean(video.opt) === opt);
    group.forEach(({ id, t }, position) => {
      add(evenly(position, group.length), { k: "fun", id, t, go: ["fun", level, id], opt });
    });
  }

  const units = ofLevel("speak", index.speaking?.units).filter((unit) => unit.t);
  units.forEach(({ id, title }, position) => {
    const opt = isExtra(position);
    add(oneAWeek(position, units.length), { k: "speak", id, t: title, go: ["speak", level, id], opt, hw: !opt });
  });

  const tasks = ofLevel("write", index.writing?.tasks);
  tasks.forEach(({ id, t, exam, optional }, position) => {
    const isLate = isExtra(position);
    const lesson = { k: "write" as const, id, t: firstSentence(t) ?? exam, go: ["write", level, id] };
    add(oneAWeek(position, tasks.length), { ...lesson, opt: Boolean(optional) || isLate, hw: !isLate });
  });

  if (!sections || sections.includes("prep")) {
    const tests = (index.exams?.tests?.[level] ?? []).filter((test) => !test.xt);
    const required = tests.filter((test) => !test.optional);
    required.forEach(({ id, t }, position) => {
      const week = Math.max(0, Math.round(((position + 1) * count) / required.length) - 1);
      add(week, { k: "test", id, t, go: ["prep", level, id] });
    });
    for (const { id, t } of tests.filter((test) => test.optional)) {
      add(lastWeek, { k: "test", id, t, go: ["prep", level, id], opt: true, hw: true }, ORDER.test + 1);
    }
    // practice for the exam of the level: never holds anybody back
    add(lastWeek, { k: "mock", id: level, t: "Modelltest", go: ["prep", level, "mock"], opt: true });
  }
  add(lastWeek, { k: "exam", id: level, t: `Prüfung ${level}`, go: ["exam"] });
  return weeks.map((week) =>
    week.sort((first, second) => first.order - second.order).map(({ order, ...rest }) => rest),
  );
}
