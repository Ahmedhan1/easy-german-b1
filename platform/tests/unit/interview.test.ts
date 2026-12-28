import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  adviceFor,
  assess,
  type Bank,
  bestScore,
  checklistFor,
  clock,
  followUpTo,
  fullness,
  isTicked,
  keepScore,
  loudnessAt,
  measure,
  minutesOf,
  paceAfter,
  tick,
} from "../../src/web/features/interview/interview";

const read = (path: string) =>
  JSON.parse(readFileSync(new URL(`../../../10_platform/public/${path}`, import.meta.url), "utf8"));
const bank: Bank = read("learn/lv/paid/interview.json");

const ANSWER =
  "Ich möchte als Pflegefachmann arbeiten, weil ich gern mit Menschen arbeite. Äh, zum Beispiel war ich hm in einem Praktikum.";
const question = { de: "Warum möchten Sie in der Pflege arbeiten?", kw: ["Pflege", "Menschen", "Praktikum"] };
const spoken = { speechMs: 9000, latencyMs: 800 };

describe("what an answer contains", () => {
  it("counts words, linking words, hesitations and key points", () => {
    expect(measure(ANSWER, question, spoken)).toMatchObject({
      words: 20,
      seconds: 9,
      wordsPerMinute: 133,
      links: 2,
      hesitations: 2,
      reason: true,
      example: true,
      keyPoints: ["Pflege", "Menschen", "Praktikum"],
      keyShare: 1,
      asksToRepeat: false,
      heard: true,
    });
  });
  it("does not take a word with hm or äh inside for a hesitation", () => {
    expect(measure("Ich nehme ihm die ähnliche Aufgabe ab.", question, spoken).hesitations).toBe(0);
  });
  it("knows a request to repeat the question, but not a long answer with the same words", () => {
    expect(measure("Können Sie das bitte wiederholen?", question, spoken).asksToRepeat).toBe(true);
    expect(measure(`${ANSWER} Das kann ich gern noch einmal erklären.`, question, spoken).asksToRepeat).toBe(false);
  });
  it("hears an answer that nobody wrote down, and has no speed for it", () => {
    expect(measure("", question, spoken)).toMatchObject({ heard: true, wordsPerMinute: undefined });
    expect(measure("", question, { speechMs: 100 }).heard).toBe(false);
  });
});

describe("what the interviewer does next", () => {
  const next = (text: string, de = question.de, speechMs = 20_000) =>
    followUpTo(measure(text, question, { speechMs }), { de });
  const LONG = `${ANSWER} Deshalb habe ich mich informiert und außerdem viel gelernt, obwohl es schwer war. ${ANSWER}`;

  it("asks for what is missing", () => {
    expect(next("Ich arbeite sehr gern mit alten Menschen zusammen.")).toBe("why");
    expect(next("Ich arbeite sehr gern im Team.", "Beschreiben Sie eine Situation im Team.")).toBe("example");
    expect(next("Ja, gern.")).toBe("elab");
    expect(next("", question.de, 3000)).toBe("elab");
    expect(next(LONG, "Welche Erfahrung haben Sie?")).toBe("challenge");
  });
  it("is content with a full answer, and with a short one that says everything", () => {
    expect(next(LONG)).toBeUndefined();
    expect(next("Pflege, Menschen und ein Praktikum bitte.", "Was suchen Sie?")).toBeUndefined();
  });
  it("adds nothing to a question that stands alone", () => {
    expect(followUpTo(measure("Ja.", question, spoken), { ...question, nofu: true })).toBeUndefined();
  });
  it("speaks slower and leaves out hard questions for a student who struggles, from the second answer", () => {
    expect(fullness(measure(LONG, question, spoken))).toBeGreaterThan(0.9);
    expect(paceAfter([0.1])).toEqual({ rate: 1, skipHard: false });
    expect(paceAfter([0.1, 0.2])).toEqual({ rate: 0.9, skipHard: true });
    expect(paceAfter([0.1, 0.9])).toEqual({ rate: 1, skipHard: false });
  });
});

