import * as three from "three";
import { bake, put, putBody, putGroup } from "../sculpting";
import { putDragon, putRiders } from "./dragon";
import type { Thing } from "./flight";

const { sin, cos, PI } = Math;
const GOLD = 0xffd545;

/** What there is to see at a moment. */
export interface Sight {
  isMenu: boolean;
  isFight: boolean;
  /** −1 nobody sits on the dragon. */
  rider: number;
  x: number;
  y: number;
  bank: number;
  pitch: number;
  distance: number;
  things: Thing[];
  shield: number;
  beam: number;
  /** The seconds since the other dragon began to fall. */
  fall: number;
}
/** Where on the screen, in pixels from the left and in percent from the top, the name of a gate belongs. */
export type PlaceGate = (index: number, left: number, top: number) => void;

function island(kind: number) {
  const land = new three.Group();
  putBody(land, "rock", 0x514763, [0, -2.2, 0], [4, 3.7, 3.6]);
  putBody(land, "rock", 0x389676, [0, 0.06, 0], [4.2, 1.27, 3.7]);
  for (let i = 0; i < 9; i++) {
    const [x, z] = [sin(i * 2.4) * 2.8, cos(i * 2.4) * 2.45];
    putBody(land, "rock", i % 2 ? 0x75617b : 0x43445e, [x, -2, z], [1, 1 + (i % 4), 1.1]);
    if (i % 3 === 1) continue;
    putBody(land, "cone", i % 2 ? 0x136359 : 0x1c5060, [x, 1.6, z], [0.8, 2.7 + (i % 3), 0.8]);
    putBody(land, "cone", 0x61b782, [x, 2.35, z], [0.6, 2, 0.6]);
  }
  if (kind !== 1) putWaterfall(land);
  if (kind === 0) for (const side of [-1, 0, 1]) putTower(land, side * 1.45, side === 0 ? 6 : 3);
  else if (kind === 1)
    for (const i of [-1, 0, 1])
      putBody(land, "jewel", 0x63ddef, [i, 2, 0.2], [0.83, i === 0 ? 3.7 : 2, 0.8]).rotation.z = -i * 0.33;
  else
    for (let i = 0; i < 4; i++) {
      putBody(land, "cube", 0xffe1b3, [0, 1 + i * 1.25, 0], [2.6 - i * 0.39, 1.25, 2.3 - i * 0.38]);
      putBody(land, "cone", 0x245365, [0, 1.96 + i * 1.25, 0], [2.7 - i * 0.38, 1.3, 2.7 - i * 0.38]);
    }
  bake(land);
  return land;
}
function putWaterfall(land: three.Object3D) {
  for (let i = 0; i < 5; i++) {
    const x = i * 0.19 - 0.43;
    putBody(land, "cube", i % 2 ? 0x90faff : 0x4dbad9, [x, -3.5, 3.12], [0.196, 9.29, 0.23]);
    putBody(land, "rock", 0xddffff, [x, -7.77, 3.22], [0.64, 0.42 + (i % 2) * 0.31, 0.69]);
  }
}
function putTower(land: three.Object3D, x: number, height: number) {
  putBody(land, "cone", 0xffbe61, [x, height + 2.45, 0], [0.12, 1.3, 0.12]);
  putBody(land, "drum", 0xffdea1, [x, height / 2, 0], [0.83, height, 0.83]);
  putBody(land, "cone", 0xc73449, [x, height + 1.05, 0], [1.21, 2.35, 1.21]);
  for (let i = 0; i < 5; i++) {
    const angle = i * 1.25;
    const window: [number, number, number] = [x + sin(angle) * 0.82, height - 0.64, cos(angle) * 0.82];
    putBody(land, "cube", 0x443159, window, [0.29, 0.72, 0.12]).rotation.y = angle;
  }
  putBody(land, "jewel", 0xffc453, [x, height + 2.4, 0], [0.18, 0.4, 0.18]);
}

const REALMS = [
  { sky: 0xfff8f5, fog: 0xfff1c7, sun: 0xffedca },
  { sky: 0xff917d, fog: 0xff986d, sun: 0xffedca },
  { sky: 0x4862ad, fog: 0x3768ae, sun: 0x98d8ff },
] as const;

