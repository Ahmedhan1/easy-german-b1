import * as three from "three";

/** What the realm is built from: simple bodies, and a few tiles of painted material. */
type Point = readonly [x: number, y: number, z: number];
export type Size = number | Point;
type Look = number | three.Material;
const { PI, sin, cos } = Math;

const pictures = new three.TextureLoader();
export function loadPicture(path: string) {
  const picture = pictures.load(path);
  picture.colorSpace = three.SRGBColorSpace;
  return picture;
}
/** The four materials are one picture, two by two: each is cut out once it is there. */
const TILE = { stone: 0, grass: 1, scales: 2, leather: 3 };
const TILE_SIZE = 512;
const waiting: ((atlas: HTMLImageElement) => void)[] = [];
pictures.load("/arcade/krone/materials.webp", ({ image }) => {
  for (const cut of waiting) cut(image);
});
function tile(index: number, across: number, up = across) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = TILE_SIZE;
  const texture = new three.CanvasTexture(canvas);
  texture.colorSpace = three.SRGBColorSpace;
  texture.wrapS = texture.wrapT = three.MirroredRepeatWrapping;
  texture.repeat.set(across, up);
  texture.anisotropy = 4;
  waiting.push((atlas) => {
    const side = atlas.width / 2;
    const [x, y] = [(index % 2) * side + 4, Math.floor(index / 2) * side + 4];
    canvas.getContext("2d")?.drawImage(atlas, x, y, side - 8, side - 8, 0, 0, TILE_SIZE, TILE_SIZE);
    texture.needsUpdate = true;
  });
  return texture;
}
export const material = (color: number, map: three.Texture | null = null, shininess = 0) =>
  new three.MeshPhongMaterial({
    color,
    map,
    shininess,
    specular: shininess ? 0x554336 : 0,
    side: three.DoubleSide,
  });
export const LOOKS = {
  scales: material(0xffffff, tile(TILE.scales, 2), 26),
  gold: material(0xf0b963, null, 32),
  horn: material(0xeac999, null, 16),
  iron: material(0x263846, null, 24),
  wing: material(0xffce9a, tile(TILE.leather, 1), 7),
  stone: material(0xe8d1b7, tile(TILE.stone, 2, 3)),
  grass: material(0xf8edbf, tile(TILE.grass, 64)),
  roof: material(0x34506a, tile(TILE.scales, 1)),
  bark: material(0x8c502c, tile(TILE.leather, 1)),
};

export function put<T extends three.Object3D>(parent: three.Object3D, child: T, [x, y, z]: Point = [0, 0, 0]): T {
  child.position.set(x, y, z);
  parent.add(child);
  return child;
}
export const group = (parent: three.Object3D, x = 0, y = 0, z = 0) => put(parent, new three.Group(), [x, y, z]);

const paints = new Map<number, three.Material>();
function lookOf(look: Look) {
  if (typeof look !== "number") return look;
  const paint = paints.get(look) ?? material(look);
  paints.set(look, paint);
  return paint;
}
function putBody(
  parent: three.Object3D,
  shape: three.BufferGeometry,
  look: Look,
  at: Point = [0, 0, 0],
  size: Size = 1,
) {
  const body = put(parent, new three.Mesh(shape, lookOf(look)), at);
  if (typeof size === "number") body.scale.setScalar(size);
  else body.scale.set(...size);
  body.castShadow = body.receiveShadow = true;
  return body;
}
const maker = (shape: three.BufferGeometry) => (parent: three.Object3D, look: Look, at: Point, size: Size) =>
  putBody(parent, shape, look, at, size);
export const block = maker(new three.BoxGeometry());
export const ball = maker(new three.SphereGeometry(1, 16, 12));
export const cone = maker(new three.ConeGeometry(1, 1, 10));
export const drum = maker(new three.CylinderGeometry(1, 1, 1, 12));
export const rock = maker(new three.IcosahedronGeometry(1, 0));

/** Draws equal bodies with one command. What moves by itself must not be in the group. */
export function merge(root: three.Object3D) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  const kinds = new Map<string, three.Mesh<three.BufferGeometry, three.Material>[]>();
  root.traverse((child) => {
    if (!(child instanceof three.Mesh) || child instanceof three.InstancedMesh) return;
    const kind = `${child.geometry.id}-${child.material.id}`;
    kinds.set(kind, [...(kinds.get(kind) ?? []), child]);
  });
  for (const bodies of kinds.values()) {
    const [first] = bodies;
    if (!first || bodies.length < 2) continue;
    const all = new three.InstancedMesh(first.geometry, first.material, bodies.length);
    for (const [i, body] of bodies.entries()) {
      all.setMatrixAt(i, inverse.clone().multiply(body.matrixWorld));
      body.removeFromParent();
    }
    all.receiveShadow = all.castShadow = true;
    root.add(all);
  }
}
/** Takes something away that `merge` has made. */
export function dispose(root: three.Object3D) {
  root.traverse((child) => child instanceof three.InstancedMesh && child.dispose());
  root.removeFromParent();
}

/** A tube along points that have a radius each. */
export function putTube(
  parent: three.Object3D,
  nodes: readonly (readonly [x: number, y: number, z: number, radius: number])[],
  look: Look,
  sides = 10,
) {
  const curve = new three.CatmullRomCurve3(nodes.map(([x, y, z]) => new three.Vector3(x, y, z)));
  const segments = nodes.length * 3;
  const { normals, binormals } = curve.computeFrenetFrames(segments, false);
  const points: number[] = [];
  const places: number[] = [];
  const triangles: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const along = (i / segments) * (nodes.length - 1);
    const node = Math.min(nodes.length - 2, Math.floor(along));
    const radius = three.MathUtils.lerp(nodes[node]?.[3] ?? 0, nodes[node + 1]?.[3] ?? 0, along - node);
    const centre = curve.getPoint(i / segments);
    for (let j = 0; j <= sides; j++) {
      const angle = (j * 2 * PI) / sides;
      const point = centre
        .clone()
        .addScaledVector(normals[i] as three.Vector3, cos(angle) * radius)
        .addScaledVector(binormals[i] as three.Vector3, sin(angle) * radius);
      points.push(...point.toArray());
      places.push(j / sides, i / segments);
      const corner = i * (sides + 1) + j;
      if (i && j)
        triangles.push(corner - 1, corner - sides - 2, corner, corner, corner - sides - 2, corner - sides - 1);
    }
  }
  const shape = new three.BufferGeometry();
  shape.setIndex(triangles);
  shape.setAttribute("position", new three.Float32BufferAttribute(points, 3));
  shape.setAttribute("uv", new three.Float32BufferAttribute(places, 2));
  shape.computeVertexNormals();
  return putBody(parent, shape, look);
}
/** The skin of a wing between two bones, which sags a little. */
export function putSkin(parent: three.Object3D, from: Point, to: Point, end: Point) {
  const shape = new three.PlaneGeometry(1, 1, 10, 8);
  const corners = shape.attributes.position as three.BufferAttribute;
  for (let i = 0; i < corners.count; i++) {
    const across = corners.getX(i) + 0.5;
    const out = corners.getY(i) + 0.5;
    const point = new three.Vector3(...to).lerp(new three.Vector3(...end), across);
    point.lerp(new three.Vector3(...from), 1 - out * (1 - 0.13 * sin(PI * across)));
    corners.setXYZ(i, point.x, point.y + 0.24 * sin(PI * out) * sin(PI * across), point.z);
  }
  shape.computeVertexNormals();
  return putBody(parent, shape, LOOKS.wing);
}
