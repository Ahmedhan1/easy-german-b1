import * as three from "three";

/** What the 3D games are built from: simple bodies with a colour, put together by code. No model is loaded. */
const BODIES = {
  rock: new three.DodecahedronGeometry(),
  jewel: new three.OctahedronGeometry(),
  cube: new three.BoxGeometry(),
  cone: new three.ConeGeometry(1, 1, 7),
  drum: new three.CylinderGeometry(1, 1, 1, 10),
  round: new three.IcosahedronGeometry(1, 3),
};
type Point = readonly [x: number, y: number, z: number];

const paints = new Map<number, three.MeshStandardMaterial>();
function paint(colour: number) {
  const existing = paints.get(colour);
  if (existing) return existing;
  const material = new three.MeshStandardMaterial({ color: colour, flatShading: true, roughness: 0.76 });
  paints.set(colour, material);
  return material;
}

export function put<T extends three.Object3D>(parent: three.Object3D, child: T, [x, y, z]: Point = [0, 0, 0]): T {
  child.position.set(x, y, z);
  parent.add(child);
  return child;
}
export const putGroup = (parent: three.Object3D, at?: Point) => put(parent, new three.Group(), at);

/** One size for all sides, or one for each of them. */
export function putBody(
  parent: three.Object3D,
  body: keyof typeof BODIES | three.BufferGeometry,
  look: number | three.Material,
  at: Point,
  size: number | Point = 1,
) {
  const shape = typeof body === "string" ? BODIES[body] : body;
  const mesh = put(parent, new three.Mesh(shape, typeof look === "number" ? paint(look) : look), at);
  if (typeof size === "number") mesh.scale.setScalar(size);
  else mesh.scale.set(...size);
  return mesh;
}
const UP = new three.Vector3(0, 1, 0);
/** A rod from one place to another. */
export function putLimb(parent: three.Object3D, from: Point, to: Point, radius: number, colour: number) {
  const start = new three.Vector3(...from);
  const end = new three.Vector3(...to);
  const { x, y, z } = start.clone().lerp(end, 0.5);
  const rod = putBody(parent, "drum", colour, [x, y, z], [radius, start.distanceTo(end), radius]);
  rod.quaternion.setFromUnitVectors(UP, end.sub(start).normalize());
}

const baked = new three.MeshLambertMaterial({ vertexColors: true, side: three.DoubleSide });
/** Makes one body out of everything in a group: hundreds of small ones would each cost a drawing command. */
export function bake(group: three.Object3D) {
  const places: number[] = [];
  const colours: number[] = [];
  const point = new three.Vector3();
  for (const child of group.children as three.Mesh<three.BufferGeometry, three.MeshStandardMaterial>[]) {
    child.updateMatrix();
    const { index, attributes } = child.geometry;
    const corners = attributes.position as three.BufferAttribute;
    const colour = child.material.color.toArray();
    for (let i = 0; i < (index ?? corners).count; i++) {
      point.fromBufferAttribute(corners, index ? index.getX(i) : i).applyMatrix4(child.matrix);
      places.push(point.x, point.y, point.z);
      colours.push(...colour);
    }
  }
  const geometry = new three.BufferGeometry();
  geometry.setAttribute("position", new three.Float32BufferAttribute(places, 3));
  geometry.setAttribute("color", new three.Float32BufferAttribute(colours, 3));
  geometry.computeVertexNormals();
  group.clear();
  return putBody(group, geometry, baked, [0, 0, 0]);
}
