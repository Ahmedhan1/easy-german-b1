import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ago,
  LEVELS,
  lessonsOf,
  prepareCourse,
  randomNumbers,
  STUDY_TABLES,
  saveLearning,
  subscribe,
  workIn,
} from "./study";
import {
  ask,
  CHILD,
  change,
  compareWorkers,
  ENDED,
  type Json,
  NEWCOMER,
  ON_TRIAL,
  PAYING,
  PREVIEW,
  saveSetting,
} from "./two-workers";

/** The course and the plan of the days: the same state for the same work, whatever a student has done. */

compareWorkers({
  tables: STUDY_TABLES,
  prepare: prepareCourse,
});

describe("the course of a level", () => {
  it("is the same for every kind of account", async () => {
    await subscribe("a1", ["A1"], "A1", 3);
    for (const user of [PAYING, PREVIEW, NEWCOMER, CHILD, ENDED, ON_TRIAL]) {
      for (const query of ["", "?lv=A1", "?lv=A2", "?lv=C1", "?lv=X", "?lv=a1"]) {
        await ask(`/api/me/course${query}`, { user });
      }
    }
  });

  it("is the same whatever was done", async () => {
    const random = randomNumbers(7);
    for (const level of LEVELS) {
      for (const share of [0.1, 0.45, 1]) {
        await change("DELETE FROM course_progress");
        await change("DELETE FROM submissions");
        await subscribe("komplett", LEVELS, level, 30, 24);
        await saveLearning(PAYING, await workIn(level, share, random));
        await ask(`/api/me/course?lv=${level}`, { user: PAYING });
      }
    }
  });

  it("follows the team: counted weeks, a new start, sections and practice packages", async () => {
    await subscribe("a1", ["A1"], "A1", 10);
    await workIn("A1", 0.6, randomNumbers(3));
    await change(
      "INSERT INTO course_override (user_id, level, upto, by, at, note) VALUES (?, 'A1', 4, 'Team', ?, 'n')",
      PAYING,
      ago(1),
    );
    await ask("/api/me/course?lv=A1", { user: PAYING });
    await change("INSERT INTO course_cycles (user_id, level, since, data) VALUES (?, 'A1', ?, '{}')", PAYING, ago(2));
    await ask("/api/me/course?lv=A1", { user: PAYING });
    await saveSetting("plan_access", { sections: { hear: { pkgs: ["pro"] }, prep: { pkgs: ["pro"] } } });
    await ask("/api/me/course?lv=A1", { user: PAYING });
    await change("DELETE FROM settings WHERE key = 'plan_access'");
    await subscribe("exam", ["B1"], "B1", 10);
    await ask("/api/me/course?lv=B1", { user: PAYING });
    await subscribe("club", ["A2"], "A2", 10);
    await ask("/api/me/course", { user: PAYING });
  });
});

interface StoredFile {
  topics?: Json[];
  texts?: Json[];
  items?: Json[];
  tests?: Record<string, Json[]>;
  lex: string[][];
}
const site = (path: string) =>
  JSON.parse(readFileSync(join(import.meta.dirname, "../../../10_platform/public/learn", path), "utf8")) as StoredFile;

