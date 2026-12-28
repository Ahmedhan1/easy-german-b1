import { RELICS, type Stage } from "./campaign";
import { MISSIONS, type Mission } from "./missions";

/** Where the rider meets what comes along is depth 0; it begins far ahead, below −15. */
export interface Thing {
  kind: "ring" | "crystal" | "mine" | "gate";
  x: number;
  y: number;
  z: number;
  /** How far it moves up and down. */
  drift?: number;
  /** An attack flies to where the rider was. */
  target?: { x: number; y: number };
  isPassed?: boolean;
  /** What stands on a gate. */
  name?: string;
}
const POWERS = { heart: 0, shield: 1, magnet: 2 };
const HEROES = { lina: 0, bruno: 1, astra: 2 };

export interface StageFlight {
  stage: Stage;
  hero: number;
  /** The way taken before a boss. */
  way: number;
  /** All stars so far. */
  stars: number;
}
export type Plan = StageFlight | { pace: "normal" | "easy" | "daily"; seed: number };
export type FlightEvent =
  | { is: "burst"; x: number; y: number; isBad: boolean }
  | { is: "realm"; realm: number }
  | { is: "call"; line: string; when: "before" | "after" }
  | { is: "answered"; isRight: boolean; line: string }
  | { is: "burnt"; mines: number }
  | { is: "hit" | "attack" | "ring" | "crystal" | "shield" | "powers" }
  | { is: "end"; isWon: boolean };

const WIDTH = 5.7;
const LOWEST = 0.85;
const HIGHEST = 5.9;
const MIDDLE = 3;
const GATE_REACH = 2.18;
const MAX_ENERGY = 3;
const CALLS_PER_REALM = 3;
const LAST_REALM = 2;
export const WAVES = 4;
const FALL_S = 1.65;
const MINE_POINTS = 35;

/** The sentence with its missing word. */
const wholeLine = ({ call, answer }: Mission) => call.replace("…", answer).replace(" .", ".");
export const RECORDED_LINES = MISSIONS.flat().map(wholeLine);

/** A flight without its picture: what comes along, what is touched, and what that means. */
export class Flight {
  things: Thing[] = [];
  readonly place = { x: 0, y: MIDDLE };
  readonly #aim = { x: 0, y: MIDDLE };
  readonly held = new Set<string>();
  readonly mistakes: string[] = [];
  readonly powers = new Set<number>();
  realm = 0;
  hearts: number;
  energy: number;
  score = 0;
  combo = 0;
  /** What was reached of the goal of this realm or stage. */
  marks = 0;
  goal = CALLS_PER_REALM;
  rings = 0;
  waves = 0;
  distance = 0;
  bank = 0;
  pitch = 0;
  /** Seconds left. */
  shield = 0;
  beam = 0;
  reload = 0;
  focus = 0;
  focusPause = 0;
  /** Counts up when the boss falls, from 0. */
  fall = 0;
  isFalling = false;
  isAtGates = false;
  mission: Mission | undefined;
  #seed: number;
  #deck: Mission[] = [];
  #clock = 0;
  #answers = 0;
  #hasAttacked = false;
  readonly #isEasy: boolean;
  readonly stage: StageFlight | undefined;

