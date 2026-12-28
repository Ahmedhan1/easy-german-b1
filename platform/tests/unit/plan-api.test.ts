import { describe, expect, it } from "vitest";
import {
  ago,
  LEVELS,
  LICENCE,
  prepareCourse,
  randomNumbers,
  STUDY_TABLES,
  saveLearning,
  subscribe,
  workIn,
} from "./study";
import {
  ask,
  both,
  CHILD,
  change,
  compareWorkers,
  current,
  ENDED,
  EVERYBODY,
  type Json,
  NEWCOMER,
  old,
  onBoth,
  PAYING,
  PREVIEW,
} from "./two-workers";

/** The plan of the days and the saved progress answer and save like the existing Worker. */
compareWorkers({
  tables: [...STUDY_TABLES, "activity", "messages"],
  prepare: async (side) => {
    await prepareCourse(side);
    // the first look at the progress goes to the existing Worker, which sends the mails to parents
    await side.send("/api/me/learn", { user: PAYING });
  },
});

const saveBook = (band: number, data: Json, days = 1) =>
  change(
    "INSERT OR REPLACE INTO book_progress (lic_key, band, data, updated) VALUES (?, ?, ?, ?)",
    ...[LICENCE, band, JSON.stringify(data), Math.floor(Date.parse(ago(days)) / 1000) * 1000],
  );
const PACKAGES: [name: string, levels: string[], sessions: number][] = [
  ["a1", ["A1"], 0],
  ["b2", ["B2"], 0],
  ["pro", ["A2", "B1"], 12],
  ["ziel", ["A1", "A2", "B1"], 12],
  ["komplett", LEVELS, 40],
  ["exam", ["B1", "B2"], 0],
  ["club", ["A2"], 4],
  ["private", ["C1"], 10],
  ["custom", ["A1", "A2"], 9],
];
const day = (query: string, user = PAYING) => ask(`/api/me/day${query}`, { user });

describe("my day", () => {
  it("is the same for every account", async () => {
    await subscribe("a1", ["A1"], "A1", 3);
    for (const user of EVERYBODY) {
      for (const query of ["", "?l=de", "?v=a1-60-0&n=9", "?v=c1-90-0&n=4", "?n=99"]) await day(query, user);
    }
  });

  it("is the same in every package, with work or without", async () => {
    const random = randomNumbers(11);
    for (const [name, levels, sessions] of PACKAGES) {
      for (const level of [levels[0], levels.at(-1)] as string[]) {
        for (const share of [0, 0.3, 1]) {
          await onBoth((side) => side.clear());
          await subscribe(name, levels, level, 25, sessions);
          const learned = await workIn(level, share, random);
          await saveLearning(PAYING, { ...learned, plan: ticks(random, name) });
          await day("?l=en");
          await day("?n=12");
        }
      }
    }
  });

  /** Steps ticked by hand, in the present and in the earlier form of the plan. */
  function ticks(random: () => number, name: string) {
    const volumes = ["a1-60-0", "a1-60-8", "a2-90-12", "career", "club-a2", "exam-b1", `${name}-90-0`];
    const steps = ["words", "rep", "sess", "fix", "words2", "listen"];
    const entries = volumes.flatMap((volume) =>
      Array.from({ length: 30 }, () => {
        const number = 1 + Math.floor(random() * 28);
        const isOld = random() < 0.2;
        const step = steps[Math.floor(random() * steps.length)];
        const key = isOld ? `${number}${random() < 0.5 ? "" : "_1"}` : `${number}.${step}`;
        return [`${volume}/${key}`, random() < 0.9 ? 1 : 0];
      }),
    );
    return Object.fromEntries(entries) as Json;
  }

  it("counts books, sessions, homework in books and what the trainer allowed", async () => {
    await subscribe("komplett", LEVELS, "A1", 12, 40);
    await workIn("A1", 0.4, randomNumbers(5));
    const exercises = Object.fromEntries(
      Array.from({ length: 8 }, (_, index) => [
        `1:${index % 2 ? "e" : "w"}${1 + (index >> 1)}`,
        { got: index, max: 7 },
      ]),
    );
    await saveBook(1, { opened: { 1: 5, 2: 9 }, done: { 2: 1 }, ex: { ...exercises, "3:e1": { got: 1, max: 4 } } });
    const pages = Object.fromEntries(Array.from({ length: 14 }, (_, index) => [`c01:${index + 9}:page`, 1]));
    await saveBook(101, { kb: { d: pages, q: { "9-11": 90, "12-13": 40 }, a: { "c01:9:1": "ja" }, at: { p: 13 } } }, 2);
    await day("");
    const task = (id: number, ref: unknown, src: string, level = "A1") =>
      change(
        "INSERT OR REPLACE INTO assignments (id, level, title, task, ref, src, active) VALUES (?, ?, 'Buch', 'x', ?, ?, 0)",
        ...[id, level, JSON.stringify(ref), src],
      );
    await task(9001, ["book", 101, "14-15", "c01"], "book");
    await task(9002, ["book", 1, "k3"], "book");
    await task(9003, ["b1-01", "w"], "hire", "HIRE");
    await task(9004, ["shadow", "x", "y"], "shadow");
    const statuses = ["submitted", "redo", "redo", "submitted"];
    for (const [index, status] of statuses.entries()) {
      await change(
        "INSERT INTO submissions (user_id, assignment_id, created, status, grade) VALUES (?, ?, ?, ?, 70)",
        ...[PAYING, 9001 + index, ago(1), status],
      );
    }
    await day("");
    const allow = "INSERT INTO step_ok (user_id, v, q, n, by_name, at) VALUES (?, 'a1-60-8', ?, ?, ?, ?)";
    await change(allow, PAYING, "reach", 40, null, ago(1));
    await change(allow, PAYING, "2.words", null, "Nour", ago(1));
    await change(allow, PAYING, "3.words", null, null, ago(1));
    const closed = "INSERT INTO session_log (user_id, at) VALUES (?, ?)";
    await change(closed, PAYING, ago(3));
    await change(closed, PAYING, ago(2));
    const given =
      "INSERT INTO student_tasks (user_id, created, by_name, title, go, done) VALUES (?, ?, 'Nour', 'Lies', ?, ?)";
    await change(given, PAYING, ago(9), "/band101/#p=20", ago(5));
    await change(given, PAYING, ago(9), "/band101/#p=20", ago(1));
    await change(given, PAYING, ago(1), "#words", null);
    await change(
      "INSERT INTO messages (user_id, sender, body, created, seen, go) VALUES (?, 'team', 'x', ?, 0, '/band101/#u=c01&p=30')",
      PAYING,
      ago(1),
    );
    await day("");
    await day("?v=a1-60-8&n=3");
    for (const user of [PAYING, PREVIEW, NEWCOMER]) {
      for (const band of ["", "&band=1", "&band=101", "&band=104", "&band=6"])
        await ask(`/api/me/bookday?l=de${band}`, { user });
      await ask("/api/me/continue", { user });
    }
    await change("INSERT INTO course_override (user_id, level, upto, at) VALUES (?, 'A1', 3, ?)", PAYING, ago(1));
    await day("");
    await change("INSERT INTO course_cycles (user_id, level, since, data) VALUES (?, 'A1', ?, '{}')", PAYING, ago(0.5));
    await day("");
  });

  it("follows somebody who moved up, with or without the exam", async () => {
    await subscribe("komplett", LEVELS, "A2", 50, 40);
    await workIn("A1", 1, randomNumbers(2));
    await workIn("A2", 0.2, randomNumbers(4));
    await day("");
    await change("INSERT INTO exams (user_id, level, created, passed) VALUES (?, 'A1', ?, 1)", PAYING, ago(20));
    await day("");
    await subscribe("komplett", LEVELS, "A1", 50, 40);
    await day("");
  });
});

