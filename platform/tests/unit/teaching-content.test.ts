import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const LEARN = join(import.meta.dirname, "../../../10_platform/public/learn");
const read = (file: string) => JSON.parse(readFileSync(join(LEARN, file), "utf8"));

type Exercise = { t: "mc" | "order"; q?: string; o: string[]; a?: number; m?: Record<string, string> };
type Topic = { id: string; q: Exercise[] };
const topics = read("grammar.json").topics as Topic[];
const exercises = topics.flatMap((topic) => topic.q.map((exercise) => ({ ...exercise, topic: topic.id })));

/** Sentences that were wrong, or a task with two right answers (docs/QUALITY.md). They must not come back. */
const CORRECTED = [
  "hat das niemand erwartet",
  "Laut Polizei habe",
  "Interesse für Sprachen von ihm",
  "Ich hätte gern kein",
  "jedoch er war krank",
  "Sie hat sich ___ das Geschenk gefreut.",
  "Ich trinke keinen Kaffee, ___ ich trinke gern Tee.",
  "seit Montag früh",
  "ماذا يبحث",
];

describe("teaching content", () => {
  it("does not bring back a corrected sentence", () => {
    const files = readdirSync(LEARN).filter((file) => file.endsWith(".json"));
    expect(files.length).toBeGreaterThan(5);
    for (const file of files) {
      const text = readFileSync(join(LEARN, file), "utf8");
      for (const sentence of CORRECTED) expect(text.includes(sentence), `${file}: ${sentence}`).toBe(false);
    }
  });

  it("gives every choice different options and one key", () => {
    for (const { topic, t, q, o, a } of exercises) {
      if (t === "order") continue;
      expect(new Set(o).size, `${topic}: ${q}`).toBe(o.length);
      expect(o[a ?? -1], `${topic}: ${q}`).toBeTruthy();
    }
  });

  it("names the indirect speech where the plain verb would fit as well", () => {
    const both = [
      ["sei", "ist"],
      ["habe", "hat"],
      ["werde", "wird"],
    ];
    for (const { topic, t, q, o } of exercises) {
      if (t === "order" || !topic.includes("indirekte-rede")) continue;
      // "sie" of several people: only "hätten" differs from the plain form, so it needs no hint
      if (/^Die Forscher berichten, sie/.test(q ?? "")) continue;
      if (both.some(([one, two]) => o.includes(one as string) && o.includes(two as string)))
        expect(q, topic).toMatch(/\((indirekte Rede|Konjunktiv I)\)/);
    }
  });

  it("asks for the order of a sentence only where one order is right", () => {
    // "Hat das Büro heute offen?" and "… den Bericht meiner Chefin …" have two
    const two = [
      /^Hat das Büro heute offen/,
      /meiner Chefin den Bericht/,
      /die Jacke im Auto/,
      /mit der Arbeit nicht zufrieden/,
    ];
    for (const { topic, t, o } of exercises)
      if (t === "order") for (const rule of two) expect(rule.test(o.join(" ")), `${topic}: ${o.join(" ")}`).toBe(false);
  });
});
