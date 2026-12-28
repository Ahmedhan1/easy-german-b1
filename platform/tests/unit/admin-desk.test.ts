import { describe, expect, test } from "vitest";
import { ago, counted } from "../../src/web/features/admin/desk/count";
import { byUrgency, type DeskStudent, nextStep } from "../../src/web/features/admin/desk/desk";
import { bookPlaces, lessonPlaces } from "../../src/web/features/admin/desk/places";
import {
  countShown,
  exerciseAddress,
  inBook,
  mistakesOf,
  type Progress,
  type ProgressTask,
  stepsSoFar,
} from "../../src/web/features/admin/desk/progress";
import { achievementsOf, addressOf, paceOf, tabOf } from "../../src/web/features/admin/desk/student";

const HOUR = 3_600_000;
const NOW = Date.parse("2027-01-10T12:00:00Z");
const student = (own: Partial<DeskStudent>): DeskStudent => ({
  ...{ id: 1, name: "Test", level: "A1", trainer: null, start: null, last: null, seen: null, sum: null },
  ...{ to_grade: 0, unread: 0, exams: 0, redo: 0, next_session: null, sessions: [0, 0], tasks: [], day: null },
  ...own,
});
const behind = (days: number) =>
  ({ n: 1, N: 60, lv: "A1", all: 1, due: 1 + days, end: false, title: "", steps: [] }) satisfies DeskStudent["day"];

describe("the desk of a trainer", () => {
  test("the next step: marking comes first, then the exam, messages and a session that is near", () => {
    expect(nextStep(student({ to_grade: 2, unread: 1 }), NOW)).toEqual({
      tab: "hw",
      text: "صحّح 2 واجبات",
      isDue: true,
    });
    expect(nextStep(student({ exams: 1, unread: 1 }), NOW).text).toBe("صحّح امتحانه");
    const inHours = (hours: number) => new Date(NOW + hours * HOUR).toISOString();
    expect(nextStep(student({ next_session: inHours(3) }), NOW).tab).toBe("ses");
    expect(nextStep(student({ next_session: inHours(30) }), NOW)).toMatchObject({ tab: "day", isDue: false });
  });

  test("who waits comes first, then who is late, the latest first", () => {
    const students = [
      student({ id: 1 }),
      student({ id: 2, day: behind(3) }),
      student({ id: 3, day: behind(9) }),
      student({ id: 4, unread: 1 }),
    ];
    expect(byUrgency(students).map(({ id }) => id)).toEqual([4, 3, 2, 1]);
  });

  test("late, early or on time", () => {
    expect(paceOf({ all: 5, due: 6, isFinished: false }).text).toBe("ماشي في معاده");
    expect(paceOf({ all: 5, due: 8, isFinished: false })).toEqual({ tone: "attention", text: "متأخر 3 أيام" });
    expect(paceOf({ all: 1, due: 20, isFinished: false }).tone).toBe("bad");
    expect(paceOf({ all: 9, due: 5, isFinished: false }).text).toBe("سابق 4 أيام");
    expect(paceOf({ all: 60, due: 90, isFinished: true }).tone).toBe("good");
  });

  test("numbers agree with the word after them", () => {
    expect([1, 2, 3, 11].map((count) => counted(count, "day"))).toEqual(["يوم واحد", "يومين", "3 أيام", "11 يوم"]);
    expect(ago(new Date(NOW - 26 * HOUR).toISOString(), NOW)).toBe("من يوم واحد");
    expect(ago(null)).toBe("لسه ما بدأش");
  });
});

describe("the page of a student", () => {
  test("an address in the app or in a book", () => {
    expect(addressOf({ go: ["gram", "A1", "a1-sein"] })).toBe("#gram/A1/a1-sein");
    expect(addressOf({ u: "https://books.dabeideutsch.com/band3/#k4" })).toBe("/band3/#k4");
    expect(addressOf({})).toBe("");
  });

  test("an unknown tab in the address opens the day", () => {
    expect(tabOf("hw")).toBe("hw");
    expect(tabOf("constructor")).toBe("day");
    expect(tabOf(undefined)).toBe("day");
  });

  test("achievements: Netzwerk and the plan only when there is something to count", () => {
    const list = achievementsOf({ steps: null, les: 1, hw: 0, ex: 0, pc: null, kb: 0 });
    expect(list).toHaveLength(3);
    const all = achievementsOf({ steps: [1, 4], les: 1, hw: 0, ex: 2, pc: 50, kb: 7 });
    expect(all[0]).toMatchObject({ value: "1 من 4", to: "report" });
    expect(all).toHaveLength(5);
  });
});

