import { describe, expect, test } from "vitest";
import { afterStage, checkedCampaign, isOpen, rankOfFlight, stageOf } from "../../src/web/arcade/drache/campaign";
import { Flight, type FlightEvent, type Plan } from "../../src/web/arcade/drache/flight";
import { followLight, newGrid, turned } from "../../src/web/arcade/drache/light";
import { MISSIONS } from "../../src/web/arcade/drache/missions";
import {
  afterRide,
  isUnlocked,
  NEW_PROGRESS,
  repaired,
  starsFor,
  wordsToRepair,
} from "../../src/web/arcade/kurier/progress";
import { Ride, type RideEvent } from "../../src/web/arcade/kurier/ride";
import { ARTICLES, DISTRICTS, type Noun } from "../../src/web/arcade/kurier/words";
import { PORTS } from "../../src/web/arcade/sternpost/letters";
import {
  arrive,
  checkedLog,
  countStamps,
  MESSAGES,
  obstacles,
  planTrip,
  pointsFor,
  scramble,
  stampsOf,
} from "../../src/web/arcade/sternpost/route";

const FRAME_S = 1 / 60;
const LONG_ENOUGH_S = 600;

describe("Kiez-Kurier", () => {
  /** Rides to the end. `choose` returns the lane for the next doors. */
  function rideThrough(district: number, choose: (word: Noun, at: number) => number, avoidsCones = true) {
    const events: RideEvent[] = [];
    const words = DISTRICTS[district]?.words ?? [];
    const ride = new Ride(district, words, (event) => events.push(event));
    for (let time = 0; !ride.isOver && time < LONG_ENOUGH_S; time += FRAME_S) {
      const cone = ride.things.find(({ kind, isPassed, z }) => kind === "cone" && !isPassed && z > 0.7);
      if (ride.word) ride.move(choose(ride.word, ride.at));
      if (avoidsCones && cone && "lane" in cone && cone.lane === ride.lane) ride.move((cone.lane + 1) % 3);
      ride.step(FRAME_S);
    }
    return { ride, events };
  }
  const right = ({ article }: Noun) => ARTICLES.indexOf(article);

  test("every district has twelve different nouns", () => {
    expect(DISTRICTS).toHaveLength(6);
    for (const { words } of DISTRICTS) {
      expect(new Set(words.map(({ noun }) => noun)).size).toBe(12);
      for (const { article } of words) expect(ARTICLES).toContain(article);
    }
  });
  test.each(DISTRICTS.map((_, i) => i))("district %i can be delivered without a mistake", (district) => {
    const { ride, events } = rideThrough(district, right);
    expect(ride.result).toMatchObject({ isWon: true, right: 12, bestCombo: 12, wrong: [] });
    expect(events.at(-1)).toEqual({ is: "end", isWon: true });
    expect(starsFor(ride.result)).toBe(3);
  });
  test("the points of a right door grow with the row, up to four times", () => {
    const { events } = rideThrough(0, right);
    const factors = events.flatMap((event) => (event.is === "right" ? [event.factor] : []));
    expect(factors).toEqual([1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 4]);
  });
  test("three wrong doors end the ride", () => {
    const { ride } = rideThrough(0, (word) => (right(word) + 1) % 3);
    expect(ride.result).toMatchObject({ isWon: false, right: 0 });
    expect(ride.result.wrong).toHaveLength(3);
    expect(starsFor(ride.result)).toBe(0);
  });
  test("nothing moves while the ride is paused", () => {
    const ride = new Ride(0, DISTRICTS[0]?.words ?? [], () => undefined);
    ride.isPaused = true;
    ride.step(5);
    ride.move(0);
    expect(ride).toMatchObject({ time: 0, lane: 1 });
  });
  test("a delivered district opens the next one; a lost ride only leaves bottles and words to repeat", () => {
    const [word] = DISTRICTS[0]?.words ?? [];
    if (!word) throw new Error("no word");
    const lost = afterRide(NEW_PROGRESS, "altbau", {
      isWon: false,
      score: 900,
      right: 2,
      bestCombo: 2,
      bottles: 4,
      wrong: [word],
    });
    expect(lost).toMatchObject({ stars: {}, best: {}, bottles: 4 });
    expect(isUnlocked(lost, 1)).toBe(false);
    expect(wordsToRepair(lost)).toEqual([word]);
    const won = afterRide(lost, "altbau", { isWon: true, score: 800, right: 12, bestCombo: 9, bottles: 0, wrong: [] });
    expect(isUnlocked(won, 1)).toBe(true);
    expect(isUnlocked(won, 2)).toBe(false);
    const worse = afterRide(won, "altbau", { ...lost, isWon: true, score: 10, right: 9, bestCombo: 1, wrong: [word] });
    expect(worse.stars).toEqual({ altbau: 3 });
    expect(worse.best).toEqual({ altbau: 800 });
  });
  test("a word leaves the repair shop after two right answers", () => {
    const [word] = DISTRICTS[0]?.words ?? [];
    if (!word) throw new Error("no word");
    const key = `${word.article} ${word.noun}`;
    const once = repaired({ [key]: 2 }, word, true);
    expect(once).toEqual({ [key]: 1 });
    expect(repaired(once, word, true)).toEqual({});
    expect(repaired(once, word, false)).toEqual({ [key]: 2 });
  });
});

