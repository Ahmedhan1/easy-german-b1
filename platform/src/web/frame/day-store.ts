import type { Language } from "../../shared/languages";
import type { DayKeeper, LeftOver } from "../features/day/day";
import { loadVolume } from "../features/plan/volume";
import {
  bookAddress,
  dayLock,
  isCourseVolume,
  keepSteps,
  type LessonDays,
  layTicksOver,
  lessonDays,
  type OwnDay,
  type OwnStep,
} from "./day-rules";
import type { ProgressStore } from "./progress";
import { part } from "./progress-data";
import type { Server } from "./server";

export interface DayStore {
  /** The day as the server sees it; null before it was read, or without a plan. */
  current: () => OwnDay | null;
  load: () => Promise<unknown>;
  /** It has been read since the app was opened. */
  wasRead: () => boolean;
  /** Something was handed in or saved since the day was read. */
  isOutdated: () => boolean;
  /** Saves what is open; the fresh day comes back with the answer. */
  sync: () => Promise<void>;
  tick: (step: number, done: boolean) => Promise<void>;
  open: (step: OwnStep) => void;
  /** The way back from a lesson to the day, at the step that is next. */
  back: () => void;
  lockOf: (go: (string | null)[]) => ReturnType<typeof dayLock>;
  /** The days on which the lessons come, for the locks. */
  loadDays: () => Promise<LessonDays | null>;
  /** The days on which the chapters of the books open, and the last open day. */
  chapterDays: () => Promise<{ reach: number; days: Record<string, number> } | null>;
  keeper: DayKeeper;
}

export interface DayOptions {
  language: Language;
  /** The app opens with the plan of the day. */
  isOn: boolean;
  server: Server;
  progress: ProgressStore;
  open: (place: string[]) => void;
  /** The student has come to another day: what it opens is asked for again. */
  onMoved: (level: string) => Promise<unknown> | undefined;
}

export function createDayStore({ language, isOn, server, progress, open, onMoved }: DayOptions): DayStore {
  let day: OwnDay | null = null;
  let wasRead = false;
  let outdated = false;
  let position = "";
  let returning = false;
  const lessons = new Map<string, LessonDays>();
  window.addEventListener("dd:write", () => {
    outdated = true;
  });

  const load = async () => {
    outdated = false;
    const answer = await server.load<OwnDay | { ok: boolean; day: null }>(`/api/me/day?l=${language}`);
    wasRead = true;
    const now = answer.ok && answer.day ? (answer as OwnDay) : null;
    if (!now) {
      day = null;
      return answer;
    }
    keepSteps(day, now);
    day = now;
    const reached = `${now.v}/${now.pos}`;
    if (position && position !== reached) await onMoved(now.lv);
    position = reached;
    layTicksOver(now, progress.data.plan);
    return now;
  };
  const sync = async () => {
    const before = Date.now();
    await progress.flush("day");
    server.dropBefore(before);
  };
  const tick = async (number: number, done: boolean) => {
    const step = day?.day.tasks.find(({ i }) => i === number);
    if (!day || !step) return;
    part(progress.data, "plan")[`${day.v}/${step.q}`] = done ? 1 : 0;
    progress.save();
    await sync();
  };
  const follow = (step: Pick<OwnStep, "u" | "l" | "ok" | "pr" | "go">, beforeBook?: () => void) => {
    const book = bookAddress(step, language);
    if (!book) return open(step.go ?? ["home"]);
    beforeBook?.();
    location.href = book;
  };
  const openStep = (step: OwnStep) =>
    follow(step, () => {
      try {
        sessionStorage.setItem("dd_step", JSON.stringify([day?.v, day?.n, step.i]));
      } catch {
        // the book then opens without the way back to this step
      }
    });
  const loadDays = async () => {
    if (!isOn) return null;
    if (!wasRead) await load().catch(() => null);
    if (!day?.pos || !isCourseVolume(day.v)) return null;
    const { v } = day;
    const known = lessons.get(v);
    if (known) return known;
    const volume = await loadVolume(v, language).catch(() => null);
    if (!volume) return null;
    const days = lessonDays(volume);
    lessons.set(v, days);
    return days;
  };

  return {
    current: () => day,
    load,
    wasRead: () => wasRead,
    isOutdated: () => outdated,
    sync,
    tick,
    open: openStep,
    back: () => {
      returning = true;
      open(["home"]);
    },
    loadDays,
    lockOf: (go) => (isOn ? dayLock(go, day, (day && lessons.get(day.v)) ?? null, progress.data) : null),
    chapterDays: async () => {
      const days = await loadDays();
      return day && days && { reach: day.reach || day.pos, days: days.chapters };
    },
    keeper: {
      load: load as DayKeeper["load"],
      tick,
      open: openStep,
      openLeftOver: (step: LeftOver) => follow(step),
      cameBack: () => {
        const came = returning;
        returning = false;
        return came;
      },
    },
  };
}
