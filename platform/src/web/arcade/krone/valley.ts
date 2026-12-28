import * as three from "three";
import { CREAM, GLOW, putFlag, putHouse, putTower, WOOD } from "./buildings";
import { COAT, type Knight, putDragon, putKnight } from "./creatures";
import type { Duel } from "./duel";
import { IslandScenery } from "./island-scenery";
import { ISLANDS, islandAt, plotAt } from "./isles";
import { putLandscape } from "./landscape";
import { BUILDING, type Building, DRAGON, MAX_PROVINCE_LEVEL, type Realm } from "./realm";
import { block, dispose, drum, group, LOOKS, loadPicture, merge, put, rock } from "./sculpture";
import { StormScenery } from "./storm-scenery";
import { COMPANIONS, ground, HARBOUR, LOTS, PROVINCES } from "./terrain";
import { distance, type World } from "./world";

const { PI, sin, cos, exp, min, max, hypot, atan2 } = Math;
const SIDES = [-1, 1];
const { stone, bark } = LOOKS;
const UP = new three.Vector3(0, 1, 0);
/** For each of the provinces, which are also the zones around the islands. */
const FOGS = [0xb5dccc, 0xffb07a, 0xc3e3ff, 0xfcd092];
const FLAKES = [0xffed76, 0xff782f, 0xffffff, 0xffe59c];
const FLAGS = [0x198865, 0xcb4119, 0x52a4df];
const VALLEY_FOG = 0xf7d9ad;
const ICE_CITY = 2;
/** The trail of the dragon, by the relic of the realm. */
const TRAILS = [0x8fdcff, 0x5bffff, 0xff6126, 0xffdf61];
const FLAKE_COUNT = 360;
const TRAIL_LENGTH = 40;
const SPARKS = 27;
/** The picture gets coarser when so many frames took too long. */
const SAMPLE = 45;

