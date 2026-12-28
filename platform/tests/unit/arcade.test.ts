import { describe, expect, test, vi } from "vitest";
import { Checkpoint } from "../../src/web/arcade/checkpoint";
import {
  type Beat,
  closingLine,
  hidesText,
  holds,
  type Life,
  picturesOf,
  progressIn,
  shortName,
  showsTranslation,
  speedFor,
} from "../../src/web/arcade/life/episode";
import { gapIn, meaningsFor, wordToHide, wrongWords } from "../../src/web/arcade/quick-task-words";
import { judge, markWords, requiredClues } from "../../src/web/arcade/station/chapter";
import { helpLanguage, meaningIn, ownText, shuffled, withoutArticle } from "../../src/web/arcade/story";
import { today } from "../../src/web/arcade/today";

const line = (de: string, en = `en ${de}`) => ({ who: "N", de, en, ar: `ar ${de}`, audio: "v.mp3" });

describe("quick questions made from a story", () => {
  const story = [
    line("Der Zug nach Hamburg hat heute Verspätung"),
    line("Mein Koffer steht noch am Bahnsteig"),
    line("Die Fahrkarte liegt auf dem Tisch"),
  ];
  const german = story.map(({ de }) => de);
  test("a word of the glossary is asked for first, then the longest", () => {
    expect(wordToHide(german[0] ?? "")).toBe("Verspätung");
    expect(wordToHide(german[0] ?? "", new Map([["hamburg", 1]]))).toBe("Hamburg");
  });
  test("neither the first word nor one that stands there twice can be missing", () => {
    expect(wordToHide("Verspätung ist da")).toBeUndefined();
    expect(wordToHide("Ja, heute oder nicht heute")).toBe("nicht");
  });
  test("the wrong words are written alike and are not in the line", () => {
    const wrong = wrongWords("Verspätung", german[0] ?? "", german);
    expect(wrong).toHaveLength(2);
    for (const word of wrong) {
      expect(word).toMatch(/^[A-Z]/);
      expect(german[0]).not.toContain(word);
    }
  });
  test("a gap is cut out as a whole word", () => {
    const gap = gapIn(line("Das Auto steht im Autohaus Autobahn"), german);
    expect(gap && gap.before + gap.word + gap.after).toBe("Das Auto steht im Autohaus Autobahn");
    expect(gapIn({ de: german[0] ?? "" }, german)).toBeUndefined();
    expect(gap?.options).toContain(gap?.word);
  });
  test("the meaning is asked for in the language the player reads, not on the German site", () => {
    const first = story[0];
    if (!first) throw new Error("no line");
    expect(meaningsFor(first, story, "ar")).toContain(first.ar);
    expect(meaningsFor(first, story, "de")).toBeUndefined();
    expect(meaningsFor(first, story.slice(0, 2), "en")).toBeUndefined();
  });
});

test("texts of a story in the language of the page", () => {
  const text = { de: "Hallo", en: "Hello", ar: "" };
  expect(helpLanguage("de")).toBe("en");
  expect(meaningIn("ar", text)).toBe("Hello");
  expect(ownText("de", text)).toBe("Hallo");
  expect(ownText("ar", undefined)).toBe("");
  expect(withoutArticle("der Bahnhof")).toBe("Bahnhof");
  expect(shuffled([1, 2, 3]).sort()).toEqual([1, 2, 3]);
  expect(today(new Date(2026, 0, 5))).toBe("2026-01-05");
});

describe("progress of a story", () => {
  const setUp = (...answers: object[]) => {
    const send = vi.fn();
    for (const one of answers) send.mockResolvedValueOnce(one);
    send.mockResolvedValue({ ok: true });
    const state = { ver: 0, at: 0 };
    return { state, send, checkpoint: new Checkpoint({ run: "r1", state, send }) };
  };
  test("what is sent does not change while it waits", async () => {
    const { state, send, checkpoint } = setUp();
    const first = checkpoint.save();
    state.at = 1;
    await Promise.all([first, checkpoint.save("paused")]);
    expect(send.mock.calls.map(([save]) => [save.ver, save.state.at, save.status])).toEqual([
      [1, 0, "active"],
      [2, 1, "paused"],
    ]);
    expect(checkpoint.rest()).toBeUndefined();
  });
  test("a newer state on the server is overtaken", async () => {
    const { state, send, checkpoint } = setUp({ ok: false, error: "stale", run: { ver: 7 } });
    await checkpoint.save();
    expect(send).toHaveBeenLastCalledWith(expect.objectContaining({ ver: 8 }));
    expect(state.ver).toBe(8);
  });
  test("what could not be sent is sent again, with the status it had", async () => {
    vi.useFakeTimers();
    const { send, checkpoint } = setUp({ ok: false, error: "" });
    await checkpoint.save("completed");
    expect(checkpoint.rest()?.status).toBe("completed");
    await checkpoint.save();
    vi.useRealTimers();
    expect(send).toHaveBeenCalledTimes(2);
  });
});

