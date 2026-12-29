import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import type { Heard } from "../../src/web/features/lessons/film-questions";

/** Every question of every lesson video: each rule stands for a fault that has reached students before. */
const folder = join(import.meta.dirname, "../../../10_platform/public/app/vq");
const read = (file: string) => JSON.parse(readFileSync(join(folder, file), "utf8"));
const films = readdirSync(folder)
  .filter((file) => file !== "index.json")
  .map((file) => ({ film: file.replace(/\.json$/, ""), questions: read(file) as Heard[] }));
const all = films.flatMap(({ film, questions }) =>
  questions.map(([second, kind, options, sentence]) => ({ film, second, kind, options, sentence })),
);
const failing = (wrong: (question: (typeof all)[number]) => boolean) =>
  all
    .filter(wrong)
    .map(({ film, second, options, sentence }) => `${film} ${second}: ${sentence ?? options.join(" / ")}`);

describe("the questions of the lesson videos", () => {
  test("the index names exactly the films that have questions", () => {
    expect(read("index.json")).toEqual(films.map(({ film }) => film).sort());
    expect(films.filter(({ questions }) => !questions.length)).toEqual([]);
  });
  test("the stops of a film follow one another", () => {
    const wrong = films.filter(({ questions }) =>
      questions.some(([second], number) => second <= (questions[number - 1]?.[0] ?? 0)),
    );
    expect(wrong.map(({ film }) => film)).toEqual([]);
  });
  test("each question has three different answers", () => {
    expect(failing(({ options }) => new Set(options.map((option) => option.trim())).size !== 3)).toEqual([]);
  });
  test("no question comes from a note of the subtitles such as [Musik]", () => {
    expect(
      failing(({ options, sentence }) => /[[\]♪]|\((?:Musik|Applaus|Lachen)/.test([sentence, ...options].join())),
    ).toEqual([]);
    expect(failing(({ kind, options }) => kind === "w" && options[0] === "Musik")).toEqual([]);
  });
  test("a gap replaces a whole word", () => {
    expect(
      failing(({ kind, sentence }) => (kind === "g") !== /(^|[\s„"(])___($|[\s.,!?:;“")…])/.test(sentence ?? "")),
    ).toEqual([]);
  });
  test("the answer is not already in the sentence with the gap", () => {
    expect(
      failing(
        ({ kind, options, sentence }) =>
          kind === "g" &&
          (options[0]?.length ?? 0) > 4 &&
          (sentence ?? "").split(/[^\p{L}]+/u).includes(options[0] ?? ""),
      ),
    ).toEqual([]);
  });
  test("no answer is cut off", () => {
    expect(
      failing(({ options }) =>
        options.some(
          (option) =>
            !option.trim() ||
            (/[,–-]$|\b(?:und|oder|der|die|das|ein|eine|zu)$/.test(option.trim()) && /\s/.test(option)),
        ),
      ),
    ).toEqual([]);
  });
});
