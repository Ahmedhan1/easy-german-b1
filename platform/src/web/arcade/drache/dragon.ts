import * as three from "three";
import { bake, putBody, putGroup, putLimb } from "../sculpting";

const { sin, cos, sqrt } = Math;
type Point = [number, number, number];

const OWN = { skin: 0x0c6274, fin: 0xffa345, belly: 0xffdd85, wing: 0xac301e };
const ENEMY = { skin: 0x302158, fin: 0xf33758, belly: 0xb050ad, wing: 0x9f1f72 };
type Colours = typeof OWN;
const SIDES = [-1, 1];

const WING: Point[] = [
  [0, 0, 0],
  [1, 0.53, -0.42],
  [2.75, 0.36, -0.82],
  [2.2, 0.22, 0.1],
  [2.41, 0.17, 0.69],
  [1.66, 0.19, 0.52],
  [1.52, 0.05, 1.04],
  [0.9, 0.14, 0.74],
  [0.44, 0, 1.23],
  [0, 0, 0.76],
];
const SHOULDER = 1;
/** The skin between the bones, as triangles of the points above. */
const SKINS = [
  [0, 1, 9],
  [1, 2, 3],
  [1, 3, 4],
  [1, 4, 5],
  [1, 5, 6],
  [1, 6, 7],
  [1, 7, 9],
  [7, 8, 9],
];
const wingPoint = (index: number): Point => WING[index] ?? [0, 0, 0];

function putHead(core: three.Object3D, { skin, fin, belly }: Colours, side: number) {
  putBody(core, "cone", belly, [0.39 * side, 1.15, -1.04], [0.16, 0.96, 0.15]).rotation.set(0.67, 0, -0.45 * side);
  putBody(core, "round", 0x071830, [0.415 * side, 0.71, -1.65], [0.215, 0.236, 0.157]);
  putBody(core, "round", 0xffffec, [0.45 * side, 0.78, -1.76], 0.069);
  putBody(core, "round", 0x133245, [0.22 * side, 0.61, -2.11], 0.068);
  putBody(core, "round", skin, [0.41 * side, -0.32, 0.46], [0.22, 0.3, 0.4]);
  putBody(core, "cone", belly, [0.47 * side, -0.44, 0.86], [0.105, 0.4, 0.12]).rotation.x = 1.85;
  putBody(core, "round", 0xfdb836, [0.46 * side, 0.705, -1.758], [0.14, 0.15, 0.078]);
  putBody(core, "round", 0x0b1114, [0.466 * side, 0.705, -1.827], [0.042, 0.129, 0.025]);
  putBody(core, "round", 0xc4f9fe, [0.493 * side, 0.775, -1.84], 0.029);
  putBody(core, "round", skin, [0.46 * side, 0.882, -1.57], [0.25, 0.104, 0.34]).rotation.z = 0.32 * side;
  // spines on the cheeks, teeth, and the rings of the horns
  for (let i = 0; i < 4; i++) {
    const spine: Point = [side * (0.55 + i * 0.036), 0.38 + i * 0.151, -1.05];
    putBody(core, "cone", i % 2 ? fin : belly, spine, [0.123, 0.59, 0.138]).rotation.set(1.1, 0, -side * 0.55);
    putBody(core, "cone", belly, [0.36 * side, 0.29, -1.6 - i * 0.11], [0.043, 0.16, 0.05]).rotation.x = 3;
    const ring: Point = [side * (0.42 + i * 0.047), 1 + i * 0.082, -1.14 + i * 0.076];
    putBody(core, "round", 0x593027, ring, [0.184 - i * 0.029, 0.062, 0.163 - i * 0.022]).rotation.x = 0.67;
  }
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 10; i++) {
      const z = -0.79 + i * 0.158 + row * 0.04;
      const radius = sqrt(1 - (z * z) / 1.36) * 0.568;
      const angle = 0.24 + row * 0.39;
      const colour = row === 0 ? 0xe69739 : (i + row) % 2 ? 0x158795 : 0x15445c;
      const scale = putBody(
        core,
        "jewel",
        colour,
        [side * radius * sin(angle), radius * cos(angle), z],
        [0.16, 0.059, 0.214],
      );
      scale.rotation.z = -side * angle;
    }
  for (const i of [-1, 0, 1])
    putBody(core, "cone", 0xffd488, [0.43 * side + 0.103 * i, -0.52, 0.91], [0.062, 0.32, 0.078]).rotation.x = 1.53;
}

