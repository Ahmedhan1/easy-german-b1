import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import legacy from "../../../10_platform/public/_worker.js";
import { pbkdf2 } from "../../src/auth/crypto";
import { AuthGateway } from "../../src/auth/gateway";
import { signLegacyValue } from "../../src/auth/legacy-cookies";
import edge from "../../src/edge/index";
import { ORIGIN, startLocalEnvironment } from "./local-worker";

let local: Awaited<ReturnType<typeof startLocalEnvironment>>;

/** Keeps cookies like a browser: a value replaces the older one, Max-Age=0 removes it. */
class Browser {
  readonly cookies = new Map<string, string>();

  async open(path: string, init: RequestInit = {}): Promise<Response> {
    const headers = new Headers(init.headers as Record<string, string>);
    headers.set("Cookie", [...this.cookies].map(([k, v]) => `${k}=${v}`).join("; "));
    const request = new Request(ORIGIN + path, { ...init, headers });
    const response = await edge.fetch(request as never, local.env as never, local.ctx as never);
    for (const line of response.headers.getSetCookie()) {
      const [pair = "", ...attributes] = line.split(";");
      const at = pair.indexOf("=");
      if (attributes.some((a) => /max-age=0/i.test(a.trim()))) this.cookies.delete(pair.slice(0, at));
      else this.cookies.set(pair.slice(0, at), pair.slice(at + 1));
    }
    return response as unknown as Response;
  }

  post(path: string, body: object = {}) {
    return this.open(path, {
      method: "POST",
      body: JSON.stringify(body),
      headers: { "Content-Type": "application/json" },
    });
  }

  async me() {
    const body = (await (await this.open("/api/me")).json()) as { ok: boolean; user?: { id: number; email: string } };
    return body.ok ? body.user : undefined;
  }

  /** Leaves only the new session cookie: the sign-in must hold without the old cookie and without the cache. */
  onlyNewSession() {
    for (const name of [...this.cookies.keys()]) if (!name.endsWith(".session_token")) this.cookies.delete(name);
    return this;
  }
}

const legacyHash = async (password: string) => `salt-1:${await pbkdf2(password, "salt-1", 20_000)}`;
const sql = (query: string, ...values: unknown[]) => local.env.DB.prepare(query).bind(...values);
const createdAt = "2026-12-01T10:00:00.000Z";

beforeAll(async () => {
  local = await startLocalEnvironment();
  // the test key of the anti-bot check needs the network; the check itself belongs to the existing Worker
  const env = local.env as unknown as { TURNSTILE_SECRET: string };
  env.TURNSTILE_SECRET = "";
  const password = await legacyHash("old-password");
  await local.env.DB.batch([
    sql(
      "INSERT INTO users (id, created, name, phone, email, pass) VALUES (1, ?, 'Sara', '01012345678', 'sara@example.com', ?)",
      createdAt,
      password,
    ),
    sql(
      "INSERT INTO users (id, created, name, phone, google_sub, email, email_verified) VALUES (2, ?, 'Omar', NULL, 'g-2', 'omar@example.com', 1)",
      createdAt,
    ),
    sql("INSERT INTO users (id, created, name, pass) VALUES (3, ?, 'Kind', ?)", createdAt, password),
    sql("INSERT INTO family_accounts (user_id, kind, login, created) VALUES (3, 'child', 'kind.01', ?)", createdAt),
    sql(
      "INSERT INTO users (id, created, role, name, email, pass, status) VALUES (4, ?, 'trainer', 'Trainer', 'trainer@example.com', ?, 'active')",
      createdAt,
      password,
    ),
  ]);
  await local.migrate();
});
afterAll(() => local.stop());
beforeEach(() => sql("DELETE FROM hits").run());

