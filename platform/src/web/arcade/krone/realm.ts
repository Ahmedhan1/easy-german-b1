import { checkedTowns, type Goods, goldPerTrade, type Town, tradeOf } from "./isles";
import { LESSONS, ORDERS } from "./lines";
import { LOTS, SITE } from "./terrain";

/** What a player keeps, in the form in which it has always been stored on the device. */
export interface Realm {
  name: string;
  bag: Goods;
  gold: number;
  /** What stands around the castle. */
  lots: (Building | null)[];
  health: number;
  /** The castle raids that were won. */
  wave: number;
  /** The lessons that were opened, the places where something was gathered, the errands that were done. */
  known: number[];
  visits: number[];
  quests: number[];
  /** When a place can be gathered from again, by its number. */
  spent: Record<number, number>;
  /** The next order of the saga. */
  chapter: number;
  /** How far the four provinces are built up (0–2), and which of them are free. */
  levels: number[];
  free: boolean[];
  sold: boolean;
  /** The dragon that is ridden. */
  breed: number;
  /** What was won in the storm: 0 nothing chosen, 1 wind, 2 ember, 3 crown. */
  relic: number;
  wins: number;
  best: number;
  towns: Town[];
}
export type Building = [kind: number, level: number];
export const BUILDING = { farm: 0, tower: 1, wall: 2, forge: 3, sawmill: 4, quarry: 5 };
export const DRAGON = { tide: 0, forest: 1, ash: 2, ice: 3 };
export const RELIC = { none: 0, wind: 1, ember: 2, crown: 3 };
export const MAX_LEVEL = 3;
export const COSTS: Goods[] = [
  [5, 1, 1],
  [5, 6, 2],
  [2, 4, 0],
  [4, 7, 3],
  [5, 2, 1],
  [3, 5, 1],
];
/** What it takes to build up a province, by the level it has. */
export const PROVINCE_COSTS: { goods: Goods; gold: number }[] = [
  { goods: [5, 4, 1], gold: 4 },
  { goods: [10, 9, 4], gold: 10 },
];
const MOST_GOODS = 9999;
export const MAX_PROVINCE_LEVEL = 2;

const NEW_REALM: Realm = {
  relic: 0,
  wins: 0,
  best: 0,
  name: "",
  bag: [20, 18, 10],
  lots: Array(LOTS.length).fill(null),
  known: [],
  visits: [],
  wave: 0,
  health: 100,
  quests: [],
  spent: {},
  chapter: 0,
  levels: [0, 0, 0, 0],
  free: [false, false, false, true],
  sold: false,
  breed: 0,
  gold: 8,
  towns: [],
};
const isCount = (value: unknown): value is number => Number.isSafeInteger(value) && Number(value) >= 0;
const isOneOf = (value: unknown, count: number): value is number => isCount(value) && value < count;

function isRealm(stored: unknown): stored is Partial<Realm> {
  if (typeof stored !== "object" || !stored) return false;
  const { name, bag, lots, known, visits, quests } = stored as Partial<Realm>;
  const areLots =
    Array.isArray(lots) &&
    lots.length === LOTS.length &&
    lots.every((lot) => !lot || (isOneOf(lot[0], COSTS.length) && [1, 2, 3].includes(lot[1])));
  const isBag = Array.isArray(bag) && bag.length === 3 && bag.every(Number.isFinite);
  return typeof name === "string" && areLots && isBag && [known, visits, quests].every(Array.isArray);
}
/** Realms are older than the saga, the storm and the islands: what is missing or damaged starts anew, the rest is kept. */
export function checkedRealm(stored: unknown): Realm {
  const realm: Realm = structuredClone({ ...NEW_REALM, ...(isRealm(stored) && stored) });
  for (const name of ["gold", "health", "wave", "wins", "best"] as const)
    if (!isCount(realm[name])) realm[name] = NEW_REALM[name];
  realm.known = [...new Set(realm.known.filter((lesson) => isOneOf(lesson, LESSONS.length)))];
  if (!realm.spent || typeof realm.spent !== "object" || Array.isArray(realm.spent)) realm.spent = {};
  const { levels, free } = realm;
  if (!Array.isArray(levels) || levels.length !== 4 || !levels.every((level) => isOneOf(level, 3)))
    realm.levels = [...NEW_REALM.levels];
  const known = Array.isArray(free) && free.length === 4 ? free : NEW_REALM.free;
  realm.free = known.map((isFree, i) => i === 3 || isFree === true || (realm.levels[i] ?? 0) > 0);
  if (!isOneOf(realm.breed, 4) || !canRide(realm, realm.breed)) realm.breed = 0;
  if (!isOneOf(realm.chapter, ORDERS.length + 1)) realm.chapter = 0;
  if (!realm.wins || !isOneOf(realm.relic, 4)) realm.relic = RELIC.none;
  realm.towns = checkedTowns(realm.towns);
  return realm;
}

