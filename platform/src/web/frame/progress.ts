import type { Language } from "../../shared/languages";
import { forget, read, readText, write as writeJson, writeText } from "../lib/storage";
import {
  dayName,
  daysInARow,
  mergeProgress,
  type Progress,
  part,
  type Repetition,
  type SavedLesson,
} from "./progress-data";
import type { Server } from "./server";

const local = () => localStorage;
/** Everything done within this time travels in one request. */
const COLLECT = 20_000;
const RETRY = 10_000;
const PATIENCE = 20_000;
/** The page does not wait longer than this for the progress from the server. */
const WAIT_FOR_SERVER = 2500;
/** The most a browser sends while the page is being closed. */
const LAST_WORDS = 50_000;

/** What a save is for: now and then, while the page closes, or because the plan of the day is read right after it. */
type Occasion = "usual" | "closing" | "day";

export interface ProgressStore {
  data: Progress;
  /** Keeps the progress in the browser, and sends it to the server soon. */
  save: () => void;
  /** Sends at once what is not saved yet, and waits for a save on its way. */
  flush: (occasion?: Occasion) => Promise<void>;
  /** An exercise counts for the day: once with a name, every time without one. */
  countForToday: (exercise?: string) => void;
  mark: (kind: string, id: string, result?: number) => void;
  has: (kind: string, id: string) => boolean;
  /** The progress has arrived from the server, or it takes too long. */
  ready: Promise<unknown>;
  synced: Promise<void>;
  daysInARow: () => number;
  /** How many exercises count for today. */
  doneToday: () => number;
  /** Where something is kept in this browser for this account. */
  keyOf: (name: string) => string;
  /** A word comes back after this repetition, later each time it was known. */
  grade: (word: string, known: boolean) => void;
  keepLesson: (key: string, lesson: SavedLesson | null) => void;
}

/** Days until a word comes back: known for the first time, the second time … */
const PAUSES = [0, 1, 2, 4, 8, 16, 32];

export interface ProgressOptions {
  account: number;
  language: Language;
  server: Pick<Server, "drop" | "keep">;
  /** The progress when it came along with the account. */
  first?: unknown;
  /** Says that there is no internet, or that it is back. */
  showOffline: (offline: boolean) => void;
}

/** The progress of the lessons: in this browser at once, on the server soon after, so that it follows the student. */
export function openProgress({ account, language, server, first, showOffline }: ProgressOptions): ProgressStore {
  const suffix = `_u${account}`;
  const key = `dd_learn${suffix}`;
  // A key of before that every account of the browser shared; the progress is on the server.
  forget(local, "dd_learn");
  const data = read<Progress>(local, key) ?? {};
  let unsaved = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let sending: Promise<void> | null = null;
  let failures = 0;

  const later = (delay: number) => {
    timer = setTimeout(() => void flush(), delay);
  };
  /** Not saved: tried again by itself, later each time. Only without internet the student is told. */
  const failed = (status: number) => {
    // Another account signed in in this browser: this page writes nothing more.
    if (status === 409) return;
    unsaved = true;
    if (status === 401 || status === 413 || timer) return;
    failures = Math.min(6, failures + 1);
    if (failures > 1 && !navigator.onLine) showOffline(true);
    later(RETRY * failures);
  };

  const send = async (occasion: Occasion) => {
    const body = JSON.stringify({ data, uid: account });
    try {
      const response = await fetch(`/api/me/learn${occasion === "day" ? `?day=${language}` : ""}`, {
        method: "POST",
        keepalive: occasion === "closing" && new Blob([body]).size < LAST_WORDS,
        headers: { "Content-Type": "application/json" },
        body,
        signal: AbortSignal.timeout(PATIENCE),
      });
      if (!response.ok) return failed(response.status);
      failures = 0;
      showOffline(false);
      const text = await response.text();
      if (occasion === "day") server.keep((JSON.parse(text) as { pre?: Record<string, unknown> }).pre);
    } catch {
      failed(0);
    }
  };
  const flush = (occasion: Occasion = "usual"): Promise<void> => {
    if (!unsaved) return sending ?? Promise.resolve();
    unsaved = false;
    clearTimeout(timer);
    timer = undefined;
    server.drop();
    const mine = send(occasion).finally(() => {
      if (sending === mine) sending = null;
    });
    sending = mine;
    return mine;
  };
  const sendSoon = () => {
    unsaved = true;
    if (!timer) later(COLLECT);
  };
  const keep = () => writeJson(local, key, data);
  const save = () => {
    keep();
    sendSoon();
  };

  window.addEventListener("online", () => {
    showOffline(false);
    if (unsaved) void flush();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void flush("closing");
  });
  window.addEventListener("pagehide", () => void flush("closing"));

  const countForToday = (exercise?: string) => {
    const today = dayName();
    if (exercise) {
      const counted = read<{ d: string; s: string[] }>(local, `dd_tk${suffix}`);
      const names = counted?.d === today ? counted.s : [];
      if (names.includes(exercise)) return;
      writeJson(local, `dd_tk${suffix}`, { d: today, s: [...names, exercise] });
    }
    const days = part(data, "days");
    days[today] = (days[today] || 0) + 1;
  };

  const synced = (first ? Promise.resolve(first) : askForProgress()).then((answer) => {
    const { ok, data: saved } = (answer ?? {}) as { ok?: boolean; data?: unknown };
    if (!ok) return;
    const before = JSON.stringify(saved ?? {});
    mergeProgress(data, saved);
    keep();
    if (JSON.stringify(data) !== before) sendSoon();
  });

  return {
    data,
    save,
    flush,
    countForToday,
    mark: (kind, id, result = 1) => {
      (part(data, kind as "read") as Record<string, number>)[id] = result;
      countForToday(`${kind}/${id}`);
      save();
      window.dispatchEvent(new CustomEvent("dd:done", { detail: { k: kind, id, v: result } }));
    },
    has: (kind, id) => (data[kind as "read"] as Record<string, unknown> | undefined)?.[id] != null,
    synced,
    ready: Promise.race([synced, new Promise((resolve) => setTimeout(resolve, WAIT_FOR_SERVER))]),
    daysInARow: () => daysInARow(data.days),
    doneToday: () => data.days?.[dayName()] ?? 0,
    keyOf: (name) => ownKey(name, suffix, key),
    grade: (word, known) => {
      const words = part(data, "srs");
      const before: Partial<Repetition> = words[word] ?? {};
      const box = known ? Math.min(PAUSES.length - 1, (before.b || 0) + 1) : 0;
      const now = Date.now();
      words[word] = { ...before, b: box, d: now + (PAUSES[box] ?? 0) * 86_400_000, t: now };
      save();
    },
    keepLesson: (name, lesson) => {
      part(data, "bm")[name] = lesson ?? 0;
      save();
    },
  };
}

const askForProgress = () =>
  fetch("/api/me/learn")
    .then((response) => (response.ok ? (response.json() as Promise<unknown>) : null))
    .catch(() => null);

/**
 * What the student types belongs to the account, not to the browser. A draft from before, without an account in its name,
 * is taken over only where a single account used this browser.
 */
function ownKey(name: string, suffix: string, progressKey: string): string {
  const own = name + suffix;
  const shared = readText(local, name);
  if (shared === null) return own;
  const accounts = Object.keys(localStorage).filter((key) => /^dd_learn_u\d+$/.test(key));
  if (accounts.every((key) => key === progressKey) && readText(local, own) === null) writeText(local, own, shared);
  forget(local, name);
  return own;
}
