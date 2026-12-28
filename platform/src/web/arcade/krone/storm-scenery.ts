import * as three from "three";
import { putDragon, putKnight } from "./creatures";
import type { Duel } from "./duel";
import { DRAGON } from "./realm";
import { cone, group, loadPicture, merge, put, rock } from "./sculpture";

const { PI, sin, cos, min } = Math;
const SIDES = [-1, 1];
const RAIN = 420;
const BOLTS = 6;
const BOLT_PARTS = 30;
const MOTES = 80;
/** Two ends with three numbers each. */
const LINE = 6;
const VOLTAR = DRAGON.ice;

const ICE = new three.MeshBasicMaterial({ color: 0x90ffff });
const AMBER = new three.MeshBasicMaterial({ color: 0xf7b549 });
const lightWave = (options: three.MeshBasicMaterialParameters) =>
  new three.MeshBasicMaterial({
    transparent: true,
    blending: three.AdditiveBlending,
    depthWrite: false,
    ...options,
  });

function putVoltar(scene: three.Object3D) {
  const voltar = putDragon(scene);
  voltar.colour(VOLTAR);
  for (let i = -3; i <= 3; i++) {
    const size = [0.094, 0.53 + 0.72 / (1 + Math.abs(i)), 0.1] as const;
    cone(voltar.head, i % 2 ? 0xffd887 : ICE, [i * 0.17, 0.54, -0.01], size).rotation.set(0.56, 0, -i * 0.19);
  }
  for (const side of SIDES) {
    rock(voltar.head, ICE, [side * 0.396, 0.21, -0.63], [0.13, 0.084, 0.16]);
    for (let i = 0; i < 5; i++)
      cone(voltar.body, 0xc8e8f1, [side * (0.6 + i * 0.2), 0.56, 0.12], [0.14, 1.35 - i * 0.12, 0.11]).rotation.z =
        -side * (0.3 + i * 0.18);
  }
  return voltar;
}
function putCliffs(scene: three.Object3D) {
  return Array.from({ length: 22 }, (_, i) => {
    const cliff = group(scene, (i % 2 ? 1 : -1) * (13 + (i % 5) * 4), -18, 0);
    for (let j = 0; j < 7; j++) {
      const height = 4 + 10 * (0.5 + 0.5 * sin(7 * i + j * 32));
      const [x, z] = [cos(j) * 3, sin(j) * 2];
      rock(cliff, 0x233546, [x, 0, z], [3, height, 3]).rotation.z = 0.21 * cos(i);
      rock(cliff, j % 3 ? 0x6b8791 : AMBER, [x, height * 0.8, z], [0.6, 1.6, 0.7]);
    }
    merge(cliff);
    return cliff;
  });
}
function putLines(scene: three.Object3D, count: number, color: number, opacity: number) {
  const ends = new three.BufferAttribute(new Float32Array(count * LINE), 3);
  const shape = new three.BufferGeometry().setAttribute("position", ends);
  const look = new three.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
  const lines = put(scene, new three.LineSegments(shape, look));
  lines.frustumCulled = false;
  return { lines, ends };
}

