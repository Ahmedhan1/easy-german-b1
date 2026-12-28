import type { GameId } from "../server-types";
import type { Line, Translated } from "../story";

/** "Build your German life" and the chapters 2–35 of "The last 60 seconds". */
export type StoryGame = Exclude<GameId, "lieordie">;

type Condition = Record<string, unknown>;
export interface StoryLine extends Line {
  when?: Condition;
}
/** What an answer changes. The server applies it; here it is only announced. */
interface Effects {
  money?: number;
  energy?: number;
  stress?: number;
  confidence?: number;
  time?: number;
  rel?: Record<string, number>;
  flags?: Record<string, unknown>;
}
export interface Spot extends Translated {
  id: string;
  /** Position and size in percent of the picture. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** A picture from close up. */
  insert?: string;
  labels?: { x: number; y: number; t: string }[];
  lines: StoryLine[];
}
export type Ambience = "street" | "hall" | "stairs" | "yard" | "room" | "night";
export type Camera = "push" | "left" | "right" | "rise" | "still";

interface BeatBase {
  id: string;
  img: string;
  scene: number;
  amb?: Ambience;
  fx?: Effects;
  when?: Condition;
}
export interface ShotBeat extends BeatBase {
  kind: "shot";
  cam: Camera;
  lines: StoryLine[];
  sfx?: "knock" | "rattle";
  hot?: Spot;
  overlay?: { x: number; y: number; rot?: number; t: string };
}
export interface ExploreBeat extends BeatBase {
  kind: "explore";
  /** The first line is the task. */
  lines: [StoryLine, ...StoryLine[]];
  spots: Spot[];
  need: number;
}
export interface Reply extends Translated {
  id: string;
  /** The sentence for higher levels. */
  de_b: string;
  audio?: string;
  audio_b?: string;
  when?: Condition;
  reply: StoryLine[];
  /** The conversation stays open. */
  keep?: boolean;
}
export interface TalkBeat extends BeatBase {
  kind: "talk";
  lines: StoryLine[];
  opts: Reply[];
}
interface Decision extends Translated {
  id: string;
  img?: string;
  fx?: Effects;
}
export interface DecisionCard extends Decision {
  img: string;
  x: Translated;
  /** Estimates that are shown in place of the exact numbers. */
  show?: { money?: string; energy?: string; confidence?: string };
  need?: { money: number };
  plus?: Translated & { when: Condition; fx: Effects };
}
export interface DecideBeat extends BeatBase {
  kind: "decide";
  lines: StoryLine[];
  opts: DecisionCard[];
}
export interface TimedBeat extends BeatBase {
  kind: "timed";
  lines: StoryLine[];
  opts: Decision[];
  seconds: number;
  /** What happens when the time is up. */
  timeout: string;
}
interface TaskBase extends BeatBase {
  lines: StoryLine[];
  q: Translated;
  hint?: Translated;
  review?: Translated;
}
interface QuizBeat extends TaskBase {
  kind: "quiz";
  opts: (Translated & { id: string; ok: boolean; why: Translated })[];
}
interface OrderBeat extends TaskBase {
  kind: "order";
  items: { id: string; de: string }[];
  answer: string[];
  why: Translated;
  wrong_why: Translated;
}
interface TypeBeat extends TaskBase {
  kind: "type";
  accept: string[];
  why: Translated;
  wrong_why: Translated;
}
export type TaskBeat = QuizBeat | OrderBeat | TypeBeat;
interface RecapBeat extends BeatBase {
  kind: "recap";
}
export type Beat = ShotBeat | ExploreBeat | TalkBeat | DecideBeat | TimedBeat | TaskBeat | RecapBeat;

interface Person extends Translated {
  id: string;
  name: string;
  img: string;
  locked?: boolean;
}
export interface Episode {
  id: string;
  season: number;
  episode: number;
  cefr: string;
  title: Translated;
  premise: Translated;
  next?: Translated;
  /** The time on the station clock. */
  clock?: string;
  beats: Beat[];
  scenes: { id: string }[];
  assets: Record<string, { focal: [number, number] }>;
  cast: Record<string, { name: string }>;
  people: Person[];
  items: Record<string, Translated>;
  map: { img: string; places: (Translated & { id: string; x: number; y: number })[] };
  checklist: (Translated & { id: string })[];
  checkimg: string;
  credits?: string;
}

