import { describe, expect, test } from "vitest";
import { Duel, kitOf } from "../../src/web/arcade/krone/duel";
import {
  isGoalReached,
  PIECE,
  PLOTS,
  pieceOf,
  plotAt,
  plotPlace,
  quarterTurnsOf,
  tradeOf,
  turnedTile,
} from "../../src/web/arcade/krone/isles";
import {
  BUILDING,
  type Building,
  checkedRealm,
  earn,
  harvestOf,
  isOrderDone,
  pay,
  type Realm,
} from "../../src/web/arcade/krone/realm";

const land = (tiles: Record<number, number>) => Array.from({ length: PLOTS }, (_, plot) => tiles[plot] ?? 0);
const fresh = () => checkedRealm(null);
/** A realm with these buildings. */
const withLots = (...lots: Building[]): Realm => {
  const realm = fresh();
  for (const [i, lot] of lots.entries()) realm.lots[i] = lot;
  return realm;
};

describe("Der Krone nach: islands", () => {
  test("every plot is found again where it lies, and nothing beside them", () => {
    for (let plot = 0; plot < PLOTS; plot++) expect(plotAt(...plotPlace(plot))).toBe(plot);
    expect(plotAt(60, 0)).toBeUndefined();
  });
  test("four quarter turns bring a piece back, and it stays what it is", () => {
    for (let tile: number = PIECE.house; tile <= PIECE.beacon; tile++) {
      const once = turnedTile(tile);
      expect([pieceOf(once), quarterTurnsOf(once)]).toEqual([tile, 1]);
      expect(turnedTile(turnedTile(turnedTile(once)))).toBe(tile);
    }
    expect(turnedTile(PIECE.nothing)).toBe(PIECE.nothing);
  });
  test("a road has to lead all the way from the mill to the market", () => {
    const { mill, road, market } = PIECE;
    const isJoined = (tiles: Record<number, number>) => isGoalReached(0, { stage: 5, tiles: land(tiles) });
    expect(isJoined({ 0: mill, 1: road, 2: road, 3: market })).toBe(true);
    expect(isJoined({ 0: mill, 1: road, 3: market })).toBe(false);
    // side by side is no road, and the edge of the island does not join two rows
    expect(isJoined({ 0: mill, 1: market })).toBe(false);
    expect(isJoined({ 5: mill, 6: road, 7: market })).toBe(false);
  });
});

describe("Der Krone nach: the realm", () => {
  test("a damaged save starts anew, an old one keeps what it has", () => {
    for (const broken of [null, "x", {}, { name: "A", bag: [1], lots: [] }])
      expect(checkedRealm(broken)).toEqual(fresh());
    const { chapter, breed, levels, free, towns, ...old } = { ...fresh(), name: "Alt", known: [0, 888], gold: "many" };
    const kept = checkedRealm(old);
    expect([kept.name, kept.known, kept.gold, kept.chapter]).toEqual(["Alt", [0], fresh().gold, chapter]);
    expect([kept.breed, kept.levels, kept.free, kept.towns]).toEqual([breed, levels, free, towns]);
  });
  test("nobody rides a dragon or wears a relic that was not won", () => {
    const realm = checkedRealm({ ...fresh(), breed: 2, relic: 3, wins: 0 });
    expect([realm.breed, realm.relic]).toEqual([0, 0]);
  });
  test("what cannot be paid costs nothing", () => {
    const realm = fresh();
    const before = [...realm.bag];
    expect(pay(realm, [1, 1, 999])).toBe(false);
    expect(realm.bag).toEqual(before);
    earn(realm, [1, 2, 3]);
    expect(pay(realm, [1, 2, 3])).toBe(true);
    expect(realm.bag).toEqual(before);
  });
  test("buildings and provinces bring in goods, the crown brings gold", () => {
    expect(harvestOf(fresh())).toEqual({ goods: [0, 0, 0], gold: 0 });
    const realm = withLots([BUILDING.farm, 2], [BUILDING.sawmill, 1]);
    realm.levels = [1, 0, 1, 2];
    expect(harvestOf(realm)).toEqual({ goods: [4, 0, 8], gold: 5 });
    expect(harvestOf({ ...realm, relic: 3 }).gold).toBe(8);
  });
  test("an island sells what is at the road from the market to the beacon", () => {
    const { market, road, beacon, garden, mill } = PIECE;
    const way = { 0: market, 1: road, 2: road, 3: beacon };
    expect(tradeOf(land({ ...way, 8: garden }))).toEqual({ isOpen: true, goods: [1, 0, 0] });
    expect(tradeOf(land({ ...way, 20: mill }))).toEqual({ isOpen: true, goods: [0, 0, 0] });
    expect(tradeOf(land({ ...way, 2: 0 })).isOpen).toBe(false);
    const town = { stage: 6, tiles: land(way) };
    expect([1, 2, 4].map((count) => harvestOf({ ...fresh(), towns: Array(count).fill(town) }).gold)).toEqual([
      1, 6, 12,
    ]);
  });
  test("an order is done when the realm shows it", () => {
    expect([isOrderDone(fresh()), isOrderDone({ ...fresh(), visits: [1] })]).toEqual([false, true]);
  });
});

describe("Der Krone nach: the duel", () => {
  const FRAME_S = 0.05;
  /** Fights to the end. The rider follows every order, or none. */
  function fight(duel: Duel, isAble: boolean) {
    for (let time = 0; time < 600; time += FRAME_S) {
      if (duel.mode === "warn" && isAble && duel.steps.length === 0) for (const way of duel.path) duel.steer(way);
      if (duel.mode === "open") duel.command(duel.canBurst ? "burst" : "fire");
      const event = duel.step(FRAME_S);
      if (event === "win" || event === "loss") return event;
    }
  }
  test("who understands every order wins without a scratch, who does nothing loses", () => {
    for (const isElite of [false, true]) {
      const won = new Duel(fresh(), isElite);
      expect(fight(won, true)).toBe("win");
      expect([won.health, won.dodged]).toEqual([won.kit.armour, won.turn]);
      expect(fight(new Duel(fresh(), isElite), false)).toBe("loss");
    }
  });
  test("a step too many begins the order again", () => {
    const duel = new Duel(fresh(), false, () => 0);
    const [way = 0] = duel.path;
    duel.steer(way === 0 ? 1 : 0);
    duel.steer(way);
    expect(duel.steps).toEqual([way]);
  });
  test("fire is only for the moment after the lightning, and healing for the wounded", () => {
    const duel = new Duel(fresh(), false);
    expect(duel.command("fire")).toBeUndefined();
    for (const way of duel.path) duel.steer(way);
    while (duel.mode !== "open") duel.step(FRAME_S);
    expect([duel.command("heal"), duel.command("burst"), duel.command("fire")]).toEqual([undefined, undefined, "fire"]);
    expect(duel.boss).toBe(duel.total - duel.kit.power);
  });
  test("walls, towers and the forge help, up to a limit", () => {
    const bare = kitOf(fresh());
    const strong = kitOf(withLots([BUILDING.wall, 3], [BUILDING.wall, 3], [BUILDING.forge, 1], [BUILDING.tower, 1]));
    expect([strong.armour, strong.power, strong.support]).toEqual([bare.armour + 40, bare.power + 3, 2]);
  });
});