describe("migration of existing accounts", () => {
  it("gives every account an identity, keeps its role and password, and can run twice", async () => {
    await local.backfill();
    const { results } = await sql("SELECT id, email, role FROM auth_user ORDER BY id").all();
    expect(results).toEqual([
      { id: "1", email: "sara@example.com", role: "student" },
      { id: "2", email: "omar@example.com", role: "student" },
      { id: "3", email: "user-3@accounts.invalid", role: "student" },
      { id: "4", email: "trainer@example.com", role: "trainer" },
    ]);
    const accounts = await sql("SELECT provider_id p, account_id a FROM auth_account ORDER BY a").all();
    expect(accounts.results).toHaveLength(4);
  });

  it.each(["sara@example.com", " SARA@example.com", "01012345678", "+201012345678", "٠١٠١٢٣٤٥٦٧٨"])(
    "signs in with the old password and the login «%s»",
    async (login) => {
      const browser = new Browser();
      const response = await browser.post("/api/auth/login", { login, password: "old-password", lang: "en" });
      expect(await response.json()).toEqual({ ok: true });
      expect((await browser.onlyNewSession().me())?.id).toBe(1);
    },
  );

  it("signs a child in with its user name", async () => {
    const response = await new Browser().post("/api/auth/login", { login: "Kind.01", password: "old-password" });
    expect(await response.json()).toEqual({ ok: true, family: "child" });
  });

  it("strengthens the stored password at the first sign-in and leaves the original for a rollback", async () => {
    const row = await sql(
      "SELECT a.password, a.source_password = u.pass AS same FROM auth_account a JOIN users u ON u.id = a.user_id WHERE a.id = 'credential-1'",
    ).first<{ password: string; same: number }>();
    expect(row?.password).toMatch(/^pbkdf2-sha256\$30000\$/);
    expect(row?.same).toBe(1);
    expect((await sql("SELECT pass FROM users WHERE id = 1").first<{ pass: string }>())?.pass).toMatch(/^salt-1:/);
  });

  it("follows a password that the existing Worker changed", async () => {
    await sql("UPDATE users SET pass = ? WHERE id = 3", await legacyHash("new-by-parent")).run();
    expect((await new Browser().post("/api/auth/login", { login: "kind.01", password: "old-password" })).status).toBe(
      403,
    );
    expect((await new Browser().post("/api/auth/login", { login: "kind.01", password: "new-by-parent" })).status).toBe(
      200,
    );
  });
});

describe("sign-in rules", () => {
  it("answers a wrong password in the language of the page", async () => {
    const response = await new Browser().post("/api/auth/login", {
      login: "sara@example.com",
      password: "no",
      lang: "de",
    });
    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({ ok: false, error: "Falsche Zugangsdaten – bitte erneut." });
  });

  it("does not let team accounts in as students, or accounts without a password", async () => {
    for (const login of ["trainer@example.com", "omar@example.com"]) {
      expect((await new Browser().post("/api/auth/login", { login, password: "old-password" })).status).toBe(403);
    }
  });

  it("stops after 40 wrong tries from one address", async () => {
    await sql(
      "INSERT INTO hits (k, n, exp) VALUES (?, 40, 9999999999)",
      `lgf:0:${Math.floor(Date.now() / 900e3)}`,
    ).run();
    const response = await new Browser().post("/api/auth/login", {
      login: "sara@example.com",
      password: "old-password",
    });
    expect(response.status).toBe(429);
  });

  it("rejects input that is not a sign-in form", async () => {
    const response = await new Browser().open("/api/auth/login", { method: "POST", body: "not json" });
    expect(response.status).toBe(400);
  });
});

