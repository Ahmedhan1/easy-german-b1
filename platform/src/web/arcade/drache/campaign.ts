import type { Grid } from "./light";

export const STAGES_PER_REALM = 6;
const STAGES = 18;
/** What there is to do on a stage: every realm has each of them once, in this order. */
export const KINDS = ["rings", "riddle", "crystals", "mines", "light", "boss"] as const;
type Kind = (typeof KINDS)[number];
/** From so many stars on the flight gets a heart, a charge for every wave, and a faster focus. */
export const RELICS = [4, 12, 24] as const;
export const MAX_STARS = 3;

/** The order of the signs, and the German sentences it follows from. */
export const RIDDLES = [
  { order: ["☀", "☾", "★"], clue: "Der Mond kommt nach der Sonne. Der Stern ist der letzte." },
  {
    order: ["☾", "✿", "★", "☀"],
    clue: "Der Mond ist zuerst. Die Sonne kommt zuletzt. Vor dem Stern steht die Blume.",
  },
  {
    order: ["★", "☀", "♛", "☾", "♥"],
    clue: "Das Herz ist zuletzt. Der Mond steht direkt davor. Die Krone ist in der Mitte. Der Stern kommt vor der Sonne.",
  },
];
export const stageOf = (index: number) => {
  const realm = Math.floor(index / STAGES_PER_REALM);
  const kind = KINDS[index % STAGES_PER_REALM] ?? "rings";
  const goals: Record<Kind, number> = {
    rings: 6 + realm * 2,
    crystals: 3 + realm,
    mines: 7 + realm * 2,
    boss: 3,
    riddle: 0,
    light: 0,
  };
  return { index, realm, kind, goal: goals[kind] };
};
export type Stage = ReturnType<typeof stageOf>;

export interface Campaign {
  stars: number[];
  /** For every realm: which of the two ways was taken at its boss, −1 none yet. */
  ways: number[];
}
const isList = (value: unknown, length: number, max: number): value is number[] =>
  Array.isArray(value) && value.length === length && value.every((n) => Number.isInteger(n) && n >= -1 && n <= max);

/** What was kept on the device; damaged content counts as a new campaign. */
export function checkedCampaign(stars: unknown, ways: unknown): Campaign {
  const known = isList(stars, STAGES, MAX_STARS) ? stars : Array<number>(STAGES).fill(0);
  const isDone = (realm: number) => (known[realm * STAGES_PER_REALM + KINDS.indexOf("boss")] ?? 0) > 0;
  return {
    stars: known,
    ways: [0, 1, 2].map((realm) => (isList(ways, 3, 1) && isDone(realm) ? (ways[realm] ?? -1) : -1)),
  };
}
export const starsIn = ({ stars }: Campaign) => stars.reduce((sum, count) => sum + count, 0);
export const isOpen = ({ stars }: Campaign, stage: number) => stage === 0 || (stars[stage - 1] ?? 0) > 0;

export const afterStage = ({ stars, ways }: Campaign, stage: Stage, rank: number, way: number): Campaign => ({
  stars: stars.map((before, i) => (i === stage.index ? Math.max(before, rank) : before)),
  ways: ways.map((before, realm) => (rank && stage.kind === "boss" && realm === stage.realm ? way : before)),
});

/** One star for the way through, one without help, one without detours. */
export const rankOfPuzzle = (moves: number, wasHelped: boolean, retries: number, grid?: Grid) =>
  1 + Number(!wasHelped) + Number(!retries && moves <= (grid ? grid.size ** 2 * 2 : 5));
export const rankOfFlight = (hearts: number, mistakes: number) =>
  1 + Number(hearts >= 3) + Number(hearts >= 4 && mistakes === 0);
