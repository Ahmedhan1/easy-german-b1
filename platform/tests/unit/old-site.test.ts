import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import legacy from "../../../10_platform/public/_worker.js";
import { pbkdf2 } from "../../src/auth/crypto";
import { REALMS, type Session, signLegacyValue } from "../../src/auth/legacy-cookies";
import edge from "../../src/edge/index";
import { ORIGIN, startMemoryEnvironment } from "./local-worker";

/** The move as it will happen: two sites with one database, each with a secret the other one does not know. */
const OLD_SITE = "https://old.test";
const OLD_SECRET = "the-secret-of-the-old-site-nobody-can-read";
const PASSWORD = "old-password";
const DAY = 86_400_000;
let START = Date.parse("2027-01-10T10:00:00Z");
const STUDENT = 1;
const CHILD = 2;
const PARENT = 3;
const PREVIEW = 4;
const TRAINER = 5;
const BLOCKED = 6;

type Worker = { fetch: (...args: unknown[]) => Promise<Response> };
let shared: ReturnType<typeof startMemoryEnvironment>;
/** What the old site was asked. */
let asked: string[];
/** How it answers; the real old Worker unless a test lets it fail. */
let oldSite: (request: Request) => Promise<Response>;

const waiting: Promise<unknown>[] = [];
const ctx = { waitUntil: (work: Promise<unknown>) => void waiting.push(work), passThroughOnException: () => undefined };
const sql = (query: string, ...values: unknown[]) =>
  shared.env.DB.prepare(query)
    .bind(...values)
    .run();
const legacyHash = async (password: string) => `salt-1:${await pbkdf2(password, "salt-1", 20_000)}`;

/** A browser that visits both sites under the same address, as with the change of the route and the way back. */
class Browser {
  readonly cookies = new Map<string, string>();
  constructor(readonly address = "203.0.113.7") {}

