import * as three from "three";
import { BUILDING } from "./realm";
import { block, cone, drum, group, LOOKS, material, rock } from "./sculpture";

const { PI, sin, cos } = Math;
const SIDES = [-1, 1];
const { stone, bark, roof } = LOOKS;
export const CREAM = 0xf0ce93;
export const WOOD = 0x4a2b1e;
const BRASS = 0xe5a741;
export const GLOW = new three.MeshBasicMaterial({ color: 0xffc35c });

export function putFlag(parent: three.Object3D, [x, y, z]: [number, number, number], colour: number) {
  drum(parent, WOOD, [x, y + 1.52, z], [0.061, 3.3, 0.061]);
  cone(parent, BRASS, [x, y + 3.32, z], [0.15, 0.49, 0.15]);
  block(parent, colour, [x + 0.909, y + 2.49, z], [1.8, 1.04, 0.043]);
  block(parent, BRASS, [x + 0.86, y + 2.49, z], [0.49, 0.49, 0.062]).rotation.z = PI / 4;
}
export function putTower(parent: three.Object3D, x: number, z: number, height: number, hasRoof = true) {
  const tower = group(parent, x, 0, z);
  drum(tower, stone, [0, height * 0.5, 0], [1.91, height, 1.91]);
  drum(tower, stone, [0, 0.53, 0], [2.08, 0.4, 2.08]);
  drum(tower, stone, [0, height - 1.6, 0], [2.08, 1.21, 2.08]);
  drum(tower, stone, [0, height, 0], [2.08, 0.4, 2.08]);
  drum(tower, WOOD, [0, height + 0.4, 0], [1.96, 0.82, 1.96]);
  for (let i = 0; i < 12; i++) {
    const angle = (i * PI) / 6;
    block(tower, stone, [2 * sin(angle), height + 0.7, 2 * cos(angle)], [0.58, 1.06, 0.51]).rotation.y = angle;
    if (i % 2 === 0)
      block(tower, GLOW, [1.91 * sin(angle), height - 2.98, 1.91 * cos(angle)], [0.34, 1.31, 0.095]).rotation.y = angle;
  }
  if (!hasRoof) return putFlag(tower, [0, height + 0.55, 0], 0x136879);
  cone(tower, roof, [0, height + 3.17, 0], [2.48, 5.8, 2.48]);
  cone(tower, BRASS, [0, height + 5.85, 0], [0.35, 1.62, 0.35]);
  putFlag(tower, [0, height + 6, 0], 0x9c1c22);
}
export function putCastle(parent: three.Object3D) {
  block(parent, stone, [0, 4, 0], [11, 8, 9]);
  block(parent, stone, [0, 9, -1], [7, 6, 6]);
  cone(parent, roof, [0, 13.25, -1], [5.62, 5.12, 5.62]);
  putTower(parent, 0, -2, 14);
  for (const side of SIDES) {
    putTower(parent, side * 5, 3.72, 8);
    putTower(parent, side * 5, -4, 10);
    block(parent, 0x842423, [side * 2.53, 5.92, 4.61], [1.13, 4, 0.14]);
    block(parent, BRASS, [side * 2.53, 6.26, 4.688], [0.72, 0.72, 0.135]).rotation.z = 0.785;
    for (let i = 0; i < 3; i++) block(parent, GLOW, [side * (0.7 + i * 0.96), 10.06, 2.04], [0.38, 1.46, 0.2]);
  }
  block(parent, WOOD, [0, 2, 4.57], [3.42, 4, 0.32]);
  for (let i = 0; i < 11; i++) {
    block(parent, i % 2 ? WOOD : 0x80472c, [(i - 5) * 0.286, 2, 4.79], [0.272, 3.85, 0.19]);
    block(parent, stone, [(i - 5) * 0.75, 8.44, 4.21], [0.48, 1, 0.67]);
  }
  for (const y of [1, 3.16]) block(parent, 0x302c28, [0, y, 4.96], [3.26, 0.183, 0.14]);
}
export function putHouse(
  parent: three.Object3D,
  kind: number,
  level: number,
  { tiles = 0x963f29, plaster = CREAM } = {},
) {
  const height = 2.81 + level * 0.61;
  block(parent, plaster, [0, height / 2, 0], [5.22, height, 4.7]);
  block(parent, stone, [0, 0.31, 0], [5.55, 0.72, 4.93]);
  for (let i = -2; i <= 2; i++) block(parent, WOOD, [i * 1.24, height / 2, 0], [0.14, height, 4.885]);
  for (const side of SIDES) {
    block(parent, WOOD, [0, height - 0.15, side * 2.3], [5.51, 0.23, 0.32]);
    const look = kind === BUILDING.forge ? roof : tiles;
    block(parent, look, [0, height + 0.97, side * 1.45], [6, 0.32, 3.72]).rotation.x = side * 0.611;
    block(parent, GLOW, [1.8 * side, 1.81, 2.38], [0.79, 0.91, 0.215]);
  }
  block(parent, WOOD, [0, 1.36, 2.49], [1.46, 2.72, 0.27]);
  drum(parent, stone, [1.82, height + 2.01, -0.33], [0.48, 2.82, 0.48]);
  switch (kind) {
    case BUILDING.forge:
      drum(parent, stone, [-3.2, 0.55, 1], [1.03, 1.3, 1.03]);
      cone(parent, GLOW, [-3.2, 1.72, 1], [0.83, 1.72, 0.83]);
      break;
    case BUILDING.quarry:
      for (let i = 0; i < 8; i++)
        rock(parent, stone, [3.3 + 0.71 * sin(i), 0.63 + 0.48 * cos(i * 3), 1.18 * i - 4], [1, 0.91, 0.93]);
      break;
    case BUILDING.sawmill:
      for (let i = 0; i < 4; i++) drum(parent, bark, [-3, 0.32 + i * 0.46, 1], [0.31, 3, 0.31]).rotation.x = PI / 2;
      break;
    case BUILDING.farm:
      for (let i = -2; i <= 2; i++) block(parent, 0xd8ae44, [i * 1.14, 0.33, -4], [0.99, 0.66, 2.46]);
  }
}
export const ROCK_FACE = material(0x485064);
