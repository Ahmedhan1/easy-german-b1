import type { Town } from "./isles";

/** What the picture shows. The game changes it with every step. */
export interface Point {
  x: number;
  y: number;
  z: number;
}
/** Somebody who walks or flies: x and z are the place, y is the height. */
interface Rider extends Point {
  heading: number;
}
export interface Enemy {
  x: number;
  z: number;
  /** Where it is going. */
  toX: number;
  toZ: number;
  health: number;
  isBoss: boolean;
  /** Seconds until it can hit again. */
  pause: number;
}
/** Something nobody can fly or walk through. */
export interface Block {
  x: number;
  z: number;
  radius: number;
  height: number;
  /** What the picture hides when it stands between the rider and the eye: a building, a province, or the castle. */
  part: { lot: number } | { province: number } | "castle" | "island";
}
interface SpireRun {
  island: number;
  count: number;
  next: number;
  /** The spire that was flown through last, −1 none. */
  last: number;
  isHintShown: boolean;
}
export interface World extends Rider {
  /** The name of the screen. The picture is only drawn in "play", "construction" and "design". */
  mode: string;
  bank: number;
  pitch: number;
  orbit: number;
  zoom: number;
  speed: number;
  isMounted: boolean;
  /** Where the dragon waits. */
  dragon: Rider;
  breed: number;
  relic: number;
  towns: Town[];
  /** The island that is built on, and the chosen plot. */
  island: number;
  tile: number;
  /** The chosen place for a building at the castle. */
  lot: number;
  run: SpireRun | undefined;
  blocks: Block[];
  enemies: Enemy[];
  /** Seconds left of an attack, and where it goes. */
  attack: number;
  aim: Point;
  /** Seconds left of a flash, and between which points. */
  bolt: number;
  boltFrom: Point;
  boltTo: Point;
}
export const distance = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z);
export function flash(world: World, seconds: number, from: Point, to: Point) {
  world.bolt = seconds;
  world.boltFrom = from;
  world.boltTo = to;
}
