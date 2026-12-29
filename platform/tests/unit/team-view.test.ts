import { beforeEach, describe, expect, it } from "vitest";
import { viewCookie } from "../../src/auth/view";
import { SECRET } from "./local-worker";
import {
  ask as askBoth,
  BLOCKED,
  type Call,
  CHILD,
  change,
  compareWorkers,
  ENDED,
  type Json,
  NEWCOMER,
  ON_TRIAL,
  onBoth,
  PAYING,
  TRAINER,
} from "./two-workers";

/** A member of the team looks at the platform as one of the students: everything is shown, nothing is changed. */
compareWorkers({ tables: ["notices", "certificates", "learn_progress", "messages", "arcade_trial"] });

const view = async (student: number, viewer = `trainer-${TRAINER}`) =>
  (await viewCookie(SECRET, viewer, student)).split(";")[0] ?? "";
const as = async (student: number, more: Call = {}): Promise<Call> => ({
  staff: String(TRAINER),
  ...more,
  headers: { ...more.headers, Cookie: await view(student) },
});

/** Every row of the database, without the counters, what the Worker keeps for itself and the sign-in of the team. */
const everything = () =>
  onBoth(async (side) => {
    await side.settled();
    const { results } = await side
      .sql("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
      .all<{ name: string }>();
    const names = results
      .map(({ name }) => name)
      .filter((name) => !["service_state", "hits"].includes(name) && !name.startsWith("auth_"));
    const rows = await Promise.all(
      names.map(async (name) => (await side.sql(`SELECT * FROM "${name}"`).all()).results),
    );
    return Object.fromEntries(names.map((name, index) => [name, rows[index]]));
  });

const PAGES = [
  ...[
    "",
    "?pre=1&c=1&v=1",
    "/learn",
    "/continue",
    "/words",
    "/assignments",
    "/course?lv=A1",
    "/day",
    "/bookday?band=1",
  ],
  ...["/reading", "/vocab", "/xp", "/leaderboard", "/notices", "/notes", "/messages", "/coach", "/sessions", "/files"],
  ...["/official", "/library", "/videos", "/placement", "/family", "/exam", "/shadow", "/hire", "/arcade"],
].map((path) => `/api/me${path}`);

describe("looking at the platform as a student", () => {
  beforeEach(async () => {
    await change("UPDATE users SET lic_key = NULL, last_seen = '2020-01-01T00:00:00.000Z'");
    await change("UPDATE leads SET trial_until = ?", new Date(Date.now() + 86_400_000).toISOString());
  });

  it.each([PAYING, NEWCOMER, CHILD, ENDED, ON_TRIAL, BLOCKED])("shows what account %i sees", async (student) => {
    const before = await everything();
    const call = await as(student);
    for (const path of PAGES) await askBoth(path, call);
    const { body } = await askBoth("/api/me", call);
    expect(body).toMatchObject({ view: true, user: { id: student } });
    for (const path of ["/api/shop/orders", "/api/shop/catalog", "/api/config", "/api/cert?id=x"])
      await askBoth(path, call);
    const after = await everything();
    expect(after[1]).toEqual(before[1]);
  });

  it("changes nothing", async () => {
    const before = await everything();
    const post = async (path: string, body: Json, call?: Call) => askBoth(path, { ...(await as(PAYING, call)), body });
    expect((await post("/api/me/learn", { data: { gram: { "a1-sein": 90 } }, uid: PAYING })).body.ok).toBe(true);
    for (const path of [
      "/api/me/submit",
      "/api/me/profile",
      "/api/me/messages",
      "/api/me/arcade/start",
      "/api/me/trial",
    ]) {
      expect((await post(path, { text: "x" })).status).toBe(403);
    }
    for (const path of [
      "/api/shop/order",
      "/api/placement",
      "/api/upload?kind=lead",
      "/api/question",
      "/api/unknown",
    ]) {
      expect((await post(path, { text: "x" })).body.view).toBe(true);
    }
    expect(await everything()).toEqual(before);
  });

  it("leads to the books of the student", async () => {
    await change("UPDATE users SET lic_key = 'AAAA-BBBB-CCCC-DDDD' WHERE id = ?", PAYING);
    const fromAdmin = { headers: { Referer: "http://localhost/admin/" } };
    const [before, now] = await onBoth(async (side) => {
      const answer = await side.send("/api/me/books?to=/band1/%23k3&lang=de", await as(PAYING, fromAdmin));
      const [address = "", token = ""] = (answer.headers.get("Location") ?? "").split("t=");
      return { status: answer.status, address, length: token.split("&")[0]?.length, rest: token.split("&").slice(1) };
    });
    expect(now).toEqual(before);
    expect(now?.address).toMatch(/\/sso\?$/);
  });

  it("is over in the admin area, with another member of the team, and for everybody else", async () => {
    const own = async (call: Call) => (await askBoth("/api/me", call)).status;
    expect(await own(await as(PAYING, { headers: { Referer: "http://localhost/admin/#students" } }))).toBe(401);
    expect(await own(await as(PAYING, { headers: { Referer: "http://localhost/app/" } }))).toBe(200);
    expect(await own({ ...(await as(PAYING)), staff: "admin" })).toBe(401);
    expect(await own({ headers: { Cookie: await view(PAYING) } })).toBe(401);
    expect(await own(await as(TRAINER))).toBe(401);
    expect(await own(await as(999))).toBe(401);
    const { body } = await askBoth("/api/me", { user: NEWCOMER, headers: { Cookie: await view(PAYING) } });
    expect(body.user).toMatchObject({ id: NEWCOMER });
  });

  it("does not accept a changed or old cookie", async () => {
    const cookie = await view(PAYING);
    const changed = cookie.replace(`.${PAYING}.`, `.${CHILD}.`);
    const old = cookie.replace(/=\d+/, `=${Date.now() - 1000}`);
    for (const Cookie of [changed, old, "ddv=", "ddv=x", `${cookie}x`]) {
      expect((await askBoth("/api/me", { staff: String(TRAINER), headers: { Cookie } })).status).toBe(401);
    }
  });
});
