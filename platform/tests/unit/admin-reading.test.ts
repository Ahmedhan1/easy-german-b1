import { describe, expect, test } from "vitest";
import {
  checkedSettings,
  isLate,
  type Magazine,
  planOf,
  questionsToSave,
  questionToEdit,
  READING_DEFAULTS,
  stateName,
  type Topic,
  textOf,
} from "../../src/web/features/admin/reading/reading";

describe("daily reading for the team", () => {
  test("the state of an article", () => {
    expect(stateName({ status: "published", active: true })).toBe("منشورة");
    expect(stateName({ status: "published", active: false })).toBe("انتهت");
    expect(stateName({ status: "draft", active: false })).toBe("مسودة");
  });

  test("a stored text is a text again in the editor", () => {
    expect(textOf([[["Lina", 1, "x"], " geht."], ["Ende."]])).toBe("Lina geht.\n\nEnde.");
  });

  test("the right answer stays right when an empty one before it is left out", () => {
    const [saved] = questionsToSave([{ q: " Wohin? ", o: ["", "Park ", "Schule"], a: 2 }]);
    expect(saved).toEqual({ q: "Wohin?", o: ["Park", "Schule"], a: 1, x: "" });
    expect(questionsToSave([{ q: " ", o: ["a", "b"], a: 0 }])).toEqual([]);
  });

  test("a question is edited with at least three answers, and none is dropped", () => {
    expect(questionToEdit({ q: "?", o: ["a", "b"], a: 0 }).o).toEqual(["a", "b", ""]);
    expect(questionToEdit({ q: "?", o: ["a", "b", "c", "d"], a: 3 }).o).toHaveLength(4);
  });

  test("the topic of today, those to come and those that were", () => {
    const topic = (key: string, own: Partial<Topic> = {}): Topic => ({
      ...{ key, by: "ai", used: null, n: 5, ok: 1, title: null, ar: null, cat: null, au: 0 },
      ...own,
    });
    const magazine: Magazine = {
      ...{ ok: true, topics: [], reads: [], days: [{ day: "2027-01-10", key: "b" }] },
      rows: [
        topic("a", { used: "2027-01-08T00:00:00Z" }),
        topic("b", { used: "2027-01-10T00:00:00Z", ar: "الدراجة" }),
        topic("c"),
        topic("d", { n: 4 }),
      ],
    };
    const plan = planOf(magazine, "2027-01-10");
    expect(plan.today).toBe("الدراجة");
    expect(plan.next.map(({ key }) => key)).toEqual(["c"]);
    expect(plan.past.map(({ key }) => key)).toEqual(["b", "a"]);
    expect(planOf(magazine, "2027-01-11").today).toBeUndefined();
    const now = Date.parse("2027-01-10T12:00:00Z");
    expect(isLate(magazine, now)).toBe(true);
    expect(isLate({ ...magazine, tick: { at: "2027-01-10T11:30:00Z" } }, now)).toBe(false);
  });

  test("numbers of the settings stay inside their limits", () => {
    const { days, pass, target } = checkedSettings({ ...READING_DEFAULTS, days: 99, pass: 0, target: 11 });
    expect([days, pass, target]).toEqual([30, 60, 10]);
  });
});
