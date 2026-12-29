import { afterAll, beforeAll, expect, it, vi } from "vitest";
import edge from "../../src/edge/index";
import { ORIGIN, startLocalEnvironment } from "./local-worker";

let local: Awaited<ReturnType<typeof startLocalEnvironment>>;
let queries = 0;
beforeAll(async () => {
  // one request in 200 also checks the capacity after its answer, and reads the settings for that
  vi.spyOn(Math, "random").mockReturnValue(0.5);
  local = await startLocalEnvironment();
  await local.migrate();
});
afterAll(() => local.stop());

const ask = async (path: string, { method = "GET", maxAge = "60000", country = "EG" } = {}) => {
  const db = local.env.DB as unknown as D1Database;
  const counted = <T extends Pick<D1Database, "prepare">>(database: T): T =>
    new Proxy(database, { get: (target, name) => read(target as unknown as D1Database, name) });
  const read = (target: D1Database, name: string | symbol) => {
    if (name === "withSession") return (start: string) => counted(target.withSession(start));
    if (name === "prepare")
      return (query: string) => {
        if (/from "?settings/i.test(query)) queries++;
        return target.prepare(query);
      };
    const value = Reflect.get(target, name);
    return typeof value === "function" ? value.bind(target) : value;
  };
  const DB = counted(db);
  const request = new Request(ORIGIN + path, { method });
  Object.defineProperty(request, "cf", { value: { country } });
  const env = { ...local.env, DB, SETTINGS_MAX_AGE_MS: maxAge };
  return (await edge.fetch(request as never, env as never, local.ctx as never)) as unknown as Response;
};
const queriesFor = async (...question: Parameters<typeof ask>) => {
  queries = 0;
  const response = await ask(...question);
  return { queries, body: await response.text(), status: response.status };
};

it("the public settings are read once, for each country, until somebody changes something", async () => {
  const first = await queriesFor("/api/config");
  expect(first).toMatchObject({ status: 200, queries: 1 });
  expect(await queriesFor("/api/config")).toEqual({ ...first, queries: 0 });

  const abroad = await queriesFor("/api/config", { country: "DE" });
  expect(abroad.queries).toBe(1);
  expect(abroad.body).not.toBe(first.body);
  // a visit is counted, so it is no question for the settings alone
  expect((await queriesFor("/api/config?visit=1")).queries).toBe(1);

  await ask("/api/admin/settings", { method: "POST" });
  expect((await queriesFor("/api/config")).queries).toBe(1);
  expect((await queriesFor("/api/config", { maxAge: "0" })).queries).toBe(1);
});
