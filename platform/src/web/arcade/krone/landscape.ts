import * as three from "three";
import { GLOW, putCastle, putFlag, ROCK_FACE, WOOD } from "./buildings";
import { block, cone, drum, group, LOOKS, merge, put, rock } from "./sculpture";
import { CASTLE, GATES, ground, LOTS, PROVINCES } from "./terrain";

const { PI, sin, cos, abs, hypot } = Math;
const SIDES = [-1, 1];
const { stone, bark, grass } = LOOKS;
const NORTH = -115;
const EAST = 113;

/** The valley always looks the same: the trees stand where this row of numbers puts them. */
let seed = 977;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2 ** 32;
}

function putGround(scene: three.Object3D) {
  const shape = new three.PlaneGeometry(558, 558, 248, 248).rotateX(-PI / 2);
  const corners = shape.attributes.position as three.BufferAttribute;
  const colours: number[] = [];
  for (let i = 0; i < corners.count; i++) {
    const [x, z] = [corners.getX(i), corners.getZ(i)];
    const height = ground(x, z);
    corners.setY(i, height);
    const isRoad = abs(z) < 2.4 && abs(x) > 35 && abs(x) < 158;
    const isPath = Math.min(abs(x), abs(z - 9), abs(z + 20)) < 2.8 && hypot(x, z) < 47;
    const land = z < NORTH ? 0xe9f4ff : x > EAST ? 0xc59274 : 0xb3c996;
    const colour = new three.Color(isRoad || isPath ? 0xeec8a3 : height < 1.4 ? 0xeac999 : land);
    colour.multiplyScalar(0.72 + 0.25 * sin(x * 0.31 + z * 0.17) + 0.13 * random());
    colours.push(...colour.toArray());
  }
  shape.setAttribute("color", new three.Float32BufferAttribute(colours, 3));
  shape.computeVertexNormals();
  const look = grass.clone();
  look.vertexColors = true;
  put(scene, new three.Mesh(shape, look)).receiveShadow = true;
}
function putRoads(land: three.Object3D) {
  for (const z of [9, -20]) block(land, 0xbb9966, [0, 2.059, z], [82, 0.1, 3.5]);
  block(land, 0xc5a371, [0, 2.054, 14], [4, 0.108, 40]);
  for (const road of [9, -20])
    for (const side of SIDES)
      for (let x = -40; x <= 40; x++) {
        const z = road + side * 1.82;
        block(land, x % 3 ? 0x92785a : 0xb89a7a, [x, 2.13, z], [0.96, 0.18, 0.34]);
        if (abs(x) % 17 !== 6) continue;
        drum(land, WOOD, [x, 3.15, z], [0.085, 2.3, 0.11]);
        block(land, GLOW, [x, 4.46, z], [0.34, 0.53, 0.34]);
        cone(land, 0x2d3c4d, [x, 4.89, z], 0.43);
      }
}
const RED_LEAVES = [0x882c12, 0xd86a21, 0xf1a23a];
const GREEN_LEAVES = [0x143726, 0x326b37, 0x719339];
const NEEDLES = [0x183c2e, 0x275841, 0x3b612d, 0x8b581b];
function putForest(land: three.Object3D) {
  for (let i = 0; i < 1150; i++) {
    const angle = random() * 2 * PI;
    const radius = 44 + random() ** 1.5 * 191;
    const [x, z] = [radius * sin(angle), radius * cos(angle)];
    const y = ground(x, z);
    const isInTown = PROVINCES.some(([a, b]) => hypot(x - a, z - b) < 26);
    if (isInTown || y < 0.9 || abs(x) < 4 || abs(z) < 4) continue;
    const size = 0.45 + random() * 0.93;
    if (i % 5 === 0) {
      rock(land, stone, [x, y, z], [2.9 * size, 4.7 * size, 3.1 * size]).rotation.z = random();
      continue;
    }
    drum(land, WOOD, [x, y + size * 1.73, z], [0.18, 3.6 * size, 0.18]);
    if (i % 3 === 1 && z > NORTH) {
      const leaves = x > 110 ? RED_LEAVES : GREEN_LEAVES;
      for (let branch = 0; branch < 6; branch++) {
        const turn = branch * 2.4;
        const [dx, dz] = [size * 1.35 * sin(turn), size * 1.35 * cos(turn)];
        rock(
          land,
          leaves[branch % 3] ?? 0,
          [x + dx, y + size * (3.26 + branch * 0.39), z + dz],
          [1.85 * size, 1.6 * size, 1.69 * size],
        ).rotation.y = turn;
      }
      continue;
    }
    const needles = z < NORTH ? 0xc7e1e5 : x > EAST ? 0x974929 : (NEEDLES[i % 4] ?? 0);
    for (let crown = 0; crown < 3; crown++) {
      const width = (1.65 - crown * 0.31) * size;
      cone(land, needles, [x, y + (2.41 + 1.32 * crown) * size, z], [width, 3.95 * size, width]).rotation.z =
        0.16 * sin(i * crown);
    }
  }
}
function putMeadow(land: three.Object3D) {
  for (let i = 0; i < 820; i++) {
    const [x, z] = [(random() - 0.5) * 82, (random() - 0.5) * 82];
    if (abs(x) < 3.8 || abs(z - 9) < 2.6 || abs(z + 20) < 2.6) continue;
    cone(land, 0x557533, [x, 2.16, z], [0.095, 0.32 + random() * 0.51, 0.086]).rotation.z = random() - 0.5;
    if (i % 4 === 0) rock(land, i % 8 ? 0xffbd48 : 0xebeecc, [x, 2.35, z], 0.129);
  }
}
function putMountains(land: three.Object3D) {
  const ridge = new three.PlaneGeometry(1, 1, 156, 8);
  const corners = ridge.attributes.position as three.BufferAttribute;
  for (let i = 0; i < corners.count; i++) {
    const angle = (corners.getX(i) + 0.5) * 2 * PI;
    const up = corners.getY(i) + 0.5;
    const radius = 263 + up * 29 + 4 * cos(angle * 11) + random() * 5;
    const height = Math.min(22, up * (17 + 5 * sin(13 * angle) + 7 * cos(7 * angle) + random() * 10));
    // open where the roads lead out
    const share = Math.min(1, abs(sin(angle * 2)) * 4);
    corners.setXYZ(i, sin(angle) * radius, height * share - 8, cos(angle) * radius);
  }
  ridge.computeVertexNormals();
  put(land, new three.Mesh(ridge, ROCK_FACE));
}
function putGates(land: three.Object3D) {
  const [, , north, south] = GATES;
  for (const gate of GATES) {
    const [x, z] = gate;
    const post = group(land, x, ground(x, z), z);
    for (const side of SIDES) {
      drum(post, stone, [side * 3, 3.4, 0], [0.81, 6.8, 0.81]);
      putFlag(post, [side * 3, 6.8, 0], 0x822121);
    }
    if (x !== 0) post.rotation.y = PI / 2;
    if (gate === north)
      for (const side of SIDES) {
        drum(post, stone, [4 * side, 0.92, 0], [0.92, 1.83, 0.92]);
        cone(post, GLOW, [4 * side, 2.86, 0], [0.83, 2.47, 0.83]);
      }
    if (x > 0)
      for (let i = 0; i < 20; i++) {
        const at = [6 + 2 * sin(i * 16), 0.54 + 0.9 * cos(i * 23), 4 * sin(i * 10)] as const;
        rock(post, i % 3 === 0 ? GLOW : stone, at, [1.14, 1.73, 1.1]);
      }
    if (x < 0)
      for (let i = 0; i < 5; i++) drum(post, bark, [-4.84, 0.52 + i * 0.51, 1], [0.38, 4.87, 0.38]).rotation.x = PI / 2;
    if (gate === south) {
      drum(post, stone, [-5, 0.46, 0], [2.1, 1.1, 2.1]);
      drum(post, 0x3ce1ef, [-5, 1, 0], [1.85, 0.2, 1.85]);
    }
    block(post, stone, [0, 6.6, 0], [8, 1.1, 1.8]);
    rock(post, GLOW, [0, 6.58, 0.92], 0.62);
  }
}
function putBridges(land: three.Object3D) {
  for (const river of SIDES) {
    const bridge = group(land, 89 * river, 2, 0);
    for (let i = -15; i <= 15; i++) {
      block(bridge, i % 2 ? 0x975329 : 0xb67941, [i, 0.05, 0], [0.97, 0.19, 7.8]);
      if (i % 3) continue;
      for (const side of SIDES) {
        drum(bridge, bark, [i, -1, 3.7 * side], [0.24, 4.8, 0.22]);
        if (i % 6 === 0) rock(bridge, GLOW, [i, 1.58, 3.7 * side], 0.26);
      }
    }
    for (const side of SIDES) block(bridge, WOOD, [0, 0.96, 3.7 * side], [31, 0.18, 0.2]);
  }
}
/** Everything in the valley that never changes. Gives back the castle, which is hidden when it is in the way. */
export function putLandscape(scene: three.Object3D) {
  const land = group(scene);
  putGround(scene);
  putRoads(land);
  putForest(land);
  putMeadow(land);
  putMountains(land);
  putGates(land);
  putBridges(land);
  const castle = group(scene, CASTLE.x, 2, CASTLE.z);
  putCastle(castle);
  for (const [x, z] of LOTS) {
    block(land, 0x86704b, [x, 2.09, z], [7.5, 0.15, 7.5]);
    putFlag(land, [x - 3, 2, z - 3], 0x165772);
  }
  merge(land);
  merge(castle);
  return castle;
}