const task = (own: Partial<ProgressTask>): ProgressTask => ({
  ...{ q: "0", k: "gram", s: "", t: "", ok: false, o: false, man: false, must: true, giv: "" },
  ...own,
});
describe("the way so far", () => {
  const progress: Progress = {
    ...{ ok: true, v: "a1-90-12", N: 90, pos: 2, far: 2, reach: 6, open: 0, due: 2, all: 2, vols: [] },
    days: [
      { n: 1, title: "", fin: true, tasks: [task({ ok: true, tries: 2, er: [["der?", "das", "der", 1]] })] },
      { n: 2, title: "", fin: false, tasks: [task({}), task({ must: false, o: true })] },
      { n: 5, title: "", fin: false, tasks: [task({ ok: true })] },
    ],
  };

  test("missing is only what was needed up to today", () => {
    expect(countShown("miss", progress)).toBe(1);
    expect(countShown("all", progress)).toBe(4);
    expect(countShown("err", progress)).toBe(1);
    expect(countShown("again", progress)).toBe(1);
    expect(stepsSoFar(progress)).toEqual([1, 2]);
    expect(stepsSoFar({ ...progress, sofar: [7, 9] })).toEqual([7, 9]);
  });

  test("mistakes in a book carry the number of their exercise", () => {
    const step = task({
      u: "https://books.dabeideutsch.com/band1/#k2",
      exs: [{ id: "e1", no: 3, got: 1, max: 2, n: 1, first: null, er: [["Wer?", "", "Omar", 0]] }],
    });
    expect(mistakesOf(step)).toEqual([{ exercise: 3, question: "Wer?", written: "", right: "Omar", fixed: false }]);
    expect(exerciseAddress(step, "e1")).toBe("/band1/#k2/practice/e1");
    expect(exerciseAddress(step, "w1")).toBe("/band1/#k2/video/w1");
    expect(exerciseAddress(step, "gram")).toBeUndefined();
    expect(exerciseAddress(task({ go: ["gram", "A1", "x"] }), "e1")).toBeUndefined();
  });

  test("how far a step in a book is", () => {
    expect(inBook(task({}))).toBe("");
    expect(inBook(task({ of: 5, n: 0 }))).toBe("لسه ما بدأش تمارين الفصل");
    expect(inBook(task({ of: 5, n: 4, best: 80, miss: [2] }))).toBe("حل 4 من 5 (80%) · باقي تمرين رقم 2");
    expect(inBook(task({ pg: [3, 3], qz: 60 }))).toContain("60%");
  });
});

test("places for a task: the course books first, then our own; lessons by week", () => {
  const own = {
    lv: { A1: [1, "C1"] },
    b: { 1: ["A1.1", "Erste Schritte"] },
    ch: { 1: [["Hallo!"]] },
    pub: {},
    gram: {},
  };
  const groups = bookPlaces(
    "A1",
    { A1: { b: [[101, "Netzwerk", [["A1-021", 1, "Guten Tag", 9, 18]]]] } },
    own as never,
  );
  expect(groups.map(({ name }) => name)).toEqual(["Netzwerk", "A1.1 Erste Schritte"]);
  expect(groups[0]?.places[0]?.address).toBe("/band101/#u=A1-021&p=9");
  expect(groups[1]?.places[0]).toMatchObject({ address: "/band1/#k1", title: "A1.1 · Kapitel 1: Hallo!" });
  const plan = { d: [{ w: 1, tasks: [{ t: "sein", p: 1, go: ["gram", "A1", "sein"] }, { t: "Pause" }] }] };
  expect(lessonPlaces(plan as never)).toEqual([
    { name: "الأسبوع 1", places: [{ name: "sein", address: "#gram/A1/sein", title: "sein" }] },
  ]);
});
