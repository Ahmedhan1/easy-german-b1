import { afterAll, beforeAll, expect, it } from "vitest";
import type { Env } from "../../src/api/context";
import { REALMS, signLegacyValue } from "../../src/auth/legacy-cookies";
import { openSession } from "../../src/auth/sessions";
import { createDatabase } from "../../src/db/client";
import edge from "../../src/edge/index";
import { ORIGIN, startLocalEnvironment } from "./local-worker";

const SARA = { realm: "student", identity: "7" } as const;
let local: Awaited<ReturnType<typeof startLocalEnvironment>>;
beforeAll(async () => {
  local = await startLocalEnvironment();
  await local.migrate();
  await local.env.DB.prepare(
    "INSERT INTO users (id, created, name, phone, email, pass) VALUES (7, '2026-12-01T10:00:00.000Z', 'Sara', '01012345678', 'sara@example.com', '')",
  ).run();
});
afterAll(() => local.stop());

/** The database refuses every statement about the tables of the sessions, as in a short outage. */
const failing = (db: D1Database) =>
  new Proxy(db, {
    get(target, name) {
      if (name !== "prepare") return Reflect.get(target, name).bind?.(target) ?? Reflect.get(target, name);
      return (query: string) => {
        if (/auth_/.test(query)) throw new Error("D1_ERROR: internal error");
        return target.prepare(query);
      };
    },
  });
/** Too many ask in the same second: the first two attempts of every query about the sessions are refused. */
function busy(db: D1Database) {
  let refusals = 0;
  const statementOf = (query: string, statement: D1PreparedStatement): D1PreparedStatement =>
    new Proxy(statement, {
      get(target, name) {
        const method = Reflect.get(target, name);
        if (name === "bind") return (...values: unknown[]) => statementOf(query, target.bind(...values));
        if (typeof method !== "function" || !["all", "raw", "run", "first"].includes(String(name))) return method;
        return async (...values: unknown[]) => {
          if (/auth_/.test(query) && refusals++ < 2) throw new Error("D1_ERROR: D1 DB is overloaded. Requests queued.");
          return method.apply(target, values);
        };
      },
    });
  return new Proxy(db, {
    get(target, name) {
      if (name === "prepare") return (query: string) => statementOf(query, target.prepare(query));
      // these refusals are about single queries, so no session of the database is needed
      if (name === "withSession") return;
      return Reflect.get(target, name).bind?.(target) ?? Reflect.get(target, name);
    },
  });
}
const ask = async (path: string, cookie: string, database = failing) =>
  (await edge.fetch(
    new Request(ORIGIN + path, { headers: { Cookie: cookie } }) as never,
    { ...local.env, DB: database(local.env.DB as never) } as never,
    local.ctx as never,
  )) as unknown as Response;

it("a session that cannot be read is answered with JSON and a number for the log, not with a page", async () => {
  const visit = { env: local.env as unknown as Env, var: { db: createDatabase(local.env.DB) } };
  const opened = await openSession(visit, "student", 7);
  const token = opened.find((cookie) => cookie.includes(".session_token="))?.split(";")[0] ?? "";
  const answer = await ask("/api/me", token);
  expect(answer.headers.getSetCookie()).toEqual([]);
  expect(answer.status).toBe(503);
  expect(answer.headers.get("Content-Type")).toContain("application/json");
  expect(await answer.json()).toMatchObject({ ok: false, ref: expect.stringMatching(/^\w{6}$/) });
});

it("a busy database is asked again who is signed in, instead of turning the visitor away", async () => {
  const visit = { env: local.env as unknown as Env, var: { db: createDatabase(local.env.DB) } };
  const opened = await openSession(visit, "student", 7);
  const token = opened.find((cookie) => cookie.includes(".session_token="))?.split(";")[0] ?? "";
  const answer = await ask("/api/me", token, busy);
  expect(answer.status).toBe(200);
  expect(await answer.json()).toMatchObject({ ok: true, user: { id: 7 } });
});

it("who still has the old cookie stays signed in, although no new session can begin", async () => {
  const value = await signLegacyValue(local.env.SECRET, { ...SARA, issuedAt: new Date() });
  const answer = await ask("/api/me", `${REALMS.student.cookie}=${value}`);
  expect(answer.status).toBe(200);
  expect(await answer.json()).toMatchObject({ ok: true, user: { id: 7 } });
});
