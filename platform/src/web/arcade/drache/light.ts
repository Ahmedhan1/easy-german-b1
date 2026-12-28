/** The light puzzles. Directions: 0 up, 1 right, 2 down, 3 left. */
export type Tile = [number, number];
export interface Grid {
  size: number;
  tiles: Tile[];
  /** The tiles the light can go along, from the first to the last. */
  path: number[];
}
const PATHS = [
  [0, 1, 4, 3, 6, 7, 8],
  [0, 4, 5, 1, 2, 6, 10, 9, 13, 14, 15],
  [0, 1, 6, 5, 10, 15, 16, 11, 12, 7, 2, 3, 8, 13, 18, 17, 22, 23, 24],
];
const RIGHT = 1;
const LEFT = 3;
const steps = (size: number) => [-size, 1, size, -1];

export const turned = ([a, b]: Tile, times = 1): Tile => [(a + times) % 4, (b + times) % 4];
/** How far a tile of a new puzzle is turned from its right place. */
const turnsOf = (tile: number, realm: number) => ((tile * 7 + realm) % 3) + 1;

export function newGrid(realm: number): Grid {
  const size = 3 + realm;
  const path = PATHS[realm] ?? [];
  const tiles = Array.from({ length: size * size }, (_, tile): Tile => {
    const at = path.indexOf(tile);
    const toward = (other: number | undefined, end: number) =>
      other === undefined ? end : steps(size).indexOf(other - tile);
    const right: Tile = at < 0 ? [0, 1] : [toward(path[at - 1], LEFT), toward(path[at + 1], RIGHT)];
    return turned(right, turnsOf(tile, realm));
  });
  return { size, path, tiles };
}

/** Follows the light from the upper left. Two tiles are connected only when both ends meet. */
export function followLight({ tiles, size }: Grid): { lit: Set<number>; isThrough: boolean } {
  const lit = new Set<number>();
  let tile = 0;
  let from = LEFT;
  while (tiles[tile] && !lit.has(tile)) {
    lit.add(tile);
    const ends = tiles[tile] as Tile;
    if (!ends.includes(from)) break;
    const to = ends[0] === from ? ends[1] : ends[0];
    if (tile === tiles.length - 1 && to === RIGHT) return { lit, isThrough: true };
    const column = tile % size;
    if ((to === RIGHT && column === size - 1) || (to === LEFT && column === 0)) break;
    tile += steps(size)[to] ?? 0;
    from = (to + 2) % 4;
  }
  return { lit, isThrough: false };
}
