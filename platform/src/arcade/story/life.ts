import { clamp, toInteger } from "../../shared/values";
import type { Condition, ConditionalEffects, Effects, Episode, Life, LifeStart, StoryGame } from "./types";

const LEVELS = ["A1.1", "A1.2", "A2.1", "A2.2", "B1.1", "B1.2", "B2.1", "B2.2"];
export const isLevel = (value: string) => LEVELS.includes(value);

const DAY_PARTS = 4;
const MAX_FEELING = 100;
const MAX_RELATION = 10;
const FEELINGS = ["energy", "stress", "confidence"] as const;

/** FNV-1a. */
function hash(text: string): number {
  let value = 2166136261;
  for (const letter of text) value = Math.imul(value ^ letter.charCodeAt(0), 16777619);
  return value >>> 0;
}

/** Reproducible random numbers: the same player gets the same surprises, on every device and in every test. */
function randomNumbers(start: number): () => number {
  let seed = start;
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let value = Math.imul(seed ^ (seed >>> 15), seed | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 2 ** 32;
  };
}

interface Beginning {
  userId: number;
  game: StoryGame;
  start: LifeStart | undefined;
  level: string;
}

export function newLife({ userId, game, start = {}, level }: Beginning): Life {
  const isCase = game === "last60";
  return {
    v: 1,
    seed: hash(`${isCase ? "l60" : "bygl"}:${userId}`),
    pts: 0,
    day: start.day || 1,
    block: start.block ?? 0,
    money: start.money ?? 0,
    energy: start.energy ?? 60,
    stress: start.stress ?? 30,
    confidence: start.confidence ?? 30,
    level: isLevel(level) ? level : "A1.1",
    housing: start.housing || "temporary",
    employment: start.employment || "none",
    rel: isCase ? { ...start.rel } : { lina: 0, jonas: 0, neumann: 0, amira: 0, becker: 0, sofia: 0 },
    inv: [...(start.inv ?? [])],
    deadlines: [],
    flags: {},
    clues: [],
    journal: [],
    learned: [],
    check: {},
    expenses: [...(start.expenses ?? [])],
    ev: {},
    ep: {},
    prefs: { tr: true, speed: 1 },
  };
}

/** Which surprises of an episode happen in this life. */
export function surprises(life: Life, { id, events = [] }: Episode): Record<string, boolean> {
  const next = randomNumbers(life.seed ^ hash(id));
  return Object.fromEntries(events.map((event) => [event.id, next() < event.p]));
}

export function holds(condition: Condition | undefined, life: Life, episode: string): boolean {
  const events = life.ev[episode] ?? {};
  return Object.entries(condition ?? {}).every(([key, value]) => {
    if (key === "nflag") return !life.flags[String(value)];
    if (key === "ev") return Boolean(events[String(value)]);
    if (key === "nev") return !events[String(value)];
    return life.flags[key] === value;
  });
}

function pay(life: Life, amount: number): void {
  life.money = Math.max(0, life.money - amount);
}

function passTime(life: Life, parts: number): void {
  life.block += parts;
  while (life.block >= DAY_PARTS) {
    life.block -= DAY_PARTS;
    life.day++;
  }
}

function changeInventory(life: Life, change: string): void {
  const item = change.slice(1);
  if (change.startsWith("-")) life.inv = life.inv.filter((owned) => owned !== item);
  if (change.startsWith("+") && !life.inv.includes(item)) life.inv.push(item);
}

function changeNumbers(life: Life, effects: Effects, episode: string): void {
  if (effects.money) pay(life, -toInteger(effects.money));
  if (effects.price) {
    const { price } = effects;
    const events = life.ev[episode] ?? {};
    const special = Object.keys(price).find((name) => name !== "base" && events[name]);
    pay(life, toInteger(price[special ?? "base"]));
  }
  for (const feeling of FEELINGS) {
    const change = effects[feeling];
    if (change) life[feeling] = clamp(life[feeling] + toInteger(change), 0, MAX_FEELING);
  }
  if (effects.time) passTime(life, toInteger(effects.time));
  for (const [person, change] of Object.entries(effects.rel ?? {})) {
    life.rel[person] = clamp((life.rel[person] ?? 0) + toInteger(change), -MAX_RELATION, MAX_RELATION);
  }
}

/** Applies the effects of an action to the life. */
export function apply(life: Life, effects: Effects | undefined, episode: string): void {
  if (!effects) return;
  changeNumbers(life, effects, episode);
  Object.assign(life.flags, effects.flags);
  for (const clue of effects.clues ?? []) if (!life.clues.includes(clue)) life.clues.push(clue);
  for (const change of effects.inv ?? []) changeInventory(life, change);
  const { deadline } = effects;
  if (deadline) {
    life.deadlines = [...life.deadlines.filter(({ id }) => id !== deadline.id), { ...deadline, ep: episode }];
  }
  if (effects.housing) life.housing = effects.housing;
  if (effects.employment) life.employment = effects.employment;
  if (effects.journal) life.journal.push({ ...effects.journal, ep: episode, day: life.day, block: life.block });
  for (const words of effects.learn ?? []) {
    const learned = { ...words, ep: episode };
    if (!life.learned.some(({ de }) => de === words.de)) life.learned.push(learned);
  }
  for (const [task, state] of Object.entries(effects.check ?? {})) {
    if (life.check[task] !== "done") life.check[task] = state;
  }
}

export function applyIf(life: Life, conditional: ConditionalEffects | undefined, episode: string): void {
  if (conditional && holds(conditional.when, life, episode)) apply(life, conditional.fx, episode);
}

const NUMBERS = ["money", "energy", "stress", "confidence", "day", "block", "pts"] as const;

/** What an action changed, for the messages of the page and the log. */
export function difference(before: Life, after: Life): Record<string, unknown> {
  const changes: Record<string, unknown> = {};
  for (const name of NUMBERS) if (before[name] !== after[name]) changes[name] = after[name] - before[name];
  const relations = Object.entries(after.rel)
    .map(([person, value]) => [person, value - (before.rel[person] ?? 0)] as const)
    .filter(([, change]) => change !== 0);
  if (relations.length) changes.rel = Object.fromEntries(relations);
  for (const list of ["clues", "inv"] as const) {
    const added = after[list].filter((item) => !before[list].includes(item));
    if (added.length) changes[list] = added;
  }
  if (after.learned.length > before.learned.length) changes.learned = after.learned.length - before.learned.length;
  if (after.journal.length > before.journal.length) changes.journal = true;
  if (before.housing !== after.housing) changes.housing = after.housing;
  if (before.deadlines.length !== after.deadlines.length) changes.deadline = true;
  return changes;
}