describe("tasks and steps", () => {
  it("ticks a task of the trainer", async () => {
    await change("INSERT INTO student_tasks (id, user_id, created, title) VALUES (5, ?, ?, 'Lies')", PAYING, ago(1));
    const bodies = [
      { id: 5 },
      { id: 5, answer: " fertig " },
      { id: 5, done: false },
      { id: 5, answer: "" },
      { id: 6 },
      {},
    ];
    for (const body of bodies) await both("/api/me/task", { user: PAYING, body });
    await both("/api/me/task", { user: CHILD, body: { id: 5 } });
  });

  it("ticks a step from inside a book, but no lesson", async () => {
    await subscribe("a1", ["A1"], "A1", 3);
    const bodies = [];
    for (let n = 1; n < 9; n++) for (let i = 0; i < 6; i++) bodies.push({ v: "a1-60-0", n, i });
    for (const body of [...bodies, { v: "a2-90-0", n: 1, i: 0 }, { v: "../x", n: 1, i: 0 }, {}]) {
      await ask("/api/me/bookday?band=1", { user: PAYING, body });
    }
    await ask("/api/me/bookday", { user: PREVIEW, body: { v: "a1-60-8", n: 1, i: 0 } });
    const plan = async (side: ReturnType<typeof current>) =>
      (await side.sql("SELECT user_id, data, summary FROM learn_progress ORDER BY user_id").all()).results;
    expect(await plan(current())).toEqual(await plan(old()));
  });

  it("answers a reader without an account quietly", async () => {
    await ask("/api/me/bookday");
    await ask("/api/me/bookday", { body: {} });
    await ask("/api/me/day");
  });
});

