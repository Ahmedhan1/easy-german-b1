import * as three from "three";
import { putHouse, putTower } from "./buildings";
import { ISLANDS, PIECE, pieceOf, plotPlace, quarterTurnsOf, SPIRES, shore, type Town, tradeOf } from "./isles";
import { block, cone, dispose, drum, group, LOOKS, merge, put, rock } from "./sculpture";
import type { World } from "./world";

const { PI, sin, cos, abs, hypot } = Math;
const SIDES = [-1, 1];
const { stone, bark, grass } = LOOKS;
const LAMP = new three.MeshBasicMaterial({ color: 0xffed9a });
/** The forest island, the island of ash, the one of crystal, and the one of the merchants. */
const ASH = 1;
const CRYSTAL = 2;
const ISLES = [
  { land: 0x76a44c, light: 0x0b1707, accent: 0xffb830, rocks: 0x847760, roof: 0xa23820, plaster: 0xffd9a0 },
  { land: 0x693d3a, light: 0x1c0908, accent: 0xff4817, rocks: 0x3b2930, roof: 0x452331, plaster: 0xbb7353 },
  { land: 0xc0e6f1, light: 0x162e46, accent: 0x5deaff, rocks: 0xe7faff, roof: 0x31829e, plaster: 0xd3efff },
  { land: 0xe2bb79, light: 0x231905, accent: 0x15adae, rocks: 0x847760, roof: 0x159d99, plaster: 0xfff6dc },
].map((isle) => ({ ...isle, glass: new three.MeshBasicMaterial({ color: isle.accent }) }));
type Isle = (typeof ISLES)[number];