function putWing(body: three.Object3D, { skin, fin, belly, wing: inner }: Colours, side: number) {
  const wing = putGroup(body, [side * 0.33, 0.16, -0.31]);
  for (const [i, corners] of SKINS.entries()) {
    const geometry = new three.BufferGeometry();
    geometry.setAttribute("position", new three.Float32BufferAttribute(corners.flatMap(wingPoint), 3));
    putBody(wing, geometry, i % 2 ? fin : inner, [0, 0, 0]);
  }
  const shoulder = wingPoint(SHOULDER);
  for (const end of [0, 2, 4, 6, 8]) putLimb(wing, shoulder, wingPoint(end), end === 0 ? 0.108 : 0.048, skin);
  putBody(wing, "cone", belly, [1, 0.68, -0.48], [0.08, 0.42, 0.08]).rotation.x = -0.45;
  for (const end of [2, 4, 6, 8]) {
    putBody(wing, "cone", belly, wingPoint(end), [0.066, 0.39, 0.07]).rotation.set(end === 2 ? -0.8 : 1, 0, -1.2);
    // veins from one bone to the next
    const along = (to: number, part: number) =>
      shoulder.map((from, axis) => from + ((wingPoint(to)[axis] ?? 0) - from) * part) as Point;
    for (let i = 1; i < 8; i++)
      putLimb(wing, along(end, i / 8), along(end === 2 ? 3 : end - 1, i / 8), 0.009, 0xfda96b);
  }
  const { geometry } = bake(wing);
  wing.scale.x = side;
  const corners = geometry.attributes.position as three.BufferAttribute;
  return { wing, side, corners, atRest: Float32Array.from(corners.array) };
}

export function putDragon(scene: three.Object3D, isEnemy = false) {
  const colours = isEnemy ? ENEMY : OWN;
  const { skin, fin, belly } = colours;
  const body = putGroup(scene);
  const core = putGroup(body);
  putBody(core, "round", skin, [0, 0, 0], [0.56, 0.56, 1.12]);
  putBody(core, "round", belly, [0, -0.24, -0.17], [0.45, 0.42, 0.83]);
  putBody(core, "round", skin, [0, 0.32, -0.88], [0.42, 0.59, 0.5]);
  putBody(core, "round", skin, [0, 0.63, -1.31], [0.68, 0.57, 0.63]);
  putBody(core, "round", skin, [0, 0.47, -1.78], [0.52, 0.32, 0.44]);
  putBody(core, "round", belly, [0, 0.32, -1.74], [0.45, 0.22, 0.4]);
  for (let i = 0; i < 5; i++)
    putBody(core, "cone", fin, [0, 0.65 - i * 0.048, -0.52 + i * 0.34], [0.16, 0.46, 0.22]).rotation.x = 0.5;
  for (const side of SIDES) putHead(core, colours, side);
  const wings = SIDES.map((side) => putWing(body, colours, side));
  bake(core);
  const tail = Array.from({ length: 8 }, (_, i) => {
    const part = putGroup(body, [0, 0, 0.82 + i * 0.26]);
    putBody(part, "round", skin, [0, 0, 0], [0.31 - i * 0.031, 0.29 - i * 0.029, 0.39]);
    putBody(part, "jewel", fin, [0, 0.27 - i * 0.025, 0], [0.095, i === 7 ? 0.31 : 0.18, 0.19]);
    bake(part);
    return part;
  });
  return {
    body,
    move(time: number) {
      for (const { wing, side, corners, atRest } of wings) {
        wing.rotation.z = side * (0.08 + 0.46 * sin(time * 4));
        // the outer part follows later and bends
        for (let i = 0; i < corners.count; i++) {
          const [x = 0, y = 0, z = 0] = atRest.subarray(i * 3, i * 3 + 3);
          const bend = (x / 2.75) ** 2 * (0.52 * sin(time * 4 - 1.2) - 0.21);
          corners.setY(i, y + bend + 0.11 * z * cos(time * 4));
        }
        corners.needsUpdate = true;
      }
      for (const [i, part] of tail.entries()) {
        part.position.x = 0.057 * i * sin(time * 3 - i * 0.4);
        part.position.y = 0.041 * i * cos(time * 3 - i * 0.35);
      }
    },
  };
}