describe("sessions", () => {
  const signIn = async () => {
    const browser = new Browser();
    await browser.post("/api/auth/login", { login: "sara@example.com", password: "old-password" });
    return browser;
  };

  it("refuses a changed session token and the internal address of Better Auth", async () => {
    const browser = (await signIn()).onlyNewSession();
    const [name = "", value = ""] = [...browser.cookies][0] ?? [];
    browser.cookies.set(name, `x${value}`);
    expect(await browser.me()).toBeUndefined();
    expect((await browser.open("/internal/auth/get-session")).status).toBe(404);
  });

  it("trusts the remembered session only when it is unchanged and belongs to the same sign-in", async () => {
    const DATA = "__Secure-dabei-student.session_data";
    const sara = await signIn();
    const child = new Browser();
    await child.post("/api/auth/login", { login: "kind.01", password: "new-by-parent" });
    for (const browser of [sara, child]) browser.cookies.delete("dds");
    const own = sara.cookies.get(DATA) ?? "";
    expect((await child.me())?.id).toBe(3);
    expect([own, child.cookies.get(DATA)]).toEqual([expect.stringMatching(/.{50}/), expect.stringMatching(/.{50}/)]);

    sara.cookies.set(DATA, child.cookies.get(DATA) ?? "");
    expect((await sara.me())?.id).toBe(1);
    sara.cookies.set(DATA, `${own.slice(0, 20)}${own[20] === "A" ? "B" : "A"}${own.slice(21)}`);
    expect((await sara.me())?.id).toBe(1);

    sara.cookies.set(DATA, own);
    await sql("DELETE FROM auth_session WHERE user_id = '1'").run();
    expect((await sara.me())?.id).toBe(1);
    sara.cookies.delete(DATA);
    expect(await sara.me()).toBeUndefined();
  });

  it("answers damaged cookies like missing ones", async () => {
    const browser = new Browser();
    for (const name of ["session_token", "session_data"])
      browser.cookies.set(`__Secure-dabei-student.${name}`, "%zz.%");
    expect((await browser.open("/api/me")).status).toBe(401);
  });

  it("ends with sign-out, also on the server", async () => {
    const browser = await signIn();
    const copy = new Browser();
    for (const [k, v] of browser.cookies) if (k.endsWith(".session_token")) copy.cookies.set(k, v);
    await browser.post("/api/auth/logout");
    expect(browser.cookies.size).toBe(0);
    expect(await copy.me()).toBeUndefined();
  });

  it("ends everywhere with «sign out on all devices»", async () => {
    const [phone, laptop] = [await signIn(), await signIn()];
    expect((await phone.post("/api/auth/logout-all")).status).toBe(200);
    expect(await laptop.me()).toBeUndefined();
    const open = await sql("SELECT COUNT(*) n FROM auth_session WHERE user_id = '1'").first<{ n: number }>();
    expect(open?.n).toBe(0);
    await sql("UPDATE users SET signed_out = NULL WHERE id = 1").run();
  });

  it("clears away expired sessions with the next sign-in", async () => {
    await signIn();
    await sql("UPDATE auth_session SET expires_at = 1").run();
    await signIn();
    expect((await sql("SELECT COUNT(*) n FROM auth_session").first<{ n: number }>())?.n).toBe(1);
  });

  it("ends when the password changes after the sign-in", async () => {
    const browser = await signIn();
    await sql("UPDATE users SET pw_changed = ? WHERE id = 1", new Date(Date.now() + 1000).toISOString()).run();
    expect(await browser.me()).toBeUndefined();
    await sql("UPDATE users SET pw_changed = NULL WHERE id = 1").run();
  });

  it("turns a session from before the migration into a new one with the first account request, once", async () => {
    const browser = await signIn();
    for (const name of [...browser.cookies.keys()]) if (name !== "dds") browser.cookies.delete(name);
    const before = await sql("SELECT COUNT(*) n FROM auth_session").first<{ n: number }>();
    expect((await browser.open("/api/me/day")).status).not.toBe(401);
    const untouched = await sql("SELECT COUNT(*) n FROM auth_session").first<{ n: number }>();
    expect(untouched?.n).toBe(before?.n);
    expect((await browser.me())?.id).toBe(1);
    expect((await browser.me())?.id).toBe(1);
    const after = await sql("SELECT COUNT(*) n FROM auth_session").first<{ n: number }>();
    expect((after?.n ?? 0) - (before?.n ?? 0)).toBe(1);
    expect((await browser.onlyNewSession().me())?.id).toBe(1);
  });

  it("turns an old staff session into a new one with the first request of the team pages", async () => {
    const browser = new Browser();
    await browser.post("/api/admin/login", { email: "trainer@example.com", password: "old-password" });
    for (const name of [...browser.cookies.keys()]) if (name !== "dda") browser.cookies.delete(name);
    expect((await browser.open("/api/admin/whoami")).status).toBe(200);
    expect((await browser.onlyNewSession().open("/api/admin/whoami")).status).toBe(200);
  });

  it("does not turn a forged or expired old cookie into a session", async () => {
    const past = { realm: "student", identity: "1", issuedAt: new Date(Date.now() - 181 * 86_400_000) } as const;
    const valid = await signLegacyValue(local.env.SECRET, { ...past, issuedAt: new Date() });
    const otherUser = valid.replace(/\.1\./, ".2.");
    const badSignature = `${valid.slice(0, -4)}AAAA`;
    for (const value of [otherUser, badSignature, await signLegacyValue(local.env.SECRET, past)]) {
      const browser = new Browser();
      browser.cookies.set("dds", value);
      await browser.open("/api/me");
      expect([...browser.cookies.keys()], value).toEqual(["dds"]);
    }
  });

  it("opens a new session for sign-ins the existing Worker handles (registration, trainer)", async () => {
    const student = new Browser();
    const form = { first_name: "Neu", last_name: "Hier", phone: "01099999999", password: "a-new-password", lang: "en" };
    expect((await student.post("/api/auth/register", form)).status).toBe(200);
    expect(await student.onlyNewSession().me()).toMatchObject({ phone: "01099999999" });

    const trainer = new Browser();
    expect(
      (await trainer.post("/api/admin/login", { email: "trainer@example.com", password: "old-password" })).status,
    ).toBe(200);
    expect((await trainer.onlyNewSession().open("/api/admin/session")).status).not.toBe(401);
  });

  it("does not accept a student session as a staff session", async () => {
    const browser = (await signIn()).onlyNewSession();
    const token = [...browser.cookies.values()][0] ?? "";
    browser.cookies.clear();
    browser.cookies.set("__Secure-dabei-staff.session_token", token);
    const request = new Request(ORIGIN, { headers: { Cookie: `__Secure-dabei-staff.session_token=${token}` } });
    const { request: translated } = await new AuthGateway(local.env, ORIGIN).incoming(request as never, false);
    expect(translated.headers.get("Cookie")).not.toContain("dda=");
    expect((await browser.open("/api/admin/overview")).status).toBe(401);
  });
});

