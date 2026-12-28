import * as three from "three";
import { ball, block, cone, drum, group, LOOKS, merge, putSkin, putTube, rock, type Size } from "./sculpture";

const { PI, sin } = Math;
const SIDES = [-1, 1];
const { scales, gold, horn, iron, wing } = LOOKS;
/** Tide, forest, ash and ice. */
const HIDES = [0xffffff, 0x61ff83, 0xff6844, 0x9efaff];
const WINGS = [0xffce9a, 0xa6f572, 0xff5b25, 0x90dcff];

function putHead(neck: three.Object3D) {
  const head = group(neck, 0, 0.85, -1.36);
  ball(head, scales, [0, 0.02, -0.12], [0.6, 0.47, 0.75]);
  ball(head, scales, [0, -0.09, -0.81], [0.43, 0.28, 0.73]);
  for (const sign of SIDES) {
    const side = group(head);
    side.scale.x = sign;
    putTube(
      side,
      [
        [0.34, 0.26, 0.03, 0.21],
        [0.55, 0.47, 0.35, 0.17],
        [0.78, 0.65, 0.8, 0.102],
        [0.83, 0.98, 1.25, 0.004],
      ],
      horn,
      12,
    );
    for (let i = 0; i < 4; i++)
      putTube(
        side,
        [
          [0.43, 0.21 - i * 0.13, 0.025, 0.123],
          [0.61, 0.28 - i * 0.16, 0.31, 0.082],
          [0.84, 0.39 - i * 0.21, 0.87 - i * 0.06, 0.002],
        ],
        i % 2 ? gold : scales,
      );
    ball(side, 0x0d1017, [0.448, 0.094, -0.508], [0.17, 0.143, 0.19]);
    ball(side, new three.MeshBasicMaterial({ color: 0xffbf36 }), [0.495, 0.102, -0.57], [0.134, 0.106, 0.14]);
    ball(side, 0x0b0909, [0.56, 0.1, -0.67], [0.035, 0.101, 0.041]);
    ball(side, scales, [0.44, 0.244, -0.5], [0.205, 0.117, 0.37]).rotation.x = -0.31;
    ball(side, 0x150a0b, [0.243, 0.074, -1.275], [0.083, 0.077, 0.165]);
    for (let i = 0; i < 7; i++) {
      const tooth: Size = [0.051, i % 3 ? 0.143 : 0.224, 0.06];
      cone(side, horn, [0.39 - 0.004 * i * i, -0.341, -0.53 - i * 0.132], tooth).rotation.z = PI;
    }
  }
  merge(head);
  // after the merging: the jaw opens by itself
  const jaw = group(head, 0, -0.24, -0.28);
  ball(jaw, 0x462127, [0, -0.08, -0.57], [0.405, 0.096, 0.67]);
  ball(jaw, scales, [0, -0.19, -0.54], [0.41, 0.16, 0.72]);
  return { head, jaw };
}
function putLeg(body: three.Object3D, side: number, z: number) {
  const leg = group(body, 0.53 * side, -0.22, z);
  ball(leg, scales, [0, -0.19, 0], [0.32, 0.57, 0.45]);
  putTube(
    leg,
    [
      [0, -0.27, 0, 0.26],
      [0.13 * side, -0.64, 0.18, 0.2],
      [0.17 * side, -1.21, -0.12, 0.14],
    ],
    scales,
  );
  ball(leg, scales, [0.17 * side, -1.22, -0.23], [0.235, 0.127, 0.35]);
  for (const toe of [-1, 0, 1])
    putTube(
      leg,
      [
        [0.17 * side + toe * 0.112, -1.22, -0.36, 0.08],
        [0.17 * side + toe * 0.16, -1.24, -0.55, 0.065],
        [0.17 * side + toe * 0.17, -1.36, -0.68, 0.002],
      ],
      horn,
      6,
    );
  merge(leg);
  return leg;
}
/** Where the fingers of a wing end, from the elbow. */
const FINGERS: [number, number, number][] = [
  [3.69, 0.36, -1.12],
  [3.21, 0.27, 0.54],
  [2.68, 0.14, 1.91],
  [1.49, -0.15, 2.97],
  [-0.12, -0.5, 3.14],
  [-1.32, -0.78, 2.2],
];
function putWing(body: three.Object3D, side: number) {
  const root = group(body, side * 0.5, 0.31, -0.55);
  root.scale.x = side;
  putTube(
    root,
    [
      [0, 0, 0.09, 0.24],
      [0.84, 0.23, 0.14, 0.18],
      [1.67, 0.67, -0.39, 0.12],
    ],
    scales,
  );
  putSkin(root, [0, 0, 0], [1.67, 0.67, -0.39], [0.4, -0.11, 1.86]);
  const elbow = group(root, 1.67, 0.67, -0.39);
  for (const [i, finger] of FINGERS.entries()) {
    const [x, y, z] = finger;
    const isFirst = i === 0;
    putTube(
      elbow,
      [
        [0, 0, 0, isFirst ? 0.13 : 0.077],
        [x * 0.57, y * 0.5 + 0.1, z * 0.55, 0.06],
        [x, y, z, 0.009],
      ],
      isFirst ? scales : horn,
      7,
    );
    const before = FINGERS[i - 1];
    if (before) putSkin(elbow, [0, 0, 0], before, finger);
  }
  putTube(
    elbow,
    [
      [0, 0, 0, 0.14],
      [0.07, 0.18, -0.13, 0.07],
      [0.18, 0.53, -0.21, 0.003],
    ],
    horn,
  );
  return { root, elbow, side };
}