describe("marking on the server", () => {
  const FILES = { gram: "grammar", read: "reading", hear: "listening", fun: "fun", test: "exams" };
  const questionsIn = (level: string, kind: keyof typeof FILES, id: string) => {
    const file = site(`lv/${level}/${FILES[kind]}.json`);
    const lesson = (file.topics ?? file.texts ?? file.items ?? file.tests?.[level])?.find((one) => one.id === id);
    const questions = (lesson?.q ?? lesson?.items) as (Json | unknown[])[];
    return questions?.filter((question) => Array.isArray(question) || question.t !== "gap");
  };
  const rightAnswer = (question: Json | unknown[]) => {
    if (Array.isArray(question)) return (question[1] as string[])[question[2] as number];
    if (question.t === "rf") return question.a;
    return question.t === "order" ? question.o : (question.o as string[])[question.a as number];
  };

  it("gives the same marks for right, half right and useless answers", async () => {
    for (const level of ["A1", "B1"]) {
      const byKind = new Map<string, string[]>();
      for (const { k, id } of await lessonsOf(level)) byKind.set(k, [...(byKind.get(k) ?? []), id]);
      for (const kind of Object.keys(FILES) as (keyof typeof FILES)[]) {
        for (const id of (byKind.get(kind) ?? []).slice(0, 2)) {
          const right = questionsIn(level, kind, id).map(rightAnswer);
          const half = right.map((answer, index) => (index % 2 ? answer : "falsch"));
          for (const ans of [right, half, ["x", 1, null, ["a", "b"]], "no list", undefined]) {
            await ask("/api/me/course/check", { user: PREVIEW, body: { lv: level, k: kind, id, ans, lang: "en" } });
          }
        }
      }
    }
  });

  it("opens the lessons one after the other and closes them after ten tries", async () => {
    await subscribe("a1", ["A1"], "A1", 1);
    const [first, second] = (await lessonsOf("A1")).filter(({ k }) => k === "gram");
    const check = (id: string | undefined, more: Json) =>
      ask("/api/me/course/check", { user: PAYING, body: { lv: "A1", k: "gram", id, ...more } });
    expect((await check(second?.id, { ans: [] })).status).toBe(200);
    for (let count = 0; count < 11; count++) await check(first?.id, { ans: ["falsch"] });
    expect((await check(first?.id, { ans: [] })).status).toBe(429);
    await change("DELETE FROM course_tries");
    const ans = questionsIn("A1", "gram", first?.id ?? "").map(rightAnswer);
    const passed = await check(first?.id, { ans });
    expect(passed.body).toMatchObject({ pass: true, course: { ok: true } });
    // a passed lesson stays passed and shows its answers also after a bad try
    expect((await check(first?.id, { ans: [] })).body.keys).toHaveLength(ans.length);
  });

  it("refuses what is locked, unknown or outdated", async () => {
    await subscribe("a1", ["A1"], "A1", 1);
    const lessons = await lessonsOf("A1");
    const locked = lessons.findLast(({ k }) => k === "test");
    const bodies: Json[] = [
      { lv: "A1", k: "test", id: locked?.id, ans: [] },
      { lv: "A1", k: "speak", id: "x" },
      { lv: "A1", k: "gram", id: "x" },
      { lv: "B2", k: "gram", id: "a1-praesens" },
      { lv: "A1", k: "gram", id: "a1-praesens", version: "old" },
      { lv: "A1", k: "gram", id: "a1-praesens", one: 0 },
      {},
    ];
    for (const user of [PAYING, NEWCOMER, CHILD, PREVIEW]) {
      for (const body of bodies) await ask("/api/me/course/check", { user, body });
    }
  });

  it("asks a single question of a video and the meanings of words", async () => {
    const lessons = await lessonsOf("A1");
    const video = lessons.find(({ k }) => k === "fun");
    const answers = questionsIn("A1", "fun", video?.id ?? "").map(rightAnswer);
    for (const [one, a] of [...answers.entries(), [0, "falsch"], [99, "x"], ["x", "x"]]) {
      await ask("/api/me/course/check", { user: PREVIEW, body: { lv: "A1", k: "fun", id: video?.id, one, a } });
    }
    for (const level of LEVELS) {
      for (const { id } of (await lessonsOf(level)).filter(({ k }) => k === "voc")) {
        for (const lang of ["ar", "de"]) {
          await ask(`/api/me/course/voc?lv=${level}&id=${id}&lang=${lang}`, { user: PREVIEW });
        }
      }
    }
    await ask("/api/me/course/voc?lv=A1&id=x", { user: PAYING });
  });
});
