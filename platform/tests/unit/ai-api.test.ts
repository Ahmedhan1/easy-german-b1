import { describe, expect, it } from "vitest";
import { asked, expectSameQuestions, useScriptedModel } from "./scripted-model";
import {
  addRecording,
  ask,
  both,
  CHILD,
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

/** What the assistant does on the public pages: placement test, homework of the free chapter, the Coach. */
compareWorkers({
  tables: ["leads", "coach_chat", "student_work"],
  beforeEachTest: async () => {
    await change("DELETE FROM settings WHERE key IN ('ai', 'ai_keys')");
    await change("DELETE FROM hits");
  },
});
useScriptedModel();

/** A visitor in the free days, with what each server gave to the browser. */
const register = (fields: Json = {}) =>
  onBoth(async (side) => {
    const body = { name: "Nour", phone: "01005556677", level: "B1", ...fields };
    const answer = await side.send("/api/lead", { body });
    const { id, token } = (await answer.json()) as { id: number; token: string };
    return { id, token, cookie: answer.headers.getSetCookie()[0]?.split(";")[0] ?? "" };
  });
const TEXT = "Ich heiße Mona und ich komme aus Kairo. Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.";

describe("the placement test of a visitor", () => {
  it("is marked once, for whoever has the token of the registration", async () => {
    await addRecording("tests/voice.webm");
    for (const fields of [
      { writing: TEXT, speaking_key: "tests/voice.webm" },
      { writing: "kurz", level: "" },
      { writing: `${TEXT} Danke!`, speaking_key: "tests/missing.webm", level: "A1" },
    ]) {
      const [lead] = await register(fields);
      const body = { id: lead?.id, token: lead?.token, task: "Stell dich vor", speak_task: "Sprich", lang: "de" };
      for (const other of [{ token: "x" }, { token: "" }, { id: 0 }, { id: "x" }, { id: (lead?.id ?? 0) + 1 }]) {
        expect((await both("/api/ai/assess", { body: { ...body, ...other } })).status).toBe(403);
      }
      expect((await both("/api/ai/assess", { body })).status).toBe(200);
      expectSameQuestions();
      const questions = asked[1]?.length ?? 0;
      const isMarked = await current().sql("SELECT ai FROM leads WHERE id = ?", lead?.id).first("ai");
      expect((await both("/api/ai/assess", { body })).status).toBe(200);
      if (isMarked) expect(asked[1]).toHaveLength(questions);
    }
    const [lead] = await register();
    await change("DELETE FROM leads WHERE id = ?", lead?.id);
    expect((await both("/api/ai/assess", { body: { id: lead?.id, token: lead?.token } })).status).toBe(404);
  });
});

describe("a text or a recording nobody hands in", () => {
  const body = { task: "Stell dich vor", level: "A1", text: TEXT, lang: "ar" };

  it("is marked for students, and kept for the trainer with the task it belongs to", async () => {
    for (const user of EVERYBODY) await both("/api/ai/homework", { user, body: { ...body, ref: "a1-w1" } });
    const works = [{ ref: "none" }, { level: "B1", ref: "b1-w2" }, { text: "zu kurz" }, { level: "", lang: "xx" }];
    for (const work of works) await both("/api/ai/homework", { user: PAYING, body: { ...body, ...work } });
    expectSameQuestions();
    const kept = await current().sql("SELECT item FROM student_work WHERE k = 'write'").all();
    expect(kept.results.length).toBeGreaterThan(1);
  });

  it("is marked for visitors only in their free days", async () => {
    expect((await both("/api/ai/homework", { body })).status).toBe(403);
    const [lead] = await register();
    const headers = { Cookie: lead?.cookie ?? "" };
    expect((await both("/api/ai/homework", { body, headers })).status).toBe(200);
    await change("DELETE FROM hits");
    for (let index = 0; index < 80; index++) {
      await onBoth((side) => side.send("/api/ai/homework", { body: { text: "" }, headers }));
    }
    expect((await both("/api/ai/homework", { body, headers })).status).toBe(429);
  });

  it("hears the own recording, but not that of somebody else", async () => {
    await addRecording("hw/own.webm", PAYING);
    const voice = (audio_key: string) => ({ task: "Sprich", level: "A2", audio_key });
    expect((await both("/api/ai/homework", { user: PAYING, body: voice("hw/own.webm") })).body.ai).toHaveProperty(
      "speaking",
    );
    await both("/api/ai/homework", { user: PAYING, body: voice("hw/none.webm") });
    await both("/api/ai/homework", { user: PAYING, body: voice("msgs/x.webm") });
    expectSameQuestions();
    const other = await current().send("/api/ai/homework", { user: CHILD, body: voice("hw/own.webm") });
    expect(await other.json()).toEqual({ ok: true, ai: {} });
    const [, lead] = await register();
    const headers = { Cookie: lead?.cookie ?? "" };
    const visitor = await current().send("/api/ai/homework", { headers, body: voice("hw/own.webm") });
    expect(await visitor.json()).toEqual({ ok: true, ai: {} });
  });
});

describe("the Coach", () => {
  const say = (content: unknown, role = "user") => ({ role, content });

  it("answers in the language of the question and knows what the page tells", async () => {
    const ctx = {
      sec: ["gram", "read", "X", "zu-viel", 5],
      lv: "A1",
      next: "Perfekt\n{neu}",
      here: "[Lektion] `1`",
      weak: "Dativ",
    };
    const pages = [undefined, ctx, { ...ctx, lv: "Z9", next: "", here: 5, weak: null }, { sec: "gram" }, "x", [], null];
    for (const page of pages) {
      const body = { messages: [say("Was heißt Haus?")], lang: "de", ctx: page };
      expect((await both("/api/ai/chat", { user: PAYING, body })).status).toBe(200);
    }
    const talk = [
      say("Hallo"),
      say("Guten Tag", "assistant"),
      say(""),
      say("x".repeat(2000)),
      say("ما معنى Haus؟", "system"),
    ];
    for (const messages of [talk, [...talk, ...talk, ...talk]]) {
      await both("/api/ai/chat", { user: PAYING, body: { messages, lang: "en" } });
    }
    expectSameQuestions();
    for (const messages of [[], undefined, [say("Hallo", "assistant")], [say(null)], [say(" ")]]) {
      expect((await both("/api/ai/chat", { user: PAYING, body: { messages } })).status).toBe(400);
    }
    for (const user of [...EVERYBODY, undefined]) {
      await both("/api/ai/chat", { ...(user && { user }), body: { messages: [say("Hallo?")] } });
    }
    const kept = await current().sql("SELECT COUNT(*) n FROM coach_chat WHERE user_id = ?", PREVIEW).first("n");
    expect(kept).toBe(0);
  });

  it("keeps a question that got no answer", async () => {
    const body = { messages: [say("Warum?")], lang: "en" };
    const question = () => both("/api/ai/chat?lang=en", { user: PAYING, body });
    await saveSetting("ai", { enabled: true, chat: false, groq_model: "a,b" });
    expect((await question()).status).toBe(503);
    await saveSetting("ai", { enabled: true, chat: true, groq_model: "a,b" });
    const today = new Date().toISOString().slice(0, 10);
    await change("INSERT INTO hits (k, n, exp) VALUES (?, 359999, 9e9)", `m:tok:${today}`);
    expect((await question()).status).toBe(200);
    await change("UPDATE hits SET n = 360000 WHERE k LIKE 'm:tok:%'");
    expect((await question()).status).toBe(503);
    await change("DELETE FROM hits");
    await saveSetting("ai", { enabled: true, chat: true, daily_cap: 1 });
    await question();
    expect((await question()).status).toBe(429);
    await saveSetting("ai", { enabled: false });
    expect((await question()).status).toBe(503);
    expect((await ask("/api/ai/homework", { user: PAYING, body })).status).toBe(503);
    expect((await ask("/api/ai/assess", { body: { id: 1 } })).status).toBe(503);
  });
});