describe("the way back to the existing site", () => {
  /** Asks the existing Worker alone, as after the domain has been moved back. */
  const askOld = async (path: string, browser: Browser, body?: object) => {
    const Cookie = [...browser.cookies].map(([name, value]) => `${name}=${value}`).join("; ");
    const headers = { Cookie, Origin: ORIGIN, "Content-Type": "application/json" };
    const request = new Request(ORIGIN + path, {
      method: body ? "POST" : "GET",
      headers,
      ...(body && { body: JSON.stringify(body) }),
    });
    return (await legacy.fetch(request as never, local.env as never, local.ctx as never)) as unknown as Response;
  };

  it("whoever signed in on the new site is signed in there as well", async () => {
    const browser = new Browser();
    await browser.post("/api/auth/login", { login: "sara@example.com", password: "old-password" });
    expect(await (await askOld("/api/me", browser)).json()).toMatchObject({ ok: true, user: { id: 1 } });
  });

  it("the same password opens the account there, although the new site has strengthened it", async () => {
    const answer = await askOld("/api/auth/login", new Browser(), {
      login: "sara@example.com",
      password: "old-password",
    });
    expect(answer.status).toBe(200);
  });
});

describe("media", () => {
  it("serves voices from R2 whole, in ranges and as unchanged", async () => {
    await local.env.MEDIA.put("voice/k1.mp3", "0123456789", { httpMetadata: { contentType: "audio/mpeg" } });
    const browser = new Browser();
    const whole = await browser.open("/voice/k1.mp3");
    expect([whole.status, whole.headers.get("Content-Type"), await whole.text()]).toEqual([
      200,
      "audio/mpeg",
      "0123456789",
    ]);
    const part = await browser.open("/voice/k1.mp3", { headers: { Range: "bytes=2-4" } });
    expect([part.status, part.headers.get("Content-Range"), await part.text()]).toEqual([206, "bytes 2-4/10", "234"]);
    const same = await browser.open("/voice/k1.mp3", { headers: { "If-None-Match": whole.headers.get("ETag") ?? "" } });
    expect(same.status).toBe(304);
    expect((await browser.open("/voice/none.mp3")).status).toBe(404);
  });

  it("keeps a paid PDF closed to visitors", async () => {
    await local.env.MEDIA.put("learn/lv/paid/kids-a1.pdf", "pdf");
    expect((await new Browser().open("/learn/lv/paid/kids-a1.pdf")).status).toBe(403);
  });
});