  constructor(
    plan: Plan,
    private readonly tell: (event: FlightEvent) => void,
  ) {
    if ("stage" in plan) {
      const { stage, hero, stars } = plan;
      this.stage = plan;
      this.#isEasy = false;
      this.#seed = 783 + stage.index;
      this.realm = stage.realm;
      this.goal = stage.goal;
      this.hearts = 4 + Number(hero === HEROES.bruno) + Number(stars >= RELICS[0]);
      this.energy = MAX_ENERGY;
      if (hero === HEROES.lina) this.powers.add(POWERS.magnet);
      if (hero === HEROES.astra) this.powers.add(POWERS.shield);
      if (this.#choseAt(0, 0)) this.hearts += 2;
      if (this.#choseAt(2, 0)) {
        this.goal = 4;
        this.hearts++;
      }
    } else {
      this.stage = undefined;
      this.#isEasy = plan.pace === "easy";
      this.#seed = plan.seed;
      this.hearts = this.#isEasy ? 6 : 4;
      this.energy = 2;
    }
  }

  get kind() {
    return this.stage?.stage.kind;
  }
  get isFight() {
    return this.stage ? this.kind === "boss" : this.realm === LAST_REALM;
  }
  /** Rings, crystals and mines are counted; at a boss and in a quick flight it is about the calls. */
  get isRace() {
    return this.stage !== undefined && this.kind !== "boss";
  }
  get #fireIsFree() {
    return this.#choseAt(1, 1);
  }
  get canFire() {
    return !this.isAtGates && !this.isFalling && this.reload <= 0 && (this.energy > 0 || this.#fireIsFree);
  }
  /** The gate the rider is heading for. */
  get chosenGate() {
    if (!this.isAtGates) return -1;
    return this.things.findIndex(({ x, y }) => Math.hypot(x - this.#aim.x, y - this.#aim.y) < GATE_REACH);
  }
  #choseAt(realm: number, way: number) {
    return this.kind === "boss" && this.stage?.stage.realm === realm && this.stage.way === way;
  }

  #random() {
    this.#seed = (Math.imul(1664525, this.#seed) + 1013904223) >>> 0;
    return this.#seed / 2 ** 32;
  }
  #shuffled<T>(items: readonly T[]): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(this.#random() * (i + 1));
      [result[i], result[j]] = [result[j] as T, result[i] as T];
    }
    return result;
  }

  begin() {
    this.marks = 0;
    this.#deck = this.#shuffled(MISSIONS[this.realm] ?? []);
    Object.assign(this.place, { x: 0, y: MIDDLE });
    Object.assign(this.#aim, this.place);
    this.shield = 0;
    this.beam = 0;
    this.tell({ is: "realm", realm: this.realm });
    if (this.isRace) this.#race();
    else this.#wave();
  }
  /** A power was chosen: the next realm begins. */
  goOnWith(power: number) {
    this.powers.add(power);
    if (power === POWERS.heart) this.hearts += 2;
    if (power === POWERS.shield) this.energy = MAX_ENERGY;
    this.realm++;
    this.begin();
  }

  steer(x: number, y: number) {
    this.#aim.x = Math.max(-WIDTH, Math.min(WIDTH, x));
    this.#aim.y = Math.max(LOWEST, Math.min(HIGHEST, y));
  }
  takeGate(index: number) {
    const gate = this.things[index];
    if (this.isAtGates && gate) this.steer(gate.x, gate.y);
  }
  fire() {
    if (!this.canFire) return;
    if (!this.#fireIsFree) this.energy--;
    this.reload = this.stage?.hero === HEROES.bruno ? 1.65 : 3.5;
    this.beam = 0.34;
    const reach = this.stage && this.shield > 0 ? -55 : -30;
    const burnt = this.things.filter(({ kind, z }) => kind === "mine" && z >= reach);
    this.things = this.things.filter((thing) => !burnt.includes(thing));
    for (const { x, y } of burnt) this.tell({ is: "burst", x, y, isBad: true });
    this.score += burnt.length * MINE_POINTS;
    if (this.kind === "mines") this.marks += burnt.length;
    this.tell({ is: "burnt", mines: burnt.length });
  }
  raiseShield() {
    if (this.energy <= 0 || this.shield > 0) return;
    this.energy--;
    this.shield = this.powers.has(POWERS.shield) ? 4 : 2.2;
    this.tell({ is: "shield" });
  }
  /** Slows down what comes along. */
  concentrate() {
    if (!this.stage || this.focusPause > 0) return;
    this.focus = this.stage.hero === HEROES.astra ? 5 : 3;
    this.focusPause = this.stage.stars >= RELICS[2] ? 7 : 11;
    this.tell({ is: "shield" });
  }

  #add(thing: Thing) {
    this.things.push(thing);
    return thing;
  }
  #race() {
    this.#startWave();
    this.waves++;
    if ((this.stage?.stars ?? 0) >= RELICS[1] || this.kind === "mines")
      this.energy = Math.min(MAX_ENERGY, this.energy + 1);
    const side = this.waves % 2 ? 1 : -1;
    for (let i = 0; i < 6; i++) {
      const z = -16 - i * 13;
      const x = side * 3.4 * Math.sin(i * 0.92 + this.waves * 0.36);
      const y = 3.15 + 1.55 * Math.cos(i * 0.95 + this.waves);
      const isMoving = this.kind === "rings" && this.realm === LAST_REALM;
      const kind = this.kind === "crystals" && i % 2 === 0 ? "crystal" : "ring";
      this.#add({ kind, x, y, z, ...(isMoving && { drift: 1.45 }) });
      if (i % 2 || this.kind === "mines")
        this.#add({ kind: "mine", x: x > 0 ? -2.75 : 2.75, y: MIDDLE, z, drift: 0.6 + this.realm * 0.65 });
    }
  }
  #wave() {
    if (this.#choseAt(1, 0)) this.shield = 2.4;
    this.#startWave();
    if (!this.#deck.length) this.#deck = this.#shuffled(MISSIONS[this.realm] ?? []);
    this.mission = this.#deck.pop();
    const side = this.#random() > 0.5 ? 1 : -1;
    const curve = 0.74 + 0.61 * this.#random();
    const rise = this.#random() > 0.5 ? 1 : -1;
    for (let i = 0; i < 5; i++) {
      const z = -15 - 10 * i;
      const x = side * 4 * Math.sin(i * curve);
      const y = MIDDLE + rise * 1.9 * Math.sin(i * 1.4);
      this.#add({ kind: i === 2 ? "crystal" : "ring", x, y, z });
      if (i === 0) continue;
      const isInTheMiddle = i === 1 || i === 4;
      const beside = x > 0 ? -2.9 : 2.9;
      this.#add({
        kind: "mine",
        x: isInTheMiddle ? 0 : beside,
        y: isInTheMiddle ? MIDDLE : y,
        z,
        drift: this.realm * 0.78,
      });
      if (!this.isFight) continue;
      if (i === 3) this.#add({ kind: "mine", x: 0, y: 1, z });
      this.#add({ kind: "mine", x: x > 0 ? -5.6 : 5.6, y: 5 - y * 0.36, z });
    }
  }
  #startWave() {
    this.isAtGates = false;
    this.things = [];
    this.#clock = 0;
    this.#hasAttacked = false;
  }
  #openGates() {
    const { mission } = this;
    if (!mission) return;
    this.isAtGates = true;
    this.#clock = 0;
    this.things = [];
    const others = (MISSIONS[this.realm] ?? []).filter((other) => other !== mission);
    const wrong = mission.wrong ?? this.#shuffled(others.map(({ answer }) => answer)).slice(0, 2);
    for (const [i, name] of this.#shuffled([...wrong, mission.answer]).entries())
      this.#add({
        kind: "gate",
        x: (i - 1) * 5,
        y: MIDDLE + Math.sin(i * 3.6 + this.#answers) * 1.3,
        z: -33,
        name,
      });
    // in the last realm the sentence has a gap: it is heard when it is complete
    if (this.realm < LAST_REALM) this.tell({ is: "call", line: mission.call, when: "before" });
  }

  step(seconds: number) {
    if (this.isFalling) return this.#fallOn(seconds);
    const { place } = this;
    this.#clock += seconds;
    for (const name of ["beam", "reload", "shield", "focus", "focusPause"] as const)
      this[name] = Math.max(0, this[name] - seconds);
    const across = Number(this.held.has("ArrowRight")) - Number(this.held.has("ArrowLeft"));
    const up = Number(this.held.has("ArrowUp")) - Number(this.held.has("ArrowDown"));
    if (across || up) this.steer(this.#aim.x + across * seconds * 10, this.#aim.y + up * seconds * 7);
    this.bank = (this.#aim.x - place.x) * -0.11;
    this.pitch = (this.#aim.y - place.y) * 0.085;
    const near = 1 - Math.exp(-7 * seconds);
    place.x += (this.#aim.x - place.x) * near;
    place.y += (this.#aim.y - place.y) * near;
    const way = this.#speed() * seconds;
    this.distance += way;
    if (!this.isAtGates && this.isFight && !this.#hasAttacked && this.#clock > 1.05) {
      this.#hasAttacked = true;
      this.#add({ kind: "mine", x: 0, y: 9, z: -28, target: { ...place } });
      this.tell({ is: "attack" });
    }
    for (const thing of this.things) {
      thing.z += way;
      this.#moveThing(thing);
      if (thing.z < 0 || thing.isPassed) continue;
      if (thing.kind === "gate") return this.#answer();
      thing.isPassed = true;
      this.#meet(thing);
      if (this.hearts <= 0) return this.tell({ is: "end", isWon: false });
    }
    this.things = this.things.filter(({ isPassed }) => !isPassed);
    if (this.isRace && this.marks >= this.goal) this.tell({ is: "end", isWon: true });
    else if (this.things.length) return;
    else if (!this.isRace) this.#openGates();
    else if (this.waves === WAVES) this.tell({ is: "end", isWon: false });
    else this.#race();
  }
  #speed() {
    const atGates = this.#choseAt(0, 1) ? 5 : this.#choseAt(2, 1) ? 9 : 7.5;
    const speed = this.isAtGates ? atGates : 12 + this.realm * 2.1;
    return speed * (this.focus > 0 ? 0.43 : 1) * (this.#isEasy ? 0.65 : 1);
  }
  #moveThing(thing: Thing) {
    if (thing.drift) thing.y = MIDDLE + thing.drift * Math.sin(this.#clock * 2.8 + thing.z * 0.08);
    if (!thing.target) return;
    const left = Math.max(0, -thing.z / 28);
    thing.x = thing.target.x * (1 - left);
    thing.y = thing.target.y * (1 - left) + 9 * left;
  }
  #meet({ kind, x, y }: Thing) {
    const distance = Math.hypot(x - this.place.x, y - this.place.y);
    const reach = kind === "mine" ? 1.08 : this.powers.has(POWERS.magnet) ? 2.55 : 1.55;
    if (distance >= reach) return;
    if (kind === "mine" && !this.shield) {
      this.hearts--;
      this.shield = 1;
      this.combo = 0;
      this.tell({ is: "hit" });
    } else if (kind === "mine") {
      this.score += 25;
      this.tell({ is: "ring" });
    } else {
      this.rings++;
      if (this.kind === `${kind}s`) this.marks++;
      this.score += 10 * (1 + this.combo);
      if (kind === "crystal") this.energy = Math.min(MAX_ENERGY, this.energy + 1);
      this.tell({ is: kind === "crystal" ? "crystal" : "ring" });
    }
    this.tell({ is: "burst", x, y, isBad: kind === "mine" });
  }
  #answer() {
    const { mission, place } = this;
    if (!mission) return;
    const gate = this.things.find(({ x, y }) => Math.hypot(x - place.x, y - place.y) < GATE_REACH);
    const isRight = gate?.name === mission.answer;
    const line = mission.call.includes("…") ? wholeLine(mission) : `${mission.call} → ${mission.answer}`;
    this.#answers++;
    this.things = [];
    if (isRight) {
      this.marks++;
      this.combo++;
      this.score += 50 * this.combo;
      this.energy = Math.min(MAX_ENERGY, this.energy + 1);
      if (this.isFight) this.beam = 0.48;
    } else {
      this.hearts--;
      this.combo = 0;
      this.mistakes.push(line);
    }
    this.tell({ is: "burst", ...place, isBad: !isRight });
    if (this.realm === LAST_REALM) this.tell({ is: "call", line, when: "after" });
    this.tell({ is: "answered", isRight, line });
    if (this.hearts <= 0) return this.tell({ is: "end", isWon: false });
    if (this.marks < this.goal) return this.#wave();
    this.isAtGates = false;
    if (!this.stage && this.realm < LAST_REALM) this.tell({ is: "powers" });
    else this.isFalling = true;
  }
  #fallOn(seconds: number) {
    this.fall += seconds;
    this.beam = Math.max(0, 0.7 - this.fall);
    if (this.fall >= FALL_S) this.tell({ is: "end", isWon: true });
  }
}

/** The same flight for everybody on one day. */
export const seedOf = (day: string) => Number(day.replaceAll("-", ""));