/** A photograph of a fjord around everything; its water moves. */
function newSky() {
  const photo = new three.TextureLoader().load("/arcade/drache/fjord.webp");
  photo.colorSpace = three.SRGBColorSpace;
  const tint = new three.Color();
  const time = { value: 0 };
  const look = new three.ShaderMaterial({
    side: three.BackSide,
    depthWrite: false,
    uniforms: { photo: { value: photo }, tint: { value: tint }, time },
    vertexShader:
      "varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 dir;uniform sampler2D photo;uniform vec3 tint;uniform float time;
      void main(){
        vec3 d=normalize(dir);
        vec2 uv=vec2(.5+atan(d.x,-d.z)*.39,.55+asin(d.y)*.54);
        float lake=1.-smoothstep(.31,.35,uv.y);
        uv.x+=lake*.003*sin(uv.y*580.+time*2.);
        vec3 col=texture2D(photo,clamp(uv,.001,.999)).rgb;
        col*=tint;
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`,
  });
  return { look, tint, time };
}

const LANDS = 24;
const SHARDS = 36;
const BURST_S = 0.78;
const TRAIL_POINTS = 18;

/** Draws the flight with WebGL. */
export class DragonScenery {
  readonly #renderer: three.WebGLRenderer;
  readonly #scene = new three.Scene();
  readonly #camera = new three.PerspectiveCamera(60, 1, 0.2, 245);
  readonly #fog = new three.FogExp2(0xffefd7, 0.015);
  readonly #sun = new three.DirectionalLight(0xffefc6, 2.15);
  readonly #sky = newSky();
  readonly #dust = new three.Points(
    new three.BufferGeometry(),
    new three.PointsMaterial({ size: 0.107, color: 0xfffac3 }),
  );
  readonly #lands: three.Object3D[];
  readonly #player = putDragon(this.#scene);
  readonly #boss = putDragon(this.#scene, true);
  readonly #riders = putRiders(this.#player.body);
  readonly #ring = new three.TorusGeometry(1, 0.075, 8, 40);
  readonly #glow = {
    gold: new three.MeshBasicMaterial({ color: GOLD }),
    cyan: new three.MeshBasicMaterial({ color: 0x83ffff }),
    hot: new three.MeshBasicMaterial({ color: 0xff1948 }),
    white: new three.MeshBasicMaterial({ color: 0xfffbe2 }),
  };
  /** Bodies that came along before are used again. */
  readonly #kept = new Map<Thing["kind"], three.Object3D[]>();
  readonly #shards: three.Mesh[];
  readonly #burst = { at: -1, x: 0, y: 0 };
  readonly #shield: three.Mesh;
  readonly #ray: three.Mesh;
  readonly #trails: { side: number; line: three.Line; points: three.BufferAttribute }[];
  #time = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.#renderer = new three.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    const scene = this.#scene;
    scene.fog = this.#fog;
    scene.add(new three.HemisphereLight(0xfffaff, 0xc5a1db, 2.32));
    put(scene, this.#sun, [-8, 14, 6]);
    put(scene, new three.DirectionalLight(0xaaffff, 1.12), [7, 1, -6]);
    putBody(scene, new three.SphereGeometry(180, 48, 32), this.#sky.look, [0, 0, 0]);
    const specks = Array.from({ length: 900 }, (_, i) => [sin(i * 1.34) * 47, cos(i * 23) * 33, -i % 80]).flat();
    this.#dust.geometry.setAttribute("position", new three.Float32BufferAttribute(specks, 3));
    scene.add(this.#dust);
    const models = [0, 1, 2].map(island);
    this.#lands = Array.from({ length: LANDS }, (_, i) => {
      const land = (models[i % 3] ?? island(0)).clone();
      land.scale.setScalar(0.68 + ((i * 73) % 9) / 9);
      return put(scene, land, [(i % 2 ? 1 : -1) * (12 + ((i * 53) % 18)), -4 + ((i * 33) % 12), -i * 6]);
    });
    this.#trails = [-1, 1].map((side) => {
      const points = new three.BufferAttribute(new Float32Array(TRAIL_POINTS * 3), 3);
      const path = new three.BufferGeometry().setAttribute("position", points);
      const look = new three.LineBasicMaterial({ color: 0xffefa4, transparent: true, opacity: 0.82 });
      const line = put(scene, new three.Line(path, look));
      line.frustumCulled = false;
      return { side, line, points };
    });
    this.#boss.body.rotation.y = PI;
    this.#boss.body.scale.setScalar(2.35);
    const { gold, cyan } = this.#glow;
    this.#shards = Array.from({ length: SHARDS }, () => putBody(scene, "jewel", gold, [0, 0, 0], 0.12));
    const bubble = { color: 0x71fffe, transparent: true, opacity: 0.35, wireframe: true };
    this.#shield = putBody(
      scene,
      new three.IcosahedronGeometry(2.12, 1),
      new three.MeshBasicMaterial(bubble),
      [0, 0, 0],
    );
    this.#ray = putBody(scene, "drum", cyan, [0, 0, 0], [0.16, 1, 0.16]);
    this.resize();
    this.enter(0);
  }

  readonly resize = () => {
    const { clientWidth: width, clientHeight: height } = this.canvas;
    this.#camera.aspect = width / height;
    this.#camera.fov = width < height ? 86 : 58;
    this.#camera.updateProjectionMatrix();
    this.#renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5, 1150 / Math.max(width, height)));
    this.#renderer.setSize(width, height, false);
  };
  enter(realm: number) {
    const { sky, fog, sun } = REALMS[realm] ?? REALMS[0];
    this.#sky.tint.setHex(sky);
    this.#fog.color.setHex(fog);
    this.#sun.color.setHex(sun);
  }
  burst(x: number, y: number, isBad: boolean) {
    Object.assign(this.#burst, { at: this.#time, x, y });
    for (const shard of this.#shards) shard.material = isBad ? this.#glow.hot : this.#glow.gold;
  }

  draw(sight: Sight, seconds: number, placeGate: PlaceGate) {
    this.#time += seconds;
    const time = this.#time;
    this.#sky.time.value = time;
    const isPortrait = this.#camera.aspect < 1;
    this.#look(sight, isPortrait);
    this.#movePlayer(sight, isPortrait);
    this.#moveBoss(sight);
    this.#moveRay(sight);
    this.#shield.visible = sight.shield > 0;
    this.#shield.position.copy(this.#player.body.position);
    for (const [i, land] of this.#lands.entries()) land.position.z = ((sight.distance + 144 - i * 6) % 144) - 126;
    this.#dust.position.z = sight.distance % 45;
    this.#showThings(sight.things, isPortrait, placeGate);
    const age = time - this.#burst.at;
    for (const [i, shard] of this.#shards.entries()) {
      shard.visible = age < BURST_S;
      const [x, y] = [sin(i * 2.4) * age * 5, cos(i * 2.4) * age * 5 - age * age * 3];
      shard.position.set(this.#burst.x + x, this.#burst.y + y, age * (i % 8));
    }
    this.#renderer.render(this.#scene, this.#camera);
  }
  #look({ isMenu, x, y, bank }: Sight, isPortrait: boolean) {
    const camera = this.#camera;
    if (isMenu) camera.position.set(0, 4.4, 9);
    else camera.position.set(x * 0.36, 5.85 + (y - 3) * 0.27, isPortrait ? Math.max(12, 6.7 / camera.aspect) : 10);
    camera.lookAt(isMenu ? 0 : x * 0.27, isMenu ? 3.7 : 3.25, -6);
    camera.rotateZ(isMenu ? 0 : -bank * 0.12);
    camera.updateMatrixWorld();
  }
  #movePlayer({ isMenu, x, y, bank, pitch, rider }: Sight, isPortrait: boolean) {
    const { body, move } = this.#player;
    const time = this.#time;
    // on the start page the dragon is beside the text, which is on the other side in Arabic
    const side = document.documentElement.dir === "rtl" ? -1 : 1;
    if (isMenu) {
      body.position.set(isPortrait ? 0 : 2.55 * side, (isPortrait ? 6.1 : 3.8) + sin(time * 2) * 0.2, 1);
      body.scale.setScalar(isPortrait ? 0.94 : 1.28);
      body.rotation.set(0.1, PI - side * (0.6 + sin(time * 0.6) * 0.34), 0.14);
    } else {
      body.position.set(x, y, 0);
      body.scale.setScalar(1);
      body.rotation.set(-pitch, bank * 0.26, bank);
    }
    move(time);
    for (const [i, { seat, cape }] of this.#riders.entries()) {
      seat.visible = rider === i;
      seat.rotation.z = -bank * 0.42;
      cape.rotation.x = 0.09 + 0.13 * sin(time * 6);
    }
    for (const { side: wing, line, points } of this.#trails) {
      line.visible = !isMenu;
      for (let i = 0; i < TRAIL_POINTS; i++) {
        const back = i / (TRAIL_POINTS - 1);
        const then = (time - back * 0.34) * 4;
        const flap = 0.08 + 0.46 * sin(then);
        const height = wing * bank * 2.6 + 0.21 + 0.52 * sin(then - 1.2) + 2.7 * sin(flap) - back * 0.5;
        points.setXYZ(i, x + wing * (0.33 + 2.7 * cos(flap)) + bank * back * 2, y + height, 6 * back - 1.05);
      }
      points.needsUpdate = true;
    }
  }
  #moveBoss({ isFight, isMenu, fall }: Sight) {
    const { body, move } = this.#boss;
    body.visible = isFight && !isMenu;
    body.rotation.z = fall * 3;
    body.position.set(3 * sin(this.#time * 1.47), 9 + cos(this.#time * 1.9) - 7 * fall * fall, -16);
    move(this.#time * 1.22);
  }
  #moveRay({ beam, isFight, x, y }: Sight) {
    const ray = this.#ray;
    ray.visible = beam > 0;
    if (!ray.visible) return;
    const from = this.#player.body.position;
    const way = (isFight ? this.#boss.body.position.clone() : new three.Vector3(x, y, -30)).sub(from);
    ray.position.copy(from).addScaledVector(way, 0.5);
    ray.scale.set(beam, way.length(), beam);
    ray.quaternion.setFromUnitVectors(new three.Vector3(0, 1, 0), way.normalize());
  }

  #showThings(things: readonly Thing[], isPortrait: boolean, placeGate: PlaceGate) {
    for (const bodies of this.#kept.values()) for (const body of bodies) body.visible = false;
    for (const [i, { kind, x, y, z }] of things.entries()) {
      const bodies = this.#kept.get(kind) ?? [];
      this.#kept.set(kind, bodies);
      let body = bodies.find(({ visible }) => !visible);
      if (!body) {
        body = this.#newBody(kind);
        bodies.push(body);
      }
      body.visible = true;
      body.position.set(x, y, z);
      body.rotation.z = this.#time * (kind === "mine" ? 2 : 0.65);
      if (kind !== "gate") continue;
      // far away the names keep a distance from each other; near they are where their gates are
      const seen = body.position.clone().project(this.#camera);
      const margin = Math.max(32, Math.min(innerWidth * 0.105, 80));
      const far = Math.max(0, Math.min(1, 1 + z / 19));
      const apart = 50 + x * (isPortrait ? 6.3 : 4.2);
      const centre = (innerWidth * (apart * (1 - far) + (seen.x + 1) * 50 * far)) / 100;
      const top = Math.max(28, Math.min(72, (1 - seen.y) * 50 - 9 + far * 4));
      placeGate(i, Math.max(margin, Math.min(innerWidth - margin, centre)), top);
    }
  }
  #newBody(kind: Thing["kind"]) {
    const body = putGroup(this.#scene);
    const { gold, cyan, hot, white } = this.#glow;
    if (kind === "gate" || kind === "ring") {
      const radius = kind === "gate" ? 1.84 : 1.23;
      putBody(body, this.#ring, kind === "gate" ? cyan : gold, [0, 0, 0], radius);
      putBody(body, this.#ring, white, [0, 0, 0], radius * 0.91);
      for (let i = 0; i < 4; i++) {
        const angle = (i * PI) / 2;
        putBody(body, "jewel", 0xff9838, [sin(angle) * radius, cos(angle) * radius, 0], [0.21, 0.29, 0.2]);
      }
    } else if (kind === "mine") {
      putBody(body, "rock", 0x4a1647, [0, 0, 0], 0.74);
      for (let i = 0; i < 8; i++) {
        const angle = (i * PI) / 4;
        const spike = putBody(body, "cone", hot, [sin(angle) * 0.86, cos(angle) * 0.86, 0], [0.18, 0.75, 0.17]);
        spike.rotation.z = -angle;
      }
      putBody(body, "jewel", hot, [0, 0, 0.68], [0.39, 0.46, 0.22]);
    } else {
      putBody(body, "jewel", cyan, [0, 0, 0], [0.47, 0.81, 0.47]);
      putBody(body, this.#ring, gold, [0, 0, 0], 0.74);
    }
    return body;
  }
}