describe("Sternpost", () => {
  test("every sentence has its gap, one answer and wrong words that are not the answer", () => {
    expect(MESSAGES).toHaveLength(36);
    for (const { gap, line, answer, choices } of MESSAGES) {
      expect(gap.split("…")).toHaveLength(2);
      expect(line).not.toContain("…");
      expect(new Set(choices).size).toBe(choices.length);
      expect(choices[0]).toBe(answer);
    }
  });
  test("the daily flight is the same for everybody, visits every port and changes the next day", () => {
    const { ids } = planTrip("daily", [], "2026-12-28");
    expect(planTrip("daily", [], "2026-12-28").ids).toEqual(ids);
    expect(planTrip("daily", [], "2026-12-29").ids).not.toEqual(ids);
    expect(ids.map((id) => MESSAGES[id]?.port)).toEqual(PORTS.map((_, port) => port));
  });
  test("a row is worth more, a hint halves the points", () => {
    expect([1, 2, 6, 9].map((combo) => pointsFor(combo, false))).toEqual([10, 11, 15, 15]);
    expect(pointsFor(1, true)).toBe(5);
  });
  test("there is always a free lane", () => {
    for (let i = 0; i < 50; i++) {
      const all = obstacles(Math.random);
      expect(all).toHaveLength(6);
      for (const at of [1, 2, 3]) expect(new Set(all.filter((o) => o.at === at).map(({ lane }) => lane)).size).toBe(2);
    }
  });
  test("the words of a telegram are never already in order", () => {
    for (let i = 0; i < 50; i++) {
      const { words, order } = scramble("Ich komme, du bleibst.", Math.random);
      expect(words).toEqual(["Ich", "komme", "du", "bleibst"]);
      expect(order.toSorted()).toEqual([0, 1, 2, 3]);
      expect(order).not.toEqual([0, 1, 2, 3]);
    }
  });
  test("a broken log starts anew, wrong entries are dropped", () => {
    expect(checkedLog(null)).toEqual({ paint: 0, medals: {}, best: {}, errors: [], mute: false });
    expect(checkedLog({ errors: [1, 1, 99, "x"] as number[], medals: 5 as never }).errors).toEqual([1]);
  });
  test("stamps add up, the best result stays, daily results of other days go", () => {
    const log = { ...checkedLog(null), best: { "2026-12-27": 40, "0": 70 }, medals: { "0": 1 } };
    const trip = { ...planTrip({ to: 0 }, []), points: 50, right: 6, isDecoded: true };
    const after = arrive(log, trip, "2026-12-28");
    expect(after.best).toEqual({ "0": 70 });
    expect(stampsOf(after.medals["0"])).toEqual([true, true, true]);
    expect(countStamps(after)).toBe(3);
    expect(arrive(log, { ...planTrip("review", [3]), points: 50 })).toBe(log);
  });
});

