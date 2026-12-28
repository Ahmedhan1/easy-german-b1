import { CALLS } from "./lines";
import { BUILDING, DRAGON, maxHealth, type Realm, SITE_OF_BRUNO } from "./realm";
import { CASTLE, ground, LOTS, PROVINCES } from "./terrain";
import { distance, type Enemy, flash, type World } from "./world";

const HALF = Math.PI / 2;
const chest = ({ x, z }: Enemy) => ({ x, y: ground(x, z) + 1, z });

export type Outcome = "won" | "lost" | undefined;
interface Fight {
  /** One step; says when it is over. */
  step(seconds: number): Outcome;
}

/** Raiders go to the castle. Towers shoot at them, walls slow them down and hurt them. */
export class Raid implements Fight {
  #now = 0;
  #guardAt = 0;
  readonly #towerAt: number[] = [];

  constructor(
    private readonly world: World,
    private readonly realm: Realm,
  ) {
    const count = raidersIn(realm.wave);
    const side = (realm.wave % 4) * HALF;
    world.enemies = Array.from({ length: count }, (_, i): Enemy => {
      const angle = side + ((i % 5) - 2) * 0.34;
      const away = 53 + i * 2.3;
      const isBoss = i === count - 1;
      return {
        x: Math.sin(angle) * away,
        z: Math.cos(angle) * away,
        toX: CASTLE.x,
        toZ: CASTLE.z,
        pause: 0,
        health: 65 + realm.wave * 5 + (isBoss ? 70 : 0),
        isBoss,
      };
    });
  }
  step(seconds: number): Outcome {
    const { world, realm } = this;
    this.#now += seconds;
    world.enemies = world.enemies.filter(({ health }) => health > 0);
    if (realm.health <= 0) {
      realm.health = Math.ceil(maxHealth(realm) / 2);
      return "lost";
    }
    if (!world.enemies.length) return "won";
    this.#guard();
    for (const enemy of world.enemies) this.#advance(enemy, seconds);
    realm.lots.forEach((lot, i) => {
      if (lot?.[0] === BUILDING.tower) this.#shoot(i, lot[1]);
    });
  }
  /** Bruno defends the castle once his errand is done. */
  #guard() {
    const { world, realm } = this;
    if (!realm.quests.includes(SITE_OF_BRUNO) || this.#guardAt > this.#now) return;
    const enemy = world.enemies.find((other) => distance(other, CASTLE) < 29);
    if (!enemy) return;
    this.#guardAt = this.#now + 1.25;
    enemy.health -= 32;
    flash(world, 0.26, { x: 7, y: 3.5, z: 11 }, chest(enemy));
  }
  #advance(enemy: Enemy, seconds: number) {
    const { world, realm } = this;
    const away = distance(enemy, CASTLE);
    let speed = enemy.isBoss ? 2.35 : 3.16;
    if (realm.breed === DRAGON.ice) speed *= 0.55;
    for (const block of world.blocks)
      if (block.part !== "castle" && distance(block, enemy) < block.radius + 1) speed *= 0.56;
    realm.lots.forEach((lot, i) => {
      const [x = 0, z = 0] = LOTS[i] ?? [];
      if (lot?.[0] !== BUILDING.wall || distance(enemy, { x, z }) >= 7) return;
      speed *= 0.4;
      enemy.health -= seconds * lot[1] * 5;
    });
    enemy.pause -= seconds;
    if (away > 8) {
      enemy.x -= (speed * seconds * (enemy.x - CASTLE.x)) / away;
      enemy.z -= (speed * seconds * (enemy.z - CASTLE.z)) / away;
    } else if (enemy.pause <= 0) {
      realm.health = Math.max(0, realm.health - (enemy.isBoss ? 9 : 4));
      enemy.pause = 1.65;
    }
  }
  #shoot(lot: number, level: number) {
    if ((this.#towerAt[lot] ?? 0) > this.#now) return;
    const [x = 0, z = 0] = LOTS[lot] ?? [];
    const [weakest] = this.world.enemies
      .filter((enemy) => enemy.health > 0 && distance(enemy, { x, z }) < 20 + 5 * level)
      .sort((a, b) => a.health - b.health);
    if (!weakest) return;
    weakest.health -= 16 + 8 * level;
    this.#towerAt[lot] = this.#now + 1.05;
    flash(this.world, 0.19, { x, y: 7 + 1.5 * level, z }, chest(weakest));
  }
}
export const raidersIn = (wave: number) => Math.min(14, 4 + wave);

const CALL_S = 7;
const BOOST_S = 5;
const LEAVES_AT = 46;
/** The fight for a province: its guards go for the rider, and German calls give strength when they are followed. */
export class Siege implements Fight {
  shield = 100;
  call: number | undefined;
  /** Seconds left. */
  callLeft = 0;
  #boostLeft = 0;

  constructor(
    readonly province: number,
    private readonly world: World,
    private readonly realm: Realm,
    private readonly tell: { call: (call: number) => void; wellHeard: () => void },
  ) {
    const [x, z] = this.#place;
    const guards = province + 3;
    world.enemies = Array.from({ length: guards }, (_, i): Enemy => {
      const isBoss = i === guards - 1;
      return {
        x: x + (i - province / 2 - 1) * 4,
        z: z - 9,
        toX: world.x,
        toZ: world.z,
        health: (isBoss ? 135 : 61) + 25 * province,
        isBoss,
        pause: 0,
      };
    });
  }
  get #place() {
    return PROVINCES[this.province] ?? [0, 0];
  }
  get isBoosted() {
    return this.#boostLeft > 0;
  }
  send(call: number) {
    this.call = call;
    this.callLeft = CALL_S;
    this.tell.call(call);
  }
  /** The rider did something; if that is what was called, it helps. */
  heed(done: number) {
    if (this.call !== done) return;
    this.call = undefined;
    this.#boostLeft = BOOST_S;
    this.shield = Math.min(100, this.shield + 25);
    this.tell.wellHeard();
  }
  step(seconds: number): Outcome {
    const { world, realm } = this;
    this.#boostLeft -= seconds;
    this.callLeft -= seconds;
    world.enemies = world.enemies.filter(({ health }) => health > 0);
    const [x, z] = this.#place;
    if (distance(world, { x, z }) > LEAVES_AT || this.shield <= 0) return "lost";
    if (!world.enemies.length) return "won";
    if (this.call === CALLS.climb && world.y > 7) {
      this.heed(CALLS.climb);
      this.send(CALLS.land);
    }
    if (this.call === CALLS.land && !(world.isMounted && world.y > ground(world.x, world.z) + 0.3))
      this.heed(CALLS.land);
    if (this.callLeft <= 0) this.call = undefined;
    const pace = realm.breed === DRAGON.ice ? 0.48 : 1;
    for (const enemy of world.enemies) {
      const away = distance(world, enemy);
      const step = seconds * (enemy.isBoss ? 2.6 : 3.6) * pace;
      enemy.toX = world.x;
      enemy.toZ = world.z;
      enemy.pause -= seconds;
      if (away > 2) {
        enemy.x += ((world.x - enemy.x) * step) / away;
        enemy.z += ((world.z - enemy.z) * step) / away;
      }
      if (enemy.pause > 0 || away >= (enemy.isBoss ? 18 : 3)) continue;
      enemy.pause = 1.7;
      this.shield = Math.max(0, this.shield - (enemy.isBoss ? 10 : 5));
      flash(world, 0.24, { x: enemy.x, y: 3.7, z: enemy.z }, { x: world.x, y: world.y + 1, z: world.z });
    }
  }
}
