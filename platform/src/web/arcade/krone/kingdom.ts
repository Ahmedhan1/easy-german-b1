import type { Language } from "../../../shared/languages";
import { Duel, type DuelCommand, type DuelEvent, scoreOf } from "./duel";
import { Raid, Siege } from "./fights";
import {
  type Goods,
  ISLANDS,
  isGoalReached,
  islandAt,
  LANDING_Z,
  MIDDLE_PLOT,
  PIECE,
  PLOTS,
  pieceOf,
  plotPlace,
  SPIRE_ROUTES,
  SPIRE_STAGE,
  SPIRES,
  STAGES_PER_ISLAND,
  turnedTile,
} from "./isles";
import { CALL_LINES, CALLS, JOURNEYS, LESSONS, ORDERS, recordingOf } from "./lines";
import {
  BUILDING,
  COSTS,
  canRide,
  DRAGON,
  ERRAND_REWARD,
  ERRANDS,
  earn,
  harvestOf,
  isOrderDone,
  MAX_LEVEL,
  MAX_PROVINCE_LEVEL,
  maxHealth,
  ORDER_REWARD,
  PROVINCE_COSTS,
  pay,
  RELIC,
  type Realm,
  strengthOf,
  times,
} from "./realm";
import { GATES, ground, HARBOUR, LOTS, PROVINCES, SITE, SITES } from "./terrain";
import type { KRONE_TEXTS } from "./texts";
import { type Block, distance, type World } from "./world";

export type Screen =
  | {
      at:
        | "intro"
        | "help"
        | "atlas"
        | "construction"
        | "remove"
        | "saga"
        | "journal"
        | "destinations"
        | "defence"
        | "briefing"
        | "duel"
        | "duelPause"
        | "play";
    }
  /** `isHere`: it was opened at its place, and not in the journal. */
  | { at: "lesson"; lesson: number; isHere: boolean }
  | { at: "island" | "design"; island: number }
  | { at: "verdict"; isWon: boolean; dodged: number; turns: number; gold: number };
interface Outside {
  notify: (text: string) => void;
  speak: (recording: number) => void;
  silence: () => void;
  duelSound: (event: DuelEvent) => void;
  /** Says whether the browser could keep it. */
  save: (realm: Realm) => boolean;
  /** Something the page shows is different now. */
  changed: () => void;
}
interface Nearest {
  lesson: number;
  /** −1 for a building of the player. */
  site: number;
}
/** Steering that is held, from the keyboard or from the buttons. */
export type Held = "left" | "right" | "ahead" | "back" | "rise" | "sink" | "fast" | "attack";

const { sin, cos, exp, hypot, atan2, PI } = Math;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const START = { x: 0, y: 2, z: 21, heading: 0 };
const HIGHEST = 47;
const EDGE_OF_THE_SEA = 467;
const PRODUCTION_S = 30;
const LOOK_AROUND_S = 0.13;
const REFILL_MS = 60_000;
const NEAR = 13;
const REACH_OF_DRAGON = 6.8;
const LESSON_RIDING = 7;
const LESSON_FLYING = 17;
const LESSON_SWORD = 6;
const LESSON_WOOD = 5;
const LESSON_BUILDINGS = 8;
const DUEL_GOLD = { normal: 14, elite: 32 };
const MAX_UNDO = 60;
const NO_GOODS: Goods = [0, 0, 0];

export const purseOf = ([wood, stone, food]: Goods) => `🪵 ${wood}　◆ ${stone}　🌾 ${food}`;

/** The game without its picture and its pages: riding, building, fighting, and what comes of it. */
export class Kingdom {
  screen: Screen = { at: "intro" };
  readonly world: World;
  readonly held = new Set<Held>();
  /** The stick on the screen, from −1 to 1. */
  readonly stick = { x: 0, y: 0 };
  /** The view is being dragged and does not turn back by itself. */
  isLooking = false;
  now = 0;
  nearest: Nearest | undefined;
  lesson = LESSON_RIDING;
  destination = SITE.keep;
  piece = PIECE.house;
  undoable: number[][] = [];
  fight: Raid | Siege | undefined;
  duel: Duel | undefined;
  isMeaningShown = false;
  isSaved = true;
  #isCruising = false;
  #cooldown = 0;
  #production = 0;
  #lookAround = 0;

