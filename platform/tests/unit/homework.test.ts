import { describe, expect, test } from "vitest";
import {
  type BookPlan,
  distinctHistory,
  groupHomework,
  type Homework,
  type HomeworkAnswer,
  openBookExercises,
  splitTask,
} from "../../src/web/features/homework/plan";

const homework = (part: Partial<Homework>): Homework => ({
  id: 1,
  title: "Schreiben · Eine E-Mail",
  task: "",
  kind: "text",
  week: 1,
  skill: "schreiben",
  required: 1,
  ref: null,
  due: "2026-01-01",
  status: "open",
  lock: null,
  mark: null,
  model: null,
  has_model: false,
  submission: null,
  history: [],
  ...part,
});
const version = (id: number, text: string, part: Partial<Homework["history"][number]> = {}) => ({
  id,
  created: "2026-01-01",
  text,
  status: "submitted" as const,
  grade: null,
  feedback: null,
  notes: 0,
  ...part,
});
const handedIn = (status: "submitted" | "reviewed" | "redo") => ({
  status,
  submission: { ...version(9, "Hallo"), status, audio_key: null, ai: null },
});
const answer = (items: Homework[], part: Partial<HomeworkAnswer> = {}): HomeworkAnswer => ({
  level: "A1",
  week: 2,
  course: null,
  receipts: true,
  before: null,
  items,
  ...part,
});

describe("homework page", () => {
  test("every homework stands in one group; corrections come first", () => {
    const { groups, required, requiredDone } = groupHomework(
      answer([
        homework({ id: 1, week: 2 }),
        homework({ id: 2, week: 1 }),
        homework({ id: 3, week: 2, ...handedIn("redo") }),
        homework({ id: 4, ...handedIn("submitted") }),
        homework({ id: 5, ...handedIn("reviewed") }),
        homework({ id: 6, required: 0 }),
        homework({ id: 7, week: 3 }),
        homework({ id: 8, lock: { r: "week", w: 1 } }),
      ]),
      undefined,
    );
    const ids = Object.fromEntries(Object.entries(groups).map(([name, items]) => [name, items.map(({ id }) => id)]));
    expect(ids).toEqual({ now: [3, 2, 1], waiting: [4], done: [5], extra: [6], next: [7, 8] });
    expect([required, requiredDone]).toEqual([7, 2]);
  });

  test("the week of the course can be ahead of the calendar", () => {
    const { groups } = groupHomework(answer([homework({ week: 5 })], { course: { cur: 5, gate: true } }), undefined);
    expect(groups.now).toHaveLength(1);
  });

  test("free reading and listening is only listed when it was asked for", () => {
    const items = [homework({ id: 3, required: 0, ref: ["read", "A1", "x"] })];
    expect(groupHomework(answer(items), undefined).items).toHaveLength(0);
    expect(groupHomework(answer(items), "3").items).toHaveLength(1);
  });

  test("an earlier version that only repeats a newer one is left out, unless the trainer answered it", () => {
    const item = homework({
      submission: { ...version(4, "Hallo Anna, ich komme!"), audio_key: null, ai: null },
      history: [version(3, "Hallo Anna"), version(2, "hallo anna", { feedback: "Gut" }), version(1, "Etwas anderes")],
    });
    expect(distinctHistory(item).map(({ id }) => id)).toEqual([2, 1]);
  });

  test("the Arabic explanation is split off a task", () => {
    expect(splitTask("Schreib eine E-Mail. / اكتب رسالة.")).toEqual({
      german: "Schreib eine E-Mail.",
      arabic: "اكتب رسالة.",
    });
    expect(splitTask("Wohnung/Haus beschreiben")).toEqual({ german: "Wohnung/Haus beschreiben" });
  });

  test("the books: the newest exercises that are reached and not handed in", () => {
    const at = (chapter: number) => `https://books.example/band1/#k${chapter}`;
    const plan: BookPlan = {
      day: 3,
      days: [
        { n: 1, tasks: [{ k: "book", u: at(1), t: "Kapitel 1" }] },
        { n: 2, tasks: [{ k: "book", u: at(2), t: "Kapitel 2" }] },
        { n: 3, tasks: [{ k: "kb", u: "https://books.example/kb/#p8", t: "Lektion 1", kb: ["x", 8, 9] }] },
        { n: 4, tasks: [{ k: "book", u: at(4), t: "Kapitel 4" }] },
      ],
      exercises: { 1: { 1: [10, "Mein Steckbrief"], 2: [10, "Zwei Telefonate"], 4: [9, "Später"] } },
    };
    const done = [{ ...version(1, "x"), title: "Kapitel 1", to: "/band1/#k1" }];
    expect(openBookExercises(plan, done)).toEqual([
      { to: "/kb/#p8", chapter: "Lektion 1", pages: [8, 9] },
      { to: "/band1/#k2/practice", chapter: "Kapitel 2", exercise: [10, "Zwei Telefonate"] },
    ]);
  });
});