describe("life in Germany", () => {
  const life = {
    level: "A1.1",
    flags: { told_lina: true, plan: "cafe" },
    ev: { s01e01: { rain: true } },
    prefs: {},
    ep: {},
  } as unknown as Life;
  test("a line can depend on what happened", () => {
    expect(holds(undefined, null, "s01e01")).toBe(true);
    expect(holds({ plan: "cafe" }, null, "s01e01")).toBe(false);
    expect(holds({ plan: "cafe", ev: "rain" }, life, "s01e01")).toBe(true);
    expect(holds({ ev: "rain" }, life, "s01e02")).toBe(false);
    expect(holds({ nflag: "told_lina" }, life, "s01e01")).toBe(false);
    expect(holds({ nev: "snow" }, life, "s01e01")).toBe(true);
  });
  test("beginners get translations and slower voices, later the text itself is hidden", () => {
    const advanced = { ...life, level: "B2.1" };
    expect([showsTranslation(life), showsTranslation(advanced)]).toEqual([true, false]);
    expect(showsTranslation({ ...advanced, prefs: { tr: true } })).toBe(true);
    expect([speedFor(life), speedFor(advanced)]).toEqual([0.9, 1]);
    expect([hidesText(life, "auto"), hidesText(advanced, "auto"), hidesText(advanced, "show")]).toEqual([
      false,
      true,
      false,
    ]);
    expect(progressIn(null, "s01e01").i).toBe(0);
  });
  test("first names, but Frau Neumann keeps hers", () => {
    const people = [
      { id: "lina", name: "Lina Weber" },
      { id: "neumann", name: "Frau Neumann" },
    ].map((person) => ({ ...person, img: "", de: "", en: "", ar: "" }));
    expect(["lina", "neumann", "nobody"].map((id) => shortName({ people }, id))).toEqual([
      "Lina",
      "Frau Neumann",
      "nobody",
    ]);
  });
  test("an episode closes with its hook, or with the beat that prepares the next one", () => {
    const shot = (id: string, texts: string[], flags = {}): Beat => ({
      id,
      kind: "shot",
      img: "a",
      scene: 0,
      cam: "still",
      fx: { flags },
      lines: texts.map((de) => line(de)),
    });
    const prepared = shot("b", ["Erst", "Dann"], { hook_1: true });
    expect(closingLine({ beats: [prepared, shot("c", ["Ende"])] })?.de).toBe("Dann");
    expect(closingLine({ beats: [prepared, shot("hook", ["Wer war das?", "Niemand"])] })?.de).toBe("Wer war das?");
    expect(closingLine({ beats: [shot("c", ["Ende"])] })).toBeUndefined();
    expect(picturesOf(prepared)).toEqual(["a"]);
  });
});

describe("the station at night", () => {
  const train = (id: string, ziel: string, gleis: number) => ({ id, ziel, gleis, zug: "", ab: "", info: "" });
  const station = {
    canon: { timetable: [train("a", "Hamburg", 1), train("b", "Hamburg", 2), train("c", "Kiel", 3)] },
    puzzle: { answer: { train: "b", gleis: 4 } },
  };
  test("a wrong solution says what is wrong with it", () => {
    expect(judge(station, "c", 4)).toBe("dest");
    expect(judge(station, "a", 4)).toBe("time");
    expect(judge(station, "b", 2)).toBe("gleis");
    expect(judge(station, "b", 4)).toBe("right");
  });
  test("words of the glossary are marked once and only as whole words", () => {
    const glossary = [{ de: "das Gleis" }, { de: "der Zug" }];
    expect(markWords("Der Zug hält an Gleis 4, Gleis 5 ist zu. Zugabteil", glossary)).toEqual([
      "Der ",
      { word: "Zug", index: 1 },
      " hält an ",
      { word: "Gleis", index: 0 },
      " 4, Gleis 5 ist zu. Zugabteil",
    ]);
    expect(markWords("Nichts", glossary)).toEqual(["Nichts"]);
  });
  test("the voicemail is one of the clues", () => {
    expect(requiredClues({ puzzle: { required_clues: ["notice", "voicemail"] } as never })).toEqual(["notice", "vm"]);
  });
});
