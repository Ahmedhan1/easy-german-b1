import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Env } from "../../src/api/context";
import platform from "../../src/edge/index";
import { addBank, useNetwork } from "./reading-local";
import {
  ask,
  both,
  CHILD,
  change,
  compareData,
  compareWorkers,
  current,
  type Json,
  neutral,
  old,
  onBoth,
  PAYING,
  saveSetting,
} from "./two-workers";

/** The timer: the topic of the day, one step of writing, search engines, cleaning, free hours, reminders. */
const KEY = "a-key-only-the-database-knows";
compareWorkers({
  tables: [
    ...["reading_articles", "magazine_bank", "magazine_days", "magazine_topics"],
    ...["slots", "bookings", "live_rooms", "messages", "notices", "avail_rules"],
  ],
  beforeEachTest: async () => {
    await change("DELETE FROM service_state");
    await change("DELETE FROM settings");
    await change("INSERT INTO service_state (k, v, at) VALUES ('tick_key', ?, '2026-01-01')", KEY);
  },
});
const setBindings = (bindings: Json) =>
  onBoth(async (side) => {
    side.bindings = bindings;
  });
beforeEach(() => setBindings({ AI_MOCK: "1" }));
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
/** What the platform remembers of its own work; the existing Worker also notes which of its tables are ready. */
const compareStates = async () => {
  const [expected, result] = await onBoth((side) =>
    side.sql("SELECT k, v, at FROM service_state WHERE k <> 'tables' ORDER BY k").all(),
  );
  expect(neutral(result?.results)).toEqual(neutral(expected?.results));
};
async function tick(key = KEY) {
  const answer = await both("/api/cron/tick", { method: "POST", headers: { "X-Tick": key } });
  await compareStates();
  return answer;
}
const inHours = (hours: number) => new Date(Date.now() + hours * 3_600_000).toISOString();

it("works only for who knows the key", async () => {
  for (const key of ["", "x", KEY.slice(1), `${KEY}x`]) expect((await tick(key)).status).toBe(403);
  expect((await ask("/api/cron/tick", { headers: { "X-Tick": KEY } })).status).not.toBe(200);
  await change("DELETE FROM service_state WHERE k <> 'tables'");
  expect((await tick("")).status).toBe(403);
});

it("has a timer of its own from the moment the work is given to the platform", async () => {
  const { database, secret } = current();
  const env = { DB: database, SECRET: secret, PUBLIC_ORIGIN: "http://localhost", AI_MOCK: "1" } as unknown as Env;
  const run = async () => {
    const ctx = { waitUntil: () => undefined } as unknown as ExecutionContext;
    await platform.scheduled({} as ScheduledController, env, ctx);
    return (await current().sql("SELECT v FROM service_state WHERE k = 'tick'").all()).results.length;
  };
  // the books site still does it
  expect(await run()).toBe(0);
  await change("UPDATE service_state SET k = 'platform_tick_key' WHERE k = 'tick_key'");
  expect(await run()).toBe(1);
  // the site behind the route does not take part any more
  await current().sql("DELETE FROM service_state WHERE k = 'tick'").run();
  const request = { method: "POST", headers: { "X-Tick": KEY } };
  expect((await old().send("/api/cron/tick", request)).status).toBe(403);
  expect((await current().send("/api/cron/tick", request)).status).toBe(200);
});

it("does each kind of work when it is due", async () => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date("2027-03-01T22:00:00Z") });
  await onBoth((side) => addBank(side));
  await change(
    "INSERT INTO avail_rules (host, dow, hm, minutes, capacity, created) VALUES (6, 1, '18:00', 60, 1, 'x')",
  );
  for (const minutes of [0, 3, 7, 60, 125, 27 * 60]) {
    vi.setSystemTime(Date.parse("2027-03-01T22:00:00Z") + minutes * 60_000);
    expect((await tick()).status).toBe(200);
  }
  const { results } = await current().sql("SELECT day FROM magazine_days").all();
  expect(results).toHaveLength(3);
});

it("goes on writing when the magazine has too few topics, and not at all when it is off", async () => {
  for (let count = 0; count < 3; count++) {
    await tick();
    await change("UPDATE service_state SET at = '2026-01-01' WHERE k = 'mag_step'");
  }
  await saveSetting("reading", { mag: false });
  expect((await tick()).body).toMatchObject({ mag: null, step: null });
});

it("tells the search engines about every page of the site once", async () => {
  // the picture of an own model must not be needed: no texts are written here
  await setBindings({});
  await saveSetting("reading", { mag_ai: false });
  await onBoth((side) => addBank(side));
  const again = () => change("UPDATE service_state SET at = '2026-01-01' WHERE k = 'indexnow_try'");
  let { sent } = useNetwork({ "api.indexnow.org": 429 });
  await tick();
  // the topic of the day and the first pages, from both Workers, and always the second address after the first refused
  expect(sent.map(({ host }) => host).sort()).toEqual([
    ...Array.from({ length: 4 }, () => "api.indexnow.org"),
    ...Array.from({ length: 4 }, () => "www.bing.com"),
  ]);
  await tick();
  expect(sent).toHaveLength(8);

  ({ sent } = useNetwork({ "api.indexnow.org": 429, "www.bing.com": 500, "yandex.com": 403 }));
  await again();
  expect((await tick()).body.inow).toMatchObject({ status: 403, from: 100 });
  ({ sent } = useNetwork());
  for (let count = 0; count < 4; count++) {
    await again();
    await tick();
  }
  const pages = sent.flatMap(({ body }) => body.urlList as string[]);
  expect(new Set(pages).size * 2).toBe(pages.length);

  await change("DELETE FROM service_state WHERE k LIKE 'indexnow%'");
  await setBindings({ STANDBY: "1" });
  ({ sent } = useNetwork());
  expect((await tick()).body.inow).toBeNull();
  expect(sent).toEqual([]);
});

it("reminds everybody of a live lesson once", async () => {
  const lessons: [id: number, startsAt: string, booked: number, title: string | null, kind: string][] = [
    [1, inHours(2), 2, "Sprechen", "session"],
    [2, inHours(2.9), 1, null, "session"],
    [3, inHours(3.5), 1, "Später", "session"],
    [4, inHours(-0.1), 1, "Vorbei", "session"],
    [5, inHours(1), 0, "Leer", "session"],
    [6, inHours(1), 1, "Beratung", "call"],
    [7, inHours(1), 1, "Schon erinnert", "session"],
  ];
  for (const [id, startsAt, booked, title, kind] of lessons) {
    await change(
      "INSERT INTO slots (id, starts_at, minutes, kind, capacity, booked, title) VALUES (?,?,45,?,5,?,?)",
      id,
      startsAt,
      kind,
      booked,
      title,
    );
    await change("INSERT INTO bookings (slot_id, user_id, status, created) VALUES (?, ?, 'booked', 'x')", id, PAYING);
  }
  await change("INSERT INTO bookings (slot_id, user_id, status, created) VALUES (1, ?, 'booked', 'x')", CHILD);
  await change("INSERT INTO bookings (slot_id, user_id, status, created) VALUES (1, 3, 'cancelled', 'x')");
  await change("INSERT INTO live_rooms (slot_id, reminded) VALUES (7, 'x')");
  await change("INSERT INTO live_rooms (slot_id, started) VALUES (2, 'x')");
  expect((await tick()).body.remind).toBe(2);
  expect((await tick()).body.remind).toBe(0);
  expect((await current().sql("SELECT * FROM messages").all()).results).toHaveLength(3);
  await compareData();
});
