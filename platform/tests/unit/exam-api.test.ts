import { describe, expect, it } from "vitest";
import bank from "../../src/exams/bank.json";
import { expectSameQuestions, useScriptedModel } from "./scripted-model";
import { ago, LEVELS, prepareCourse, randomNumbers, STUDY_TABLES, subscribe } from "./study";
import {
  addRecording,
  ask,
  both,
  change,
  compareWorkers,
  current,
  EVERYBODY,
  type Json,
  onBoth,
  PAYING,
  PREVIEW,
  saveSetting,
} from "./two-workers";

/** The exam of a level: questions, clock, marks and certificate are the same as with the existing Worker. */
compareWorkers({
  tables: [...STUDY_TABLES, "points", "exam_attempts", "certificates"],
  prepare: prepareCourse,
});
useScriptedModel();

type Level = keyof typeof bank;
const EXAM = "/api/me/exam";
const send = (body: Json, query = "") => both(`${EXAM}${query}`, { user: PAYING, body });
const start = () => send({ action: "start" });
/** Every homework of the level is handed in: the exam is open. */
const allowExam = (level: string) =>
  change(
    `INSERT INTO submissions (user_id, assignment_id, created, text, status, grade)
     SELECT ?, id, ?, 'x', 'reviewed', 90 FROM assignments WHERE level = ? AND active = 1 AND required = 1`,
    PAYING,
    ago(1),
    level,
  );
const currentLevel = async () => {
  const levels = await Promise.all([
    current().sql("SELECT current_level l FROM enrollments WHERE user_id = ?", PAYING).first<{ l: string }>(),
  ]);
  return levels[0]?.l;
};

/** The right answers, except those at `wrong`. */
function answersOf(level: Level, form: number, wrong: (index: number) => boolean = () => false) {
  const { grammar, reading, listening } = bank[level][form] as (typeof bank)[Level][number];
  const all = [
    ...grammar.map(({ a }, index) => [`g${index}`, a] as const),
    ...reading.items.map(({ a }, index) => [`r${index}`, a] as const),
    ...listening.flatMap(({ items }, part) => items.map(({ a }, index) => [`h${part}_${index}`, a] as const)),
  ];
  return Object.fromEntries(all.map(([key, right], index) => [key, wrong(index) ? (right + 1) % 2 : right]));
}

const LETTER =
  "Ich finde das Thema wichtig, weil viele Menschen davon sprechen. Mein Bruder hat gute Erfahrungen gemacht. ";

