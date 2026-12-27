import { describe, expect, test } from "vitest";
import type { Homework } from "../../src/web/features/homework/plan";
import { mayHaveOfficialResult, ownPackageName, thisWeek, trialState } from "../../src/web/features/overview/overview";

const NOW = Date.parse("2026-12-20T12:00:00Z");
const inHours = (hours: number) => NOW + hours * 3_600_000;

describe("the name of a package", () => {
  test("ends with the last level the student has", () => {
    expect(ownPackageName("A1 → C1", { levels: ["A2", "A1"] })).toBe("A1 → A2");
    expect(ownPackageName("A1 → B1", { levels: ["A1", "B1", "C1"] })).toBe("A1 → B1");
  });
  test("stays for previews and for accounts without a level", () => {
    expect(ownPackageName("A1 → C1", { levels: ["A1"], all: true })).toBe("A1 → C1");
    expect(ownPackageName("A1 → C1", {})).toBe("A1 → C1");
  });
});

describe("the free trial", () => {
  test("is offered to a new account", () => expect(trialState({}, null, NOW)).toEqual({ kind: "offer" }));
  test("counts in hours and from two days on in days", () => {
    expect(trialState({ trial: true, until: inHours(20) }, null, NOW)).toEqual({ kind: "running", hours: 20 });
    expect(trialState({ trial: true, until: inHours(71) }, null, NOW)).toMatchObject({ days: 3 });
    expect(trialState({ trial: true, until: inHours(0.1) }, null, NOW)).toMatchObject({ hours: 1 });
  });
  test("is over once it was used or its time is up", () => {
    expect(trialState({ used: true }, null, NOW)).toEqual({ kind: "ended" });
    expect(trialState({}, inHours(-1), NOW)).toEqual({ kind: "ended" });
  });
});

test("the official exam is asked about from three weeks to eight months after our own", () => {
  const after = (days: number) => mayHaveOfficialResult(new Date(inHours(-24 * days)).toISOString(), NOW);
  expect([20, 22, 239, 241].map(after)).toEqual([false, true, true, false]);
});

describe("this week", () => {
  const item = (id: number, week: number, status: Homework["status"], required = true) =>
    ({ id, week, status, required }) as unknown as Homework;

  test("a correction comes first, then late homework, then the open one of the week", () => {
    const open = item(3, 2, "open");
    const late = item(2, 1, "late");
    const redo = item(1, 1, "redo");
    const nextOf = (items: Homework[]) => thisWeek({ items, week: 2 }).next?.id;
    expect(nextOf([open, late, redo])).toBe(1);
    expect(nextOf([open, late])).toBe(2);
    expect(nextOf([open, item(2, 1, "late", false)])).toBe(3);
    expect(nextOf([item(3, 2, "reviewed")])).toBeUndefined();
  });

  test("the last week stays when the subscription goes on", () => {
    const week = thisWeek({ items: [item(1, 1, "done"), item(2, 2, "open")], week: 9 });
    expect(week).toMatchObject({ number: 2, weeks: 2, late: 0 });
    expect(week.items.map(({ id }) => id)).toEqual([2]);
  });
});