interface Outfit {
  cloth: number;
  hair: number;
  metal: number;
  face: number;
  scarf: number;
}
const GOLD = 0xfdb555;
const SILVER = 0xc4e3ff;
const OUTFITS: Outfit[] = [
  { cloth: 0x9f2023, hair: 0x26171d, metal: GOLD, face: 0xa46845, scarf: 0x1e7157 },
  { cloth: 0x432f23, hair: 0x8c4a34, metal: GOLD, face: 0xc3896b, scarf: GOLD },
  { cloth: 0x363476, hair: 0xd9dded, metal: SILVER, face: 0xe0a584, scarf: SILVER },
];
/** Lina, Bruno and Astra on the back of the dragon. */
export function putRiders(body: three.Object3D) {
  return OUTFITS.map(({ cloth, hair, metal, face, scarf }, index) => {
    const isBruno = index === 1;
    const seat = putGroup(body, [0, 0.47, -0.13]);
    const kit = putGroup(seat);
    putBody(kit, "rock", 0x4e2221, [0, 0.025, 0.05], [0.45, 0.15, 0.51]);
    putBody(kit, "round", cloth, [0, 0.36, 0], [isBruno ? 0.255 : 0.21, 0.34, 0.17]);
    putBody(kit, "round", face, [0, 0.76, -0.12], [0.185, 0.222, 0.172]);
    putBody(kit, "round", hair, [0, 0.84, -0.07], [0.205, 0.19, 0.179]);
    putBody(kit, "drum", metal, [0, 0.89, -0.076], [0.21, 0.045, 0.19]);
    putBody(kit, "drum", 0x593322, [0, 0.19, 0.01], [0.23, 0.095, 0.19]);
    putBody(kit, "drum", scarf, [0, 0.58, -0.08], [0.2, 0.09, 0.2]);
    if (isBruno) putBody(kit, "rock", hair, [0, 0.61, -0.203], [0.164, 0.219, 0.1]);
    for (const side of SIDES) {
      putBody(kit, "rock", metal, [0.205 * side, 0.5, -0.046], [0.14, 0.096, 0.178]);
      putLimb(kit, [0.2 * side, 0.51, -0.045], [0.28 * side, 0.3, -0.33], 0.078, cloth);
      putLimb(kit, [0.28 * side, 0.3, -0.33], [0.23 * side, 0.32, -0.52], 0.06, metal);
      putLimb(kit, [0.12 * side, 0.18, 0.08], [0.45 * side, -0.05, -0.21], 0.104, 0x462739);
      putLimb(kit, [0.45 * side, -0.05, -0.21], [0.55 * side, -0.31, 0.015], 0.077, 0x291e29);
      putLimb(kit, [0.23 * side, 0.32, -0.52], [0.48 * side, 0.01, -1.33], 0.016, 0x653322);
      if (index === 0 || (isBruno && side === 1))
        putBody(kit, "round", 0x276875, [side * 0.092, 0.823, -0.246], [0.073, 0.056, 0.036]);
      if (index === 2) putBody(kit, "cone", metal, [0.133 * side, 0.995, -0.147], [0.046, 0.26, 0.043]);
      for (let i = 0; i < 6 && !isBruno; i++)
        putBody(kit, "rock", hair, [side * 0.147, 0.79 - i * 0.055, 0.05 + i * 0.054], [0.053, 0.093, 0.084]);
    }
    bake(kit);
    const cape = putGroup(seat, [0, 0.54, 0.06]);
    for (let i = 0; i < 7; i++) {
      const colour = i === 0 || i === 6 ? metal : cloth;
      const strip = putBody(cape, "cube", colour, [(i - 3) * 0.056, -0.07, (i % 2) * 0.04 + 0.4], [0.066, 0.022, 0.82]);
      strip.rotation.x = 0.17;
    }
    bake(cape);
    return { seat, cape };
  });
}