function putLand(root: three.Object3D, isle: Isle, index: number) {
  const shape = new three.PlaneGeometry(168, 168, 94, 94).rotateX(-PI / 2);
  const corners = shape.attributes.position as three.BufferAttribute;
  const colours: number[] = [];
  for (let i = 0; i < corners.count; i++) {
    const [x, z] = [corners.getX(i), corners.getZ(i)];
    const height = shore(x, z);
    corners.setY(i, height);
    const colour = new three.Color(height < 1.4 ? 0xffce91 : isle.land);
    colour.multiplyScalar(0.82 + 0.1 * sin(x * 0.28 + z * 0.12) + 0.06 * cos(x * 11 + z * 3));
    colours.push(...colour.toArray());
  }
  shape.computeVertexNormals();
  shape.setAttribute("color", new three.Float32BufferAttribute(colours, 3));
  const map = index === CRYSTAL ? null : grass.map;
  const look = new three.MeshPhongMaterial({ vertexColors: true, map, emissive: isle.light });
  put(root, new three.Mesh(shape, look)).receiveShadow = true;
}
function putShore(details: three.Object3D, { rocks }: Isle) {
  for (let i = 0; i < 310; i++) {
    const angle = i * 2.4;
    const radius = 54 + 10 * sin(i * 31);
    const [x, z] = [cos(angle) * radius, sin(angle) * radius];
    const height = shore(x, z);
    if (height >= 0.5 && abs(x) >= 11 && abs(z) >= 8)
      rock(details, rocks, [x, height, z], [1.35, 0.83 + 0.63 * sin(i), 1.45]);
  }
  // foam
  for (let i = 0; i < 210; i++) {
    const angle = (i * 2 * PI) / 210;
    const radius = 69 + 5 * sin(5 * angle) + 3 * cos(9 * angle);
    const at = [radius * cos(angle), 0.05, radius * sin(angle)] as const;
    rock(details, 0x87cdcd, at, [0.69 + 0.54 * cos(i * 17), 0.085, 1.28]).rotation.y = -angle;
  }
}
const LEAVES = [0x416a2d, 0x61873b, 0x95ae35, 0x366042];
function putPlants(details: three.Object3D, { glass }: Isle, index: number) {
  for (let i = 0; i < 148; i++) {
    const angle = i * 2.4;
    const radius = 51 + 10 * sin(i * 31);
    const [x, z] = [radius * sin(angle), radius * cos(angle)];
    const height = shore(x, z);
    if (height < 0.4 || abs(x) < 12 || abs(z) < 8) continue;
    const plant = group(details, x, height, z);
    plant.scale.setScalar(1.4 + 0.7 * cos(i * 53));
    if (index === ASH || index === CRYSTAL) {
      const isAsh = index === ASH;
      rock(plant, isAsh ? 0x33292d : 0x8abedc, [0, 1, 0], [1.8, 2.5, 1.4]);
      const spike = i % 5 ? (isAsh ? 0x593335 : 0xb7fafa) : glass;
      cone(plant, spike, [0, 3, 0], [0.67, 5, 0.71]).rotation.z = 0.38 * cos(i);
      continue;
    }
    drum(plant, bark, [0, 1.8, 0], [0.18, 4, 0.3]);
    for (const [j, leaf] of LEAVES.entries())
      rock(plant, leaf, [cos(j * 2), 3 + j * 0.42, sin(j * 2)], [1.8, 1.5, 1.9]);
  }
}
/** What stands on the horizon behind the northern spire. */
function putSkyline(details: three.Object3D, { glass }: Isle, index: number) {
  for (const side of SIDES) {
    const hill = group(details, side * 28, 0, -53);
    if (index === ASH) {
      drum(hill, 0x422c32, [0, 10, 0], [5, 20, 17]);
      drum(hill, glass, [0, 20, 0], [5.1, 0.45, 5.1]);
      for (let i = 0; i < 7; i++) rock(hill, glass, [i - 3, 10, 8], [0.3, 12, 0.3]).rotation.x = -0.54;
    } else if (index === CRYSTAL)
      for (let i = 0; i < 11; i++) {
        const size = [2.5, 23 + 12 * cos(i * 41), 3] as const;
        cone(hill, i % 2 ? 0x48abd2 : 0xbdefff, [6 * sin(i), 9, 6 * cos(i)], size).rotation.z = sin(i) * 0.28;
      }
    else
      for (let i = -2; i <= 2; i++) {
        const height = 12 + 6 * cos(i * 2);
        drum(hill, index ? 0xfff3d6 : stone, [i * 4, height / 2, 0], [2, height, 2.5]);
        cone(hill, index ? 0x13829c : 0xb05329, [i * 4, height + 2, 0], [2.8, 5, 2.8]);
        block(hill, LAMP, [i * 4, height - 2, 2], [0.6, 1.4, 0.24]);
      }
  }
}
function putSpires(details: three.Object3D, { glass }: Isle) {
  for (const [x, z] of SPIRES) {
    const spire = group(details, x, 4, z);
    drum(spire, stone, [0, 0.19, 0], [3.7, 0.36, 4]);
    for (const side of SIDES) {
      drum(spire, stone, [side * 3, 4, 0], [0.64, 8, 0.96]);
      rock(spire, glass, [side * 3, 8.8, 0], [0.85, 1.6, 0.85]);
    }
    block(spire, 0x62513c, [0, 6.9, 0], [7, 0.54, 1.4]);
  }
}
function putIsland(root: three.Object3D, index: number) {
  const isle = ISLES[index] as Isle;
  putLand(root, isle, index);
  const details = group(root);
  putShore(details, isle);
  putPlants(details, isle, index);
  putSkyline(details, isle, index);
  putSpires(details, isle);
  merge(details);
}

