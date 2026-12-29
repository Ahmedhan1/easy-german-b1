import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { lessonPicture } from "../../src/web/frame/lesson-pictures";
import { orderOf, practiceSentences, shuffled, voicesOf } from "../../src/web/frame/lesson-tools";
import { wordPicture } from "../../src/web/frame/word-pictures";
import { oldLines } from "./old-app";
import { randomNumbers } from "./study";

const site = readFileSync(new URL("../../../10_platform/public/assets/site.js", import.meta.url), "utf8");
const learn = (from: string, to: string) => oldLines("learn.js", from, to);
/** The same tools of the old app. */
const old = new Function(
  "splitText",
  `const window = {}, split = splitText, esc = String;
   ${site.slice(site.indexOf("window.optRnd ="), site.indexOf("window.arN ="))}
   const optRnd = window.optRnd, optMix = window.optMix;
   ${learn("const practiceArt =", "const LV = [")}
   ${learn("const shuffle =", "const speak =")}
   ${learn("const sents =", "async function plan(")}
   return { optMix, shuffle: (parts, name) => shuffle(parts, hash(name)), wpic, pic, sents, cast };`,
);
const split = (text: string) => text.match(/[^.!?]+[.!?]*/g) ?? [];
const before = old(split) as {
  optMix: typeof orderOf;
  shuffle: typeof shuffled;
  wpic: (german: string, english: string) => string;
  pic: (id: string) => string;
  sents: (text: { paras: string[] }) => string[];
  cast: typeof voicesOf;
};
const addressIn = (html: string) => /src="([^"]+)"/.exec(html)?.[1];
const content = <T>(file: string): T =>
  JSON.parse(readFileSync(new URL(`../../../10_platform/public/learn/${file}`, import.meta.url), "utf8")) as T;

describe("the tools of the lessons work like those of the old app", () => {
  it("mixes the answers in the same order", () => {
    const random = randomNumbers(5);
    for (let run = 0; run < 400; run++) {
      const questions = Array.from({ length: Math.floor(random() * 12) }, () => {
        const options = Array.from({ length: Math.floor(random() * 6) }, (_, number) => `${number}`);
        return { o: options, a: random() < 0.2 ? undefined : Math.floor(random() * 7) };
      });
      expect(orderOf(questions, `g-${run}`)).toEqual(before.optMix(questions, `g-${run}`));
      const parts = questions.map((_, number) => `Teil ${number}`);
      expect(shuffled(parts, `x-${run}`)).toEqual(before.shuffle(parts, `x-${run}`));
    }
  });

  it("shows the same pictures and takes the same sentences and voices", () => {
    const { lex } = content<{ lex: [string, string, string, string][] }>("reading.json");
    let pictures = 0;
    for (const [word, grammar, , english] of lex)
      for (const german of [word, grammar]) {
        const picture = addressIn(before.wpic(german, english));
        expect(wordPicture(german, english), german).toBe(picture);
        if (picture) pictures++;
      }
    expect(pictures).toBeGreaterThan(50);

    const { topics } = content<{ topics: { id: string }[] }>("grammar.json");
    for (const { id } of topics) expect(lessonPicture(id)).toBe(addressIn(before.pic(id)));

    const { texts } = content<{ texts: { paras: string[] }[] }>("reading.json");
    for (const text of texts) expect(practiceSentences(text, split)).toEqual(before.sents(text));

    const { items } = content<{ items: Parameters<typeof voicesOf>[0][] }>("listening.json");
    for (const item of items) expect(voicesOf(item)).toEqual(before.cast(item));
  });
});