describe("the exam of a level", () => {
  it("shows all 15 forms and marks every answer the same way", async () => {
    const random = randomNumbers(3);
    for (const level of LEVELS as Level[]) {
      await change("UPDATE enrollments SET current_level = ? WHERE user_id = ?", level, PREVIEW);
      for (const form of [0, 1, 2]) {
        const { body } = await ask(`${EXAM}?form=${form}`, { user: PREVIEW });
        expect(JSON.stringify(body.exam)).not.toContain('"a":');
        const perfect = await both(`${EXAM}?form=${form}`, {
          user: PREVIEW,
          body: { answers: answersOf(level, form) },
        });
        expect(perfect.body.detail).toMatchObject({ Grammatik: 100, Lesen: 100, Hören: 100 });
        const some = answersOf(level, form, () => random() < 0.4);
        const strange = { ...some, g0: "0", g1: "x", g2: null, r0: 1.5, h0_0: [0], h1_0: -1 };
        for (const answers of [some, strange, undefined]) {
          await both(`${EXAM}?form=${form}`, {
            user: PREVIEW,
            body: { answers, writing: LETTER.repeat(2), lang: "de" },
          });
        }
      }
    }
    await change("UPDATE enrollments SET current_level = 'A1' WHERE user_id = ?", PREVIEW);
    expectSameQuestions();
  });

  it("opens only when the homework is done, for everybody who has the level", async () => {
    for (const user of EVERYBODY) {
      await ask(EXAM, { user });
      await both(EXAM, { user, body: { action: "start" } });
      await both(EXAM, { user, body: { answers: {} } });
    }
    await subscribe("a1", ["A1", "A2"], "A1", 20);
    await allowExam("A1");
    expect((await ask(EXAM, { user: PAYING })).body).toMatchObject({ exam: null, attempt: null, startable: true });
    await change("UPDATE submissions SET status = 'redo' WHERE id = (SELECT MAX(id) FROM submissions)");
    expect((await start()).status).toBe(403);
    await change("UPDATE enrollments SET start = ? WHERE user_id = ?", ago(-2), PAYING);
    expect((await start()).body.starts).toBeTruthy();
  });

  it("runs by the clock of the server and is handed in once", async () => {
    await subscribe("a1", ["A1", "A2"], "A1", 20);
    await allowExam("A1");
    const first = await start();
    const attempt = first.body.attempt as { started: number; deadline: number };
    expect(attempt.deadline - attempt.started).toBe(3_600_000);
    expect((await start()).body).toMatchObject({ exam: first.body.exam });
    expect((await ask(EXAM, { user: PAYING })).body).toMatchObject({ exam: first.body.exam, startable: false });

    const body = { answers: answersOf("A1", 0), writing: LETTER, audio_key: "hw/exam.webm", lang: "en" };
    await addRecording("hw/exam.webm");
    const { status, body: result } = await send(body);
    expect(status).toBe(200);
    expectSameQuestions();
    expect(result.detail).toMatchObject({ Grammatik: 100 });
    expect((await send(body)).status).not.toBe(200);
  });

  it("gives the certificate, the points and the next level, or a mark without them", async () => {
    await onBoth(async (side) => {
      side.bindings = { AI_MOCK: "1" };
    });
    const seen = new Set<string>();
    for (const [index, level] of (["A1", "B1", "C1", "A2", "B2"] as const).entries()) {
      for (const wrongShare of [0, 0.7]) {
        await subscribe("komplett", LEVELS, level, 60);
        await change("DELETE FROM exams");
        await change("DELETE FROM exam_attempts");
        await change("DELETE FROM certificates");
        await allowExam(level);
        await start();
        const random = randomNumbers(index + 1);
        await addRecording(`hw/${level}.webm`);
        const answers = answersOf(level, 0, () => random() < wrongShare);
        const { body } = await send({ answers, writing: LETTER.repeat(3), audio_key: `hw/${level}.webm`, lang: "de" });
        seen.add(`${body.passed} ${Boolean(body.cert)} ${(await currentLevel()) === level}`);
        await ask(EXAM, { user: PAYING });
      }
    }
    expect([...seen].sort()).toEqual(["false false true", "true true false", "true true true"]);
  });

  it("goes on after a failed exam with the next form", async () => {
    await subscribe("a1", ["A1", "A2"], "A1", 60);
    await allowExam("A1");
    const texts = new Set<string>();
    for (let round = 0; round < 4; round++) {
      const { body } = await start();
      texts.add((body.exam as { writing: string }).writing);
      await send({ answers: {}, writing: "kurz" });
      expect((await start()).status).toBe(403);
      await change("UPDATE exams SET created = ?", ago(4));
      await change("UPDATE exam_attempts SET submitted = ?", ago(4));
    }
    expect(texts.size).toBe(3);
  });

  it("leaves to the trainer what the assistant could not mark", async () => {
    await subscribe("a1", ["A1", "A2"], "A1", 60);
    await allowExam("A1");
    await saveSetting("ai", { enabled: false });
    await start();
    const { body } = await send({ answers: answersOf("A1", 0), writing: LETTER, audio_key: "hw/weg.webm" });
    expect(body).toMatchObject({ pending: true, score: null, cert: null });
    expect((await start()).status).toBe(403);
    await change("DELETE FROM settings WHERE key = 'ai'");
  });

  it("counts an exam after the deadline as failed", async () => {
    await subscribe("a1", ["A1", "A2"], "A1", 60);
    await allowExam("A1");
    for (const minutes of [5, 11]) {
      await start();
      await change("UPDATE exam_attempts SET deadline = ? WHERE submitted IS NULL", ago(minutes / 1440));
      const { body } = await send({ answers: answersOf("A1", 0), writing: LETTER });
      expect(Boolean(body.late)).toBe(minutes > 10);
      await change("DELETE FROM exams");
    }
  });

  it("takes a running exam also when the subscription has ended meanwhile", async () => {
    await subscribe("a1", ["A1", "A2"], "A1", 60);
    await allowExam("A1");
    const end = (days: number) => change('UPDATE enrollments SET "end" = ? WHERE user_id = ?', ago(days), PAYING);
    await start();
    await end(20);
    await ask(EXAM, { user: PAYING });
    expect((await send({ answers: answersOf("A1", 0), writing: "x" })).status).toBe(200);
    expect((await start()).status).toBe(403);
    await end(-30);
  });

  it("shows the exam before the first day of a subscription, and begins none", async () => {
    await subscribe("a1", ["A1"], "A1", -3);
    await allowExam("A1");
    expect((await ask(EXAM, { user: PAYING })).status).toBe(200);
    expect((await start()).status).toBe(403);
    await subscribe("a1", ["A1"], "A1", 40);
  });

  it("begins one exam and takes one hand-in, whatever arrives at the same moment", async () => {
    await subscribe("a1", ["A1", "A2"], "A1", 60);
    await allowExam("A1");
    const three = (body: Json) => Promise.all([1, 2, 3].map(() => current().send(EXAM, { user: PAYING, body })));
    const started = await three({ action: "start" });
    expect(started.map(({ status }) => status)).toEqual([200, 200, 200]);
    const handedIn = await three({ answers: answersOf("A1", 0), writing: LETTER });
    expect(handedIn.filter(({ status }) => status === 200)).toHaveLength(1);
    const count = (table: string) => current().sql(`SELECT COUNT(*) n FROM ${table}`).first<{ n: number }>();
    expect([(await count("exam_attempts"))?.n, (await count("exams"))?.n]).toEqual([1, 1]);
  });

  it("begins no second exam with a click that was allowed before the result came", async () => {
    await subscribe("a1", ["A1", "A2"], "A1", 60);
    await allowExam("A1");
    await current().send(EXAM, { user: PAYING, body: { action: "start" } });
    await current().sql("UPDATE exam_attempts SET submitted = ?", ago(0)).run();
    const { database } = current();
    let trips = 0;
    const batch: D1Database["batch"] = async (statements) => {
      // the result comes between the first way to the database, which allows the exam, and the second one, which begins it
      if (++trips === 2) {
        await current()
          .sql("INSERT INTO exams (user_id, level, created, passed) VALUES (?, 'A1', ?, 0)", PAYING, ago(0))
          .run();
        await current().sql("UPDATE exam_attempts SET exam_id = last_insert_rowid()").run();
      }
      return database.batch(statements);
    };
    current().bindings = { DB: { prepare: (query: string) => database.prepare(query), batch } };
    expect((await current().send(EXAM, { user: PAYING, body: { action: "start" } })).status).toBe(409);
    expect(trips).toBe(2);
  });

  it("does not take somebody else's recording", async () => {
    await subscribe("a1", ["A1", "A2"], "A1", 60);
    await allowExam("A1");
    await addRecording("hw/fremd.webm", PREVIEW);
    await current().send(EXAM, { user: PAYING, body: { action: "start" } });
    const body = { answers: {}, audio_key: "hw/fremd.webm" };
    expect((await current().send(EXAM, { user: PAYING, body })).status).toBe(403);
  });
});