const CORNERS = [-1, 1].flatMap((x) => [-1, 1].map((z) => [x, z] as const));
function putPiece(at: three.Object3D, piece: number, { accent, roof, plaster }: Isle, hasSnow: boolean) {
  if (piece !== PIECE.road) block(at, stone, [0, 0.06, 0], [7, 0.17, 7]);
  switch (piece) {
    case PIECE.house:
      putHouse(at, 0, 2, { tiles: roof, plaster });
      for (const side of SIDES) {
        block(at, bark, [1.8 * side, 1.22, 2.56], [1.32, 0.33, 0.37]);
        for (const i of [-1, 0, 1]) rock(at, accent, [1.8 * side + i * 0.46, 1.51, 2.65], 0.21);
        if (hasSnow) block(at, 0xf6fcff, [0, 5.21, side * 1.45], [6.1, 0.18, 3.77]).rotation.x = side * 0.611;
      }
      break;
    case PIECE.garden:
      block(at, 0x3f7328, [0, 0.2, 0], [6.8, 0.24, 6.8]);
      for (const [cornerX, cornerZ] of CORNERS) {
        const [x, z] = [2 * cornerX, 2 * cornerZ];
        drum(at, bark, [x, 1.3, z], [0.19, 2, 0.24]);
        rock(at, 0x599f49, [x, 3, z], [1.6, 2, 1.5]);
        for (let i = 0; i < 6; i++) {
          const fruit = i % 2 ? 0xff6826 : 0xffbb2e;
          rock(at, fruit, [x + 1.3 * cos(i), 3 + 0.41 * sin(i * 4), z + 1.3 * sin(i)], 0.25);
        }
      }
      break;
    case PIECE.mill:
      drum(at, 0xffdda4, [0, 3.4, 0], [1.7, 6.8, 2.8]);
      cone(at, 0xb5563f, [0, 8.2, 0], [2.3, 3, 2.3]);
      block(at, bark, [0, 1.2, 2.5], [1.4, 2.5, 0.4]);
      break;
    case PIECE.tower:
      putTower(at, 0, 0, 9);
      break;
    case PIECE.market:
      for (const [x, z] of CORNERS) drum(at, bark, [3 * x, 1.7, 2 * z], [0.13, 3.4, 0.13]);
      for (let i = -3; i <= 3; i++) block(at, i % 2 ? 0xffedc3 : accent, [i, 3.5, 0], [1, 0.3, 6]).rotation.x = 0.16;
      block(at, bark, [0, 0.7, 2], [6, 1.4, 1.3]);
      for (let i = -4; i <= 4; i++) rock(at, i % 2 ? 0xff622a : 0x80bc42, [i * 0.58, 1.6, 2], 0.42);
      break;
    case PIECE.fountain:
      drum(at, stone, [0, 0.5, 0], [3, 1, 3]);
      drum(at, 0x24bdd7, [0, 1, 0], [2.8, 0.17, 2.8]);
      drum(at, stone, [0, 2, 0], [0.43, 3, 0.62]);
      drum(at, 0xaee6f2, [0, 3, 0], [1.8, 0.4, 0.5]);
      rock(at, LAMP, [0, 4, 0], [0.56, 1.1, 0.56]);
      break;
    case PIECE.road:
      for (let i = -2; i <= 2; i++) block(at, i % 2 ? 0xd2bd90 : 0xc1ab85, [0, 0.09, i * 1.8], [9, 0.16, 1.77]);
      break;
    case PIECE.beacon:
      drum(at, 0xffe3ac, [0, 5.5, 0], [1.5, 11, 2.7]);
      for (let i = 0; i < 3; i++) drum(at, accent, [0, 2 + i * 3, 0], [2.55 - i * 0.3, 1.27, 2.65 - i * 0.3]);
      drum(at, stone, [0, 11, 0], [2.6, 0.54, 2.6]);
      drum(at, LAMP, [0, 12.3, 0], [1.45, 2, 1.45]);
      cone(at, 0x2f526c, [0, 14.5, 0], [2.45, 2.5, 2.45]);
  }
}
/** The sails of a mill, which turn. */
function putSails(town: three.Object3D, x: number, z: number, angle: number) {
  const shaft = group(town, x, 5.6, z);
  shaft.rotation.y = angle;
  const sails = group(shaft, 0, 0, 2.6);
  for (let i = 0; i < 4; i++) {
    const arm = group(sails);
    arm.rotation.z = (PI / 2) * i;
    block(arm, bark, [0, 2, 0], [0.18, 4, 0.26]);
    block(arm, 0xffe6ae, [0.45, 2.6, 0], [0.84, 2.8, 0.16]);
  }
  merge(sails);
  return sails;
}
function putMerchant(root: three.Object3D, { accent }: Isle) {
  const ship = group(root);
  drum(ship, bark, [0, 0.34, 0], [2, 1.9, 3.2]);
  drum(ship, bark, [0, 6, 0], [0.17, 12, 0.17]);
  for (let i = -3; i <= 3; i++)
    block(ship, i % 2 ? 0xffeac6 : accent, [i * 0.86, 6.8, cos(i * 0.46)], [0.95, 6, 0.16]).rotation.y = i * 0.18;
  cone(ship, LAMP, [0, 12, 0], [0.29, 0.88, 0.29]);
  merge(ship);
  return ship;
}