  private async send(worker: Worker, env: object, path: string, init: RequestInit = {}) {
    const headers = new Headers(init.headers as Record<string, string>);
    headers.set("Cookie", [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; "));
    headers.set("CF-Connecting-IP", this.address);
    const response = await worker.fetch(new Request(ORIGIN + path, { ...init, headers }), env, ctx);
    for (const line of response.headers.getSetCookie()) {
      const [pair = "", ...attributes] = line.split(";");
      const at = pair.indexOf("=");
      if (attributes.some((one) => /max-age=0/i.test(one.trim()))) this.cookies.delete(pair.slice(0, at));
      else this.cookies.set(pair.slice(0, at), pair.slice(at + 1));
    }
    return response;
  }
  old = (path: string, init?: RequestInit) =>
    this.send(legacy as unknown as Worker, { ...shared.env, SECRET: OLD_SECRET, ADMIN_PASSWORD: PASSWORD }, path, init);
  open = (path: string, init?: RequestInit) =>
    this.send(edge as unknown as Worker, { ...shared.env, OLD_SITE, LEGACY_COOKIES: "drop" }, path, init);
  static json = (body: object): RequestInit => ({
    method: "POST",
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json" },
  });

  signInAtOldSite = (login: string) => this.old("/api/auth/login", Browser.json({ login, password: PASSWORD }));
  async me() {
    const response = await this.open("/api/me");
    const body = (await response.json()) as { user?: { id: number } };
    return response.ok ? body.user?.id : response.status;
  }
  copy() {
    const other = new Browser("198.51.100.9");
    for (const [name, value] of this.cookies) other.cookies.set(name, value);
    return other;
  }
  get hasOwnSession() {
    return [...this.cookies.keys()].some((name) => name.endsWith(".session_token"));
  }
  only(name: string) {
    for (const one of [...this.cookies.keys()]) if (one !== name) this.cookies.delete(one);
    return this;
  }
}
const withCookie = async (session: Omit<Session, "issuedAt"> & { issuedAt?: number }, secret = OLD_SECRET) => {
  const browser = new Browser();
  const issuedAt = new Date(session.issuedAt ?? Date.now());
  browser.cookies.set(REALMS[session.realm].cookie, await signLegacyValue(secret, { ...session, issuedAt }));
  return browser;
};
/** More than a minute: what the old site said is asked again. */
const later = (milliseconds = 61_000) => vi.setSystemTime(Date.now() + milliseconds);

beforeEach(async () => {
  // never the same moment twice: what the module keeps of one test says nothing to the next
  START += DAY;
  vi.useFakeTimers({ toFake: ["Date"], now: START });
  shared = startMemoryEnvironment();
  asked = [];
  oldSite = (request) =>
    (legacy as unknown as Worker).fetch(request, { ...shared.env, SECRET: OLD_SECRET, ADMIN_PASSWORD: PASSWORD }, ctx);
  vi.stubGlobal("fetch", async (input: string, init?: RequestInit) => {
    if (!String(input).startsWith(OLD_SITE)) throw new Error(`no network: ${input}`);
    asked.push(String(input).slice(OLD_SITE.length));
    return oldSite(new Request(input, init));
  });
  const pass = await legacyHash(PASSWORD);
  const add = (id: number, name: string, role: string, login: object) =>
    sql(
      "INSERT INTO users (id, created, name, role, phone, email, pass, status) VALUES (?, '2026-10-01T10:00:00.000Z', ?, ?, ?, ?, ?, 'active')",
      ...[id, name, role],
      ...[(login as { phone?: string }).phone ?? null, (login as { email?: string }).email ?? null, pass],
    );
  await add(STUDENT, "Sara", "student", { phone: "01012345678", email: "sara@example.com" });
  await add(CHILD, "Kind", "student", {});
  await add(PARENT, "Mona", "student", { phone: "01112345678" });
  await add(PREVIEW, "Preview", "preview", { email: "preview@example.com" });
  await add(TRAINER, "Trainer", "trainer", { email: "trainer@example.com" });
  await add(BLOCKED, "Blocked", "student", { email: "blocked@example.com" });
  await sql("UPDATE users SET status = 'blocked' WHERE id = ?", BLOCKED);
  await sql(
    "INSERT INTO family_accounts (user_id, kind, login, made_by, created) VALUES (?, 'child', 'kind.01', ?, ''), (?, 'parent', NULL, NULL, '')",
    ...[CHILD, PARENT, PARENT],
  );
  await sql("INSERT INTO family_links (parent_id, child_id, created) VALUES (?, ?, '')", PARENT, CHILD);
});
afterEach(async () => {
  await Promise.all(waiting.splice(0));
  vi.unstubAllGlobals();
  vi.useRealTimers();
});
afterAll(() => shared.stop());

describe("the move of a signed-in browser", () => {
  it.each([
    ["a student", "01012345678", STUDENT],
    ["a child", "kind.01", CHILD],
    ["a parent", "01112345678", PARENT],
  ])("keeps %s signed in without a password", async (_, login, id) => {
    const browser = new Browser();
    expect((await browser.signInAtOldSite(login)).status).toBe(200);
    expect(browser.hasOwnSession).toBe(false);

    expect(await browser.me()).toBe(id);
    expect(browser.hasOwnSession).toBe(true);
    expect(asked).toEqual(["/api/me"]);

    // from now on the new site knows the person alone
    later(DAY);
    oldSite = () => Promise.reject(new Error("must not be asked"));
    expect(await browser.me()).toBe(id);
    expect(asked).toHaveLength(1);
  });

  it("keeps a trainer and the administrator signed in, with the rights they had", async () => {
    const trainer = new Browser();
    await trainer.old("/api/admin/login", Browser.json({ email: "trainer@example.com", password: PASSWORD }));
    expect(await (await trainer.open("/api/admin/whoami")).json()).toMatchObject({ role: "trainer", uid: TRAINER });
    expect(trainer.hasOwnSession).toBe(true);
    expect((await trainer.open("/api/admin/settings")).status).toBe(403);

    const admin = new Browser();
    await admin.old("/api/admin/login", Browser.json({ password: PASSWORD }));
    expect(await (await admin.open("/api/admin/whoami")).json()).toMatchObject({ role: "admin" });
    expect((await admin.open("/api/admin/settings")).status).toBe(200);
  });

  it("is still signed in after a way back to the old site, and again after that", async () => {
    const browser = new Browser();
    await browser.signInAtOldSite("01012345678");
    await browser.me();
    expect((await browser.old("/api/me")).status).toBe(200);
    expect(await browser.me()).toBe(STUDENT);
  });

  it("counts from the day of the sign-in, so that the move makes no session longer", async () => {
    const browser = await withCookie({ realm: "student", identity: String(STUDENT), issuedAt: START - 170 * DAY });
    expect(await browser.me()).toBe(STUDENT);
    const row = await shared.env.DB.prepare("SELECT created_at, expires_at FROM auth_session").first<{
      created_at: number;
      expires_at: number;
    }>();
    expect(Number(row?.created_at)).toBe(START - 170 * DAY);
    expect(Number(row?.expires_at)).toBe(START + 10 * DAY);
  });

  it("asks once for the parallel requests of a page", async () => {
    const browser = new Browser();
    await browser.signInAtOldSite("sara@example.com");
    later();
    await browser.me();
    browser.only("dds");
    await Promise.all([browser.open("/api/me/notices"), browser.open("/api/me/notes"), browser.open("/api/me/plan")]);
    expect(asked).toEqual(["/api/me"]);
  });
});

describe("what the move does not open", () => {
  it.each([
    ["a forged cookie", { identity: String(STUDENT) }, "a-secret-somebody-guessed"],
    ["a cookie that is over", { identity: String(STUDENT), days: -181 }, OLD_SECRET],
    ["a cookie from the future", { identity: String(STUDENT), days: 1 }, OLD_SECRET],
    ["the cookie of a blocked account", { identity: String(BLOCKED) }, OLD_SECRET],
    ["the cookie of a trainer as a student", { identity: String(TRAINER) }, OLD_SECRET],
    ["an account that is gone", { identity: "999" }, OLD_SECRET],
  ])("%s", async (_, { identity, ...when }, secret) => {
    const issuedAt = START + ("days" in when ? when.days : 0) * DAY;
    const browser = await withCookie({ realm: "student", identity, issuedAt }, secret);
    expect(await browser.me()).toBe(401);
    expect(browser.hasOwnSession).toBe(false);
    expect(browser.cookies.has("dds")).toBe(false);
  });

  it("a student cookie in the place of a staff cookie, or an administrator made up from it", async () => {
    const student = await withCookie({ realm: "student", identity: String(STUDENT) });
    const value = student.cookies.get("dds") ?? "";
    const [expires = "", , signature = ""] = value.split(".");
    for (const made of [value, `${expires}.${signature}`, `${expires}.trainer.${TRAINER}.${signature}`]) {
      const browser = new Browser();
      browser.cookies.set("dda", made);
      expect((await browser.open("/api/admin/whoami")).status).toBe(401);
    }
  });

  it("a copied cookie after its owner has signed out", async () => {
    const browser = new Browser();
    await browser.signInAtOldSite("01012345678");
    const thief = browser.copy();
    await browser.me();
    await browser.open("/api/auth/logout", Browser.json({}));
    expect(browser.cookies.size).toBe(0);
    expect(await browser.me()).toBe(401);
    expect(await thief.me()).toBe(401);
  });

  it("a sign-out as the very first request at the new site", async () => {
    const browser = new Browser();
    await browser.signInAtOldSite("01012345678");
    const copy = browser.copy();
    await browser.open("/api/auth/logout", Browser.json({}));
    expect(await copy.me()).toBe(401);
  });

  it.each(["pw_changed", "signed_out"])("a cookie from before %s", async (column) => {
    const browser = new Browser();
    await browser.signInAtOldSite("01012345678");
    later();
    await sql(`UPDATE users SET ${column} = ? WHERE id = ?`, new Date().toISOString(), STUDENT);
    later(1000);
    expect(await browser.me()).toBe(401);
  });

  it("a session the move has begun, once the password is changed", async () => {
    const browser = new Browser();
    await browser.signInAtOldSite("01012345678");
    const thief = browser.copy();
    await thief.me();
    later();
    await sql("UPDATE users SET pw_changed = ? WHERE id = ?", new Date().toISOString(), STUDENT);
    later(1000);
    expect(await thief.me()).toBe(401);
  });

  it("paid content for an account without a subscription", async () => {
    const browser = new Browser();
    await browser.signInAtOldSite("01012345678");
    for (const path of ["/learn/lv/B1/reading.json", "/learn/lv/paid/hire.json", "/learn/reading.json"]) {
      expect((await browser.open(path)).status, path).toBe(403);
    }
    expect(await browser.me()).toBe(STUDENT);
    expect((await browser.open("/learn/lv/B1/reading.json")).status).toBe(403);
  });
});

describe("when the old site cannot say anything", () => {
  it.each([
    ["does not answer", () => Promise.reject(new Error("timeout"))],
    ["fails", async () => new Response("", { status: 500 })],
    ["is over its limit for the day", async () => new Response("error 1027", { status: 429 })],
    ["has another page at its address", async () => new Response("<html>", { status: 200 })],
    ["sends the request elsewhere", async () => Response.redirect("https://elsewhere.test/", 302)],
    ["speaks of somebody else", async () => Response.json({ ok: true, user: { id: 77 } })],
  ])("and %s, nobody is signed in or out; the next try works", async (_, answer) => {
    const browser = new Browser();
    await browser.signInAtOldSite("01012345678");
    const working = oldSite;
    oldSite = answer;
    expect(await browser.me()).toBe(503);
    expect(browser.hasOwnSession).toBe(false);
    expect(browser.cookies.has("dds")).toBe(true);
    oldSite = working;
    expect(await browser.me()).toBe(STUDENT);
  });

  it.each([404, 530])("because it was removed (%i), people are asked to sign in instead of waiting", async (status) => {
    const browser = await withCookie({ realm: "student", identity: String(STUDENT) });
    oldSite = async () => new Response("nothing here", { status });
    expect(await browser.me()).toBe(401);
  });

  it("does not stop a school behind one address for the old cookies of some", async () => {
    for (let n = 0; n < 40; n++) {
      const over = await withCookie({ realm: "student", identity: String(BLOCKED), issuedAt: START - n });
      expect(await over.me()).toBe(401);
    }
    const pupil = new Browser();
    await pupil.signInAtOldSite("01012345678");
    expect(await pupil.me()).toBe(STUDENT);
  });

  it("lets everybody sign in, and replaces the old cookie by that", async () => {
    oldSite = () => Promise.reject(new Error("gone"));
    const browser = await withCookie({ realm: "student", identity: String(PARENT) });
    const login = Browser.json({ login: "01012345678", password: PASSWORD });
    expect((await browser.open("/api/auth/login", login)).status).toBe(200);
    expect(browser.cookies.has("dds")).toBe(false);
    expect(await browser.me()).toBe(STUDENT);
  });

  it("is not asked without end for made-up cookies, and a genuine one waits without being lost", async () => {
    for (let n = 0; n < 302; n++) {
      const browser = await withCookie({ realm: "student", identity: String(STUDENT), issuedAt: START - n }, "wrong");
      expect(await browser.me()).toBe(n < 300 ? 401 : 503);
    }
    expect(asked).toHaveLength(300);
    const genuine = new Browser();
    await genuine.signInAtOldSite("01012345678");
    expect(await genuine.me()).toBe(503);
    expect(genuine.cookies.has("dds")).toBe(true);
    later(16 * 60_000);
    expect(await genuine.me()).toBe(STUDENT);
  });
});

describe("links from before the move", () => {
  it("still show parents the report, and a made-up one shows nothing", async () => {
    const student = new Browser();
    await student.signInAtOldSite("01012345678");
    const made = (await (await student.old("/api/me/parent", Browser.json({ act: "new" }))).json()) as {
      token?: string;
    };
    const { token } = made;
    expect(token).toBeDefined();
    const parent = new Browser();
    const shown = await parent.open("/api/parent", Browser.json({ token }));
    expect(shown.status).toBe(200);
    expect(await shown.json()).toMatchObject({ ok: true });
    expect((await parent.open("/api/parent", Browser.json({ token: "0".repeat(48) }))).status).toBe(404);
  });
});