/** The duel has a sky of its own, so that nothing of the valley is drawn behind it. */
export class StormScenery {
  readonly #isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  readonly #scene = new three.Scene();
  readonly #camera = new three.PerspectiveCamera(50, 1, 0.2, 160);
  readonly #sky = loadPicture("/arcade/krone/tempest.webp");
  readonly #dragon = putDragon(this.#scene);
  readonly #voltar = putVoltar(this.#scene);
  readonly #rider = putKnight(this.#scene);
  readonly #magic = put(this.#scene, new three.PointLight(0x28e8ff, 0, 24));
  readonly #breath = put(this.#scene, new three.PointLight(0xff6300, 0, 15));
  readonly #cliffs = putCliffs(this.#scene);
  readonly #rain = putLines(this.#scene, RAIN, 0xcafaff, 0.38);
  readonly #bolts = putLines(this.#scene, BOLTS * BOLT_PARTS, 0x8dffff, 0.96);
  readonly #halo = put(
    this.#scene,
    new three.Mesh(new three.SphereGeometry(1, 24, 16), lightWave({ color: 0x52fff1, wireframe: true, opacity: 0.19 })),
  );
  readonly #plume = put(
    this.#scene,
    new three.Mesh(
      new three.ConeGeometry(1, 1, 24, 1, true),
      lightWave({ color: 0xff7210, opacity: 0.44, side: three.DoubleSide }),
    ),
  );
  readonly #motes = Array.from({ length: MOTES }, () => rock(this.#scene, ICE, [0, 0, 0], 0.17));
  /** The two mouths. */
  readonly #from = new three.Vector3();
  readonly #to = new three.Vector3();

  constructor(private readonly renderer: three.WebGLRenderer) {
    const scene = this.#scene;
    scene.background = this.#sky;
    scene.fog = new three.FogExp2(0x53758a, 0.012);
    put(scene, new three.DirectionalLight(0xffd196, 3.2), [-24, 17, 6]);
    put(scene, new three.DirectionalLight(0x40cfff, 4), [8, 11, -18]);
    scene.add(new three.HemisphereLight(0xbbeeff, 0x686089, 1.8));
  }
  draw(duel: Duel, breed: number) {
    const { clientWidth, clientHeight } = this.renderer.domElement;
    const aspect = clientWidth / clientHeight;
    const isStriking = duel.mode === "strike";
    /** How near the lightning is, from 0 to 1. */
    const charge = duel.mode === "warn" ? 1 - duel.left / duel.span : 0;
    this.#moveDragons(duel, breed, aspect, charge);
    this.#magic.position.copy(this.#from);
    this.#magic.intensity = 18 + charge ** 3 * 410 + (isStriking ? 420 : 0);
    this.#breath.position.copy(this.#to);
    this.#breath.intensity = 190 * duel.shot;
    const { age } = duel;
    for (const [i, cliff] of this.#cliffs.entries())
      cliff.position.z = ((i * 17 + age * (this.#isCalm ? 1 : 9 + duel.phase)) % 93) - 80;
    this.#moveRain(age);
    this.#moveBolts(duel, isStriking || charge > 0.63);
    this.#halo.visible = duel.heal > 0 || (isStriking && duel.chain > 0);
    this.#halo.position.copy(this.#dragon.body.position);
    this.#halo.scale.setScalar(3.4 + 0.18 * cos(age * 9));
    this.#halo.rotation.y = age;
    this.#moveFire(duel, breed);
    this.#moveMotes(duel, breed, charge);
    this.renderer.render(this.#scene, this.#camera);
  }

  #moveDragons(duel: Duel, breed: number, aspect: number, charge: number) {
    const isNarrow = aspect < 1;
    const scale = isNarrow ? 0.65 : 1;
    const { age, x, y, roll, shot, hit, phase, mode } = duel;
    const camera = this.#camera;
    camera.aspect = aspect;
    camera.fov = isNarrow ? 66 : 49;
    camera.updateProjectionMatrix();
    const sky = this.#sky;
    sky.repeat.set(min(1, aspect / 1.7), min(1, 1.7 / aspect));
    sky.offset.set((1 - sky.repeat.x) / 2, (1 - sky.repeat.y) / 2);
    const shift = 4.8 * x * scale;
    const height = (isNarrow ? 2.45 : 1.7) * y;
    const shock = !this.#isCalm && hit > 0 ? 0.16 * sin(age * 50) : 0;
    camera.position.set(0.24 * shift + shock, (isNarrow ? 4 : 3.05) + height * 0.3, isNarrow ? 13 : 12.8);
    camera.lookAt(shift * 0.25, (isNarrow ? 3.65 : 3.88) + height * 0.26, -16);

    const { body, head } = this.#dragon;
    this.#dragon.colour(breed);
    body.position.set(shift, 1.46 + height + 0.15 * sin(age * 4), 0);
    body.rotation.set(y * 0.13, -shift * 0.035, -0.92 * roll - 0.13 * x, "YXZ");
    this.#dragon.move(age, true, roll, shot > 0);
    this.#rider.body.position.copy(body.position);
    this.#rider.body.rotation.copy(body.rotation);
    this.#rider.move(age, 0, 0, true);

    const voltar = this.#voltar;
    voltar.body.scale.setScalar((2.55 + phase * 0.19) * scale);
    const away = -27 + charge * 6 - 4 * shot;
    voltar.body.position.set(4 * sin(age * 0.82) * scale, (isNarrow ? 8 : 6.38) + 0.65 * sin(age * 2), away);
    voltar.body.rotation.set(-0.14, PI - 0.19 * sin(age * 0.82), 0.13 * cos(age), "YXZ");
    voltar.move(age * 0.79, true, -0.28 * sin(age), charge > 0.58 || mode === "strike");
    voltar.head.localToWorld(this.#from.set(0, -0.12, -1.45));
    head.localToWorld(this.#to.set(0, -0.12, -1.32));
  }
  #moveRain(age: number) {
    const { lines, ends } = this.#rain;
    lines.visible = !this.#isCalm;
    for (let drop = 0; drop < RAIN; drop++) {
      const i = drop * LINE;
      const x = 24 * sin(i * 1.72);
      const y = 22 - ((i * 1.17 + age * 16) % 30);
      const z = ((i * 1.32 + age * 21) % 45) - 36;
      ends.setXYZ(drop * 2, x, y, z);
      ends.setXYZ(drop * 2 + 1, x + 0.09, y - 0.49, z + 0.62);
    }
    ends.needsUpdate = true;
  }
  #moveBolts({ mode, chain, age }: Duel, isVisible: boolean) {
    const { lines, ends } = this.#bolts;
    lines.visible = isVisible;
    if (!isVisible) return;
    const from = this.#from;
    const hit = chain ? new three.Vector3(0, 1, 1) : this.#to;
    let corner = 0;
    for (let bolt = 0; bolt < BOLTS; bolt++) {
      const idle = new three.Vector3(from.x + 5 * cos(bolt * 2), from.y + 4 * sin(bolt * 2), from.z - 4);
      let before = from;
      for (let part = 1; part <= BOLT_PARTS; part++) {
        const point = from.clone().lerp(mode === "strike" ? hit : idle, part / BOLT_PARTS);
        point.x += sin((part * PI) / BOLT_PARTS) * 0.59 * sin(7 * part + bolt * 32 + age * 23);
        point.y += 0.37 * cos(part * 31 + age * 27 + bolt);
        ends.setXYZ(corner++, before.x, before.y, before.z);
        ends.setXYZ(corner++, point.x, point.y, point.z);
        before = point;
      }
    }
    ends.needsUpdate = true;
  }
  #moveFire({ shot }: Duel, breed: number) {
    const plume = this.#plume;
    plume.visible = shot > 0;
    if (!plume.visible) return;
    const [from, to] = [this.#from, this.#to];
    plume.position.lerpVectors(to, from, 0.5);
    plume.scale.set(0.85 + shot, to.distanceTo(from), 0.85 + shot);
    plume.quaternion.setFromUnitVectors(new three.Vector3(0, 1, 0), to.clone().sub(from).normalize());
    plume.material.color.set(breed === DRAGON.ice ? 0x48ceff : 0xff7210);
    plume.material.opacity = min(0.46, shot * 1.3);
  }
  #moveMotes({ shot, age }: Duel, breed: number, charge: number) {
    const isFire = shot > 0;
    for (const [i, mote] of this.#motes.entries()) {
      mote.visible = isFire || charge > 0.24;
      if (!mote.visible) continue;
      const along = (i / MOTES + age * 2.2) % 1;
      mote.material = isFire && breed !== DRAGON.ice ? AMBER : ICE;
      if (isFire) mote.position.lerpVectors(this.#to, this.#from, along);
      else mote.position.copy(this.#from);
      const radius = isFire ? 0.27 + along * 0.64 : charge * 1.19;
      mote.position.x += radius * sin(i * 15 + age * 7);
      mote.position.y += radius * cos(i * 23 + age * 5);
      mote.position.z += radius * cos(i * 9 + age * 5);
      mote.scale.setScalar(isFire ? 0.12 + shot * 0.29 : 0.11 * charge);
    }
  }
}
