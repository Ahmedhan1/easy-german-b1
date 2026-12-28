import { afterEach, expect, it, vi } from "vitest";
import { hashForAccount } from "../../src/auth/password";
import {
  both,
  type Call,
  change,
  compareData,
  compareWorkers,
  current,
  type Json,
  NEWCOMER,
  old,
  onBoth,
  ask as onBothSides,
  PAYING,
  PREVIEW,
  type Side,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** The admin area: numbers, contents of the site, visitors, sign-in of the team. */
compareWorkers({
  tables: ["leads", "questions", "slots", "bookings", "settings", "packages2", "mail_log", "service_state", "exams"],
  beforeEachTest: () =>
    onBoth(async (side) => {
      side.bindings = { AI_MOCK: "1", ADMIN_PASSWORD: "the first password" };
      await side.sql("DELETE FROM submissions").run();
      await side.sql("DELETE FROM official_results").run();
      // now and then a request also counts itself or looks for alarms
      vi.spyOn(Math, "random").mockReturnValue(0.99);
    }),
});
afterEach(() => vi.unstubAllGlobals());

const ADMIN = { staff: "admin" };
const ask = (name: string, call: Call = {}) => onBothSides(`/api/admin/${name}`, { ...ADMIN, ...call });
const save = (name: string, call: Call = {}) => both(`/api/admin/${name}`, { ...ADMIN, ...call });
const put = (name: string, body: unknown) => save(name, { method: "PUT", body });
const HOUR = 3_600_000;
const inHours = (hours: number) => new Date(Date.now() + hours * HOUR).toISOString();

const PAGES = {
  overview: ["overview", "capacity", "quality", "official", "client-errors"],
  slots: ["leads", "slots"],
  questions: ["questions"],
  packages: ["packages"],
};
const FOR_ADMIN = ["settings", "videos"];
const EVERY_PAGE = [...Object.values(PAGES).flat(), ...FOR_ADMIN];

it("opens for the team only, and for a trainer what the admin allowed", async () => {
  const statusOf = async (name: string, call: Call) => (await onBothSides(`/api/admin/${name}`, call)).status;
  for (const name of EVERY_PAGE) {
    expect(await statusOf(name, {}), name).toBe(401);
    expect(await statusOf(name, { user: PAYING }), name).toBe(401);
    expect(await statusOf(name, { staff: String(PAYING) }), name).toBe(401);
    expect(await statusOf(name, ADMIN), name).toBe(200);
    expect(await statusOf(name, { staff: String(TRAINER) }), name).toBe(403);
  }
  for (const [permission, names] of Object.entries(PAGES)) {
    await saveSetting("trainer_perms", { [TRAINER]: [permission, "settings", "toString"] });
    for (const name of EVERY_PAGE) {
      expect(await statusOf(name, { staff: String(TRAINER) }), name).toBe(names.includes(name) ? 200 : 403);
    }
  }
});

const fillSchool = () =>
  onBoth(async (side) => {
    const run = (query: string, ...values: unknown[]) => side.sql(query, ...values).run();
    const lead =
      "INSERT INTO leads (created, name, phone, level, goal, status, review, user_id) VALUES (?,?,?,?,?,?,?,?)";
    await run(lead, inHours(0), "A", "1", "A1", "work", "new", "pending", PAYING);
    await run(lead, inHours(-50), "B", "2", "B1", "work", "done", "released", NEWCOMER);
    await run(lead, inHours(-300), "C", "3", "B1", "", "new", null, null);
    await run(lead, inHours(-1), "D", "4", "B2", "study", "new", null, NEWCOMER);
    await run(
      "INSERT INTO questions (created, name, phone, topic, message) VALUES (?, 'A', '1', 't', 'm')",
      inHours(0),
    );
    await run("INSERT INTO slots (id, starts_at, minutes, capacity, booked) VALUES (1, ?, 20, 1, 1)", inHours(5));
    await run("INSERT INTO slots (id, starts_at, minutes, capacity) VALUES (2, ?, 20, 1)", inHours(-60));
    await run(
      "INSERT INTO bookings (slot_id, created, name, phone, status) VALUES (1, ?, 'A', '1', 'booked')",
      inHours(-2),
    );
    await run(
      "INSERT INTO messages (user_id, created, sender, body) VALUES (?, ?, 'student', 'x')",
      PAYING,
      inHours(-60),
    );
    await run(
      "INSERT INTO exams (user_id, level, created, score, passed) VALUES (?, 'A1', ?, 85, 1)",
      PAYING,
      inHours(-99),
    );
    await run(
      "INSERT INTO exams (user_id, level, created, score, passed) VALUES (?, 'A1', ?, 40, 2)",
      PAYING,
      inHours(-90),
    );
    const official =
      "INSERT INTO official_results (user_id, level, inst, day, score, passed, at) VALUES (?,?,?,?,?,?,?)";
    await run(official, PAYING, "A1", "goethe", inHours(0).slice(0, 10), 78, 1, inHours(0));
    await run(official, NEWCOMER, "A1", "telc", inHours(-48).slice(0, 10), null, 0, inHours(0));
    const id = 1;
    await run("INSERT OR REPLACE INTO assignments (id, level, title, task) VALUES (?, 'A1', 'x', 'x')", id);
    const handIn = "INSERT INTO submissions (user_id, assignment_id, created, status, grade, ai) VALUES (?,?,?,?,?,?)";
    await run(handIn, PAYING, id, inHours(-70), "submitted", null, null);
    await run(handIn, PAYING, id, inHours(-10), "submitted", null, null);
    await run(handIn, NEWCOMER, id, inHours(-9), "reviewed", 85, '{"writing":{"score":70}}');
    await run(handIn, NEWCOMER, id, inHours(-8), "reviewed", 60, '{"speaking":{"fluency":90,"grammar":"80"}}');
    await run("INSERT INTO service_state (k, v, at) VALUES ('err:/api/x', '{\"why\":\"broken\"}', ?)", inHours(-1));
    await run("INSERT INTO service_state (k, v, at) VALUES ('tick', '', ?)", inHours(0));
    await run(
      "INSERT INTO mail_log (created, to_addr, kind, provider, status) VALUES (?, 'x', 'x', 'x', 'failed')",
      inHours(-1),
    );
    await run(
      "INSERT INTO mail_log (created, to_addr, kind, provider, status) VALUES (?, 'x', 'x', 'x', 'sent')",
      inHours(0),
    );
    await run("INSERT INTO hits (k, n, exp) VALUES (?, 7, 9999999999)", `m:activity_visit:${inHours(0).slice(0, 10)}`);
    await run("INSERT INTO hits (k, n, exp) VALUES (?, 5, 9999999999)", `ai:${inHours(0).slice(0, 10)}`);
  });

it("counts the same as before", async () => {
  await ask("overview");
  await fillSchool();
  const { body } = await ask("overview");
  expect(body).toMatchObject({ leads_total: 4, leads_24h: 2, queue: 1, unread: 1, bookings_next: 1, ai_today: 5 });
  expect((body.activity as Json).visits).toBe(7);
  await saveSetting("flash", { active: true, ends_at: "2030-01-01" });
  await saveSetting("signature", { img: "x" });
  await saveSetting("shop", { instapay: { handle: "x" } });
  await onBoth(async (side) => {
    side.bindings = { MAIL_MOCK: "1", AI: { run: () => undefined } };
  });
  await ask("overview");
  // the server before this one kept the keys for a minute
  await saveSetting("ai_keys", { groq: [{ key: "gsk_1" }, { key: "gsk_2", on: false }] });
  current().bindings = { GROQ_API_KEY: "gsk_3,gsk_4" };
  const later = (await (await current().send("/api/admin/overview", ADMIN)).json()) as Json;
  expect(later.ai_ready).toEqual({ groq: 3, openrouter: 0, gemini: 0, mock: false });
  await ask("quality");
  expect(((await ask("quality")).body.items as Json[]).filter(({ ok }) => !ok).map(({ k }) => k)).toEqual(
    expect.arrayContaining(["msg", "exam", "err", "mail"]),
  );
  const results = await ask("official");
  expect(results.body.marks).toHaveLength(1);
  expect((results.body.items as Json[])[0]).toMatchObject({ score: 78, here: 85, hp: 1 });
});

it("says how much of the free plans is used up, and writes to the address of the settings once a day", async () => {
  await fillSchool();
  await saveSetting("alerts", { email: "owner@example.com" });
  await onBoth(async (side) => {
    side.bindings = { MAIL_MOCK: "1" };
    await side
      .sql("INSERT INTO hits (k, n, exp) VALUES (?, 85000, 9999999999)", `m:req:${inHours(0).slice(0, 10)}`)
      .run();
    await side.uploads.put("hw/1.webm", new Uint8Array(5000));
  });
  const withoutSize = async () => {
    const answers = await onBoth(async (side) => {
      const answer = (await (await side.send("/api/admin/capacity", ADMIN)).json()) as { caps: Json[]; hot: string[] };
      await side.settled();
      return { ...answer, caps: answer.caps.filter(({ key }) => key !== "d1") };
    });
    expect(answers[1]).toEqual(answers[0]);
    return answers[1];
  };
  const { hot, caps } = await withoutSize();
  expect(hot).toEqual(["req"]);
  expect(caps.find(({ key }) => key === "r2")?.used).toBe(5000);
  await withoutSize();
  const mails = (side: Side) => side.sql("SELECT body FROM mail_log WHERE kind = 'alarm' ORDER BY body").all();
  const [before, now] = await onBoth(mails);
  expect(now?.results).toHaveLength(2);
  expect(now?.results).toEqual(before?.results);
});

it("tells the watcher outside only what a technician can mend, and counts it every ten minutes", async () => {
  await fillSchool();
  const { body } = await onBothSides("/api/status");
  expect(body.red).toEqual(expect.arrayContaining(["err", "mail", "clean"]));
  expect(body.red).not.toContain("msg");
  await change("DELETE FROM service_state WHERE k = 'err:/api/x'");
  expect((await onBothSides("/api/status")).body.red).toContain("err");
  await change("UPDATE service_state SET at = ? WHERE k = 'watch'", inHours(-1));
  expect((await onBothSides("/api/status")).body.red).not.toContain("err");
});

it("shows and saves the settings, but never a key or a password", async () => {
  await ask("settings");
  await saveSetting("ai_keys", { groq: [{ key: "gsk_secret" }] });
  await saveSetting("admin_hash", { salt: "salt", hash: "hash" });
  await saveSetting("trainer_perms", { 6: ["shop"] });
  await saveSetting("client_errors", [{ msg: "secret" }]);
  await change("INSERT INTO settings (key, value) VALUES ('hero', 'no json')");
  await put("settings", { phones: { sales: [] }, arcade: { enabled: true }, admin_hash: null, ai_keys: {}, xyz: 1 });
  await put("settings", { ai: { enabled: true, groq_model: "llama-3.3-70b", whisper_model: "x" }, reading: null });
  await put("settings", {});
  const { body } = await ask("settings");
  expect(JSON.stringify(body)).not.toMatch(/secret|salt|"6"/);
  expect(body.phones).toEqual({ sales: [] });
});

it("shows and replaces the packages", async () => {
  const { body } = await ask("packages");
  const list = body as unknown as Json[];
  expect(list).toHaveLength(13);
  const changed = list.map((plan) => ({ ...plan, active: plan.id === "a1" ? 0 : 1, price_new: 1500 }));
  expect((await put("packages", { packages: changed })).status).toBe(200);
  await ask("packages");
  const plan = { id: "own", price_new: 100, name: "x", features: { ar: ["x"] }, active: false, extra: "kept" };
  await put("packages", { packages: [plan, { ...plan, id: "c1", price_old: 5, extras: { en: ["y"] } }] });
  expect((await ask("packages")).body).toHaveLength(2);
  const wrong = [
    ...[undefined, [], [null], "x", [{ ...plan, id: "a b" }], [plan, { ...plan, id: "OWN" }]],
    ...[[{ ...plan, price_new: -1 }], [{ ...plan, price_new: 1.5 }], [{ ...plan, price_old: "5" }]],
    ...[[{ ...plan, text: "x".repeat(20_000) }], Array.from({ length: 31 }, (_, id) => ({ ...plan, id: `p${id}` }))],
  ];
  for (const packages of wrong) expect((await put("packages", { packages })).status).toBe(400);
});

it("changes the videos of a topic, and only those", async () => {
  const { body } = await ask("videos");
  const [first, second] = (body.topics as Json[]).map(({ id }) => id);
  const video = { id: "abcdefghijk", c: "channel", t: "x".repeat(200) };
  await put("videos", { topic: first, vids: [video] });
  await put("videos", { topic: second, vids: [] });
  expect(((await ask("videos")).body.topics as Json[])[0]).toMatchObject({ custom: true });
  await put("videos", { topic: first, vids: null });
  await ask("videos");
  await change("UPDATE settings SET value = 'broken' WHERE key = 'videos'");
  await put("videos", { topic: first, vids: [video] });
  for (const wrong of [
    { topic: "nothing", vids: [] },
    { topic: first, vids: "x" },
    { topic: first, vids: [{ id: "short" }] },
    { topic: first, vids: Array(7).fill(video) },
  ]) {
    expect((await put("videos", wrong)).status).toBe(400);
  }
});

it("asks YouTube about a video and OpenRouter for its free models", async () => {
  const answerWith = (status: number, value: unknown) =>
    vi.stubGlobal("fetch", async () => Response.json(value, { status }));
  const check = (link: string) => ask(`videos/check?u=${encodeURIComponent(link)}`);
  answerWith(200, { author_name: "channel", title: "title" });
  for (const link of [
    "https://youtu.be/abcdefghijk",
    "abcdefghijk",
    "https://www.youtube.com/watch?v=abcdefghijk&t=1",
  ]) {
    expect((await check(link)).body.v).toMatchObject({ id: "abcdefghijk", c: "channel" });
  }
  expect((await check("https://example.com")).status).toBe(400);
  for (const status of [401, 404]) {
    answerWith(status, {});
    expect((await check("abcdefghijk")).status).toBe(400);
  }
  const free = { prompt: "0", completion: "0" };
  answerWith(200, {
    data: [
      { id: "a:free", name: "A", context_length: 10, pricing: free },
      { id: "b:free", name: "B", context_length: 20, pricing: free },
      { id: "c", name: "C", pricing: free },
      { id: "d:free", pricing: { prompt: "1", completion: "0" } },
    ],
  });
  expect(((await ask("openrouter-free")).body.models as Json[]).map(({ name }) => name)).toEqual(["B", "A"]);
  answerWith(500, {});
  await ask("openrouter-free");
});

it("tries the assistant", async () => {
  expect((await ask("ai-test", { body: {} })).body).toMatchObject({ ok: true, provider: "mock" });
  await onBoth(async (side) => {
    side.bindings = {};
  });
  expect((await ask("ai-test", { body: {} })).body.ok).toBe(false);
});

it("handles registrations, questions, calls and browser errors", async () => {
  await fillSchool();
  await save("leads", { body: { id: 1, status: "called", note: "n".repeat(1100) } });
  await ask("leads");
  await save("questions", { body: { id: 1, status: "done", answer: "yes" } });
  await ask("questions");
  await save("slots", { body: { starts: ["2030-01-01T10:00:00Z", "nonsense", inHours(30)], minutes: "30" } });
  await save("slots", { body: { starts: [inHours(40)] } });
  await save("slots", { body: {} });
  await save("slots", { body: { delete: 1 } });
  await save("slots", { body: { delete: 2 } });
  expect((await ask("slots")).body.slots).toHaveLength(4);
  await saveSetting("client_errors", [{ msg: "x" }]);
  expect((await ask("client-errors")).body.items).toHaveLength(1);
  await save("client-errors", { method: "DELETE" });
  await ask("client-errors");
});

/** What a sign-in answers, with the cookies it sets; the signature depends on the moment. */
async function signIn(side: Side, body: Json, address: string) {
  const response = await side.send("/api/admin/login", { body, headers: { "CF-Connecting-IP": address } });
  const cookies = response.headers.getSetCookie().filter((cookie) => cookie.startsWith("dda="));
  return { status: response.status, answer: await response.json(), cookies: cookies.length, value: cookies[0] };
}
async function signInOnBoth(body: Json, address = "1.1.1.1") {
  const [before, now] = await onBoth((side) => signIn(side, body, address));
  expect({ ...now, value: "" }).toEqual({ ...before, value: "" });
  return now as Awaited<ReturnType<typeof signIn>>;
}

it("signs the team in with the right password only", async () => {
  const right = await signInOnBoth({ password: "the first password" });
  expect(right).toMatchObject({ status: 200, cookies: 1 });
  expect(right.value).toMatch(/HttpOnly; Secure; SameSite=Strict/);
  expect((await signInOnBoth({ password: "wrong" })).status).toBe(403);
  expect((await signInOnBoth({})).status).toBe(403);
  await change("UPDATE users SET pass = ? WHERE id = ?", await hashForAccount("trainer password"), TRAINER);
  const trainer = { email: ` ACCOUNT${TRAINER}@example.com`, password: "trainer password" };
  expect((await signInOnBoth(trainer)).answer).toEqual({ ok: true, role: "trainer" });
  expect((await signInOnBoth({ email: `account${TRAINER}@example.com`, password: "x" })).status).toBe(403);
  expect((await signInOnBoth({ email: `account${PAYING}@example.com`, password: "x" })).status).toBe(403);
});

it("changes the password of the admin and ends every other sign-in", async () => {
  const wanted = "a new password";
  expect((await ask("password", { body: { password: "short", old: "the first password" } })).status).toBe(400);
  expect((await ask("password", { body: { password: wanted, old: "wrong" } })).status).toBe(403);
  await new Promise((resolve) => setTimeout(resolve, 5));
  const cookie = (await signInOnBoth({ password: "the first password" })).value?.split(";")[0] as string;
  await new Promise((resolve) => setTimeout(resolve, 5));
  expect((await ask("password", { body: { password: wanted, old: "the first password" } })).status).toBe(200);
  const stale = await current().send("/api/admin/quality", { headers: { Cookie: cookie } });
  expect(stale.status).toBe(401);
  expect((await signInOnBoth({ password: "the first password" }, "2.2.2.2")).status).toBe(403);
  expect((await signInOnBoth({ password: wanted }, "2.2.2.2")).status).toBe(200);
  // the server before this one still understands the new password
  const [row] = (await current().sql("SELECT value FROM settings WHERE key = 'admin_hash'").all()).results;
  await old()
    .sql("UPDATE settings SET value = ? WHERE key = 'admin_hash'", (row as Json).value)
    .run();
  expect((await signIn(old(), { password: wanted }, "3.3.3.3")).status).toBe(200);
});

it("stops guessing, also when all tries come at the same moment", async () => {
  const wrong = (address: string) => signIn(current(), { password: "wrong" }, address);
  const atOnce = await Promise.all(Array.from({ length: 30 }, () => wrong("4.4.4.4")));
  expect(atOnce.filter(({ status }) => status === 403)).toHaveLength(10);
  expect(atOnce.filter(({ status }) => status === 429)).toHaveLength(20);
  // a right password does not count, so a class behind one address can sign in
  for (let i = 0; i < 12; i++) {
    expect((await signIn(current(), { password: "the first password" }, "5.5.5.5")).status).toBe(200);
  }
  for (let i = 0; i < 50; i++) await wrong(`6.6.6.${i}`);
  expect((await signIn(current(), { password: "the first password" }, "7.7.7.7")).status).toBe(429);
});

it("signs out, and leaves the account for looking at the platform", async () => {
  for (const user of [undefined, PREVIEW, PAYING]) {
    const ended = await onBoth(async (side) => {
      const response = await side.send("/api/admin/logout", { ...ADMIN, ...(user && { user }), body: {} });
      const cookies = response.headers.getSetCookie().filter((cookie) => /^dd[as]=;/.test(cookie));
      return cookies.map((cookie) => cookie.slice(0, 4)).sort();
    });
    expect(ended[1]).toEqual(ended[0]);
    expect(ended[1]).toEqual(user === PREVIEW ? ["dda=", "dds="] : ["dda="]);
  }
  await compareData();
});
