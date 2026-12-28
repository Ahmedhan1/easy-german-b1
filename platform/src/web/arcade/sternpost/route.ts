import { PORTS } from "./letters";

/** The rules of the game, apart from the screen. */
type Random = () => number;
export interface Message {
  id: number;
  port: number;
  gap: string;
  answer: string;
  choices: string[];
  meaning: { ar: string; en: string };
  /** The whole sentence. */
  line: string;
}
const LETTERS_PER_PORT = 6;
export const fill = (gap: string, answer: string) => gap.replace("…", answer).replace(" .", ".");
export const MESSAGES: Message[] = PORTS.flatMap(({ letters }, port) =>
  letters.map(({ gap, answer, wrong, meaning }, i) => ({
    id: port * LETTERS_PER_PORT + i,
    port,
    gap,
    answer,
    choices: [answer, ...wrong],
    meaning,
    line: fill(gap, answer),
  })),
);
export const messageOf = (id: number) => MESSAGES[id] as Message;

/** The daily flight changes at midnight UTC, for everybody at once. */
export const utcDay = (date = new Date()) => date.toISOString().slice(0, 10);

/** The same row of numbers for the same day. */
function dailyRandom(day: string): Random {
  let seed = Number(day.replaceAll("-", ""));
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}
export function shuffle<T>(items: readonly T[], random: Random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j] as T, result[i] as T];
  }
  return result;
}

/** To a port, today's flight through all ports, or the sentences that went wrong. */
export type Mode = { to: number } | "daily" | "review";
export interface Trip {
  mode: Mode;
  ids: number[];
  random: Random;
  /** Under this key the best result is kept. */
  record: string | undefined;
  at: number;
  points: number;
  /** Right answers in a row. */
  combo: number;
  right: number;
  stars: number;
  isDecoded: boolean;
}
export function planTrip(mode: Mode, mistakes: readonly number[], day = utcDay()): Trip {
  const random = mode === "daily" ? dailyRandom(day) : Math.random;
  const start = { mode, random, at: 0, points: 0, combo: 0, right: 0, stars: 0, isDecoded: false };
  if (mode === "daily") {
    const ids = PORTS.map((_, port) => port * LETTERS_PER_PORT + Math.floor(random() * LETTERS_PER_PORT));
    return { ...start, ids, record: day };
  }
  if (mode === "review")
    return { ...start, ids: shuffle(mistakes, random).slice(0, LETTERS_PER_PORT), record: undefined };
  const ids = MESSAGES.filter(({ port }) => port === mode.to).map(({ id }) => id);
  return { ...start, ids: shuffle(ids, random), record: String(mode.to) };
}

const POINTS = 10;
const MAX_BONUS = 5;
export const DECODED_POINTS = 20;
/** The points of a right answer grow with the row; a hint halves them. */
export function pointsFor(combo: number, isHelped: boolean): number {
  return Math.round((POINTS + Math.min(MAX_BONUS, combo - 1)) / (isHelped ? 2 : 1));
}

export interface Obstacle {
  lane: number;
  at: number;
  isStar: boolean;
}
export const LANES = 3;
/** Three times a star and a lightning, never in the same lane. */
export const obstacles = (random: Random): Obstacle[] =>
  [1, 2, 3].flatMap((at) => {
    const [star = 0, lightning = 1] = shuffle([0, 1, 2], random);
    return [
      { lane: star, at, isStar: true },
      { lane: lightning, at, isStar: false },
    ];
  });

/** The words of a sentence without its punctuation, and an order that is not the right one. */
export function scramble(line: string, random: Random) {
  const words = line.replace(/[.,?]/g, "").split(" ");
  const order = shuffle(
    words.map((_, i) => i),
    random,
  );
  if (order.every((word, i) => word === i)) order.push(order.shift() ?? 0);
  return { words, order };
}

/** What is kept in this browser. */
export interface Log {
  paint: number;
  /** For every port: 1 arrived, 2 everything right, 4 decoded without help. */
  medals: Record<string, number>;
  best: Record<string, number>;
  /** The sentences that went wrong. */
  errors: number[];
  mute: boolean;
}
const isRecord = (value: unknown): value is Record<string, number> => typeof value === "object" && value !== null;
export function checkedLog(stored: Partial<Log> | null): Log {
  const { paint, medals, best, errors, mute } = stored ?? {};
  return {
    paint: Number.isInteger(paint) ? Number(paint) : 0,
    medals: isRecord(medals) ? medals : {},
    best: isRecord(best) ? best : {},
    errors: Array.isArray(errors) ? [...new Set(errors.filter((id) => Number.isInteger(id) && MESSAGES[id]))] : [],
    mute: Boolean(mute),
  };
}
const STAMPS = [1, 2, 4];
export const stampsOf = (medals: number | undefined) => STAMPS.map((stamp) => ((medals ?? 0) & stamp) !== 0);
export const countStamps = ({ medals }: Log) =>
  PORTS.flatMap((_, port) => stampsOf(medals[port])).filter(Boolean).length;

/** The log after a flight. Daily results of other days are dropped. */
export function arrive(log: Log, { mode, record, points, right, ids, isDecoded }: Trip, day = utcDay()): Log {
  if (record === undefined) return log;
  const best = Object.fromEntries(Object.entries(log.best).filter(([key]) => !key.includes("-") || key === day));
  best[record] = Math.max(best[record] ?? 0, points);
  if (mode === "daily") return { ...log, best };
  const earned = 1 | (right === ids.length ? 2 : 0) | (isDecoded ? 4 : 0);
  return { ...log, best, medals: { ...log.medals, [record]: (log.medals[record] ?? 0) | earned } };
}
