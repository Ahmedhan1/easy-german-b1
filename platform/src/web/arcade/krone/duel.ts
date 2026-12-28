import { CRIES } from "./lines";
import { BUILDING, DRAGON, type Realm, strengthOf } from "./realm";

/** The duel with Voltar in the storm: first the German directions, then fire. It has a time of its own. */
export type DuelCommand = "fire" | "heal" | "burst";
export type DuelEvent = "warn" | "move" | "dodge" | "hit" | "open" | "miss" | DuelCommand | "win" | "loss";
type Mode = "warn" | "strike" | "open" | "recover";
const MAX_CHARGE = 3;
/** The harder cries have two directions. */
const HARD_CRIES_FROM = 4;

/** What a realm brings into the duel. */
export function kitOf(realm: Pick<Realm, "lots" | "breed">) {
  const strength = (kind: number) => strengthOf(realm, kind);
  return {
    armour: 100 + Math.min(40, 8 * strength(BUILDING.wall)),
    power: 24 + Math.min(12, 3 * strength(BUILDING.forge)) + (realm.breed === DRAGON.ash ? 6 : 0),
    repair: 24 + (realm.breed === DRAGON.forest ? 12 : 0),
    support: Math.min(6, strength(BUILDING.tower) * 2),
    time: [0.4, 0, 0, 0.85][realm.breed] ?? 0,
  };
}

export class Duel {
  readonly kit: ReturnType<typeof kitOf>;
  readonly total: number;
  health: number;
  boss: number;
  turn = 0;
  phase = 1;
  mode: Mode = "warn";
  /** Seconds left of this part of the turn, and how many it had. */
  left = 0;
  span = 0;
  cry = -1;
  steps: number[] = [];
  chain = 0;
  dodged = 0;
  charge = 0;
  /** Seconds left in which these are seen. */
  shot = 0;
  hit = 0;
  heal = 0;
  age = 0;
  /** Where the rider is, from −1 to 1, and how far the dragon leans. */
  x = 0;
  y = 0;
  roll = 0;
  #aimX = 0;
  #aimY = 0;

  constructor(
    realm: Pick<Realm, "lots" | "breed">,
    readonly isElite: boolean,
    private readonly random: () => number = Math.random,
  ) {
    this.kit = kitOf(realm);
    this.total = isElite ? 360 : 240;
    this.boss = this.total;
    this.health = this.kit.armour;
    this.#nextTurn();
  }
  get path() {
    return CRIES[this.cry]?.path ?? [];
  }
  /** What a hit takes. */
  get damage() {
    return (this.isElite ? 32 : 21) + 3 * this.phase;
  }
  get #isRight() {
    return this.path.every((direction, i) => this.steps[i] === direction);
  }

  #enter(mode: Mode, span: number) {
    this.mode = mode;
    this.left = this.span = span;
  }
  #straighten() {
    this.steps = [];
    this.#aimX = this.#aimY = 0;
  }
  #nextTurn() {
    const share = this.boss / this.total;
    this.phase = share > 0.67 ? 1 : share > 0.33 ? 2 : 3;
    const isHard = this.phase === 3 || (this.phase === 2 && this.turn % 2 === 1);
    const from = isHard ? HARD_CRIES_FROM : 0;
    const pick = Math.floor(this.random() * HARD_CRIES_FROM);
    this.cry = from + pick === this.cry ? from + ((pick + 1) % HARD_CRIES_FROM) : from + pick;
    this.turn++;
    this.#straighten();
    const time = (isHard ? 5.2 : 4.3) - 0.32 * (this.phase - 1) + this.kit.time;
    this.#enter("warn", time - (this.isElite ? 0.85 : 0));
  }

  /** A direction: 0 left, 1 right, 2 up, 3 down. One more than the cry has begins it again. */
  steer(direction: number): DuelEvent | undefined {
    if (this.mode !== "warn") return;
    if (this.steps.length === this.path.length) this.#straighten();
    this.steps = [...this.steps, direction];
    if (direction < 2) this.#aimX = direction ? 1 : -1;
    else this.#aimY = direction === 2 ? 1 : -1;
    return "move";
  }
  command(command: DuelCommand): DuelEvent | undefined {
    if (this.mode !== "open") return;
    if (command === "heal") {
      if (this.health >= this.kit.armour) return;
      this.health = Math.min(this.kit.armour, this.health + this.kit.repair);
      this.heal = 0.8;
    } else {
      const isBurst = command === "burst";
      if (isBurst && this.charge < MAX_CHARGE) return;
      this.boss = Math.max(0, this.boss - this.kit.power * (isBurst ? 3 : 1) - this.kit.support);
      this.shot = isBurst ? 0.95 : 0.62;
      if (isBurst) this.charge = 0;
    }
    this.#enter("recover", 1);
    return command;
  }
  get canBurst() {
    return this.charge === MAX_CHARGE;
  }

  step(seconds: number): DuelEvent | undefined {
    this.age += seconds;
    this.left -= seconds;
    for (const name of ["shot", "heal", "hit"] as const) this[name] = Math.max(0, this[name] - seconds);
    this.roll += (this.#aimX - this.x - this.roll) * (1 - Math.exp(-seconds * 12));
    this.x += (this.#aimX - this.x) * (1 - Math.exp(-seconds * 6));
    this.y += (this.#aimY - this.y) * (1 - Math.exp(-seconds * 6));
    if (this.left > 0) return;
    if (this.mode === "warn") return this.#strike();
    if (this.health === 0) return "loss";
    if (this.boss === 0) return "win";
    if (this.mode === "strike" && this.chain) {
      this.#enter("open", this.isElite ? 1.9 : 3.25);
      return "open";
    }
    if (this.mode === "open") {
      this.#enter("recover", 0.5);
      return "miss";
    }
    this.#nextTurn();
    return "warn";
  }
  #strike(): DuelEvent {
    const isRight = this.#isRight;
    if (isRight) {
      this.chain++;
      this.dodged++;
      this.charge = Math.min(MAX_CHARGE, this.charge + 1);
    } else {
      this.health = Math.max(0, this.health - this.damage);
      this.chain = 0;
      this.hit = 0.7;
    }
    this.#enter("strike", 0.77);
    return isRight ? "dodge" : "hit";
  }
}
export const scoreOf = ({ dodged, turn, health, isElite }: Duel) =>
  Math.round((1000 * dodged) / turn) + health + (isElite ? 500 : 0);
