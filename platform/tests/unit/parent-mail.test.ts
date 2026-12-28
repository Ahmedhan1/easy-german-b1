import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { signLegacyValue } from "../../src/auth/legacy-cookies";
import { createDatabase } from "../../src/db/client";
import edge from "../../src/edge/index";
import { dueParentMail } from "../../src/progress/parent-mail";
import { ago } from "../../src/shared/values";
import { startMemoryEnvironment } from "./local-worker";

/** The weekly report to parents: found by one query, written and sent by the existing Worker. */
const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
const local = startMemoryEnvironment();
const env = { ...local.env, MAIL_MOCK: "1" };
const later: Promise<unknown>[] = [];
const ctx = { ...local.ctx, waitUntil: (work: Promise<unknown>) => void later.push(work) };
const run = (query: string, ...values: unknown[]) =>
  env.DB.prepare(query)
    .bind(...values)
    .run();
const rowsOf = async (query: string) => (await env.DB.prepare(query).all<Record<string, unknown>>()).results;
const isDue = async () => (await dueParentMail(createDatabase(env.DB))).length > 0;

async function openApp(path: string) {
  const value = { realm: "student", identity: "1", issuedAt: new Date() } as const;
  const headers = { Cookie: `dds=${await signLegacyValue(env.SECRET, value)}` };
  const request = new Request(`http://localhost${path}`, { headers });
  const response = await edge.fetch(request as never, env as never, ctx as never);
  expect(response.status).toBe(200);
  // work that runs after the answer may add more of it
  for (let index = 0; index < later.length; index++) await later[index];
}

beforeAll(async () => {
  const at = ago(0);
  await run("INSERT INTO users (id, created, name, role, status) VALUES (1, ?, 'Mona', 'student', 'active')", at);
  await run(
    `INSERT INTO enrollments (user_id, created, package, levels, current_level, start, "end", status) VALUES (1, ?, 'a1', '["A1"]', 'A1', ?, ?, 'active')`,
    ...[at, at, ago(-30 * DAY_MS)],
  );
});
afterAll(() => local.stop());
beforeEach(async () => {
  for (const table of ["parent_mail", "mail_log"]) await run(`DELETE FROM ${table}`);
});
const parent = (sent: string | null, ok = 1) =>
  run(
    "INSERT INTO parent_mail (user_id, mail, lang, ok, sent, created) VALUES (1, 'p@example.com', 'ar', ?, ?, ?)",
    ...[ok, sent, ago(0)],
  );
const logged = (created: string, kind: string, status: string) =>
  run("INSERT INTO mail_log (created, to_addr, kind, status) VALUES (?, 'p@example.com', ?, ?)", created, kind, status);

describe("the weekly report to parents", () => {
  it("is due once a week, for confirmed addresses only", async () => {
    expect(await isDue()).toBe(false);
    for (const [sent, ok, expected] of [
      [null, 1, true],
      [null, 0, false],
      [ago(7 * DAY_MS), 1, true],
      [ago(7 * DAY_MS - 2 * HOUR_MS), 1, false],
    ] as const) {
      await run("DELETE FROM parent_mail");
      await parent(sent, ok);
      expect(await isDue(), `${sent} ${ok}`).toBe(expected);
    }
  });

  it("waits six hours after a failed try", async () => {
    await parent(null);
    await logged(ago(7 * HOUR_MS), "parent", "failed");
    await logged(ago(HOUR_MS), "code", "failed");
    await logged(ago(HOUR_MS), "parent", "sent");
    expect(await isDue()).toBe(true);
    await logged(ago(HOUR_MS), "parent", "failed");
    expect(await isDue()).toBe(false);
  });

  it("is not due for closed accounts and after the subscription", async () => {
    await parent(null);
    await run("UPDATE users SET status = 'blocked'");
    expect(await isDue()).toBe(false);
    await run("UPDATE users SET status = 'active'");
    await run('UPDATE enrollments SET "end" = ?', ago(DAY_MS));
    expect(await isDue()).toBe(false);
    await run('UPDATE enrollments SET "end" = ?', ago(-30 * DAY_MS));
    expect(await isDue()).toBe(true);
  });

  it("goes out when the app is opened, once, looked for every ten minutes", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      await openApp("/api/me/learn");
      expect(await rowsOf("SELECT * FROM mail_log")).toEqual([]);
      await parent(null);
      await openApp("/api/me?pre=1");
      expect(await rowsOf("SELECT * FROM mail_log")).toEqual([]);
      vi.setSystemTime(Date.now() + 11 * 60_000);
      await openApp("/api/me?pre=1");
      vi.setSystemTime(Date.now() + 11 * 60_000);
      await openApp("/api/me/learn");
      const mails = await rowsOf("SELECT kind, to_addr, status FROM mail_log");
      expect(mails).toEqual([{ kind: "parent", to_addr: "p@example.com", status: "sent" }]);
      expect((await rowsOf("SELECT sent FROM parent_mail"))[0]?.sent).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
});
