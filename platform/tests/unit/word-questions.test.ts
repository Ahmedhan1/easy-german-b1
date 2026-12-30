import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { lessonQuestions } from "../../src/course/questions";
import { SITE } from "./local-worker";

const assets = {
  fetch: async (request: Request | string) => {
    const { pathname } = new URL(typeof request === "string" ? request : request.url);
    const file = `${SITE}${pathname}`;
    return existsSync(file) ? new Response(readFileSync(file)) : new Response(null, { status: 404 });
  },
} as unknown as Fetcher;

it("every question about a word names the word, and no text asks for the same one twice", async () => {
  let count = 0;
  for (const level of ["A1", "A2", "B1", "B2", "C1"] as const) {
    const { texts } = JSON.parse(readFileSync(`${SITE}/learn/lv/${level}/reading.json`, "utf8"));
    for (const { id, voc } of texts as { id: string; voc?: number[] }[]) {
      if (!voc?.length) continue;
      const questions = (await lessonQuestions(assets, { level, kind: "voc", id }, "en")).map(({ q }) => q ?? "");
      expect(questions.length, id).toBeGreaterThan(0);
      expect(
        questions.filter((question) => !/^«(?!Verb\b|Adjektiv|Adverb|Nomen|trennbar|\+)[^»]+»$/.test(question)),
        id,
      ).toEqual([]);
      expect(new Set(questions).size, id).toBe(questions.length);
      count += questions.length;
    }
  }
  expect(count).toBeGreaterThan(700);
});
