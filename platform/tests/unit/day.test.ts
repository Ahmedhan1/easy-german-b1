import { describe, expect, test } from "vitest";
import { type DayPlan, type DayStep, daysBehind, finishedToday, sortSteps } from "../../src/web/features/day/day";
import { isSoon } from "../../src/web/features/live/lessons";

const step = (part: Partial<DayStep>): DayStep => ({ i: 0, k: "gram", t: "Präsens", s: "Lies", m: 10, ...part });
const plan = (part: Partial<DayPlan>, tasks: DayStep[] = []): DayPlan => ({
  ok: true,
  day: { title: "", goal: "", img: "", min: 30, tasks },
  v: "a1-60-8",
  lv: "A1",
  n: 5,
  N: 60,
  pos: 5,
  far: 5,
  reach: 6,
  done: 4,
  due: 5,
  all: 5,
  tasks: [],
  hw: { redo: [] },
  ...part,
});

test("the current step is the first required one that is open; extra steps do not count", () => {
  const steps = [step({ i: 0, ok: true }), step({ i: 1, o: 1, m: 7 }), step({ i: 2 }), step({ i: 3 })];
  const sorted = sortSteps(plan({}, steps));
  expect(sorted.steps.map(({ i }) => i)).toEqual([0, 2, 3]);
  expect(sorted).toMatchObject({ done: 1, optionalMinutes: 7, current: { i: 2 } });
});

test("a day of delay counts from the day after", () => {
  const behind = (due: number, all: number) => daysBehind(plan({ due, all }));
  expect([behind(5, 5), behind(6, 5), behind(8, 5), behind(3, 5)]).toEqual([0, 0, 2, -2]);
});

describe("the end of a day", () => {
  const seen = { d: "2026-12-27", v: "a1-60-8", n: 4 };
  test("is shown on the day it was finished, also at the change to the next volume", () => {
    expect(finishedToday(seen, plan({}), "2026-12-27")).toBe(seen);
    expect(finishedToday({ ...seen, n: 60 }, plan({ v: "a2-60-8", n: 1 }), "2026-12-27")).toBeDefined();
  });
  test("is not shown for the same day, on the next morning or without a memory", () => {
    expect(finishedToday({ ...seen, n: 5 }, plan({}), "2026-12-27")).toBeUndefined();
    expect(finishedToday(seen, plan({}), "2026-12-28")).toBeUndefined();
    expect(finishedToday(null, plan({}), "2026-12-27")).toBeUndefined();
  });
});

test("the start page announces a live lesson one day before and until it is over", () => {
  const now = Date.parse("2026-12-27T12:00:00Z");
  const at = (starts_at: string, kind = "session") => isSoon({ id: 1, starts_at, minutes: 45, kind }, now);
  expect(at("2026-12-28T11:00:00Z")).toBe(true);
  expect(at("2026-12-28T13:00:00Z")).toBe(false);
  expect(at("2026-12-27T11:00:00Z")).toBe(true);
  expect(at("2026-12-27T10:00:00Z")).toBe(false);
  expect(at("2026-12-27T13:00:00Z", "interview")).toBe(false);
  expect(isSoon(null, now)).toBe(false);
});
