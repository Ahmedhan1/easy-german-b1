import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { EXAM_FORMATS } from "../../src/web/features/lessons/exam-formats";
import {
  cvText,
  EMPTY_CV,
  gapsOf,
  matchingJobs,
  readiness,
  tickOf,
  timetable,
  unitProgress,
  usualStart,
  type Way,
} from "../../src/web/features/lessons/way";
import { usedWords } from "../../src/web/features/lessons/work-words";

const SITE = join(import.meta.dirname, "../../../10_platform");
const readJson = <T>(file: string) => JSON.parse(readFileSync(join(SITE, file), "utf8")) as T;
const { way, fields }: { way: Way; fields: { id: string; units: { id: string }[]; tasks: { id: string }[] }[] } =
  readJson("public/learn/beruf.json");
const germany = readJson<{ steps: { id: string; check: { ar: string[]; en: string[] }; links: string[][] }[] }>(
  "public/app/germany.json",
);
const LANGUAGES = ["ar", "en", "de"] as const;
const keeper = (done: Record<string, number> = {}) => ({
  best: (_: string, id: string) => done[id],
  ticked: (point: string) => !!done[point],
});
const day = (date: string) => new Date(`${date}T00:00:00Z`);

describe("the way to an Ausbildung: contents", () => {
  it("has every part in three languages, and nothing empty", () => {
    expect(way.stages.flatMap(({ units }) => units)).toEqual(way.units.map(({ id }) => id));
    for (const unit of way.units) {
      for (const language of LANGUAGES) {
        expect(unit.t[language], unit.id).toBeTruthy();
        expect(unit.info[language], unit.id).toHaveLength(unit.info.de.length);
        for (const text of [...unit.goals, ...unit.checks]) expect(text[language], unit.id).toBeTruthy();
      }
      expect(existsSync(join(SITE, `public/learn/img/gen/${unit.img}.webp`)), unit.img).toBe(true);
    }
  });

  it("teaches reading, writing and speaking along the whole way, and its own model answers pass the check", () => {
    for (const stage of way.stages) {
      const units = way.units.filter(({ id }) => stage.units.includes(id));
      expect(units.some(({ read }) => read) && units.some(({ write }) => write) && units.some(({ say }) => say)).toBe(
        true,
      );
    }
    for (const { write, say } of way.units) {
      if (write) expect(usedWords(write.need, write.model), write.id).toEqual(write.need);
      if (say) expect(usedWords(say.need, say.lines[0]?.[1] ?? ""), say.id).toEqual(say.need);
    }
  });

  it("gives every fact a source, a date and a state", () => {
    for (const [id, fact] of Object.entries(way.facts)) {
      expect(fact.url, id).toMatch(/^https:\/\//);
      expect(fact.d, id).toMatch(/^202\d-\d\d-\d\d$/);
      for (const language of LANGUAGES) expect(fact.t[language], id).toBeTruthy();
    }
  });

  it("leads only to lessons that exist", () => {
    const interviews = readJson<{ tracks: { id: string }[] }>("content/learn/interview.json").tracks.map(
      ({ id }) => id,
    );
    for (const { see, tools } of way.units) {
      for (const { to } of see) {
        const [view, part, lesson] = to;
        const field = fields.find(({ id }) => id === part);
        if (view === "beruf" && lesson)
          expect([...(field?.units ?? []), ...(field?.tasks ?? [])].map(({ id }) => id)).toContain(lesson);
        if (view === "interview") expect(interviews).toContain(part);
      }
      for (const tool of tools)
        if (tool.k === "match") for (const job of tool.rows) expect(fields.map(({ id }) => id)).toContain(job.f);
    }
  });
});

describe("the way to an Ausbildung: rules", () => {
  const first = way.units[0];
  if (!first) throw new Error("no units");

  it("is ready only when every tick and every exercise of a stage is there", () => {
    expect(readiness(way, keeper()).map(({ open, units }) => open.length === units)).toEqual([true, true, true]);
    const everything: Record<string, number> = {};
    for (const unit of way.units.slice(0, 6)) {
      for (const { id } of unitProgress(unit, keeper()).exercises) everything[id] = 100;
      for (const number of unit.checks.keys()) everything[tickOf(unit, number)] = 1;
    }
    expect(readiness(way, keeper(everything)).map(({ open }) => open.length)).toEqual([0, 3, 5]);
    everything[tickOf(first, 0)] = 0;
    expect(readiness(way, keeper(everything))[0]?.open.map(({ unit, checks }) => [unit.id, checks.length])).toEqual([
      [first.id, 1],
    ]);
  });

  it("does not take a failed quiz for a done one", () => {
    const quiz = first.talk?.id ?? "";
    expect(unitProgress(first, keeper({ [quiz]: 40 })).done).toBe(0);
    expect(unitProgress(first, keeper({ [quiz]: 75 })).done).toBe(1);
  });

  it("names occupations by interest and says what speaks against them", () => {
    const tool = way.units.flatMap(({ tools }) => tools).find((one) => one.k === "match");
    if (tool?.k !== "match") throw new Error("no occupations");
    expect(matchingJobs(tool.rows, [])).toEqual([]);
    expect(matchingJobs(tool.rows, ["shift"])).toEqual([]);
    const [best] = matchingJobs(tool.rows, ["tech", "logic", "office"]);
    expect(best?.job.id).toBe("it");
    const care = matchingJobs(tool.rows, ["care", "people"]).find(({ job }) => job.id === "pflege");
    expect(care?.against).toEqual(["shift", "body"]);
  });

  it("counts the timetable backwards and does not promise what cannot be reached", () => {
    const start = day("2027-09-01");
    const plan = timetable(start, day("2026-06-01"), 0, 2);
    expect(plan.hours).toBe(420);
    expect(plan.fit).toBe("good");
    expect(plan.steps.map(({ date }) => date.toISOString().slice(0, 10))).toEqual([
      "2026-09-01",
      "2026-11-01",
      "2027-04-01",
      "2027-05-01",
      "2027-07-01",
      "2027-08-22",
    ]);
    const late = timetable(start, day("2027-01-02"), 0, 1);
    expect(late.fit).toBe("late");
    expect(late.needed).toBeNull();
    expect(late.steps[0]?.past).toBe(true);
    const ready = timetable(start, day("2027-01-02"), 3, 1);
    expect([ready.hours, ready.fit]).toEqual([0, "good"]);
    expect([usualStart(day("2027-01-02")), usualStart(day("2027-12-02"))]).toEqual(["2027-09-01", "2028-09-01"]);
  });

  it("finds the gaps of a CV and writes it as text", () => {
    const row = (time: string, what: string) => ({ time, what, more: "" });
    const cv = {
      ...EMPTY_CV,
      name: "Karim Adel",
      work: [row("06/2024 – heute", "Elektrogeschäft"), row("07/2023 – 08/2023", "Praktikum")],
      school: [row("09/2019 – 07/2022", "Sekundarschule")],
    };
    expect(gapsOf(cv, day("2027-01-02"))).toEqual(["07/2022 – 07/2023", "08/2023 – 06/2024"]);
    expect(gapsOf(EMPTY_CV, day("2027-01-02"))).toEqual([]);
    expect(cvText(cv)).toContain("Schule und Studium\n09/2019 – 07/2022\tSekundarschule");
    expect(cvText(cv)).not.toContain("Sprachen");
  });
});

describe("exams and other ways", () => {
  it("describes at least one exam for every level, with its times", () => {
    for (const level of ["A1", "A2", "B1", "B2", "C1"])
      expect(
        EXAM_FORMATS.some(({ levels }) => levels.includes(level)),
        level,
      ).toBe(true);
    for (const { name, parts, address } of EXAM_FORMATS) {
      expect(parts.length, name).toBe(4);
      expect(address).toMatch(/^https:\/\//);
    }
  });

  it("gives the Goethe exams the same times as the exam training", () => {
    const { levels } = readJson<{ levels: Record<string, { parts: { m: string; min: number }[] }> }>(
      "content/learn/exams.json",
    );
    for (const [level, { parts }] of Object.entries(levels)) {
      const exam = EXAM_FORMATS.find((one) => one.name.startsWith("Goethe-") && one.levels.includes(level));
      expect(Object.fromEntries(exam?.parts ?? []), level).toEqual(
        Object.fromEntries(parts.map(({ m, min }) => [m, min])),
      );
    }
  });

  it("has a page for every way to Germany, its check lists equally long in both languages", () => {
    const ids = germany.steps.map(({ id }) => id);
    for (const id of ["skilled", "chancen", "study", "family", "aupair", "freiwillig", "azubiweg"])
      expect(ids).toContain(id);
    for (const { id, check } of germany.steps) expect(check.ar.length, id).toBe(check.en.length);
  });
});