interface Shown {
  root: three.Group;
  /** What was built when the town was put up. */
  tiles?: Town["tiles"];
  town?: three.Group;
  sails: three.Object3D[];
  ship?: three.Group;
  isTrading: boolean;
}
/** The islands are built when somebody comes near, and their towns again whenever they change. */
export class IslandScenery {
  readonly #shown: Shown[] = [];
  readonly #grid: three.GridHelper;
  readonly #marker: three.Mesh;
  readonly #beam: three.Mesh;

  constructor(private readonly scene: three.Scene) {
    this.#grid = put(scene, new three.GridHelper(63, 7, 0xffda87, 0xf9db9c));
    const light = (color: number, opacity: number) =>
      new three.MeshBasicMaterial({ color, transparent: true, opacity });
    this.#marker = block(scene, light(0x3ceaff, 0.54), [0, 0, 0], [8.7, 0.1, 8.7]);
    this.#beam = drum(scene, light(0xffe179, 0.5), [0, 0, 0], [0.65, 39, 0.65]);
  }
  /** For building the eye is above the island: `eye` and `target` are moved there. */
  draw(world: World, time: number, aspect: number, eye: three.Vector3, target: three.Vector3) {
    const isDesigning = world.mode === "design";
    this.#grid.visible = this.#marker.visible = isDesigning;
    this.#beam.visible = false;
    for (const [i, [x, z]] of ISLANDS.entries()) {
      const isInView = isDesigning ? world.island === i : hypot(x - world.x, world.z - z) < 195;
      const shown = isInView ? this.#show(i, x, z) : this.#shown[i];
      if (shown) shown.root.visible = isInView;
      if (!isInView || !shown) continue;
      this.#update(shown, i, world.towns[i]?.tiles ?? [], time);
      const { run } = world;
      if (!isDesigning && run?.island === i) {
        const [dx = 0, dz = 0] = SPIRES[run.next] ?? [];
        this.#beam.position.set(x + dx, 24, z + dz);
        this.#beam.visible = run.isHintShown;
      }
      if (!isDesigning) continue;
      this.#grid.position.set(x, 4.36, z);
      const [dx, dz] = plotPlace(world.tile);
      this.#marker.position.set(x + dx, 4.46, z + dz);
      const height = aspect < 1 ? Math.max(80, 49 / aspect) : aspect > 1.8 ? 88 : 97;
      eye.set(x, height, z + height * 0.39);
      target.set(x, 4, z + (aspect < 1 ? 9 : 6));
    }
  }
  #show(i: number, x: number, z: number): Shown {
    const known = this.#shown[i];
    if (known) return known;
    const root = group(this.scene, x, 0, z);
    putIsland(root, i);
    const shown: Shown = { root, sails: [], isTrading: false };
    this.#shown[i] = shown;
    return shown;
  }
  #update(shown: Shown, i: number, tiles: Town["tiles"], time: number) {
    const isle = ISLES[i] as Isle;
    if (shown.tiles !== tiles) {
      shown.tiles = tiles;
      shown.isTrading = tradeOf(tiles).isOpen;
      if (shown.town) dispose(shown.town);
      const town = group(shown.root, 0, 4, 0);
      const fixed = group(town);
      shown.town = town;
      shown.sails = [];
      for (const [plot, tile] of tiles.entries()) {
        if (!tile) continue;
        const [x, z] = plotPlace(plot);
        const angle = (quarterTurnsOf(tile) * PI) / 2;
        const at = group(fixed, x, 0, z);
        at.rotation.y = angle;
        putPiece(at, pieceOf(tile), isle, i === CRYSTAL);
        if (pieceOf(tile) === PIECE.mill) shown.sails.push(putSails(town, x, z, angle));
      }
      merge(fixed);
    }
    for (const sails of shown.sails) sails.rotation.z = time * 0.85;
    if (shown.isTrading) shown.ship ??= putMerchant(shown.root, isle);
    if (!shown.ship) return;
    const angle = time * 0.084 + i;
    shown.ship.visible = shown.isTrading;
    shown.ship.position.set(79 * cos(angle), 0.35 * sin(time * 2), 79 * sin(angle));
    shown.ship.rotation.set(0, -angle, 0.07 * sin(time * 1.56));
  }
}
