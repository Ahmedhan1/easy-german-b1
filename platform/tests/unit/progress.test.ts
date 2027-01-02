import { describe, expect, it } from "vitest";
import {
  countWords,
  dayName,
  daysInARow,
  mergeProgress,
  type Progress,
  wordsThisWeek,
} from "../../src/web/frame/progress-data";
import { oldLines } from "./old-app";

type Merge = (progress: Progress) => (saved: unknown) => void;
const oldMerge = new Function(
  "P",
  `${oldLines("learn.js", "const merge = (S)", "const synced")}; return merge;`,
) as Merge;

/** Always the same row of numbers between 0 and 1. */
function dice(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2_147_483_648;
    return state / 2_147_483_648;
  };
}

function someProgress(roll: () => number): Progress {
  const pick = <T>(list: T[]): T => list[Math.floor(roll() * list.length)] as T;
  const some = <T>(names: string[], value: () => T) =>
    Object.fromEntries(names.filter(() => roll() < 0.6).map((name) => [name, value()]));
  const score = () => pick([0, 1, 50, 80, 100]);
  const scores = () => some(["a", "b", "c"], score);
  const unit = () => ({
    st: scores(),
    ...(roll() < 0.4 && { done: score() + 1 }),
    ...(roll() < 0.4 && { at: score() }),
  });
  const progress: Record<string, unknown> = {
    ...some(["read", "test", "dict", "write", "speak", "hear", "gram", "voc", "mock", "beruf"], scores),
    ...some(["fun", "plan"], () => some(["x", "y", "z"], () => pick([0, 1]))),
    ...some(["days"], () => some(["2026-12-28", "2026-12-29"], score)),
    ...some(["rw"], () => some(["2026-12-28/read/a", "2026-12-28/hear/b"], score)),
    ...some(["words"], () => some(["Haus", "gehen"], () => pick([0, ["", "a", "b"]]))),
    ...some(["srs"], () => some(["Haus", "gehen"], () => ({ b: score(), d: 1, ...(roll() < 0.7 && { t: score() }) }))),
    ...some(["bm"], () => some(["A1|read|x"], () => pick([0, { t: "x", go: ["read"], at: 1 }]))),
    ...some(["goal"], () => pick([3, 5])),
    ...some(["kids", "book"], () => some(["1", "2"], unit)),
    ...some(["hire"], () =>
      some(["u1", "u2"], () => ({
        ...unit(),
        ...some(["heard"], () => 1),
        ...some(["sh"], scores),
        ...some(["ty"], () => some(["translate", "dict"], scores)),
      })),
    ),
    ...(roll() < 0.2 && { rst: { A1: pick([1, 2]) } }),
  };
  return progress as Progress;
}

/** The old code leaves empty parts and their order as they come; what counts is the content. */
const plain = (progress: Progress) => JSON.parse(JSON.stringify(progress));

describe("the progress of two devices", () => {
  it("becomes one, as in the old app", () => {
    const roll = dice(20_261_229);
    for (let round = 0; round < 500; round++) {
      const [mine, theirs] = [someProgress(roll), someProgress(roll)];
      const old = structuredClone(mine);
      oldMerge(old)(structuredClone(theirs));
      const merged = structuredClone(mine);
      mergeProgress(merged, theirs);
      expect(plain(merged)).toEqual(plain(old));
    }
  });

  it("is left alone by an answer without content", () => {
    const mine: Progress = { read: { a: 80 } };
    for (const nothing of [null, undefined, "", 7]) mergeProgress(mine, nothing);
    expect(mine).toEqual({ read: { a: 80 } });
  });

  it("starts a level again when the server says so", () => {
    const mine: Progress = { read: { a: 100 }, words: { Haus: 0 }, rst: { A1: 1 } };
    mergeProgress(mine, { rst: { A1: 2 }, read: { a: 10 } });
    expect(mine.read).toEqual({ a: 10 });
    expect(mine.words).toEqual({ Haus: 0 });
  });
});

describe("the days in a row", () => {
  const now = new Date(2026, 11, 29, 12);
  const ago = (days: number) => dayName(new Date(2026, 11, 29 - days, 12));
  it("counts back from today, or from yesterday when today is still open", () => {
    expect(daysInARow({ [ago(0)]: 1, [ago(1)]: 2, [ago(3)]: 1 }, now)).toBe(2);
    expect(daysInARow({ [ago(1)]: 1, [ago(2)]: 1 }, now)).toBe(2);
    expect(daysInARow({ [ago(2)]: 1 }, now)).toBe(0);
    expect(daysInARow(undefined, now)).toBe(0);
  });
});

describe("the words read and heard in a week", () => {
  it("counts a text once a week, from Monday to Sunday", () => {
    const progress: Progress = {};
    const day = (date: string) => new Date(`${date}T12:00:00`);
    countWords(progress, "read", "a2-konzert", 200, day("2026-12-28"));
    countWords(progress, "read", "a2-konzert", 200, day("2027-01-03"));
    countWords(progress, "hear", "l-a2-kino", 150, day("2027-01-03"));
    expect(wordsThisWeek(progress, day("2027-01-03"))).toEqual({ words: 350, texts: 2 });
    expect(wordsThisWeek(progress, day("2027-01-04"))).toEqual({ words: 0, texts: 0 });
  });

  it("forgets what is older than two months", () => {
    const progress: Progress = { rw: { "2026-10-05/read/old": 100 } };
    countWords(progress, "read", "new", 100, new Date("2027-01-02T12:00:00"));
    expect(Object.keys(progress.rw ?? {})).toEqual(["2026-12-28/read/new"]);
  });
});