interface Dated {
  day: number;
  block: number;
}
/** The life of the player, as the server keeps it. */
export interface Life extends Dated {
  level: string;
  pts?: number;
  money: number;
  energy: number;
  stress: number;
  confidence: number;
  housing: string;
  rel: Record<string, number>;
  flags: Record<string, unknown>;
  inv: string[];
  clues: string[];
  check: Record<string, "open" | "done">;
  journal: (Translated & Dated & { ep: string })[];
  learned: (Translated & { ep: string })[];
  deadlines: (Translated & Dated & { id: string })[];
  expenses: (Translated & { amount: number; every: string })[];
  /** Chances that were drawn for an episode. */
  ev: Record<string, Record<string, boolean>>;
  ep: Record<string, EpisodeProgress>;
  prefs: { tr?: boolean; speed?: number };
}
interface EpisodeProgress {
  i: number;
  done: boolean;
  /** Things that were looked at, as "beat:thing". */
  seen: string[];
  said: Record<string, string[]>;
  choice: Record<string, string>;
  q?: Record<string, { tries: number; hint?: boolean; revealed?: boolean }>;
  pts?: number;
}
const NOT_BEGUN: EpisodeProgress = { i: 0, done: false, seen: [], said: {}, choice: {} };
export const progressIn = (life: Life | null, episode: string) => life?.ep[episode] ?? NOT_BEGUN;

export interface Change {
  money?: number;
  energy?: number;
  stress?: number;
  confidence?: number;
  day?: number;
  block?: number;
  pts?: number;
  rel?: Record<string, number>;
  clues?: string[];
  learned?: number;
}

export const LEVELS = ["A1.1", "A1.2", "A2.1", "A2.2", "B1.1", "B1.2", "B2.1", "B2.2"];
const levelOf = (life: Life | null) => life?.level ?? "A1.1";
/** From B1 on the longer sentences are spoken. */
export const isAdvanced = (life: Life | null) => levelOf(life) >= "B1";
export const showsTranslation = (life: Life | null) => life?.prefs.tr ?? !isAdvanced(life);
export const speedFor = (life: Life | null) => life?.prefs.speed || (levelOf(life) < "A2" ? 0.9 : 1);
export const hidesText = (life: Life | null, captions: string) =>
  captions === "hide" || (captions === "auto" && levelOf(life) >= "B2");

/** The same rule as on the server: a line, an answer or a bonus can depend on what happened before. */
export function holds(condition: Condition | undefined, life: Life | null, episode: string): boolean {
  if (!condition) return true;
  if (!life) return false;
  const chances = life.ev[episode] ?? {};
  return Object.entries(condition).every(([name, value]) => {
    if (name === "nflag") return !life.flags[String(value)];
    if (name === "ev") return Boolean(chances[String(value)]);
    if (name === "nev") return !chances[String(value)];
    return life.flags[name] === value;
  });
}

/** "Lina Weber" is called Lina, "Frau Neumann" stays Frau Neumann. */
export function shortName({ people }: Pick<Episode, "people">, id: string): string {
  const name = people.find((person) => person.id === id)?.name ?? id;
  return /^(?:Frau|Herr) /.test(name) ? name : (name.split(" ")[0] ?? name);
}

export const signed = (value: number) => (value > 0 ? `+${value}` : String(value));

/** The last sentence before an episode ends: the beat "hook", otherwise the last beat that sets a flag for the next one. */
export function closingLine({ beats }: Pick<Episode, "beats">): StoryLine | undefined {
  const spoken = beats.filter((beat) => "lines" in beat && beat.lines.length > 0) as (Beat & {
    lines: StoryLine[];
  })[];
  const hook = spoken.find(({ id }) => id === "hook");
  if (hook) return hook.lines[0];
  return spoken
    .findLast(({ fx }) => Object.keys(fx?.flags ?? {}).some((flag) => flag.startsWith("hook_")))
    ?.lines.at(-1);
}

/** The pictures a beat needs, to load them before it begins. */
export function picturesOf(beat: Beat): string[] {
  const further =
    beat.kind === "decide" || beat.kind === "timed"
      ? beat.opts.map(({ img }) => img)
      : beat.kind === "explore"
        ? beat.spots.map(({ insert }) => insert)
        : [];
  return [beat.img, ...further].filter((picture) => picture !== undefined);
}