/** The photograph of the fjord, darker in the evening. */
function newSky() {
  const brightness = { value: 1 };
  const look = new three.ShaderMaterial({
    side: three.BackSide,
    depthWrite: false,
    uniforms: { sky: { value: loadPicture("/arcade/drache/fjord.webp") }, bright: brightness },
    vertexShader:
      "varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec3 ray;uniform sampler2D sky;uniform float bright;
      void main(){
        vec3 d=normalize(ray);
        float a=atan(d.x,-d.z);
        vec3 c=texture2D(sky,vec2(.5+.49*sin(a),clamp(.51+.61*asin(d.y),.03,.99))).rgb;
        gl_FragColor=vec4(c*bright,1.);
        #include <colorspace_fragment>
      }`,
  });
  return { look, brightness };
}
/** Water with waves that are only made of light. */
function newWater() {
  const tide = { value: 0 };
  const look = new three.MeshPhongMaterial({ color: 0x18677b, shininess: 85, specular: 0xafd0db });
  look.onBeforeCompile = (shader) => {
    shader.uniforms.tide = tide;
    shader.vertexShader = `varying vec2 ocean;\n${shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\n ocean=position.xy;",
    )}`;
    shader.fragmentShader = `varying vec2 ocean; uniform float tide;\n${shader.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `#include <normal_fragment_maps>
      vec2 p=ocean*.72;
      p+=.58*vec2(sin(.33*p.y+tide),cos(.41*p.x-.8*tide));
      float drift=sin(.87*p.x+.72*p.y+tide*.68);
      float nearWater=1.-smoothstep(40.,155.,length(vViewPosition));
      float wave=sin(2.3*p.y+sin(p.x*1.8+tide)+tide*1.4);
      normal=normalize(normal+(.02+.06*nearWater)*vec3(cos(p.x*2.+tide),wave,drift));
      diffuseColor.rgb+=.012*wave*nearWater+.012*drift;`,
    )}`;
  };
  return { look, tide };
}

function putProvince(root: three.Object3D, province: number, level: number) {
  if (province === HARBOUR) return putHarbour(root, level);
  const flag = FLAGS[province] ?? 0;
  for (const side of SIDES) {
    putTower(root, side * 7, -13, level ? 10 + level * 3 : 5);
    putFlag(root, [side * 7, level ? 14 + level * 3 : 9, -13], flag);
    for (let i = 0; level && i < level + 1; i++) {
      const cottage = group(root, 15 * side, 0, -8 + 9 * i);
      cottage.rotation.y = (-side * PI) / 2;
      putHouse(cottage, province === 1 ? BUILDING.forge : BUILDING.farm, level);
    }
    if (level === MAX_PROVINCE_LEVEL) putTower(root, side * 9, 16, 11);
  }
  putTower(root, 0, -17, 7 + province * 2 + level * 5, level > 0);
  block(root, stone, [0, 2, -14], [15, 4, 2]);
  for (let i = -5; i <= 5; i++) block(root, stone, [i, 4.34, -14], [0.6, 1, 2]);
  drum(root, flag, [0, 0.08, 0], [4, 0.17, 4]);
}
function putHarbour(root: three.Object3D, level: number) {
  for (const side of [[], [1], [1, -1]][level] ?? []) {
    const dock = group(root);
    dock.rotation.y = side === 1 ? 0 : PI;
    for (let i = 4; i < 21; i++) block(dock, bark, [-i * 0.42, -0.3, i], [6, 0.51, 0.96]);
    const ship = group(dock, -2.6, -1.83, 14);
    drum(ship, WOOD, [0, 0, 0], [1.64, 1.52, 3.8]);
    drum(ship, WOOD, [0, 4, 0], [0.13, 8, 0.13]);
    block(ship, CREAM, [0, 4.5, 0], [4.5, 5, 0.12]);
    block(ship, 0xb52d25, [0, 4.5, 0.07], [0.72, 5, 0.14]);
    putFlag(ship, [0, 7, 0], 0x148e94);
  }
}
function putBuilding(root: three.Object3D, [kind, level]: Building, x: number, z: number) {
  if (kind === BUILDING.tower) return putTower(root, 0, 0, 5 + 1.5 * level);
  if (kind !== BUILDING.wall) return putHouse(root, kind, level);
  const wall = group(root);
  wall.rotation.y = atan2(x, z);
  block(wall, stone, [0, 1.7, 0], [9, 3.4 + level, 1.3]);
  for (let i = -4; i <= 4; i++) block(wall, stone, [i, 3.51 + level * 0.5, 0], [0.58, 0.95, 1.42]);
}
/** Something that is built anew when it is no longer the same. */
interface Built {
  key: string;
  root: three.Group;
}

/** Draws the realm with WebGL. */
export class Valley {
  readonly #renderer: three.WebGLRenderer;
  /** A computer without a graphics card gets fewer pixels and no shadows. */
  readonly #isSoftware: boolean;
  #resolution: number;
  #frames = 0;
  #sampled = 0;
  readonly #scene = new three.Scene();
  readonly #camera = new three.PerspectiveCamera(60, 1, 0.16, 500);
  readonly #fog = new three.FogExp2(VALLEY_FOG, 0.0105);
  readonly #sky = newSky();
  readonly #dome: three.Mesh;
  readonly #water = newWater();
  readonly #sun = new three.DirectionalLight(0xffe2ad, 2.21);
  readonly #daylight = new three.HemisphereLight(0xcdeaff, 0xc7a880, 1.42);
  readonly #castle: three.Object3D;
  readonly #islands: IslandScenery;
  readonly #dragon = putDragon(this.#scene);
  /** The wild dragon that circles over a province. */
  readonly #guardian = putDragon(this.#scene);
  readonly #rider = putKnight(this.#scene);
  readonly #people: Knight[];
  readonly #raiders: Knight[] = [];
  readonly #flame = put(this.#scene, new three.PointLight(0xff6600, 0, 12));
  readonly #bolt = put(this.#scene, new three.Mesh(new three.CylinderGeometry(0.055, 0.055, 1, 6), GLOW));
  readonly #hotSpark = new three.MeshBasicMaterial({ color: 0xff5110 });
  readonly #sparks = Array.from({ length: SPARKS }, (_, i) =>
    rock(this.#scene, i % 2 ? GLOW : this.#hotSpark, [0, 0, 0], 0.2),
  );
  readonly #cursor: three.Mesh;
  readonly #birds: three.Group[];
  readonly #flakes = new three.BufferAttribute(new Float32Array(FLAKE_COUNT * 3), 3);
  readonly #weather = new three.Points(
    new three.BufferGeometry(),
    new three.PointsMaterial({ size: 0.14, transparent: true, opacity: 0.85, depthWrite: false }),
  );
  readonly #trailLook = new three.MeshBasicMaterial({
    transparent: true,
    opacity: 0.82,
    blending: three.AdditiveBlending,
    depthWrite: false,
  });
  readonly #trail = Array.from({ length: TRAIL_LENGTH }, () => rock(this.#scene, this.#trailLook, [0, 0, 0], 0.05));
  readonly #provinces: Built[] = [];
  readonly #buildings: Built[] = [];
  readonly #eye = new three.Vector3();
  readonly #target = new three.Vector3();
  #last: { mode: string; isMounted: boolean } | undefined;
  #storm: StormScenery | undefined;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const antialias = innerWidth > 820;
    this.#renderer = new three.WebGLRenderer({ canvas, antialias, powerPreference: "high-performance" });
    const context = this.#renderer.getContext();
    const info = context.getExtension("WEBGL_debug_renderer_info");
    this.#isSoftware =
      info !== null && /swiftshader|llvmpipe/i.test(context.getParameter(info.UNMASKED_RENDERER_WEBGL));
    this.#resolution = this.#isSoftware ? 0.75 : 1;
    const scene = this.#scene;
    scene.fog = this.#fog;
    this.#dome = put(scene, new three.Mesh(new three.SphereGeometry(350, 40, 24), this.#sky.look));
    put(scene, new three.Mesh(new three.PlaneGeometry(1700, 1700), this.#water.look)).rotation.x = -PI / 2;
    put(scene, this.#sun, [-35, 55, 28]);
    // at the origin it has no direction: every surface gets half of the sky and half of the ground
    put(scene, this.#daylight);
    this.#setUpShadows();
    this.#castle = putLandscape(scene);
    this.#islands = new IslandScenery(scene);
    this.#people = COMPANIONS.map(([x, z], i) => {
      const person = putKnight(scene, i === 0 ? COAT.violet : COAT.green);
      person.body.position.set(x, 2, z);
      return person;
    });
    const gold = new three.MeshBasicMaterial({ color: 0xffca42, side: three.DoubleSide });
    this.#cursor = put(scene, new three.Mesh(new three.RingGeometry(4.9, 5.25, 48), gold));
    this.#cursor.rotation.x = -PI / 2;
    this.#guardian.body.scale.setScalar(1.55);
    this.#birds = Array.from({ length: 7 }, () => {
      const bird = group(scene);
      for (const side of SIDES) block(bird, 0x243442, [side * 0.48, 0, 0], [1, 0.045, 0.29]);
      return bird;
    });
    this.#weather.geometry.setAttribute("position", this.#flakes);
    this.#weather.frustumCulled = false;
    scene.add(this.#weather);
    addEventListener("resize", () => this.#resize());
    this.#resize();
  }
  #setUpShadows() {
    const { shadowMap } = this.#renderer;
    shadowMap.enabled = !this.#isSoftware;
    shadowMap.autoUpdate = false;
    shadowMap.needsUpdate = true;
    shadowMap.type = three.PCFShadowMap;
    const { shadow } = this.#sun;
    this.#sun.castShadow = true;
    shadow.mapSize.set(1024, 1024);
    Object.assign(shadow.camera, { left: -49, right: 49, bottom: -49, top: 49, near: 1, far: 155 });
    shadow.camera.updateProjectionMatrix();
    shadow.normalBias = 0.055;
  }
  #resize() {
    const camera = this.#camera;
    camera.aspect = this.canvas.clientWidth / this.canvas.clientHeight;
    camera.fov = camera.aspect < 1 ? 73 : 59;
    camera.updateProjectionMatrix();
    const density = min(devicePixelRatio, 1.5, 1260 / max(innerHeight, innerWidth));
    this.#renderer.setPixelRatio(this.#resolution * density);
    this.#renderer.setSize(innerWidth, innerHeight, false);
  }
  #watchSpeed(seconds: number) {
    this.#sampled += seconds;
    this.#frames++;
    if (this.#frames < SAMPLE) return;
    const isSlow = this.#sampled > 1.7;
    const isFast = this.#sampled < 0.86;
    const next = isSlow ? max(0.65, this.#resolution - 0.15) : isFast ? min(1, this.#resolution + 0.1) : undefined;
    this.#sampled = this.#frames = 0;
    if (this.#isSoftware || next === undefined || next === this.#resolution) return;
    this.#resolution = next;
    this.#resize();
  }

  /** Puts up what was built, and takes away what is gone. */
  build(lots: Realm["lots"], levels: Realm["levels"]) {
    const rebuild = (all: Built[], i: number, key: string, x: number, y: number, z: number) => {
      const old = all[i];
      if (old?.key === key) return;
      if (old) dispose(old.root);
      const root = group(this.#scene, x, y, z);
      all[i] = { key, root };
      return root;
    };
    for (const [i, [x, z]] of PROVINCES.entries()) {
      const level = levels[i] ?? 0;
      const root = rebuild(this.#provinces, i, String(level), x, 2, z);
      if (!root) continue;
      putProvince(root, i, level);
      merge(root);
    }
    for (const [i, [x, z]] of LOTS.entries()) {
      const lot = lots[i];
      const root = rebuild(this.#buildings, i, JSON.stringify(lot), x, 2.2, z);
      if (!root || !lot) continue;
      putBuilding(root, lot, x, z);
      merge(root);
    }
    this.#renderer.shadowMap.needsUpdate = true;
  }

  draw(world: World, time: number, seconds: number) {
    const { mode } = world;
    if (seconds > 0 && mode === "play") this.#watchSpeed(seconds);
    if (mode === "play" && this.#frames % 4 === 0) this.#renderer.shadowMap.needsUpdate = true;
    this.#cursor.visible = mode === "construction";
    const [lotX = 0, lotZ = 0] = LOTS[world.lot] ?? [];
    this.#cursor.position.set(lotX, 2.29, lotZ);
    this.#water.tide.value = time;
    this.#moveWeather(world, time, seconds);
    this.#moveDragon(world, time);
    this.#moveTrail(world, time);
    this.#movePeople(world, time);
    this.#moveFire(world, time);
    for (const { root } of this.#provinces)
      root.visible = mode !== "construction" && hypot(root.position.x - world.x, root.position.z - world.z) < 185;
    this.#castle.visible = true;
    for (const { root } of this.#buildings) root.visible = true;
    this.#islands.draw(world, time, this.#camera.aspect, this.#eye, this.#target);
    this.#look(world, seconds);
    this.#moveBirds(time);
    const day = 0.5 + 0.5 * cos(time * 0.014);
    this.#sun.intensity = 0.84 + day * 1.5;
    this.#daylight.intensity = 1.26 + 0.71 * day;
    this.#sky.brightness.value = 0.36 + 0.62 * day;
    this.#renderer.render(this.#scene, this.#camera);
  }
  duel(duel: Duel, breed: number) {
    this.#storm ??= new StormScenery(this.#renderer);
    this.#storm.draw(duel, breed);
  }
  /** The plot of an island at a point of the screen. */
  pick(x: number, y: number, island: number): number | undefined {
    const pointer = new three.Raycaster();
    pointer.setFromCamera(new three.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), this.#camera);
    const point = pointer.ray.intersectPlane(new three.Plane(UP, -4.36), new three.Vector3());
    const [centreX = 0, centreZ = 0] = ISLANDS[island] ?? [];
    return point ? plotAt(point.x - centreX, point.z - centreZ) : undefined;
  }

  /** Leaves, ash, snow or sand, where a province or an island is near, and its wild dragon. */
  #moveWeather({ x, y, z, mode }: World, time: number, seconds: number) {
    const island = islandAt(x, z, 112);
    const province = x < -108 ? 0 : x > 108 ? 1 : z < -119 ? ICE_CITY : -1;
    const zone = island >= 0 ? island : province;
    const isDesigning = mode === "design";
    this.#fog.density = isDesigning ? 0.002 : 0.0105;
    this.#fog.color.lerp(new three.Color(FOGS[zone] ?? VALLEY_FOG), seconds * 2);
    const isHere = zone >= 0 && !isDesigning;
    this.#weather.visible = this.#guardian.body.visible = isHere;
    if (!isHere) return;
    this.#weather.material.color.set(FLAKES[zone] ?? 0);
    this.#weather.position.set(x, y, z);
    const fall = zone === ICE_CITY ? -1.7 : 1.2;
    for (let flake = 0; flake < FLAKE_COUNT; flake++) {
      const i = flake * 3;
      const height = ((((i * 7.73 + time * fall) % 23) + 23) % 23) - 4;
      this.#flakes.setXYZ(flake, 21 * sin(i * 8.4) + sin(time + i), height, 20 * cos(i * 4.71) + cos(time + i));
    }
    this.#flakes.needsUpdate = true;
    const [centreX = 0, centreZ = 0] = (island >= 0 ? ISLANDS[island] : PROVINCES[zone]) ?? [];
    const angle = time * 0.38;
    this.#guardian.colour((zone + 1) % 4);
    this.#guardian.body.position.set(centreX + 24 * cos(angle), 27 + 4 * sin(time), centreZ + 24 * sin(angle));
    this.#guardian.body.rotation.set(0, angle + PI, -0.28);
    this.#guardian.move(time + 0.7, true, 0.3, false);
  }
  #moveDragon(world: World, time: number) {
    const { isMounted, bank, breed, attack } = world;
    const { x, y, z, heading } = isMounted ? world : world.dragon;
    const { body } = this.#dragon;
    const isFlying = y - ground(x, z) > 1.2;
    this.#dragon.colour(breed);
    body.position.set(x, y + 1.62 + 0.063 * sin(time * 2), z);
    body.rotation.set(0, -heading, isFlying ? -bank * 0.4 : 0, "YXZ");
    this.#dragon.move(time, isFlying, isMounted ? bank : 0, attack > 0 && isMounted);
  }
  #moveTrail({ isMounted, x, y, z, heading, speed, relic }: World, time: number) {
    this.#trailLook.color.set(TRAILS[relic] ?? 0);
    const isFast = isMounted && y - ground(x, z) > 1.2 && Math.abs(speed) > 4;
    for (const [i, spark] of this.#trail.entries()) {
      spark.visible = isFast;
      if (!isFast) continue;
      const age = (i / TRAIL_LENGTH + time * 0.85) % 1;
      const side = (i % 2 ? 1 : -1) * (3.3 + 0.29 * sin(i * 27));
      const back = age * 8 * Math.sign(speed);
      spark.position.set(
        x + side * cos(heading) - back * sin(heading),
        y + 1.7 + 0.81 * sin(time * 4.8 - age * 2) + age * cos(i * 46),
        z + side * sin(heading) + back * cos(heading),
      );
      spark.scale.setScalar((1 - age) * (relic ? 0.115 : 0.055));
    }
  }
  #movePeople({ x, y, z, heading, isMounted, speed, attack, enemies }: World, time: number) {
    this.#rider.body.position.set(x, y + (isMounted ? 1.59 : 0), z);
    this.#rider.body.rotation.y = -heading;
    const swing = isMounted ? 0 : sin((PI * attack) / 0.46);
    this.#rider.move(time, min(1, Math.abs(speed) / 6), swing, isMounted);
    for (const { body, move } of this.#people) {
      move(time, 0, 0, false);
      body.rotation.y = atan2(body.position.x - x, body.position.z - z);
    }
    for (const { body } of this.#raiders) body.visible = false;
    for (const [i, enemy] of enemies.entries()) {
      const raider = this.#raiders[i] ?? putKnight(this.#scene, COAT.raider);
      this.#raiders[i] = raider;
      const { body } = raider;
      body.visible = true;
      body.position.set(enemy.x, ground(enemy.x, enemy.z), enemy.z);
      body.rotation.y = atan2(enemy.x - enemy.toX, enemy.z - enemy.toZ);
      body.scale.setScalar(enemy.isBoss ? 1.8 : 1.16);
      raider.move(time, 1, enemy.pause > 0.61 ? 1 : 0, false);
    }
  }
  #moveFire({ x, y, z, isMounted, attack, aim, breed, bolt, boltFrom, boltTo }: World, time: number) {
    const from = new three.Vector3(x, y + 2.42, z);
    const isIce = breed === DRAGON.ice;
    this.#flame.color.set(isIce ? 0x6cdfff : 0xff6600);
    this.#flame.intensity = isMounted ? attack * 100 : 0;
    this.#flame.position.copy(from);
    this.#hotSpark.color.set(isIce ? 0x7efaff : 0xff5110);
    const to = new three.Vector3(aim.x, aim.y, aim.z);
    for (const [i, spark] of this.#sparks.entries()) {
      spark.visible = isMounted && attack > 0;
      if (!spark.visible) continue;
      const along = (i / SPARKS + time * 2) % 1;
      spark.position.lerpVectors(from, to, along);
      spark.position.x += along * sin(i * 24 + time * 9);
      spark.position.y += along * cos(i * 33 + time * 7);
      spark.scale.setScalar(0.16 + along * 0.72);
    }
    this.#bolt.visible = bolt > 0;
    if (!this.#bolt.visible) return;
    const start = new three.Vector3(boltFrom.x, boltFrom.y, boltFrom.z);
    const way = new three.Vector3(boltTo.x, boltTo.y, boltTo.z).sub(start);
    this.#bolt.position.copy(start).addScaledVector(way, 0.5);
    this.#bolt.scale.y = way.length();
    this.#bolt.quaternion.setFromUnitVectors(UP, way.normalize());
  }
  #moveBirds(time: number) {
    for (const [i, bird] of this.#birds.entries()) {
      const angle = time * 0.125 - 0.07 * i;
      bird.position.set(42 * sin(angle), 20 + i * 0.6 + sin(angle * 3), 33 * cos(angle) + i * 1.72);
      bird.rotation.y = angle - PI / 2;
      for (const [side, wing] of bird.children.entries())
        wing.rotation.z = (side ? 1 : -1) * (0.15 + 0.38 * sin(5 * time + i));
    }
  }

  #look(world: World, seconds: number) {
    const { mode, isMounted } = world;
    const camera = this.#camera;
    if (mode === "construction") this.#lookFromAbove();
    else if (mode !== "design") this.#follow(world);
    const isSame = this.#last?.mode === mode && this.#last.isMounted === isMounted;
    camera.position.lerp(this.#eye, isSame ? 1 - exp(-seconds * 12) : 1);
    this.#last = { mode, isMounted };
    const { body } = this.#dragon;
    // the dragon is not seen from the inside
    body.visible = isMounted || mode !== "play" || camera.position.distanceTo(body.position) > 3.1;
    camera.lookAt(this.#target);
    this.#dome.position.copy(camera.position);
  }
  /** The castle and its places for buildings, beside the card. */
  #lookFromAbove() {
    const isPortrait = this.#camera.aspect < 1;
    const side = isPortrait ? 0 : document.documentElement.dir === "rtl" ? 22 : -22;
    this.#eye.set(side, isPortrait ? 127 : 71, isPortrait ? 61 : 13);
    this.#target.set(side, 0, isPortrait ? 43 : 0);
  }
  #follow(world: World) {
    const { x, y, z, heading, orbit, pitch, zoom, isMounted, blocks } = world;
    const [eye, target] = [this.#eye, this.#target];
    const away = (isMounted ? (this.#camera.aspect < 1 ? 18 : 12) : 6.6) * zoom;
    const angle = heading + orbit;
    eye.set(x - sin(angle) * away, y + (isMounted ? 6.5 : 3.55) + pitch * away, z + cos(angle) * away);
    eye.y = max(ground(eye.x, eye.z) + 1.7, eye.y);
    target.set(x + sin(angle) * 3, y + (isMounted ? 2.48 : 1.64), z - cos(angle) * 3);
    for (const { x: blockX, z: blockZ, radius, height, part } of blocks) {
      const [dx, dz] = [eye.x - x, eye.z - z];
      const share = ((blockX - x) * dx + (blockZ - z) * dz) / (dx * dx + dz * dz);
      const along = max(0, min(1, share));
      const toBlock = distance({ x: x + dx * along, z: z + dz * along }, { x: blockX, z: blockZ });
      if (along === 0) continue;
      // a building between the rider and the eye is hidden; on an island the eye goes above it
      if (part === "island") {
        if (toBlock < radius + 1 && eye.y < height) eye.y = height + 3;
      } else if (toBlock < radius + 1.3 && y + (eye.y - y) * along < height + 1) this.#hide(part);
    }
  }
  #hide(part: Exclude<World["blocks"][number]["part"], "island">) {
    const root =
      part === "castle"
        ? this.#castle
        : "lot" in part
          ? this.#buildings[part.lot]?.root
          : this.#provinces[part.province]?.root;
    if (root) root.visible = false;
  }
}