describe("practice in writing", () => {
  const advice = (draft: string, de = question.de) => adviceFor(measure(draft, question, { speechMs: 0 }), { de });
  it("names one thing to improve", () => {
    expect(advice("")).toBe("sentence");
    expect(advice("Ich mag die Arbeit mit Menschen.")).toBe("reason");
    expect(advice("Ich arbeite gern mit anderen.", "Wie arbeiten Sie im Team?")).toBe("example");
    expect(advice(ANSWER)).toBe("verb");
  });
  it("uses the outline of the question when there is one", () => {
    expect(checklistFor({ ...question, outline: ["Name", "Alter"] })).toEqual(["Name", "Alter"]);
    expect(checklistFor(question)[1]).toBe("Habe ich einen Grund genannt?");
    expect(checklistFor({ de: "Was ist Ihre Stärke?" })[1]).toBe("Habe ich eine konkrete Situation beschrieben?");
  });
});

describe("the report", () => {
  const rows = (texts: string[], feedback = [{ content: 80, german: 60, politeness: 40 }]) =>
    Object.fromEntries(
      assess(
        texts.map((text) => measure(text, question, spoken)),
        feedback,
      ).map(({ skill, value, grade }) => [skill, [value, grade]]),
    );
  it("grades the scores and the measurements", () => {
    expect(rows([ANSWER])).toEqual({
      content: ["80", 2],
      german: ["60", 1],
      politeness: ["40", 0],
      latency: ["0.8 s", 2],
      talking: ["00:09", 0],
      tempo: ["133", 2],
      links: ["2", 2],
      reasons: ["1/1", 2],
      keyPoints: ["100%", 2],
      hesitation: ["2", 1],
    });
  });
  it("says nothing about words that nobody wrote down, nor about feedback that did not come", () => {
    expect(Object.keys(rows([""], []))).toEqual(["latency", "talking"]);
    expect(assess([], [])).toEqual([{ skill: "talking", value: "00:00", grade: 0 }]);
  });
  it("shows a time as minutes and seconds", () => {
    expect([0, 59.4, 61, 600].map(clock)).toEqual(["00:00", "00:59", "01:01", "10:00"]);
  });
});

describe("what the device keeps", () => {
  const kept = new Map<string, string>();
  beforeEach(() => {
    kept.clear();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => kept.get(key) ?? null,
      setItem: (key: string, value: string) => kept.set(key, value),
    });
    return () => vi.unstubAllGlobals();
  });
  it("keeps the best score and the ticks of each account, in the old form", () => {
    kept.set("dd_iv_u7", JSON.stringify({ visum: { n: 1, best: 70 }, "ck:callcenter:0": 1 }));
    keepScore(7, "visum", 60);
    tick(7, "callcenter", 0, false);
    tick(7, "callcenter", 2, true);
    expect(bestScore(7, "visum")).toBe(70);
    expect(isTicked(7, "callcenter", 0)).toBe(false);
    expect(isTicked(7, "callcenter", 2)).toBe(true);
    expect(JSON.parse(kept.get("dd_iv_u7") ?? "")).toEqual({
      visum: { n: 2, last: 60, best: 70 },
      "ck:callcenter:0": 0,
      "ck:callcenter:2": 1,
    });
    expect(bestScore(8, "visum")).toBeUndefined();
  });
});

describe("the contents", () => {
  it("has a guide for a real interview each time, and questions of a sensible length", () => {
    for (const { track } of bank.guides) expect(bank.tracks.map(({ id }) => id)).toContain(track);
    for (const track of bank.tracks) {
      expect(minutesOf(track), track.id).toBeGreaterThan(2);
      expect(minutesOf(track), track.id).toBeLessThan(30);
    }
  });
  it("knows how loud a recording is at each moment", () => {
    // evened out over the neighbours
    expect(["0999", "9000"].map((digits) => loudnessAt(digits, 0.5))).toEqual([1, 0]);
    expect(loudnessAt("0900", 0.3)).toBe(0.5);
    expect(loudnessAt("9999", 1)).toBe(0);
  });
});