describe("the books", () => {
  it("knows where to read on and which words are due", async () => {
    await saveBook(2, { opened: {}, done: {} });
    await saveBook(3, { opened: { 1: 3, 4: 8, 2: 9 }, done: { 2: 1, 4: 0 } }, 3);
    await saveBook(4, { opened: { 1: 3 }, done: { 1: 1 } }, 2);
    await saveBook(102, { kb: { a: { x: "y" } } });
    await saveBook(103, { kb: {} });
    const later = Date.now() + 1e9;
    const w = {
      a: { de: "Kurs", due: 1, u: 5, box: 5, b: 3 },
      b: { de: "Tag", due: later, u: 9, b: 4 },
      c: { de: "weg", x: 1, u: 99 },
      d: null,
      e: { due: 1 },
    };
    await saveBook(0, { w });
    for (const user of [PAYING, PREVIEW, ENDED]) {
      await ask("/api/me/continue", { user });
      await ask("/api/me/words", { user });
    }
  });
});

describe("saved progress", () => {
  const save = (data: unknown, more: Json = {}, query = "", user = PAYING) =>
    both(`/api/me/learn${query}`, { user, body: { data, ...more } });
  const saved = async () => {
    const [mine, theirs] = await Promise.all(
      [current(), old()].map(async (side) => (await side.data()).learn_progress),
    );
    expect(mine?.map((row) => JSON.parse(String(row.data)))).toEqual(
      theirs?.map((row) => JSON.parse(String(row.data))),
    );
  };

  it("joins what several devices send", async () => {
    const today = new Date().toISOString().slice(0, 10);
    const steps: Json[] = [
      {
        read: { a: 50, b: 1 },
        words: { Kurs: 1, Tag: 1 },
        days: { [today]: 3 },
        unknown: 1,
        test: { t1: 70, t2: "x" },
      },
      {
        read: { a: 40, c: 90 },
        words: { Tag: 0 },
        days: { [today]: 1, [ago(1).slice(0, 10)]: 2 },
        hire: { "b1-01": { done: 1 } },
      },
      { srs: { x: { t: 5, b: 1 }, y: { t: 1 } }, plan: { "a1-60-0/1.words": 1 }, kids: { u1: { done: 1, st: 2 } } },
      {
        srs: { x: { t: 3, b: 9 }, y: { t: 2 } },
        plan: { "a1-60-0/1.words": 0 },
        kids: { u1: { st: 1 } },
        bm: { a: 0 },
      },
      { goal: "Arbeit", read: 5, fun: { v: 1 }, book: { u1: { st: { start: 1 }, done: 0 } } },
      { goal: null, read: { a: 1 }, fun: [1], book: { u1: { st: { start: 0, text: 2 }, done: 1 } } },
      {},
    ];
    for (const data of steps) await save(data);
    await saved();
    await ask("/api/me/learn", { user: PAYING });
    await ask("/api/me/learn", { user: CHILD });
  });

  it("does not bring back marks from before a new start", async () => {
    const rst = { A1: "2026-12-01" };
    await saveLearning(PAYING, { rst, gram: { "a1-x": 90 } });
    const data = {
      gram: { "a1-praesens": 80, "b1-y": 70 },
      fun: { "nico-a1-1": 1, zz: 1 },
      plan: { "a1-60-0/3.words": 1 },
      kids: { u: 1 },
    };
    await save(data);
    await save({ ...data, rst });
    await saved();
  });

  it("gives the day and the books along", async () => {
    await subscribe("a1", ["A1"], "A1", 3);
    await saveBook(1, { opened: { 1: 3 }, done: {} });
    await save({ gram: { "a1-praesens": 90 } }, {}, "?day=de");
    await save({ gram: { "a1-x": 90 } }, {}, "?day=de", NEWCOMER);
    await save({ plan: { "a1-60-8/1.words": 1 } }, {}, "?day=ar", PREVIEW);
  });

  it("refuses another account and what is no progress", async () => {
    await save({ read: {} }, { uid: CHILD });
    await save({ read: { a: 1 } }, { uid: PAYING });
    for (const data of [null, [], "x", undefined]) await save(data);
  });

  it("loses nothing when two devices save at once", async () => {
    const sends = Array.from({ length: 5 }, (_, index) =>
      current().send("/api/me/learn", { user: PAYING, body: { data: { read: { [`text${index}`]: 80 } } } }),
    );
    expect((await Promise.all(sends)).map((response) => response.status)).toEqual([200, 200, 200, 200, 200]);
    const { learn_progress: rows } = await current().data();
    expect(Object.keys((JSON.parse(String(rows?.[0]?.data)) as { read: Json }).read)).toHaveLength(5);
  });

  it("keeps the work of exercises marked in the browser", async () => {
    const q = [["Wo?", "hier", 1, "hier"], ["Wann?", null, 0, 5], "x"];
    const bodies: Json[] = [
      { k: "beruf", lv: "A2", id: "x", score: 87.6, q },
      { k: "write", id: "w", score: "120", text: " Hallo ", task: "Schreib" },
      { k: "dict", id: "d", score: null, q: "x" },
      { k: "dict", id: "d", score: 5 },
      { k: "nope", id: "d", text: "x" },
      { k: "dict", text: "x" },
    ];
    for (const body of bodies) for (const user of [PAYING, PREVIEW]) await both("/api/me/work", { user, body });
  });
});