export function putDragon(scene: three.Object3D) {
  const body = group(scene);
  const chest = group(body);
  ball(chest, scales, [0, 0, 0], [0.81, 0.83, 1.75]);
  ball(chest, 0x927552, [0, -0.25, -0.13], [0.65, 0.65, 1.5]);
  for (let i = 0; i < 9; i++)
    cone(
      chest,
      i % 2 ? horn : gold,
      [0, 0.77 - i * 0.008, -0.88 + i * 0.27],
      [0.13, 0.68 - i * 0.033, 0.19],
    ).rotation.x = 0.61;
  ball(chest, 0x5a2816, [0, 0.75, 0.02], [0.62, 0.23, 0.64]);
  for (const z of [-0.39, 0.45]) ball(chest, gold, [0, 0.77, z], [0.61, 0.22, 0.115]);
  merge(chest);
  const neck = group(body, 0, 0.29, -0.95);
  putTube(
    neck,
    [
      [0, -0.2, 0.46, 0.73],
      [0, 0.06, 0, 0.66],
      [0, 0.72, -0.62, 0.45],
      [0, 0.82, -1.46, 0.41],
    ],
    scales,
    20,
  );
  for (let i = 0; i < 6; i++) cone(neck, gold, [0, 0.67 + i * 0.12, -i * 0.21], [0.12, 0.46, 0.18]).rotation.x = 0.72;
  const { head, jaw } = putHead(neck);
  const legs = SIDES.flatMap((side) => [-0.83, 1].map((z) => putLeg(body, side, z)));
  const wings = SIDES.map((side) => putWing(body, side));
  const tail: three.Group[] = [];
  for (let i = 0; i < 11; i++) {
    const joint = group(tail.at(-1) ?? body, 0, i ? 0 : -0.01, i ? 0.4 : 1.02);
    const radius = 0.55 - i * 0.047;
    ball(joint, scales, [0, 0, 0], [radius, radius, 0.53 - i * 0.019]);
    cone(joint, gold, [0, radius, 0], [0.09, 0.33, 0.15]).rotation.x = 0.55;
    if (i === 10) rock(joint, horn, [0, 0, 0.52], [0.18, 0.34, 0.66]);
    tail.push(joint);
  }
  // every dragon has colours of its own
  const hide = scales.clone();
  const sail = wing.clone();
  body.traverse((child) => {
    if (!(child instanceof three.Mesh)) return;
    if (child.material === scales) child.material = hide;
    if (child.material === wing) child.material = sail;
  });
  let lift = 0;
  return {
    body,
    head,
    colour(breed: number) {
      hide.color.set(HIDES[breed] ?? 0xffffff);
      sail.color.set(WINGS[breed] ?? 0xffffff);
    },
    move(time: number, isFlying: boolean, turn: number, isBreathingFire: boolean) {
      lift += (Number(isFlying) - lift) * 0.15;
      neck.rotation.y = turn * 0.35 + 0.06 * sin(time);
      neck.rotation.x = 0.07 * sin(time * 2) - lift * 0.17;
      jaw.rotation.x = isBreathingFire ? -0.57 : -0.075 - 0.045 * sin(time * 3);
      for (const { root, elbow, side } of wings) {
        root.rotation.z = side * (lift * (0.07 + 0.51 * sin(time * 4.8)) + (1 - lift) * 0.49);
        elbow.rotation.y = -(1 - lift) * 0.93;
        elbow.rotation.z = lift * 0.34 * sin(time * 4.8 - 1) - (1 - lift) * 0.79;
      }
      for (const [i, leg] of legs.entries()) leg.rotation.x = -lift * (i % 2 ? 1.19 : 0.78);
      for (const [i, part] of tail.entries()) {
        part.rotation.y = 0.094 * sin(time * 2.6 - i * 0.48) + turn * 0.11;
        part.rotation.x = 0.03 * sin(time * 3 - i * 0.42) + (i === 0 ? 0.2 : 0);
      }
    },
  };
}

