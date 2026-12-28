import { describe, expect, it } from "vitest";
import {
  both,
  change,
  ENDED,
  EVERYBODY,
  type Json,
  LAST_RUN,
  NEWCOMER,
  OPEN,
  PAYING,
  PREVIEW,
  readJson,
  saveProgress,
  saveRules,
  setUpArcade,
  start,
  TRAINER,
} from "./arcade-local";

setUpArcade({ inMemory: true });

describe("who may play", () => {
  const settings: [string, Json][] = [
    ["switched off", {}],
    ["for the team only", { enabled: true }],
    ["open", OPEN],
    ["with a task and own tiers", { ...OPEN, mission_goal: 3, tiers: { entry: { daily: 2, games: ["last60"] } } }],
  ];

  it.each(settings)("is the same for every account: %s", async (_, value) => {
    await saveRules(value);
    for (const user of EVERYBODY) {
      for (const path of ["", "/lod", "/lod?level=1", "/life", "/life?game=last60"]) {
        await both(`/api/me/arcade${path}`, { user });
      }
      await start(user, "last60", "c1");
      await start(user, "germanlife", "s01e01");
      await both("/api/me/arcade/life/prefs", { user, body: { level: "A2.1", tr: false, speed: 0.8 } });
    }
    await both("/api/me/arcade", { user: NEWCOMER, staff: "admin" });
    await both("/api/me/arcade", { user: NEWCOMER, staff: String(TRAINER) });
    expect((await both("/api/me/arcade")).status).toBe(401);
  });

  it("gives the free chapter once", async () => {
    const trial = { user: NEWCOMER, body: {} };
    expect((await both("/api/me/arcade/trial", trial)).status).toBe(200);
    expect((await both("/api/me/arcade/trial", trial)).status).toBe(409);
    expect((await start(NEWCOMER, "last60", "c1")).status).toBe(200);
    expect((await start(NEWCOMER, "last60", "c02")).status).toBe(403);
    await change("UPDATE arcade_trial SET expires = '2020-01-01T00:00:00.000Z'");
    await both("/api/me/arcade", { user: NEWCOMER });
    expect((await start(NEWCOMER, "last60", "c1", { fresh: true })).status).toBe(403);
    expect((await both("/api/me/arcade/trial", { user: PAYING, body: {} })).status).toBe(409);
  });

  it("asks for the task of the day first", async () => {
    await saveRules({ ...OPEN, mission_goal: 3 });
    expect((await start(PAYING, "last60", "c1")).status).toBe(403);
    await saveProgress(PAYING, 2, 1);
    expect((await start(PAYING, "last60", "c1")).status).toBe(403);
    await saveProgress(PAYING, 2, 2);
    expect((await start(PAYING, "last60", "c1")).status).toBe(200);
  });
});

describe("runs", () => {
  const save = (body: unknown, user = PAYING) => both("/api/me/arcade/save", { user, body });

  it("are continued, saved and closed", async () => {
    await start(PAYING, "last60", "c1");
    const id = LAST_RUN;
    expect((await start(PAYING, "last60", "c1")).body.resumed).toBe(true);
    await save({ id, ver: 3, state: { step: "look" } });
    expect((await save({ id, ver: 2, state: {} })).status).toBe(409);
    expect((await save({ id, ver: 4, state: "x".repeat(17_000) })).status).toBe(413);
    expect((await save({ id, ver: 4, state: "x".repeat(25_000) })).status).toBe(413);
    expect((await save("no json")).status).toBe(413);
    expect((await save({ id, ver: 9 }, NEWCOMER)).status).toBe(404);
    expect((await save({ id, ver: 5, status: "paused" })).status).toBe(200);
    expect((await save({ id, ver: 6, status: "completed" })).status).toBe(200);
    expect((await save({ id, ver: 7 })).status).toBe(409);
    await start(PAYING, "last60", "c1");
    expect((await start(PAYING, "last60", "c1", { fresh: true })).body.resumed).toBeUndefined();
    await both("/api/me/arcade", { user: PAYING });
    expect((await start(PAYING, "last60", "c1", { idem: "short" })).status).toBe(400);
    expect((await start(PAYING, "chess", "c1")).status).toBe(403);
  });

  it("take a session only when they begin", async () => {
    await saveRules({ ...OPEN, tiers: { entry: { daily: 2 } } });
    expect((await start(PAYING, "last60", "c1")).status).toBe(200);
    expect((await start(PAYING, "last60", "c1", { fresh: true })).status).toBe(200);
    expect((await start(PAYING, "germanlife", "s01e01")).status).toBe(429);
  });
});

interface StepKey {
  type: string;
  answer?: string;
  need?: number;
  answers?: Record<string, string>;
}

describe("LIE OR DIE", () => {
  const stages = readJson<{ stages: { id: string }[] }>("lieordie/index.json").stages.map(({ id }) => id);
  const answer = (id: string, body: Json) =>
    both("/api/me/arcade/answer", { user: PREVIEW, body: { id, ...body } }).then((result) => result.body);

  it("opens one stage after the other", async () => {
    expect((await start(PAYING, "lieordie", stages[1] ?? "")).status).toBe(403);
    expect((await start(PAYING, "lieordie", stages[0] ?? "")).status).toBe(200);
  });

  // one stage of every season, with right answers, wrong ones, hints and restarts
  it.each(stages.filter((_, index) => index % 5 === 0))("judges stage %s", async (stage) => {
    const { steps } = readJson<{ steps: Record<string, StepKey> }>(`lieordie/${stage}/key.json`);
    await start(PREVIEW, "lieordie", stage);
    const id = LAST_RUN;
    await answer(id, { step: 99, answer: "a" });
    let mistakes = 0;
    let last: Json = {};
    for (const [step, key] of Object.entries(steps)) {
      if (key.answers) {
        const [first = "", ...others] = Object.entries(key.answers);
        await answer(id, { step, stmt: "none" });
        await answer(id, { step, stmt: first[0], answer: "FALSCH" });
        await answer(id, { step, stmt: first[0], answer: first[1] });
        if (mistakes % 2) await answer(id, { step, reset: true });
        for (const [stmt, right] of [first as [string, string], ...others]) {
          last = await answer(id, { step, stmt, answer: right.toLowerCase() });
        }
        continue;
      }
      for (let wrong = 0; wrong < mistakes % 4; wrong++) {
        last = await answer(id, { step, answer: "", hints: wrong });
      }
      mistakes++;
      const right = key.type === "interview" ? "a,b,c,d,e,f" : ` ${key.answer?.toUpperCase()} `;
      if (!last.final) last = await answer(id, { step, answer: right });
    }
    expect(last.final).toBeTruthy();
    await answer(id, { step: 2, answer: "a" });
    await both("/api/me/arcade/lod", { user: PREVIEW });
  });

  it("ranks the week and keeps the best result", async () => {
    const [stage = ""] = stages;
    const week = ((await both("/api/me/arcade/lod", { user: PAYING })).body as { week: string }).week;
    const insert = "INSERT INTO arcade_best VALUES (?,'lieordie',?,?,60,?,?,60,'')";
    await change(insert, PAYING, stage, 80, week, 70);
    await change(insert, ENDED, stage, 90, week, 95);
    await change(insert, NEWCOMER, stage, 90, "2020-W01", 90);
    const { board, me } = (await both("/api/me/arcade/lod", { user: PAYING })).body;
    expect(board).toMatchObject([{ name: "Sara N." }, { name: "Mona K.", me: true }]);
    expect(me).toMatchObject({ rank: 2 });
  });
});
