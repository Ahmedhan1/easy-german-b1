import { shuffled } from "../story";
import type { RideResult } from "./progress";
import { ARTICLES, type Noun } from "./words";

/** The street runs from the horizon (0) to the rider. */
export const RIDER_AT = 0.86;
const GONE_AT = 1.15;
const EXTRA_AT = 0.42;
const HEARTS = 3;
const COUNTDOWN_S = 2.4;
const RIGHT_POINTS = 100;
const BOTTLE_POINTS = 25;
const MAX_FACTOR = 4;
/** From this district on there are cones on the road. */
const CONES_FROM = 2;

export type Thing = { z: number; isPassed: boolean } & (
  | { kind: "gate"; word: Noun }
  | { kind: "bottle" | "cone"; lane: number }
);
export type RideEvent =
  | { is: "count" | "go" | "move" | "cone" }
  | { is: "bottle"; lane: number }
  | { is: "right"; word: Noun; factor: number; combo: number }
  | { is: "wrong"; word: Noun }
  | { is: "end"; isWon: boolean };

/** The ride through one district, without its picture: three doors come up the street, one for each article. */
export class Ride {
  readonly words: Noun[];
  readonly wrong: Noun[] = [];
  things: Thing[] = [];
  at = 0;
  lane = 1;
  /** The place of the bicycle, which follows the lane. */
  position = 1;
  score = 0;
  combo = 0;
  bestCombo = 0;
  right = 0;
  hearts = HEARTS;
  bottles = 0;
  time = 0;
  countdown = COUNTDOWN_S;
  isOver = false;
  isPaused = false;
  readonly #speed: number;
  /** Seconds until the next doors, after an answer. */
  #pause = 0;
  #isExtraDue = false;

  constructor(
    readonly district: number,
    words: readonly Noun[],
    private readonly tell: (event: RideEvent) => void,
  ) {
    this.words = shuffled(words);
    this.#speed = 0.27 + district * 0.025;
  }
  get word(): Noun | undefined {
    return this.words[this.at];
  }
  get factor() {
    return Math.min(MAX_FACTOR, 1 + Math.floor(this.combo / 3));
  }
  /** How far the marks of the street have moved. */
  get distance() {
    return this.time * this.#speed * 0.9;
  }
  get result(): RideResult {
    const { score, right, bestCombo, bottles, wrong } = this;
    return { isWon: this.hearts > 0, score, right, bestCombo, bottles, wrong };
  }

  move(lane: number) {
    const to = Math.max(0, Math.min(ARTICLES.length - 1, lane));
    if (this.isPaused || this.isOver || to === this.lane) return;
    this.lane = to;
    this.tell({ is: "move" });
  }
  step(seconds: number) {
    if (this.isPaused) return;
    this.time += seconds;
    this.position += (this.lane - this.position) * Math.min(1, seconds * 14);
    if (this.countdown > 0) this.#count(seconds);
    else if (!this.isOver) this.#drive(seconds);
  }
  #count(seconds: number) {
    const before = Math.ceil(this.countdown);
    this.countdown -= seconds;
    if (this.countdown <= 0) {
      this.tell({ is: "go" });
      this.#openGate();
    } else if (Math.ceil(this.countdown) !== before) this.tell({ is: "count" });
  }
  #openGate() {
    if (this.word) this.things.push({ kind: "gate", z: 0, isPassed: false, word: this.word });
    this.#isExtraDue = this.at > 0 || this.district > 0;
  }
  #drive(seconds: number) {
    const way = this.#speed * (1 + this.at * 0.035) * seconds;
    for (const thing of this.things) thing.z += way;
    if (this.#pause > 0) {
      this.#pause -= seconds;
      if (this.#pause <= 0) this.#openGate();
    }
    if (this.#isExtraDue && this.things.some(({ kind, isPassed, z }) => kind === "gate" && !isPassed && z > EXTRA_AT)) {
      this.#isExtraDue = false;
      const kind = this.district >= CONES_FROM && Math.random() < 0.55 ? "cone" : "bottle";
      this.things.push({ kind, z: 0, isPassed: false, lane: Math.floor(Math.random() * ARTICLES.length) });
    }
    for (const thing of this.things) {
      if (this.isOver || thing.isPassed || thing.z < RIDER_AT) continue;
      thing.isPassed = true;
      if (thing.kind === "gate") this.#judge(thing.word);
      else if (thing.lane === this.lane) this.#touch(thing.kind);
    }
    this.things = this.things.filter(({ z }) => z < GONE_AT);
  }
  #judge(word: Noun) {
    const isRight = word.article === ARTICLES[this.lane];
    this.at++;
    this.#pause = isRight ? 0.55 : 1.4;
    if (isRight) {
      this.right++;
      this.combo++;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      this.score += RIGHT_POINTS * this.factor;
      this.tell({ is: "right", word, factor: this.factor, combo: this.combo });
    } else {
      this.combo = 0;
      this.hearts--;
      this.wrong.push(word);
      this.tell({ is: "wrong", word });
    }
    if (this.hearts <= 0 || this.at >= this.words.length) this.#end();
  }
  #touch(kind: "bottle" | "cone") {
    if (kind === "bottle") {
      this.bottles++;
      this.score += BOTTLE_POINTS;
      this.tell({ is: "bottle", lane: this.lane });
      return;
    }
    this.hearts--;
    this.combo = 0;
    this.tell({ is: "cone" });
    if (this.hearts <= 0) this.#end();
  }
  #end() {
    this.isOver = true;
    this.tell({ is: "end", isWon: this.hearts > 0 });
  }
}
