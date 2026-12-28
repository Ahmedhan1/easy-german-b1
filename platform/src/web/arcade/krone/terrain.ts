import { ISLANDS, islandAt, LANDING_Z, type Place, shore } from "./isles";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** The forest in the west, the fort in the east, the ice city in the north, and the harbour at the river. */
export const PROVINCES: Place[] = [
  [-158, 0],
  [158, 0],
  [0, -174],
  [-89, 0],
];
export const HARBOUR = 3;
/** How far from the middle the two rivers are. */
export const riverAt = (z: number) => 89 + 11 * Math.sin(z * 0.04);
export const CASTLE = { x: 0, z: -7 };
/** Where something can be built around the castle. */
export const LOTS: Place[] = [
  [-18, 9],
  [18, 9],
  [-29, -6],
  [29, -6],
  [-16, -24],
  [16, -24],
  [0, 28],
  [-31, 21],
  [31, 21],
];
/** The four gates of the valley. */
export const GATES: Place[] = [
  [-55, 0],
  [55, 0],
  [0, -66],
  [0, 67],
];
/** Lina, Bruno and Astra. */
export const COMPANIONS: Place[] = [
  [-6, 5],
  [7, 11],
  [-4, 27],
];
/** The height of the ground. Below 0.5 there is water. */
export function ground(x: number, z: number) {
  const radius = Math.hypot(x, z);
  if (radius > 258) {
    const [a, b] = ISLANDS[islandAt(x, z)] ?? [];
    return a === undefined || b === undefined ? -4 : shore(x - a, z - b);
  }
  const awayFromRoad = clamp((Math.abs(z) - 4) / 9, 0, 1);
  if (awayFromRoad === 0 && Math.abs(x) < 160) return 2;
  const hills =
    3.8 * Math.sin(x * 0.091) * Math.cos(z * 0.096) +
    1.9 * Math.cos(x * 0.22 + z * 0.075) +
    1.4 * Math.sin(z * 0.17) +
    2.6;
  const height = 2 + clamp((radius - 39) / 34, 0, 1) * hills - Math.max(0, radius - 233) * 0.46;
  const toRiver = Math.abs(Math.abs(x) - riverAt(z));
  if (toRiver < 15) return -2 + (height + 2) * clamp((toRiver - 7) / 8, 0, 1);
  const toTown = Math.min(Math.hypot(Math.abs(x) - 158, z), Math.hypot(x, z + 174));
  const beyondRoad = Math.max(awayFromRoad, clamp((Math.abs(x) - 160) / 18, 0, 1));
  return 2 + (height - 2) * clamp((toTown - 27) / 12, 0, 1) * beyondRoad;
}

/** Every place that can be a destination: its lesson, and what is gathered there. */
interface Site {
  place: Place;
  lesson: number;
  goods: [number, number, number];
}
export const SITE = { keep: 0, west: 1, east: 2, north: 3, south: 4, lina: 5, astra: 7, provinces: 8, islands: 12 };
const VALLEY_SITES: Site[] = [
  { place: [CASTLE.x, CASTLE.z], lesson: 0, goods: [1, 2, 0] },
  { place: [-55, 0], lesson: 1, goods: [7, 0, 0] },
  { place: [55, 0], lesson: 2, goods: [0, 7, 0] },
  { place: [0, -66], lesson: 3, goods: [3, 3, 1] },
  { place: [0, 67], lesson: 4, goods: [1, 0, 6] },
  { place: [-6, 5], lesson: 14, goods: [2, 1, 0] },
  { place: [7, 11], lesson: 15, goods: [0, 3, 0] },
  { place: [-4, 27], lesson: 16, goods: [0, 0, 3] },
];
export const SITES: Site[] = [
  ...VALLEY_SITES,
  ...PROVINCES.map((place, i): Site => ({ place, lesson: 18 + i, goods: [1, 1, 2] })),
  ...ISLANDS.map(([x, z]): Site => ({ place: [x, z + LANDING_Z], lesson: 21, goods: [0, 0, 0] })),
];
