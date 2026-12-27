import { describe, expect, test } from "vitest";
import {
  clock,
  type Exam,
  emptyParts,
  keptSheet,
  openSheet,
  questionNames,
  type Sheet,
} from "../../src/web/features/exam/attempt";

const NOW = 1_800_000_000_000;
const MINUTE = 60_000;
const attempt = { id: 7, now: 5_000, deadline: 5_000 + 40 * MINUTE };
const kept: Sheet = { att: 7, ans: { g0: 1 }, w: "Hallo", plays: { 0: 2 }, end: NOW + 40 * MINUTE, ak: "hw/x" };

describe("level exam", () => {
  test("the time left comes from the server, whatever the clock of the device says", () => {
    expect(openSheet(null, attempt, NOW).end - NOW).toBe(40 * MINUTE);
    expect(openSheet({ ...kept, end: NOW - 3 * 60 * MINUTE }, attempt, NOW).end - NOW).toBe(40 * MINUTE);
  });
  test("a reload gives back the answers and not the plays; another attempt starts empty", () => {
    expect(openSheet(kept, attempt, NOW)).toEqual(kept);
    expect(openSheet(kept, { ...attempt, id: 8 }, NOW)).toMatchObject({ att: 8, ans: {}, w: "", plays: {} });
  });
  test("the preview has no attempt: it goes on until shortly after its end", () => {
    const { att, ...preview } = kept;
    expect(keptSheet({ ...preview, end: NOW - 4 * MINUTE }, null, NOW)).not.toBeNull();
    expect(keptSheet({ ...preview, end: NOW - 6 * MINUTE }, null, NOW)).toBeNull();
    expect(openSheet(null, null, NOW).end - NOW).toBe(60 * MINUTE);
  });
  test("the questions are named as the server marks them", () => {
    const question = { q: "?", o: ["a", "b"] };
    const exam: Exam = {
      level: "A1",
      grammar: [question, question],
      reading: { text: "", items: [question] },
      listening: [
        { lines: [], items: [question] },
        { lines: [], items: [question, question] },
      ],
      writing: "",
      speaking: "",
    };
    expect(questionNames(exam)).toEqual(["g0", "g1", "r0", "h0_0", "h1_0", "h1_1"]);
  });
  test("empty parts and the clock", () => {
    expect(emptyParts({ ...kept, w: "kurz" }, false)).toBe("both");
    expect(emptyParts({ ...kept, w: "Das ist lang genug." }, false)).toBe("speaking");
    expect(emptyParts({ ...kept, w: "kurz" }, true)).toBe("writing");
    expect(emptyParts({ ...kept, w: "Das ist lang genug." }, true)).toBeNull();
    expect([clock(65_000), clock(-5)]).toEqual(["1:05", "0:00"]);
  });
});