/** The three other dragons live in the provinces and come when their province is built up. */
export const canRide = ({ levels }: Realm, dragon: number) => dragon === 0 || (levels[dragon - 1] ?? 0) > 0;
/** The levels of all buildings of a kind. */
export const strengthOf = ({ lots }: Pick<Realm, "lots">, kind: number) =>
  lots.reduce((sum, lot) => sum + (lot?.[0] === kind ? lot[1] : 0), 0);
export const maxHealth = (realm: Realm) => 100 + 25 * strengthOf(realm, BUILDING.wall);

export const canPay = ({ bag }: Realm, goods: Goods) => bag.every((count, i) => count >= (goods[i] ?? 0));
export const times = ([wood, stone, food]: Goods, factor: number): Goods => [
  wood * factor,
  stone * factor,
  food * factor,
];
export function earn(realm: Realm, goods: Goods) {
  realm.bag = realm.bag.map((count, i) => Math.min(MOST_GOODS, count + (goods[i] ?? 0))) as Goods;
}
export function pay(realm: Realm, goods: Goods): boolean {
  if (!canPay(realm, goods)) return false;
  realm.bag = realm.bag.map((count, i) => count - (goods[i] ?? 0)) as Goods;
  return true;
}

/** What the realm brings in every thirty seconds of play. */
export function harvestOf(realm: Realm): { goods: Goods; gold: number } {
  const [forest = 0, ash = 0, ice = 0, harbour = 0] = realm.levels;
  const trades = realm.towns.map(({ tiles }) => tradeOf(tiles)).filter(({ isOpen }) => isOpen);
  const from = (kind: number, province: number, good: 0 | 1 | 2) =>
    2 * strengthOf(realm, kind) + 2 * province + trades.reduce((sum, { goods }) => sum + goods[good], 0);
  return {
    goods: [from(BUILDING.sawmill, forest, 0), from(BUILDING.quarry, ash, 1), from(BUILDING.farm, harbour, 2)],
    gold: trades.length * goldPerTrade(trades.length) + 3 * ice + harbour + (realm.relic === RELIC.crown ? 3 : 0),
  };
}

/** The orders of the saga: where they lead, and when they are done. */
export type OrderTarget = number | "build" | "raid" | "here";
const { west, provinces } = SITE;
const [forest, ash, ice, harbour] = [provinces, provinces + 1, provinces + 2, provinces + 3];
export const ORDER_GOALS: { to: OrderTarget; isDone: (realm: Realm) => boolean }[] = [
  { to: west, isDone: ({ visits }) => visits.includes(west) },
  { to: "build", isDone: (realm) => strengthOf(realm, BUILDING.farm) > 0 },
  { to: "here", isDone: ({ sold }) => sold },
  { to: harbour, isDone: ({ levels }) => Boolean(levels[3]) },
  { to: forest, isDone: ({ free }) => Boolean(free[0]) },
  { to: forest, isDone: ({ levels }) => Boolean(levels[0]) },
  { to: "here", isDone: ({ breed }) => breed === DRAGON.forest },
  { to: "raid", isDone: ({ wave }) => wave > 0 },
  { to: ash, isDone: ({ free }) => Boolean(free[1]) },
  { to: ash, isDone: ({ levels }) => Boolean(levels[1]) },
  { to: ice, isDone: ({ free }) => Boolean(free[2]) },
  { to: ice, isDone: ({ levels }) => Boolean(levels[2]) },
  { to: "here", isDone: ({ levels }) => levels.every((level) => level === 2) },
];
export const isOrderDone = (realm: Realm) => ORDER_GOALS[realm.chapter]?.isDone(realm) ?? false;

/** The place of Bruno, whose number is also that of his errand. */
export const SITE_OF_BRUNO = 6;
/** The errands of the three companions: the gates where something has to be gathered. */
export const ERRANDS = [
  [1, 2],
  [3, 4],
  [1, 2, 3, 4],
];
export const ERRAND_REWARD: Goods = [8, 8, 4];
export const ORDER_REWARD: Goods = [3, 3, 2];
