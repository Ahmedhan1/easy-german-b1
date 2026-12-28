import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SITE } from "./local-worker";
import { asked, expectSameQuestions, useScriptedModel } from "./scripted-model";
import { ago, LEVELS, prepareCourse, randomNumbers, STUDY_TABLES, subscribe } from "./study";
import {
  addRecording,
  ask,
  both,
  type Call,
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

/** Handing in homework: refusals, marks, points and what is stored are the same as with the existing Worker. */
compareWorkers({ tables: [...STUDY_TABLES, "points"], prepare: prepareCourse });
useScriptedModel();

interface Task {
  id: string;
  model: string;
  red: string[];
  points: string[];
}
const file = (path: string) => JSON.parse(readFileSync(join(SITE, "learn/lv", path), "utf8")) as Json;
const writingTasks = (level: string) => file(`${level}/writing.json`).tasks as Task[];

const homeworkOf = async (level: string) => {
  const { results } = await current()
    .sql("SELECT id, ref, kind, week, required FROM assignments WHERE level = ? AND src = 'plan' ORDER BY sort", level)
    .all<{ id: number; ref: string; kind: string; week: number; required: number }>();
  return results.map((row) => ({ ...row, ref: JSON.parse(row.ref) as string[] }));
};
/** Opens every week of the levels: the locks have a test of their own. */
const openAll = async (...levels: string[]) => {
  for (const level of levels) {
    await change(
      "INSERT OR REPLACE INTO course_override (user_id, level, upto, at) VALUES (?, ?, 99, ?)",
      PAYING,
      level,
      ago(1),
    );
  }
};
let number = 0;
const requestId = () => `00000000-0000-4000-8000-${String(++number).padStart(12, "0")}`;
const send = (assignment: number, body: Json = {}, user = PAYING, call: Call = {}) =>
  both("/api/me/submit", {
    user,
    body: { assignment_id: assignment, lang: "de", request_id: requestId(), ...body },
    ...call,
  });

describe("handing in a homework", () => {
  it("marks texts of every kind the same way, with the same questions to the model", async () => {
    await ask("/api/me/course?lv=A1", { user: PREVIEW });
    const random = randomNumbers(5);
    let marked = 0;
    for (const level of LEVELS) {
      await ask(`/api/me/course?lv=${level}`, { user: PREVIEW });
      const homework = (await homeworkOf(level)).filter(({ ref }) => ref[0] === "write");
      await subscribe("komplett", LEVELS, level, 40, 12);
      await openAll(level);
      for (const { id, ref } of homework.slice(0, 7)) {
        const task = writingTasks(level).find((one) => one.id === ref[2]);
        if (!task) continue;
        const sentences = task.model.split(/(?<=[.!?])\s+/);
        const others = ["Ich komme nicht weil ich krank bin.", "Der Frau ist nett.", "Ich habe gegangen nach Hause."];
        const texts = [
          task.model,
          [...sentences.filter(() => random() < 0.7), ...others.filter(() => random() < 0.7)].join(" "),
          others.join(" "),
        ];
        for (const text of texts) {
          const { status, body } = await send(id, { text, lang: ["de", "ar", "en"][Math.floor(random() * 3)] });
          expect(status, JSON.stringify(body)).toBe(200);
          if ((body.ai as Json | null)?.writing) marked++;
        }
      }
    }
    expectSameQuestions();
    expect(marked).toBeGreaterThan(50);
    expect(asked[0]?.length).toBeGreaterThan(100);
  });

  it("marks recordings", async () => {
    await subscribe("komplett", LEVELS, "A1", 40, 12);
    await openAll("A1", "B1");
    let marked = 0;
    for (const level of ["A1", "B1"]) {
      await ask(`/api/me/course?lv=${level}`, { user: PREVIEW });
      const homework = (await homeworkOf(level)).filter(({ ref }) => ref[0] === "speak");
      for (const { id } of homework.slice(0, 6)) {
        const key = `hw/${level}-${id}.webm`;
        await addRecording(key);
        const { status, body } = await send(id, { audio_key: key });
        expect(status, JSON.stringify(body)).toBe(200);
        if ((body.ai as Json | null)?.speaking) marked++;
        await send(id, { audio_key: key, request_id: undefined });
        await send(id, { audio_key: key, text: "Ich heiße Mona und wohne in Kairo." });
      }
    }
    expect(marked).toBeGreaterThan(6);
    expectSameQuestions();
  });

  it("refuses what cannot be handed in", async () => {
    await ask("/api/me/course?lv=A1", { user: PREVIEW });
    await ask("/api/me/course?lv=B1", { user: PREVIEW });
    const homework = await homeworkOf("A1");
    const write = homework.find(({ ref }) => ref[0] === "write")?.id ?? 0;
    const speak = homework.find(({ kind }) => kind === "audio")?.id ?? 0;
    const text = "Liebe Anna, ich komme morgen mit dem Bus. Viele Grüße, Mona";
    for (const user of EVERYBODY) await send(write, { text }, user);
    await subscribe("a1", ["A1"], "A1", 20);
    await openAll("A1");
    for (const lang of ["ar", "en", "de", "fr", undefined]) {
      await send(write, { text: "kurz", lang });
      await send(speak, { text, lang });
      await send(write, { text, lang }, PAYING, { headers: { "Accept-Language": "en" } });
    }
    await addRecording("hw/fremd.webm", PREVIEW);
    for (const audio_key of ["hw/fremd.webm", "hw/fehlt.webm", "../x", 5]) await send(write, { text, audio_key });
    for (const id of [0, 99_999, "x", (await homeworkOf("B1"))[0]?.id ?? 0]) await send(id as number, { text });
    await send(write, { text, request_id: "x" });
    await send(write, { text, request_id: "" });
    for (const gap of writingTasks("A1")[0]?.red.filter((phrase) => phrase.includes("…")) ?? []) {
      await send(write, { text: `Hallo Anna, ${gap}` });
      await send(write, { text: `Hallo Anna, ${gap.replace("…", "...")}`, lang: "ar" });
    }
    await change("UPDATE assignments SET active = 0 WHERE id = ?", write);
    await send(write, { text });
    await change("UPDATE assignments SET active = 1 WHERE id = ?", write);
    await change("UPDATE enrollments SET start = ? WHERE user_id = ?", ago(-3), PAYING);
    await send(write, { text });
    await change("UPDATE enrollments SET start = ? WHERE user_id = ?", ago(30), PAYING);
  });

  it("stores a request once, and gives the points once", async () => {
    await ask("/api/me/course?lv=A1", { user: PREVIEW });
    await subscribe("a1", ["A1"], "A1", 1);
    await openAll("A1");
    const [first, second] = (await homeworkOf("A1")).filter(({ ref }) => ref[0] === "write");
    const text = "Liebe Anna, ich komme morgen mit dem Bus. Viele Grüße, Mona";
    const request_id = requestId();
    expect((await send(first?.id ?? 0, { text, request_id })).body.points).toBe(15);
    expect((await send(first?.id ?? 0, { text, request_id })).body.points).toBe(15);
    expect((await send(first?.id ?? 0, { text: `${text}!`, request_id })).status).toBe(409);
    expect((await send(first?.id ?? 0, { text })).body).toMatchObject({ same: true, points: 0 });
    expect((await send(first?.id ?? 0, { text: `${text} Bis bald!` })).body.points).toBe(0);
    await change("UPDATE submissions SET status = 'redo'");
    expect((await send(first?.id ?? 0, { text: `${text} Bis bald!` })).body.need).toBe("change");
    // the same request several times at the same moment
    const again = { assignment_id: second?.id, text, lang: "de", request_id: requestId() };
    const answers = await Promise.all(
      [1, 2, 3].map(() => current().send("/api/me/submit", { user: PAYING, body: again })),
    );
    expect(answers.map(({ status }) => status)).toEqual([200, 200, 200]);
    const count = await current()
      .sql("SELECT COUNT(*) n FROM submissions WHERE assignment_id = ?", second?.id)
      .first<{ n: number }>();
    expect(count?.n).toBe(1);
    const points = await current().sql("SELECT SUM(pts) n FROM points").first<{ n: number }>();
    expect(points?.n).toBe(30);
  });

  it("keeps the locks of the course and what the plan of the days opened", async () => {
    await ask("/api/me/course?lv=A1", { user: PREVIEW });
    const homework = await homeworkOf("A1");
    const text = "Liebe Anna, ich komme morgen mit dem Bus. Viele Grüße, Mona";
    for (const [name, days] of [
      ["a1", 3],
      ["intensiv", 25],
      ["komplett", 40],
    ] as const) {
      await change("DELETE FROM submissions");
      await subscribe(name, ["A1"], "A1", days, 12);
      for (const { id } of homework.filter(({ kind }) => kind !== "audio").slice(0, 14)) await send(id, { text });
    }
    // a homework that was handed in before its week was closed again
    await subscribe("a1", ["A1"], "A1", 3);
    const late = homework.filter(({ kind, week }) => kind !== "audio" && week > 3)[0]?.id;
    await change(
      "INSERT INTO submissions (user_id, assignment_id, created, text, status, grade) VALUES (?,?,?,'x','reviewed',90)",
      PAYING,
      late,
      ago(2),
    );
    await send(late ?? 0, { text });
  });

  it("goes on without the assistant", async () => {
    await ask("/api/me/course?lv=A1", { user: PREVIEW });
    await subscribe("a1", ["A1"], "A1", 200);
    await openAll("A1");
    const [homework] = (await homeworkOf("A1")).filter(({ ref }) => ref[0] === "write");
    let index = 0;
    const text = () => `Liebe Anna, ich komme morgen mit dem Bus Nummer ${++index}. Viele Grüße`;
    await saveSetting("ai", { enabled: false });
    expect((await send(homework?.id ?? 0, { text: text() })).body.ai).toBeNull();
    await saveSetting("ai", { enabled: true, daily_cap: 1 });
    await send(homework?.id ?? 0, { text: text() });
    await send(homework?.id ?? 0, { text: text() });
    await saveSetting("ai", { enabled: true, cf_neurons: 1 });
    expect((await send(homework?.id ?? 0, { text: text() })).body.ai).toEqual({});
    await change("DELETE FROM settings WHERE key = 'ai'");
    await onBoth(async (side) => (side.bindings = {}));
    await send(homework?.id ?? 0, { text: text() });
    await onBoth(async (side) => (side.bindings = { AI_MOCK: "1" }));
    for (const score of ["", "[mock-score:79]", "[mock-score:101]"])
      await send(homework?.id ?? 0, { text: text() + score });
    await addRecording("hw/mock.webm");
    await send(homework?.id ?? 0, { audio_key: "hw/mock.webm" });
    await onBoth(async (side) => (side.bindings = { AI_MOCK: "1", HOMEWORK_RECEIPTS: "0" }));
    await ask("/api/me/assignments", { user: PAYING });
  });
});

describe("work for the trainers outside the list", () => {
  it("recordings from the books", async () => {
    const send = (body: Json, user = PAYING) => both("/api/me/shadow", { user, body });
    await addRecording("hw/eins.webm");
    await addRecording("hw/zwei.webm");
    await addRecording("hw/fremd.webm", PREVIEW);
    for (const user of EVERYBODY) {
      await ask("/api/me/shadow", { user });
      await send({ audio_key: "hw/fehlt.webm" }, user);
    }
    const place = { band: 3, book: "A1.1", chapter: "Kapitel 2", video: "Im Café", range: "0:10–0:20" };
    await send({ audio_key: "hw/eins.webm", ...place });
    await send({ audio_key: "hw/eins.webm", ...place });
    await send({ audio_key: "hw/zwei.webm", band: 500 });
    for (const audio_key of ["hw/fremd.webm", "", null]) await send({ audio_key });
    await ask("/api/me/shadow", { user: PAYING });
  });

  it("chapters and pages of the books", async () => {
    const send = (body: Json, user = PAYING) => both("/api/me/bookwork", { user, body });
    await subscribe("a1", ["A1"], "A1", 5);
    const text = "Übung 1: a, b, c";
    for (const user of EVERYBODY) await send({ band: 1, k: 3, text }, user);
    await send({ band: 1, k: 3, text: "neu" });
    await send({ band: 101, from: 14, to: 15, unit: "c01", label: "S. 14–15", text });
    await send({ band: 101, from: 14, to: 15, unit: "c02", text });
    await send({ band: 101, from: 15, to: 14, unit: "c01", text });
    await send({ band: 101, from: 14, to: 15, unit: "!", text });
    for (const lang of ["ar", "en", "de"]) await send({ band: 1, k: 3, text: "x", lang });
    for (const band of [0, 999, 12, 107]) await send({ band, k: 1, text });
  });

  it("the units of Train to Hire", async () => {
    const send = (body: Json, user = PAYING) => both("/api/me/hire", { user, body });
    const text = "wort ".repeat(25);
    for (const user of EVERYBODY) {
      await ask("/api/me/hire", { user });
      await send({ unit: "b1-01", part: "w", text }, user);
    }
    await subscribe("hire", ["B1", "B2", "C1"], "B1", 5, 48);
    await send({ unit: "b1-01", part: "w", text });
    await send({ unit: "b1-01", part: "w", text: "zu kurz", lang: "en" });
    for (const [unit, part] of [
      ["b1-1", "w"],
      ["b1-01", "x"],
      ["", ""],
    ])
      await send({ unit, part, text });
    await addRecording("hw/b1.webm");
    await addRecording("hw/c1.webm");
    await send({ unit: "b1-01", part: "s", audio_key: "hw/b1.webm", text: "Notiz" });
    await send({ unit: "b1-01", part: "s", audio_key: "hw/b1.webm" });
    await send({ unit: "b1-01", part: "s" });
    await send({ unit: "c1-08", part: "s", audio_key: "hw/c1.webm" });
    await ask("/api/me/hire", { user: PAYING });
    const data = JSON.stringify({ hire: { "b1-01": { done: 1 }, "b1-02": { done: 1 }, x: { done: 1 } } });
    await change("INSERT OR REPLACE INTO learn_progress (user_id, data, updated) VALUES (?, ?, 1)", PAYING, data);
    await ask("/api/me/hire", { user: PAYING });
    for (const slot of [1, 2, 3]) {
      await change("INSERT OR IGNORE INTO slots (id, starts_at, level) VALUES (?, ?, 'HIRE')", 700 + slot, ago(-slot));
      await change(
        "INSERT INTO bookings (user_id, slot_id, created, status) VALUES (?, ?, ?, 'booked')",
        PAYING,
        700 + slot,
        ago(1),
      );
      await ask("/api/me/hire", { user: PAYING });
    }
    await subscribe("komplett", LEVELS, "A1", 5);
    await ask("/api/me/hire", { user: PAYING });
  });

  it("answers in the interview simulator", async () => {
    const bank = file("paid/interview.json").tracks as { id: string; q: { id: string }[] }[];
    const send = (body: Json, user = PAYING) =>
      ask("/api/me/interview", {
        ...{ user, headers: { "Accept-Language": "de" } },
        body: { audio_key: `hw/iv${user}.webm`, consent: "interview-audio-v1", lang: "en", ...body },
      });
    const first = { track: bank[0]?.id, q: bank[0]?.q[0]?.id };
    for (const user of EVERYBODY) {
      await addRecording(`hw/iv${user}.webm`, user);
      await send(first, user);
    }
    await subscribe("komplett", LEVELS, "B1", 5);
    const statuses: number[] = [];
    for (const { id, q } of bank) {
      for (const [index, question] of q.slice(0, 5).entries()) {
        const { status } = await send({ track: id, q: question.id, follow: index % 2 ? "example" : "" });
        statuses.push(status);
      }
    }
    expect(statuses.filter((status) => status === 200).length).toBeGreaterThan(statuses.length / 3);
    expect(statuses).not.toContain(403);
    await send({ ...first, consent: "" });
    await send({ ...first, audio_key: "hw/iv2.webm" });
    await send({ track: "x", q: "y" });
    await subscribe("komplett", LEVELS, "A1", 5);
    await send(first);
    await saveSetting("ai", { enabled: false });
    await subscribe("komplett", LEVELS, "B1", 5);
    await send(first);
    await change("DELETE FROM settings WHERE key = 'ai'");
    expectSameQuestions();
  });
});
