import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { readLexicon } from "../../src/reading/lexicon";
import { SITE } from "./local-worker";

/** The dictionary as it is delivered, with all three forms of a verb: «Verb: er nimmt, nahm, hat genommen». */
const text = readFileSync(`${SITE}/learn/reading.json`, "utf8");
const assets = { fetch: async () => new Response(text) } as unknown as Fetcher;
const lexicon = await readLexicon(assets);
const lemmasOf = (form: string) => lexicon.verbs.get(form)?.map(({ l }) => l);

it("knows the third person of a verb in the dictionary, also when the other forms follow it", () => {
  expect(lemmasOf("nimmt")).toContain("nehmen");
  expect(lemmasOf("kommt")).toContain("kommen");
  expect(lexicon.verbs.get("nimmt")?.find(({ l }) => l === "nehmen")?.sep).toBe("");
  expect(lexicon.verbs.get("nimmt")?.find(({ l }) => l === "teilnehmen")?.sep).toBe("teil");
  expect([...lexicon.verbs.keys()].filter((form) => !/^[a-zäöüß]+$/.test(form))).toEqual([]);
});

it("knows a single form of every verb: no past form taken for a prefix", () => {
  const wrong = [...lexicon.verbs.values()].flat().filter(({ l, sep }) => sep && !l.startsWith(sep));
  expect(wrong).toEqual([]);
});
