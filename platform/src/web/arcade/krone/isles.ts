/** Four islands in the sea around the valley. Each has a square of 7 × 7 plots and six tasks. */
export type Place = [x: number, z: number];
export const ISLANDS: Place[] = [
  [-378, 0],
  [378, 0],
  [0, -378],
  [0, 378],
];
/** Where the rider lands, south of the centre. */
export const LANDING_Z = 39;
/** The spires in the west, north and east of an island, and the order in which they are flown through. */
export const SPIRES: Place[] = [
  [-44, 0],
  [0, -44],
  [44, 0],
];
export const SPIRE_ROUTES = [
  [0, 1, 2],
  [2, 0, 1],
  [1, 2, 0],
  [0, 2, 1],
];
const SIDE = 7;
export const PLOTS = SIDE * SIDE;
export const MIDDLE_PLOT = 24;
const PLOT_SIZE = 9;
export const STAGES_PER_ISLAND = 6;
export const SPIRE_STAGE = 3;

/** The middle of a plot, from the centre of its island. */
export const plotPlace = (plot: number): Place => [
  ((plot % SIDE) - 3) * PLOT_SIZE,
  (Math.floor(plot / SIDE) - 3) * PLOT_SIZE,
];
export const plotName = (plot: number) => String.fromCharCode(65 + (plot % SIDE)) + (1 + Math.floor(plot / SIDE));
/** The plot at a place that is given from the centre of the island. */
export function plotAt(x: number, z: number): number | undefined {
  const column = Math.round(x / PLOT_SIZE) + 3;
  const row = Math.round(z / PLOT_SIZE) + 3;
  const isInside = column >= 0 && row >= 0 && column < SIDE && row < SIDE;
  return isInside ? row * SIDE + column : undefined;
}
/** −1 when there is no island at this place. */
export const islandAt = (x: number, z: number, radius = 84) =>
  ISLANDS.findIndex(([a, b]) => Math.hypot(a - x, b - z) < radius);

/** The height of the land of an island, from its centre. */
export function shore(x: number, z: number) {
  const radius = Math.hypot(x, z);
  if (radius < 46) return 4;
  const angle = Math.atan2(z, x);
  const edge = 65 + 5 * Math.sin(5 * angle) + 3 * Math.cos(9 * angle);
  const waves = Math.sin(x * 0.4) * Math.sin(z * 0.23) * Math.min(3, (radius - 46) / 4);
  return Math.max(-4, 4 - (radius - 46) * 0.09 + waves - Math.max(0, radius - edge) * 1.25);
}

export const PIECE = { nothing: 0, house: 1, garden: 2, mill: 3, tower: 4, market: 5, fountain: 6, road: 7, beacon: 8 };
const PIECES = 8;
/** A tile is what stands there and how it is turned: 1–8, and 8 more for every quarter turn. */
const TILES = PIECES * 4;
export const pieceOf = (tile: number) => (tile ? ((tile - 1) % PIECES) + 1 : PIECE.nothing);
export const quarterTurnsOf = (tile: number) => Math.floor((tile - 1) / PIECES);
export const turnedTile = (tile: number) => (tile ? ((tile - 1 + PIECES) % TILES) + 1 : tile);

export interface Town {
  /** The tasks that are done. */
  stage: number;
  tiles: number[];
}
export function checkedTowns(stored: unknown): Town[] {
  const list = Array.isArray(stored) ? (stored as (Partial<Town> | null)[]) : [];
  const isWithin = (value: unknown, min: number, max: number): value is number =>
    Number.isInteger(value) && Number(value) >= min && Number(value) <= max;
  return ISLANDS.map((_, i) => {
    const { stage, tiles } = list[i] ?? {};
    return {
      stage: isWithin(stage, 0, STAGES_PER_ISLAND) ? stage : 0,
      tiles: Array.from({ length: PLOTS }, (_, plot) => {
        const tile = Array.isArray(tiles) ? tiles[plot] : 0;
        return isWithin(tile, 1, TILES) ? tile : PIECE.nothing;
      }),
    };
  });
}

/** What has to stand on an island for a task. Landing and the flight through the spires are tasks of their own. */
type Goal = { piece: number } & ({ count: number } | { beside: number } | { roadTo: number });
const { house, garden, mill, tower, market, fountain, beacon } = PIECE;
const GOALS: Record<number, Goal>[] = [
  {
    1: { piece: house, count: 2 },
    2: { piece: garden, beside: house },
    4: { piece: mill, beside: garden },
    5: { piece: mill, roadTo: market },
  },
  {
    1: { piece: tower, count: 2 },
    2: { piece: beacon, beside: tower },
    4: { piece: market, beside: house },
    5: { piece: tower, roadTo: market },
  },
  {
    1: { piece: fountain, count: 3 },
    2: { piece: tower, beside: fountain },
    4: { piece: house, beside: beacon },
    5: { piece: fountain, roadTo: house },
  },
  {
    1: { piece: market, count: 2 },
    2: { piece: fountain, beside: market },
    4: { piece: garden, beside: beacon },
    5: { piece: market, roadTo: beacon },
  },
];
const neighbours = (plot: number) =>
  [
    plot - SIDE,
    plot + SIDE,
    ...(plot % SIDE > 0 ? [plot - 1] : []),
    ...(plot % SIDE < SIDE - 1 ? [plot + 1] : []),
  ].filter((other) => other >= 0 && other < PLOTS);

export function isGoalReached(island: number, { stage, tiles }: Town) {
  const goal = GOALS[island]?.[stage];
  if (!goal) return false;
  const pieces = tiles.map(pieceOf);
  const starts = pieces.flatMap((piece, plot) => (piece === goal.piece ? [plot] : []));
  if ("count" in goal) return starts.length >= goal.count;
  if ("beside" in goal) return starts.some((plot) => neighbours(plot).some((other) => pieces[other] === goal.beside));
  // the road between the two buildings has at least one plot
  const isRoad = (plot: number) => pieces[plot] === PIECE.road;
  const roads = new Set(starts.flatMap(neighbours).filter(isRoad));
  for (const plot of roads)
    for (const other of neighbours(plot)) {
      if (pieces[other] === goal.roadTo) return true;
      if (isRoad(other)) roads.add(other);
    }
  return false;
}

export interface Trade {
  isOpen: boolean;
  /** Wood, stone, food. */
  goods: Goods;
}
export type Goods = [wood: number, stone: number, food: number];
/** An island trades when a market and a beacon are at the same road. What else is at that road is sold, each kind once. */
export function tradeOf(tiles: readonly number[]): Trade {
  const pieces = tiles.map(pieceOf);
  const seen = new Set<number>();
  const kinds = new Set<number>();
  for (let start = 0; start < PLOTS; start++) {
    if (pieces[start] !== PIECE.road || seen.has(start)) continue;
    const road = new Set([start]);
    const beside = new Set<number>();
    for (const plot of road) {
      seen.add(plot);
      for (const other of neighbours(plot)) {
        const piece = pieces[other] ?? PIECE.nothing;
        if (piece === PIECE.road) road.add(other);
        else if (piece) beside.add(piece);
      }
    }
    if (beside.has(market) && beside.has(beacon)) for (const kind of beside) kinds.add(kind);
  }
  const has = (piece: number) => Number(kinds.has(piece));
  return { isOpen: kinds.size > 0, goods: [has(garden), has(tower), has(mill)] };
}
/** Two or more trading islands earn more, each of them. */
export const goldPerTrade = (islands: number) => (islands > 1 ? 3 : 1);
