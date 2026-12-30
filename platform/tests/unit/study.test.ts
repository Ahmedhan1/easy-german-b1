import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { hashOf, randomNumbers } from "../../src/shared/random";
import { joinParts } from "../../src/web/frame/contents";
import { adviceFor, nextLesson, percentDone, type SkillFiles, skillsOf } from "../../src/web/frame/skills";
import { STUDY_TEXTS } from "../../src/web/frame/study-texts";
import { oldLines } from "./old-app";

const contents = (name: string) =>
  JSON.parse(readFileSync(new URL(`../../../10_platform/public/learn/${name}.json`, import.meta.url), "utf8"));
const NAMES = ["reading", "writing", "fun", "exams", "listening", "speaking", "grammar"];
const allFiles = Object.fromEntries(NAMES.map((name) => [name, contents(name)])) as unknown as SkillFiles;
/** Without the extra tests of a level, which the old app did not know. */
const files: SkillFiles = {
  ...allFiles,
  exams: {
    ...allFiles.exams,
    tests: Object.fromEntries(
      Object.entries(allFiles.exams.tests).map(([level, all]) => [level, all?.filter(({ xt }) => !xt)]),
    ),
  },
};

type OldPlan = (
  level: string,
) => Promise<{ steps: Record<string, unknown>[]; pct: number; next: object; rec: object[] }>;
const oldPlan = (progress: Record<string, Record<string, number>>, due: number): OldPlan =>
  new Function(
    ...["data", "P", "due", "L"],
    `const ready = null, api = async () => ({}), booksTo = (to) => to, BAND_LV = {}, SEQ = {}, isDue = () => true;
     const got = (k, id) => P[k] && P[k][id] != null, doneU = (lv, k, id) => got(k, id);
     const deck = () => Array(due).fill(0), trialA1 = () => false, teaser = async () => ({});
     ${oldLines("learn.js", "async function plan(lv)", "// ---- the course of a level")} return plan;`,
  )(async (name: string) => files[name as keyof SkillFiles], progress, due, STUDY_TEXTS.en);

/** Without a result the old app leaves "done" undefined. */
const bare = (value: unknown) =>
  JSON.parse(JSON.stringify(value, (name, entry) => (name === "it" || name === "items" ? named(entry) : entry)));
const named = (entry: unknown): unknown =>
  Array.isArray(entry)
    ? entry.map(named)
    : "id" in Object(entry)
      ? { ...Object(entry), done: !!Object(entry).done }
      : entry;

describe("the lessons of a level by skill", () => {
  it("do not count the extra tests of a level", () => {
    for (const level of ["A1", "A2", "B1", "B2", "C1"] as const) {
      const listed = (from: SkillFiles) =>
        skillsOf(level, from, options({}, 0)).map(({ k, items }) => [k, items.map(({ id }) => id)]);
      expect(listed(allFiles)).toEqual(listed(files));
    }
  });

  it.each(["A1", "A2", "B1", "B2", "C1"])("are the same as in the old app, with the same advice: %s", async (level) => {
    const roll = randomNumbers(hashOf(level));
    for (const share of [0, 0.3, 0.9, 1]) {
      const progress: Record<string, Record<string, number>> = {};
      for (const { k, items } of skillsOf(level, files, options({}, 0)))
        for (const { id } of items)
          if (roll() < share) progress[k] = { ...progress[k], [id]: Math.floor(roll() * 60) + 40 };
      const due = share === 0.3 ? 4 : 0;
      const old = await oldPlan(progress, due)(level);
      const mine = options(progress, due, level);
      const skills = skillsOf(level, files, mine);
      expect(bare(skills)).toEqual(bare(old.steps.map(({ ic, ext, ...skill }) => skill)));
      expect(percentDone(skills)).toBe(old.pct);
      const next = nextLesson(skills);
      expect(next).toEqual(old.next && { ...pick(old.next, ["k", "st", "t", "go"]) });
      expect(bare(adviceFor(skills, level, mine))).toEqual(bare(old.rec));
    }
  });
});

const pick = (value: object, names: string[]) =>
  Object.fromEntries(Object.entries(value).filter(([name]) => names.includes(name)));

function options(progress: Record<string, Record<string, number>>, dueWords: number, level = "A1") {
  const isDone = (kind: string, id: string) => progress[kind]?.[id] != null;
  return {
    texts: STUDY_TEXTS.en,
    isDone,
    isHandedIn: isDone,
    result: (kind: string, id: string) => progress[kind]?.[id] ?? 0,
    dueWords,
    bookLink: `/${level.toLowerCase()}`,
    grammarLink: `/kompass/${level.toLowerCase()}`,
  };
}

describe("a file of contents in parts", () => {
  it("is put together as in the old app", () => {
    const old = new Function(`${oldLines("learn.js", "const mergeJ", "// the server cannot build")} return mergeJ;`)();
    for (const name of [...NAMES, "beruf"]) {
      const parts = ["common", "A1", "A2", "B1", "paid", "trial"].flatMap((folder) => {
        try {
          return [contents(`lv/${folder}/${name}`)];
        } catch {
          return [];
        }
      });
      expect(joinParts(parts)).toEqual(old(structuredClone(parts)));
      expect(joinParts([])).toEqual({});
    }
  });
});