describe("Drachenflug", () => {
  /** Flies to the end: through rings, crystals and the gate that `pick` names. */
  function flyThrough(plan: Plan, pick: (answer: string, wrong: string) => string) {
    const events: FlightEvent[] = [];
    let isOver = false;
    const flight = new Flight(plan, (event) => {
      events.push(event);
      if (event.is === "end") isOver = true;
    });
    flight.begin();
    for (let time = 0; !isOver && time < LONG_ENOUGH_S; time += FRAME_S) {
      const last = events.at(-1);
      if (last?.is === "powers") flight.goOnWith(flight.realm);
      const answer = flight.mission?.answer ?? "";
      const wrong = flight.things.find(({ name }) => name && name !== answer)?.name ?? "";
      if (flight.isAtGates) flight.takeGate(flight.things.findIndex(({ name }) => name === pick(answer, wrong)));
      else {
        const next = flight.things.find(({ kind }) => kind === (flight.kind === "crystals" ? "crystal" : "ring"));
        if (next) flight.steer(next.x, next.y);
        if (flight.things.some(({ kind, z }) => kind === "mine" && z > -20)) flight.fire();
        if (flight.things.some(({ kind, z }) => kind === "mine" && z > -6)) flight.raiseShield();
      }
      flight.step(FRAME_S);
    }
    return { flight, events };
  }
  const right = (answer: string) => answer;
  const stageFlight = (index: number, hero: number, way = -1) => ({ stage: stageOf(index), hero, way, stars: 0 });

  test("three choices of a power and nine right gates bring the rider home", () => {
    const { flight, events } = flyThrough({ pace: "normal", seed: 5 }, right);
    expect(events.at(-1)).toEqual({ is: "end", isWon: true });
    expect(events.filter(({ is }) => is === "powers")).toHaveLength(2);
    expect(flight.mistakes).toEqual([]);
    expect(events.filter((event) => event.is === "answered" && event.isRight)).toHaveLength(9);
  });
  test("a wrong gate costs a heart and is shown at the end with its answer", () => {
    const { flight, events } = flyThrough({ pace: "normal", seed: 5 }, (_, wrong) => wrong);
    expect(events.at(-1)).toEqual({ is: "end", isWon: false });
    expect(flight.hearts).toBe(0);
    expect(flight.mistakes[0]).toMatch(/^Finde .+ → .$/);
  });
  test("the daily flight brings the same calls to everybody", () => {
    const calls = () =>
      flyThrough({ pace: "daily", seed: 20261228 }, right).events.flatMap((event) =>
        event.is === "answered" ? [event.line] : [],
      );
    expect(calls()).toEqual(calls());
  });
  test("every stage in the air can be won, a boss on both ways", () => {
    for (let index = 0; index < 18; index++) {
      const { kind } = stageOf(index);
      if (kind === "riddle" || kind === "light") continue;
      for (const way of kind === "boss" ? [0, 1] : [-1]) {
        const hero = kind === "mines" ? 1 : kind === "boss" ? 2 : 0;
        expect(flyThrough(stageFlight(index, hero, way), right).events.at(-1), `stage ${index + 1}`).toEqual({
          is: "end",
          isWon: true,
        });
      }
    }
  });
  test("every call has one answer; wrong words are never the answer", () => {
    for (const { answer, wrong = [] } of MISSIONS.flat()) expect(wrong).not.toContain(answer);
    expect(MISSIONS.map((realm) => realm.length)).toEqual([8, 8, 8]);
  });
  test("the light gets through only when every tile of its way is turned right", () => {
    for (const realm of [0, 1, 2]) {
      const grid = newGrid(realm);
      expect(followLight(grid).isThrough).toBe(false);
      for (const tile of grid.path)
        for (let turns = 0; turns < 4 && !isRight(grid, tile); turns++)
          grid.tiles[tile] = turned(grid.tiles[tile] ?? [0, 0]);
      expect(followLight(grid)).toEqual({ lit: new Set(grid.path), isThrough: true });
    }
  });
  /** Whether the light gets as far as this tile and past it. */
  function isRight(grid: ReturnType<typeof newGrid>, tile: number) {
    const { lit, isThrough } = followLight(grid);
    const next = grid.path[grid.path.indexOf(tile) + 1];
    return next === undefined ? isThrough : lit.has(tile) && lit.has(next);
  }
  test("a stage opens the next one, stars are never lost, a lost stage changes nothing", () => {
    const fresh = checkedCampaign("broken", null);
    expect([isOpen(fresh, 0), isOpen(fresh, 1)]).toEqual([true, false]);
    const once = afterStage(fresh, stageOf(0), 3, -1);
    expect(isOpen(once, 1)).toBe(true);
    expect(afterStage(once, stageOf(0), 1, -1).stars[0]).toBe(3);
    expect(afterStage(once, stageOf(5), 0, 1)).toEqual(once);
    expect(afterStage(once, stageOf(5), 1, 1).ways).toEqual([1, -1, -1]);
  });
  test("a way without a won boss is not believed", () => {
    expect(checkedCampaign(Array(18).fill(0), [1, 1, 1]).ways).toEqual([-1, -1, -1]);
  });
  test("three stars need four hearts and no mistake", () => {
    expect([rankOfFlight(1, 0), rankOfFlight(3, 0), rankOfFlight(4, 1), rankOfFlight(4, 0)]).toEqual([1, 2, 2, 3]);
  });
});
