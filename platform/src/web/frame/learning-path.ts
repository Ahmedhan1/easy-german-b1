import type { BookState } from "../features/books/books";
import { isDue } from "../features/lessons/vocabulary";
import type { LearningPath } from "../features/path/path";
import type { Contents } from "./contents";
import { LEVELS, loadLockedTitles } from "./contents";
import { type CourseState, courseOf } from "./course-state";
import type { LessonBooks } from "./lesson-books";
import type { Sequence } from "./locks";
import type { ProgressStore } from "./progress";
import type { SavedLesson, ScoredKind } from "./progress-data";
import type { Server } from "./server";
import { adviceFor, nextLesson, percentDone, type SkillFiles, type SkillOptions, skillsOf } from "./skills";

interface PathOptions {
  contents: Pick<Contents, "load">;
  progress: ProgressStore;
  server: Pick<Server, "load">;
  books: LessonBooks;
  texts: SkillOptions["texts"];
  /** The names of the last two steps of a course. */
  names: Record<string, string>;
  dueWords: () => number;
  /** A homework counts as done when the server has it. */
  isDone: (level: string, kind: string, id: string) => boolean;
  /** The course of a level; null where there is none for this account. */
  loadCourse: (level: string, fresh?: boolean) => Promise<CourseState | null>;
  isTrial: boolean;
  /** The trial has only a part of this level. */
  hasSample: (level: string) => boolean;
}

const FILES = ["reading", "writing", "fun", "exams", "listening", "speaking", "grammar"] as const;
const inBooks = (to: string) => `/api/me/books?to=${encodeURIComponent(to)}`;
const DAILY_GOAL = 3;
/** The volumes of the interactive books: first, last, level. */
const VOLUMES: [first: number, last: number, level: string][] = [
  [1, 5, "A1"],
  [6, 11, "A2"],
  [12, 16, "B2"],
  [21, 27, "B1"],
];
const levelOfVolume = (volume: number) => VOLUMES.find(([first, last]) => volume >= first && volume <= last)?.[2];

export interface PathStore {
  load: (level: string) => Promise<LearningPath>;
  /** The lessons without the course around them. */
  skills: (level: string) => Promise<Pick<LearningPath, "skills" | "percent" | "next" | "advice">>;
  sequence: (level: string) => Promise<Sequence>;
  course: (level: string, fresh?: boolean) => Promise<LearningPath["course"]>;
}

/** Everything of a level: its course week by week, its lessons by skill, and what comes next. */
export function createPathStore(options: PathOptions): PathStore {
  const { contents, progress, server, books, texts, names, dueWords, isDone, loadCourse, isTrial, hasSample } = options;

  const skills = async (level: string) => {
    const [files, begun, locked] = await Promise.all([
      Promise.all(FILES.map((name) => contents.load<object>(name))),
      server.load<{ items?: BookState[] }>("/api/me/continue").catch(() => null),
      hasSample(level) ? loadLockedTitles() : null,
      progress.ready,
      loadCourse(level).catch(() => null),
    ]);
    const given = Object.fromEntries(FILES.map((name, index) => [name, files[index]])) as unknown as SkillFiles;
    const book = begun?.items?.find(({ band }) => levelOfVolume(Number(band)) === level);
    const skillOptions: SkillOptions = {
      texts,
      isDone: progress.has,
      isHandedIn: (kind, id) => isDone(level, kind, id),
      result: (kind: ScoredKind, id) => progress.data[kind]?.[id] ?? 0,
      dueWords: dueWords(),
      bookLink: inBooks(book ? `/band${book.band}/#k${book.kap}` : `/${level.toLowerCase()}`),
      grammarLink: inBooks(`/kompass/${level.toLowerCase()}`),
    };
    const list = skillsOf(level, given, skillOptions).map((skill) => {
      const titles = locked?.[skill.k as keyof typeof locked];
      return titles?.length ? { ...skill, lock: titles } : skill;
    });
    return {
      skills: list,
      percent: percentDone(list),
      next: nextLesson(list),
      advice: adviceFor(list, level, skillOptions),
    };
  };
  const course: PathStore["course"] = async (level, fresh) => {
    await progress.ready;
    const state = await loadCourse(level, fresh);
    return state && courseOf(state, ({ k, id }) => progress.has(k, id), names);
  };

  return {
    skills,
    course,
    sequence: async (level) =>
      Object.fromEntries(
        (await skills(level)).skills
          .filter(({ items }) => items.length)
          .map(({ k, items }) => [k, items.map(({ id, t, go }) => ({ id, t, go }))]),
      ),
    load: async (level) => {
      const weeks = await course(level, true).catch(() => null);
      const [all, homework, own] = await Promise.all([
        skills(level),
        weeks
          ? server.load<{ items?: LearningPath["homework"] }>("/api/me/assignments").catch(() => null)
          : Promise.resolve(null),
        books.ofLevel(level).catch(() => null),
      ]);
      const previous = LEVELS[LEVELS.indexOf(level) - 1];
      return {
        level,
        ...(previous && { previous }),
        course: weeks,
        ...all,
        homework: homework?.items ?? [],
        books: own,
        isTrial,
        saved: savedLessons(progress.data.bm, level),
        today: { ...todayOf(progress), due: dueWords() },
      };
    },
  };
}

/** The lessons with a bookmark, the newest first. */
const savedLessons = (saved: Record<string, SavedLesson | 0> = {}, level: string) =>
  Object.entries(saved)
    .flatMap(([key, lesson]) => (lesson && key.startsWith(`${level}|`) ? [lesson] : []))
    .sort((one, other) => other.at - one.at)
    .map(({ t, go }) => ({ t, go }));

export function todayOf(progress: ProgressStore) {
  const goal = progress.data.goal || DAILY_GOAL;
  return { goal, done: Math.min(goal, progress.doneToday()), streak: progress.daysInARow() };
}

export const countDue = (deck: Parameters<typeof isDue>[0][]) => deck.filter((word) => isDue(word)).length;
