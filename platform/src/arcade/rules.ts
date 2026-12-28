import { today } from "../shared/values";

export const GAMES = ["last60", "lieordie", "germanlife"] as const;
export type Game = (typeof GAMES)[number];
export const isGame = (value: string): value is Game => (GAMES as readonly string[]).includes(value);

/** What a plan with the games may play, and how many sessions a day (99: no limit). */
interface Tier {
  games: readonly string[];
  daily: number;
}

/** The settings row of the games. */
export const ARCADE_SETTING = "arcade";

export interface ArcadeRules {
  enabled: boolean;
  staff_only: boolean;
  /** The published chapters of every game. */
  released: Record<string, string[]>;
  /** The free chapter for accounts without a subscription. */
  demo: { game: string; chapter: string; hours: number };
  tiers: Record<string, Tier>;
  plan_tier: Record<string, string>;
  default_tier: string;
  /** Activities of the day to finish before playing (0: none). */
  mission_goal: number;
}

const twoDigits = (value: number) => String(value).padStart(2, "0");
const SEASONS = 7;
const EPISODES = 5;
const chapters = (name: (season: string, episode: string) => string) =>
  Array.from({ length: SEASONS * EPISODES }, (_, index) =>
    name(twoDigits(1 + Math.floor(index / EPISODES)), twoDigits(1 + (index % EPISODES))),
  );
const EVERY_GAME: Tier = { games: GAMES, daily: 99 };

/** Until the team changes them in the admin area (settings row "arcade"). */
const DEFAULTS: ArcadeRules = {
  enabled: false,
  staff_only: true,
  released: {
    last60: ["c1", ...Array.from({ length: 34 }, (_, index) => `c${twoDigits(index + 2)}`)],
    lieordie: chapters((season, episode) => `s${season}${episode}`),
    germanlife: chapters((season, episode) => `s${season}e${episode}`),
  },
  demo: { game: "last60", chapter: "c1", hours: 24 },
  tiers: { entry: EVERY_GAME, middle: EVERY_GAME, top: EVERY_GAME },
  plan_tier: {
    a1: "entry",
    a2: "entry",
    b1: "entry",
    b2: "entry",
    exam: "entry",
    pro: "middle",
    ziel: "top",
    komplett: "top",
  },
  default_tier: "entry",
  mission_goal: 0,
};

/** The rules as they were saved, completed by the defaults. */
export function rulesOf(saved: Partial<ArcadeRules> | null): ArcadeRules {
  const tiers = Object.entries(DEFAULTS.tiers).map(([name, tier]) => [name, { ...tier, ...saved?.tiers?.[name] }]);
  return {
    ...DEFAULTS,
    ...saved,
    tiers: Object.fromEntries(tiers),
    plan_tier: { ...DEFAULTS.plan_tier, ...saved?.plan_tier },
    released: { ...DEFAULTS.released, ...saved?.released },
    demo: { ...DEFAULTS.demo, ...saved?.demo },
  };
}

const MAX_CLOCK_DIFFERENCE = 36 * 3_600_000;

/** The student's own calendar day, as the app sends it: accepted within a day of the server's date. */
export function studentDay(value: unknown): string {
  const day = String(value ?? "");
  const noon = /^\d{4}-\d{2}-\d{2}$/.test(day) ? Date.parse(`${day}T12:00:00Z`) : Number.NaN;
  return Math.abs(noon - Date.now()) <= MAX_CLOCK_DIFFERENCE ? day : today();
}

/** The ISO week a result counts for, such as 2026-W53. */
export function isoWeek(date = new Date()): string {
  const day = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  // the week belongs to the year of its Thursday
  day.setUTCDate(day.getUTCDate() + 4 - (day.getUTCDay() || 7));
  const year = day.getUTCFullYear();
  return `${year}-W${twoDigits(Math.ceil(((day.getTime() - Date.UTC(year, 0, 1)) / 86_400_000 + 1) / 7))}`;
}