/** The rider, raiders, and the people at the castle. */
export const COAT = { rider: 0x146475, raider: 0x8c1821, violet: 0x613987, green: 0x246542 };
export function putKnight(parent: three.Object3D, coat: number = COAT.rider) {
  const body = group(parent);
  ball(body, iron, [0, 1.24, 0], [0.37, 0.49, 0.24]);
  ball(body, 0x95543c, [0, 1.89, -0.02], [0.211, 0.258, 0.2]);
  ball(body, iron, [0, 1.98, 0.025], [0.25, 0.247, 0.239]);
  block(body, gold, [0, 1.965, -0.203], [0.38, 0.06, 0.08]);
  block(body, gold, [0, 1.89, -0.226], [0.043, 0.17, 0.06]);
  cone(body, coat, [0, 2.23, 0.04], [0.092, 0.28, 0.092]);
  drum(body, 0x512f22, [0, 1.01, 0], [0.32, 0.11, 0.28]);
  const [left, right] = SIDES.map((side) => {
    const arm = group(body, side * 0.368, 1.48, 0);
    ball(arm, gold, [0, 0, 0], [0.207, 0.155, 0.212]);
    drum(arm, iron, [0, -0.311, 0], [0.117, 0.591, 0.13]);
    ball(arm, 0x552e20, [0, -0.64, -0.04], 0.121);
    return arm;
  }) as [three.Group, three.Group];
  const legs = SIDES.map((side) => {
    const leg = group(body, side * 0.181, 0.941, 0);
    drum(leg, coat, [0, -0.231, 0], [0.15, 0.46, 0.15]);
    drum(leg, iron, [0, -0.65, 0], [0.129, 0.42, 0.131]);
    block(leg, 0x33202a, [0, -0.858, -0.068], [0.246, 0.14, 0.36]);
    return leg;
  });
  const sword = group(right, 0, -0.58, -0.09);
  block(sword, gold, [0, 0, -0.18], [0.5, 0.081, 0.11]);
  block(sword, 0xe4faff, [0, 0, -0.85], [0.115, 0.056, 1.36]);
  cone(sword, 0xfff8cc, [0, 0, -1.605], [0.067, 0.22, 0.065]).rotation.x = -PI / 2;
  drum(left, coat, [-0.132, -0.375, -0.097], [0.36, 0.082, 0.36]).rotation.z = PI / 2;
  const cape = group(body, 0, 1.535, 0.19);
  block(cape, coat, [0, -0.568, 0], [0.59, 1.16, 0.068]);
  block(cape, gold, [0, -1.1, 0.033], [0.591, 0.044, 0.02]);
  return {
    body,
    /** `walk` and `swing` go from 0 to 1. */
    move(time: number, walk: number, swing: number, isMounted: boolean) {
      for (const [i, leg] of legs.entries()) {
        leg.rotation.x = isMounted ? 0.95 : walk * sin(time * 10 + i * PI) * 0.69;
        leg.rotation.z = isMounted ? (i ? 1 : -1) * 0.63 : 0;
      }
      left.rotation.x = isMounted ? 0.9 : walk * sin(time * 10) * 0.5;
      right.rotation.x = 0.34 + swing * 1.48;
      right.rotation.y = swing * 1.24 - 0.59;
      cape.rotation.x = -0.22 - 0.34 * walk - 0.1 * sin(time * 5);
      sword.visible = !isMounted;
    },
  };
}
export type Knight = ReturnType<typeof putKnight>;