  constructor(
    readonly realm: Realm,
    private readonly texts: (typeof KRONE_TEXTS)[Language],
    private readonly language: Language,
    private readonly outside: Outside,
  ) {
    const origin = { x: 0, y: 0, z: 0 };
    this.world = {
      ...START,
      mode: "intro",
      bank: 0,
      pitch: 0,
      orbit: 0,
      zoom: 1,
      speed: 0,
      isMounted: true,
      dragon: { ...START },
      breed: realm.breed,
      relic: realm.relic,
      towns: realm.towns,
      island: 0,
      tile: MIDDLE_PLOT,
      lot: 0,
      run: undefined,
      blocks: [],
      enemies: [],
      attack: 0,
      aim: origin,
      bolt: 0,
      boltFrom: origin,
      boltTo: origin,
    };
    this.#placeBlocks();
  }
  get isAirborne() {
    const { isMounted, x, y, z } = this.world;
    return isMounted && y > ground(x, z) + 0.3;
  }
  get siege() {
    return this.fight instanceof Siege ? this.fight : undefined;
  }
  /** The province whose lesson is open, −1 none. */
  get #provinceHere() {
    const province = (this.nearest?.site ?? 0) - SITE.provinces;
    return province < PROVINCES.length ? province : -1;
  }

  #save() {
    this.isSaved = this.outside.save(this.realm);
  }

  // ---- screens

  #show(screen: Screen) {
    const { world, held, stick } = this;
    if (screen.at !== "help" && screen.at !== "lesson") world.run = undefined;
    this.#isCruising = false;
    held.clear();
    Object.assign(stick, { x: 0, y: 0 });
    world.speed = 0;
    this.outside.notify("");
    this.#open(screen);
  }
  #open(screen: Screen) {
    this.screen = screen;
    this.world.mode = screen.at;
    this.outside.changed();
  }
  open(at: "intro" | "help" | "saga" | "journal" | "destinations" | "remove") {
    this.#show({ at });
    if (at === "saga" && ORDERS[this.realm.chapter]) this.outside.speak(recordingOf.order(this.realm.chapter));
  }
  /** These cannot be opened while the castle or a province is fought for. */
  openInPeace(at: "atlas" | "construction" | "defence" | "briefing") {
    if (!this.fight) this.#show({ at });
  }
  play() {
    Object.assign(this.world, { orbit: 0, pitch: 0, bank: 0 });
    this.held.clear();
    this.outside.silence();
    this.#findNearest();
    this.#open({ at: "play" });
  }
  begin(name: string) {
    const { realm, outside, texts } = this;
    realm.name = name.trim().slice(0, 24) || "Falkenstein";
    this.#save();
    this.play();
    outside.notify(this.isSaved ? texts.instructions.slice(0, texts.instructions.indexOf(".") + 1) : "⚠ Storage");
  }
  goHome() {
    Object.assign(this.world, START, { isMounted: true, run: undefined });
    this.destination = SITE.keep;
    this.play();
  }
  /** At the castle this is about its buildings, on an island about the island. */
  openBuilding() {
    if (this.fight) return;
    const island = islandAt(this.world.x, this.world.z);
    if (island >= 0) this.openIsland(island);
    else this.#show({ at: "construction" });
  }

  // ---- words and what is gathered

  #findNearest() {
    const { world, realm } = this;
    let best = NEAR;
    let nearest: Nearest | undefined;
    const check = (x: number, z: number, found: Nearest) => {
      const away = distance(world, { x, z });
      if (away >= best) return;
      best = away;
      nearest = found;
    };
    for (const [site, { place, lesson }] of SITES.entries()) check(...place, { lesson, site });
    realm.lots.forEach((lot, i) => {
      const [x = 0, z = 0] = LOTS[i] ?? [];
      if (lot) check(x, z, { lesson: LESSON_BUILDINGS + lot[0], site: -1 });
    });
    this.nearest = nearest;
    const onTheWay = this.isAirborne ? LESSON_FLYING : world.isMounted ? LESSON_RIDING : LESSON_SWORD;
    this.lesson = (nearest as Nearest | undefined)?.lesson ?? onTheWay;
  }
  /** The big button: the word of this place, or what the dragon has just called. */
  learn() {
    const { world, siege, outside } = this;
    if (world.run) return outside.speak(recordingOf.journey(world.run.island * STAGES_PER_ISLAND + SPIRE_STAGE));
    if (siege?.call !== undefined) {
      outside.speak(recordingOf.call(siege.call));
      return outside.notify(CALL_LINES[siege.call]?.[this.language] ?? "");
    }
    this.#findNearest();
    this.openLesson(this.lesson, true);
  }
  openLesson(lesson: number, isHere = false) {
    const { realm, outside, nearest } = this;
    const island = (nearest?.site ?? -1) - SITE.islands;
    if (isHere && island >= 0 && !this.fight) return this.openIsland(island);
    if (!realm.known.includes(lesson)) {
      realm.known.push(lesson);
      this.#earn([1, 1, 1]);
    }
    this.#show({ at: "lesson", lesson, isHere });
    outside.speak(recordingOf.lesson(lesson));
  }
  canGather(site: number) {
    return !this.isAirborne && this.#isRefilled(site);
  }
  #isRefilled(site: number) {
    return Date.now() >= (this.realm.spent[site] ?? 0);
  }
  gather() {
    const { realm, nearest } = this;
    const site = nearest?.site ?? -1;
    const goods = SITES[site]?.goods;
    if (!goods || !this.canGather(site)) return;
    realm.spent[site] = Date.now() + REFILL_MS;
    if (!realm.visits.includes(site)) realm.visits.push(site);
    if (site === SITE.west && !realm.known.includes(LESSON_WOOD)) realm.known.push(LESSON_WOOD);
    const gathered = times(goods, realm.breed === DRAGON.forest ? 2 : 1);
    realm.gold += 2;
    this.#earn(gathered);
    this.play();
    this.outside.notify(`+ ${purseOf(gathered)} +2 🪙`);
  }
  canClaim(site: number) {
    const gates = ERRANDS[site - SITE.lina];
    const { quests, visits } = this.realm;
    return gates !== undefined && !quests.includes(site) && gates.every((gate) => visits.includes(gate));
  }
  claimErrand() {
    const site = this.nearest?.site ?? -1;
    if (!this.canClaim(site)) return;
    this.realm.quests.push(site);
    this.#earn(ERRAND_REWARD);
    this.play();
    this.outside.notify(`+ ${purseOf(ERRAND_REWARD)}`);
  }
  #earn(goods: Goods) {
    earn(this.realm, goods);
    this.#save();
  }

  // ---- ways

  headTo(site: number) {
    this.destination = site;
    this.play();
    this.faceTarget();
  }
  /** The dragon finds the way by itself, until the rider steers. */
  flyTo(site: number) {
    if (this.fight || !this.world.isMounted) return;
    this.headTo(site);
    this.#isCruising = true;
  }
  get canWarp() {
    return this.realm.quests.includes(SITE.astra) && !this.fight;
  }
  warpTo(gate: number) {
    const [x, z] = GATES[gate - 1] ?? [];
    if (!this.canWarp || x === undefined || z === undefined) return;
    this.destination = gate;
    Object.assign(this.world, { x, z, y: ground(x, z) + 6, isMounted: true, heading: atan2(-x, z) });
    this.play();
  }
  faceTarget() {
    const { world, fight } = this;
    const [x = 0, z = 0] = SITES[this.destination]?.place ?? [];
    const nearestFoe = world.enemies.toSorted((a, b) => distance(world, a) - distance(world, b))[0];
    const target = fight ? nearestFoe : { x, z };
    if (!target) return;
    world.heading = atan2(target.x - world.x, world.z - target.z);
    world.orbit = 0;
    world.pitch = 0;
  }

  // ---- the castle and its buildings

  #placeBlocks() {
    const { world, realm } = this;
    const blocks: Block[] = [{ x: 0, z: -7, radius: 8, height: 21, part: "castle" }];
    realm.lots.forEach((lot, i) => {
      const [x = 0, z = 0] = LOTS[i] ?? [];
      const isTower = lot?.[0] === BUILDING.tower;
      if (lot)
        blocks.push({
          x,
          z,
          part: { lot: i },
          radius: isTower ? 2.4 : 4.45,
          height: isTower ? 14 + 2 * lot[1] : 10,
        });
    });
    realm.towns.forEach(({ tiles }, island) => {
      const [x = 0, z = 0] = ISLANDS[island] ?? [];
      for (const [plot, tile] of tiles.entries()) {
        if (!tile || [PIECE.garden, PIECE.road].includes(pieceOf(tile))) continue;
        const [dx, dz] = plotPlace(plot);
        blocks.push({ x: x + dx, z: z + dz, radius: 3.7, height: 20, part: "island" });
      }
    });
    for (const [province, [x, z]] of PROVINCES.entries())
      if (province !== HARBOUR) blocks.push(...provinceBlocks(province, x, z, realm.levels[province] ?? 0));
    world.blocks = blocks;
  }
  /** Nothing can be built where the rider or the dragon stands. */
  #isInTheWay(x: number, z: number, radius: number, height: number) {
    const { world } = this;
    return [world, ...(world.isMounted ? [] : [world.dragon])].some(
      (one) => distance(one, { x, z }) < radius && one.y < height,
    );
  }
  #saveBuildings() {
    this.#save();
    this.#placeBlocks();
  }
  chooseLot(lot: number) {
    this.world.lot = lot;
    this.#show({ at: "construction" });
  }
  /** Builds on the chosen place, or builds up what stands there. */
  construct(kind: number) {
    const { realm, world, texts, outside } = this;
    const old = realm.lots[world.lot];
    const level = old ? old[1] + 1 : 1;
    const [x = 0, z = 0] = LOTS[world.lot] ?? [];
    if (level > MAX_LEVEL || (old && old[0] !== kind) || this.fight) return;
    if (this.#isInTheWay(x, z, 5, 22)) return outside.notify(texts.clearBuildingPlot);
    if (!pay(realm, times(COSTS[kind] ?? NO_GOODS, Math.max(1, level - 1)))) return;
    realm.lots[world.lot] = [kind, level];
    if (kind === BUILDING.wall) realm.health += 25;
    this.#saveBuildings();
    this.#show({ at: "construction" });
    outside.notify(`${texts.built} · ${LESSONS[LESSON_BUILDINGS + kind]?.word.de}`);
  }
  tearDown() {
    const { realm, world } = this;
    realm.lots[world.lot] = null;
    realm.health = Math.min(realm.health, maxHealth(realm));
    this.#saveBuildings();
    this.#show({ at: "construction" });
  }
  repair() {
    const { realm } = this;
    if (!pay(realm, [0, 2, 0])) return;
    realm.health = Math.min(maxHealth(realm), realm.health + 35);
    this.#save();
    this.#show({ at: "construction" });
  }

  // ---- the saga, the market and the provinces

  claimOrder() {
    const { realm } = this;
    if (!isOrderDone(realm)) return;
    realm.gold += 6;
    realm.chapter++;
    this.#earn(ORDER_REWARD);
    this.open("saga");
  }
  sellFood() {
    const { realm } = this;
    if (!pay(realm, [0, 0, 3])) return;
    realm.sold = true;
    realm.gold += 5;
    this.#save();
    this.#show({ at: "saga" });
  }
  buy(goods: Goods) {
    if (this.realm.gold < 4) return;
    this.realm.gold -= 4;
    this.#earn(goods);
    this.#show({ at: "saga" });
  }
  ride(dragon: number) {
    if (this.fight || !canRide(this.realm, dragon)) return;
    this.realm.breed = dragon;
    this.world.breed = dragon;
    this.#save();
    this.#show({ at: "saga" });
  }
  buildUpProvince() {
    const { realm, texts, outside } = this;
    const province = this.#provinceHere;
    const level = realm.levels[province];
    const cost = PROVINCE_COSTS[level ?? MAX_PROVINCE_LEVEL];
    if (this.fight || this.isAirborne || level === undefined || !cost || !realm.free[province]) return;
    if (realm.gold < cost.gold || !pay(realm, cost.goods)) return;
    realm.gold -= cost.gold;
    realm.levels[province] = level + 1;
    this.#saveBuildings();
    this.play();
    outside.notify(`${texts.sites[SITE.provinces + province]} ★ ${level + 1}`);
  }

  // ---- fights

  liberate() {
    const province = this.#provinceHere;
    if (this.fight || this.isAirborne || this.realm.free[province] !== false) return;
    const siege = new Siege(province, this.world, this.realm, {
      call: (call) => this.outside.speak(recordingOf.call(call)),
      wellHeard: () => this.outside.notify(this.texts.wellHeard),
    });
    this.fight = siege;
    this.play();
    this.faceTarget();
    siege.send(province === 1 && this.world.isMounted ? CALLS.climb : CALLS.attack);
  }
  callRaid() {
    this.fight = new Raid(this.world, this.realm);
    this.play();
    this.faceTarget();
    this.outside.notify(this.texts.protectKeep);
  }
  #endFight(isWon: boolean) {
    const { realm, siege, texts, outside, world } = this;
    this.fight = undefined;
    world.enemies = [];
    if (siege && isWon) {
      realm.free[siege.province] = true;
      realm.gold += 12;
      earn(realm, [6, 5, 3]);
    } else if (isWon) {
      realm.wave++;
      realm.gold += 10;
      earn(realm, [6, 7, 4]);
    }
    this.#save();
    if (siege) outside.notify(isWon ? texts.liberated : texts.retreated);
    else outside.notify(isWon ? texts.victory : texts.keepLost);
  }

  // ---- riding

  mount() {
    if (this.screen.at !== "play") return;
    const { world, outside, texts } = this;
    this.#isCruising = false;
    if (this.isAirborne) return outside.notify(texts.landFirst);
    const { x, z, heading } = world;
    const here = { x, y: ground(x, z), z, heading };
    if (!world.isMounted && distance(world, world.dragon) > REACH_OF_DRAGON) {
      world.dragon = here;
      outside.notify(texts.dragonCame);
    } else if (!world.isMounted) Object.assign(world, world.dragon, { isMounted: true, speed: 0 });
    else {
      const beside = [0, 2, -1, 1].map((quarter) => {
        const angle = heading + (quarter * PI) / 2;
        return { x: x + 5.95 * cos(angle), z: z + 5.95 * sin(angle) };
      });
      const free = beside.find((spot) => !this.#blockAt(spot) && ground(spot.x, spot.z) > 0.5);
      if (!free) return outside.notify(texts.needsRoom);
      world.dragon = here;
      Object.assign(world, free, { y: ground(free.x, free.z), isMounted: false, speed: 0 });
    }
    outside.changed();
  }
  land() {
    const { world, outside, texts } = this;
    if (this.screen.at !== "play" || !world.isMounted) return;
    this.#isCruising = false;
    const height = ground(world.x, world.z);
    if (this.isAirborne && (height < 0.5 || this.#blockAt(world))) return outside.notify(texts.needsOpenGround);
    world.y = this.isAirborne ? height : height + 8;
    world.speed = 0;
    outside.changed();
  }
  /** A tap on ↑ or ↓. */
  nudge(way: "rise" | "sink") {
    const { world } = this;
    if (way === "rise" ? !world.isMounted : !this.isAirborne) return;
    this.#isCruising = false;
    if (way === "rise") world.y = Math.min(HIGHEST, world.y + 1.2);
    else {
      const roofs = world.blocks.filter((block) => distance(block, world) < block.radius).map(({ height }) => height);
      world.y = Math.max(ground(world.x, world.z), 1.12, ...roofs, world.y - 1.2);
    }
  }
  #blockAt(spot: { x: number; z: number }) {
    return this.world.blocks.some((block) => distance(block, spot) < block.radius);
  }
  /** Fire from the dragon, or the sword. */
  attack() {
    const { world, realm, siege, outside, language } = this;
    if (this.screen.at !== "play") return;
    this.#isCruising = false;
    if (this.#cooldown > 0) return;
    const { isMounted, x, y, z, heading } = world;
    this.#cooldown = isMounted ? (realm.relic === RELIC.ember ? 0.45 : 0.66) : 0.49;
    world.attack = 0.46;
    const ahead = { x: sin(heading), z: -cos(heading) };
    const range = isMounted ? 24 : 4.6;
    world.aim = { x: x + ahead.x * range, y: y + 1, z: z + ahead.z * range };
    const forge = strengthOf(realm, BUILDING.forge);
    const fire = (36 + forge * 9) * (realm.breed === DRAGON.ash ? 2 : 1);
    let hits = 0;
    for (const enemy of world.enemies) {
      const [dx, dz] = [enemy.x - x, enemy.z - z];
      const away = hypot(dx, dz);
      const isAhead = away <= 2 || (dx * ahead.x + dz * ahead.z) / away >= (isMounted ? 0.65 : 0.1);
      if (!isAhead || hypot(away, y - ground(enemy.x, enemy.z)) > range) continue;
      siege?.heed(CALLS.attack);
      enemy.health -= (siege?.isBoosted ? 2 : 1) * (isMounted ? fire : 48 + forge * 12);
      if (hits === 0) world.aim = { x: enemy.x, y: ground(enemy.x, enemy.z) + 1, z: enemy.z };
      hits++;
    }
    if (!hits && !this.fight && this.nearest) {
      const { de, [language]: meaning } = LESSONS[this.lesson]?.word ?? { de: "", ar: "", en: "" };
      outside.notify(language === "de" ? de : `${de} · ${meaning}`);
      outside.speak(recordingOf.lesson(this.lesson));
    }
    outside.changed();
  }

  step(seconds: number) {
    const { at } = this.screen;
    if (at === "duel") return this.#stepDuel(seconds);
    if (at !== "play" && at !== "construction" && at !== "design") return;
    this.now += seconds;
    if (at !== "play") return;
    if (this.#move(seconds)) return;
    const { world } = this;
    if (!this.isLooking) world.orbit *= exp(-seconds * 4);
    world.attack = Math.max(0, world.attack - seconds);
    world.bolt -= seconds;
    this.#cooldown -= seconds;
    if (this.held.has("attack")) this.attack();
    if (world.run) this.#checkSpires();
    const outcome = this.screen.at === "play" ? this.fight?.step(seconds) : undefined;
    if (outcome) this.#endFight(outcome === "won");
    this.#production += seconds;
    if (this.#production >= PRODUCTION_S) {
      this.#production = 0;
      this.#produce();
    }
    this.#lookAround += seconds;
    if (this.#lookAround > LOOK_AROUND_S && this.screen.at === "play") {
      this.#lookAround = 0;
      this.#findNearest();
      this.outside.changed();
    }
  }
  /** Says whether the dragon has arrived where it was sent. */
  #move(seconds: number): boolean {
    const { world, held, stick } = this;
    const pull = (more: Held, less: Held) => Number(held.has(more)) - Number(held.has(less));
    const turn = clamp(stick.x + pull("right", "left"), -1, 1);
    let ahead = clamp(stick.y + pull("ahead", "back"), -1, 1);
    let lift = pull("rise", "sink");
    if (turn || ahead || lift) this.#isCruising = false;
    if (this.#isCruising) {
      const [x = 0, z = 0] = SITES[this.destination]?.place ?? [];
      this.faceTarget();
      if (distance(world, { x, z }) < 1.6) {
        this.#arrive(x, z);
        return true;
      }
      if (world.y < 33) lift = 1;
      if (world.y > 29) ahead = 1;
    }
    world.heading += turn * seconds * (world.isMounted ? 2 : 2.8);
    world.bank += (turn - world.bank) * (1 - exp(-seconds * 6));
    let speed = this.#topSpeed() * ahead * (held.has("fast") ? 1.6 : 1);
    if (this.#isCruising && this.destination >= SITE.islands) {
      const [x = 0, z = 0] = SITES[this.destination]?.place ?? [];
      if (distance(world, { x, z }) > 31) speed *= 2.2;
    }
    world.speed += (speed - world.speed) * (1 - exp(-seconds * 8));
    const x = world.x + sin(world.heading) * world.speed * seconds;
    const z = world.z - cos(world.heading) * world.speed * seconds;
    const floor = ground(x, z);
    const isFlying = this.isAirborne || (world.isMounted && lift > 0);
    const climbed = Math.min(HIGHEST, world.y + lift * seconds * 10);
    const y = isFlying ? Math.max(floor, 1.12, climbed) : floor;
    const isBlocked = world.blocks.some((block) => distance(block, { x, z }) < block.radius && y < block.height);
    if (!isBlocked && hypot(x, z) < EDGE_OF_THE_SEA && (isFlying || floor > 0.52)) Object.assign(world, { x, y, z });
    else {
      world.speed = 0;
      if (world.isMounted && lift > 0) world.y = climbed;
    }
    return false;
  }
  #topSpeed() {
    const { world, realm } = this;
    if (!world.isMounted) return 5;
    if (!this.isAirborne) return 6;
    const learned = realm.quests.includes(SITE.lina) ? 26 : 19;
    return learned * (realm.breed === DRAGON.tide ? 1.18 : 1) * (realm.relic === RELIC.wind ? 1.25 : 1);
  }
  #arrive(x: number, z: number) {
    const { world, destination } = this;
    Object.assign(world, { x, z, y: ground(x, z), speed: 0 });
    // the waterfront or the city is in view when the rider touches down
    if (destination >= SITE.provinces) world.heading = destination === SITE.provinces + HARBOUR ? -2.62 : 0;
    this.#isCruising = false;
    this.#findNearest();
    this.openLesson(this.lesson, true);
  }
  #produce() {
    const { goods, gold } = harvestOf(this.realm);
    this.realm.gold += gold;
    this.#earn(goods);
    if (goods.some(Boolean)) this.outside.notify(`+ ${purseOf(goods)}`);
  }

  // ---- the islands

  openIsland(island: number) {
    if (this.fight) return;
    const { stage = 0 } = this.realm.towns[island] ?? {};
    this.world.run = undefined;
    this.#show({ at: "island", island });
    if (stage < STAGES_PER_ISLAND) this.outside.speak(recordingOf.journey(island * STAGES_PER_ISLAND + stage));
  }
  hasLandedOn(island: number) {
    const [x = 0, z = 0] = ISLANDS[island] ?? [];
    return !this.isAirborne && distance(this.world, { x, z: z + LANDING_Z }) < 12;
  }
  canFinish(island: number) {
    const town = this.realm.towns[island];
    if (!town) return false;
    return town.stage === 0 ? this.hasLandedOn(island) : isGoalReached(island, town);
  }
  finishTask(island: number) {
    if (this.canFinish(island)) this.#finishTask(island);
  }
  #finishTask(island: number) {
    const town = this.realm.towns[island];
    if (!town || town.stage >= STAGES_PER_ISLAND) return;
    town.stage++;
    this.realm.gold += 5;
    this.#save();
    this.openIsland(island);
  }
  /** Once the rider has landed on an island, the way there takes no time. */
  goTo(island: number, y = 4) {
    const [x, z] = ISLANDS[island] ?? [];
    if (this.fight || !this.realm.towns[island]?.stage || x === undefined || z === undefined) return;
    Object.assign(this.world, { x, y, z: z + LANDING_Z, isMounted: true, heading: 0, speed: 0, run: undefined });
    this.destination = SITE.islands + island;
    this.play();
  }
  flyThroughSpires(island: number) {
    const { realm, world, outside } = this;
    if (this.fight || realm.towns[island]?.stage !== SPIRE_STAGE) return;
    this.goTo(island, 22);
    world.run = { island, count: 0, next: SPIRE_ROUTES[island]?.[0] ?? 0, last: -1, isHintShown: false };
    this.#faceSpire();
    outside.speak(recordingOf.journey(island * STAGES_PER_ISLAND + SPIRE_STAGE));
    outside.changed();
  }
  showSpire() {
    const { run } = this.world;
    if (!run) return;
    run.isHintShown = true;
    this.#faceSpire();
    this.outside.speak(recordingOf.journey(run.island * STAGES_PER_ISLAND + SPIRE_STAGE));
  }
  #faceSpire() {
    const { run, x, z } = this.world;
    if (!run) return;
    const [centreX = 0, centreZ = 0] = ISLANDS[run.island] ?? [];
    const [dx = 0, dz = 0] = SPIRES[run.next] ?? [];
    this.world.heading = atan2(centreX + dx - x, z - centreZ - dz);
    this.world.orbit = 0;
  }
  #checkSpires() {
    const { world, outside, texts } = this;
    const { run } = world;
    if (!run) return;
    const [centreX = 0, centreZ = 0] = ISLANDS[run.island] ?? [];
    const [x, z] = [world.x - centreX, world.z - centreZ];
    if (hypot(x, z) > 100) {
      world.run = undefined;
      return;
    }
    const at = this.isAirborne ? SPIRES.findIndex(([dx, dz]) => hypot(x - dx, z - dz) < 7.5) : -1;
    if (at === run.last) return;
    run.last = at;
    if (at < 0) return;
    if (at === run.next) run.count++;
    else {
      run.count = 0;
      outside.notify(texts.wrongOrder);
    }
    if (run.count === SPIRES.length) return this.#finishTask(run.island);
    run.next = SPIRE_ROUTES[run.island]?.[run.count] ?? 0;
    if (run.isHintShown) this.#faceSpire();
  }
  design(island: number) {
    if (this.fight || !this.realm.towns[island]?.stage) return;
    this.undoable = [];
    this.piece = PIECE.house;
    Object.assign(this.world, { island, tile: MIDDLE_PLOT });
    this.#show({ at: "design", island });
  }
  choosePiece(piece: number) {
    this.piece = piece;
    this.outside.changed();
  }
  chooseTile(tile: number) {
    this.world.tile = clamp(tile, 0, PLOTS - 1);
    this.outside.changed();
  }
  putPiece() {
    this.#setTile(this.piece);
  }
  turnPiece() {
    const { world, realm } = this;
    this.#setTile(turnedTile(realm.towns[world.island]?.tiles[world.tile] ?? PIECE.nothing));
  }
  #setTile(next: number) {
    const { world, realm, outside, texts } = this;
    const town = realm.towns[world.island];
    if (!town || town.tiles[world.tile] === next) return;
    const [x = 0, z = 0] = ISLANDS[world.island] ?? [];
    const [dx, dz] = plotPlace(world.tile);
    if (next && next !== PIECE.road && this.#isInTheWay(x + dx, z + dz, 4.8, 20))
      return outside.notify(texts.clearPlot);
    this.undoable = [...this.undoable, town.tiles].slice(-MAX_UNDO);
    town.tiles = town.tiles.with(world.tile, next);
    this.#saveBuildings();
    outside.changed();
  }
  undo() {
    const town = this.realm.towns[this.world.island];
    const before = this.undoable.at(-1);
    if (!town || !before) return;
    this.undoable = this.undoable.slice(0, -1);
    town.tiles = before;
    this.#saveBuildings();
    this.outside.changed();
  }

  // ---- the duel in the storm

  chooseRelic(relic: number) {
    if (!this.realm.wins) return;
    this.realm.relic = relic;
    this.world.relic = relic;
    this.#save();
    this.#show({ at: "briefing" });
  }
  startDuel(isElite: boolean) {
    if (this.fight || (isElite && !this.realm.wins)) return;
    this.duel = new Duel(this.realm, isElite);
    this.#open({ at: "duel" });
    this.#tellDuel("warn");
  }
  pauseDuel() {
    this.outside.silence();
    this.#show({ at: "duelPause" });
  }
  resumeDuel() {
    if (!this.duel) return;
    this.#open({ at: "duel" });
    if (this.duel.mode === "warn") this.#speakCry();
  }
  leaveDuel() {
    this.duel = undefined;
    this.play();
  }
  steerDuel(direction: number) {
    this.#tellDuel(this.duel?.steer(direction));
  }
  commandDuel(command: DuelCommand) {
    this.#tellDuel(this.duel?.command(command));
  }
  showMeaning() {
    if (this.duel?.mode !== "warn") return;
    this.isMeaningShown = true;
    this.#speakCry();
    this.outside.changed();
  }
  #speakCry() {
    if (this.duel) this.outside.speak(recordingOf.cry(this.duel.cry));
  }
  #stepDuel(seconds: number) {
    this.#tellDuel(this.duel?.step(seconds));
  }
  #tellDuel(event: DuelEvent | undefined) {
    if (!event) return;
    this.outside.duelSound(event);
    if (event === "win" || event === "loss") return this.#endDuel(event === "win");
    if (event === "warn") {
      this.isMeaningShown = false;
      this.#speakCry();
    }
    this.outside.changed();
  }
  #endDuel(isWon: boolean) {
    const { duel, realm, outside } = this;
    if (!duel) return;
    outside.silence();
    const gold = isWon ? (duel.isElite ? DUEL_GOLD.elite : DUEL_GOLD.normal) : 0;
    if (isWon) {
      realm.gold += gold;
      realm.wins++;
      realm.best = Math.max(realm.best, scoreOf(duel));
      this.#save();
    }
    this.duel = undefined;
    this.#show({ at: "verdict", isWon, gold, dodged: duel.dodged, turns: duel.turn });
  }
}

export const journeyOf = (island: number, stage: number) => JOURNEYS[island * STAGES_PER_ISLAND + stage];

function provinceBlocks(province: number, x: number, z: number, level: number): Block[] {
  const part = { province };
  const blocks: Block[] = [{ x, z: z - 15, radius: 4, height: 13 + 2 * province + level * 5, part }];
  for (const side of [-1, 1]) {
    blocks.push({ x: x + side * 7, z: z - 13, radius: 2.6, height: level ? 18 + level * 3 : 11, part });
    if (level)
      for (let i = 0; i <= level; i++)
        blocks.push({ x: x + side * 15, z: z - 8 + 9 * i, radius: 3.6, height: 9, part });
    if (level === MAX_PROVINCE_LEVEL) blocks.push({ x: x + side * 9, z: z + 16, radius: 2.6, height: 18, part });
  }
  return blocks;
}
