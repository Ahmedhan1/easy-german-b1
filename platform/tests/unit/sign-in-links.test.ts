import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { pbkdf2 } from "../../src/auth/crypto";
import { cleanLogin, oneSpelling } from "../../src/auth/phone";
import edge from "../../src/edge/index";
import { ORIGIN, startMemoryEnvironment } from "./local-worker";

/** Ways into an account without its password, and what must not be a way. */
const PASSWORD = "old-password";
const DAY = 86_400_000;
const SARA = 1;
const CHILD = 2;
const PARENT = 3;
const OWN_TRAINER = 5;
const OTHER_TRAINER = 6;
const BLOCKED = 7;
const PREVIEW = 8;

type Json = Record<string, unknown>;
let shared: ReturnType<typeof startMemoryEnvironment>;
let extra: Json;
const waiting: Promise<unknown>[] = [];
const ctx = { waitUntil: (work: Promise<unknown>) => void waiting.push(work), passThroughOnException: () => undefined };
const settled = () => Promise.all(waiting.splice(0));
const run = (query: string, ...values: unknown[]) =>
  shared.env.DB.prepare(query)
    .bind(...values)
    .run();
const rows = async <T = Json>(query: string, ...values: unknown[]) =>
  (
    await shared.env.DB.prepare(query)
      .bind(...values)
      .all<T>()
  ).results;

class Browser {
  readonly cookies = new Map<string, string>();
  /** The last Set-Cookie lines. */
  lines: string[] = [];
  constructor(readonly address = "203.0.113.7") {}
  async send(path: string, body?: unknown, more: Record<string, string> = {}): Promise<Response> {
    const headers = new Headers({ "CF-Connecting-IP": this.address, ...more });
    headers.set("Cookie", [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; "));
    if (body !== undefined) headers.set("Content-Type", "application/json");
    const init = { headers, ...(body !== undefined && { method: "POST", body: JSON.stringify(body) }) };
    const env = { ...shared.env, ADMIN_PASSWORD: PASSWORD, LEGACY_COOKIES: "drop", ...extra };
    const response = (await edge.fetch(new Request(ORIGIN + path, init) as never, env as never, ctx as never)) as never;
    this.lines = (response as Response).headers.getSetCookie();
    for (const line of this.lines) {
      const [pair = "", ...attributes] = line.split(";");
      const at = pair.indexOf("=");
      if (attributes.some((one) => /max-age=0/i.test(one.trim()))) this.cookies.delete(pair.slice(0, at));
      else this.cookies.set(pair.slice(0, at), pair.slice(at + 1));
    }
    return response;
  }
  async json(path: string, body?: unknown) {
    const response = await this.send(path, body);
    const answer: Json & { status: number } = { ...((await response.json()) as Json), status: response.status };
    return answer;
  }
  me = async () => ((await this.json("/api/me")).user as { id: number } | undefined)?.id;
  signIn = (login: string, password = PASSWORD) => this.json("/api/auth/login", { login, password, lang: "en" });
}
const staff = async (email?: string) => {
  const browser = new Browser();
  const answer = await browser.json("/api/admin/login", { password: PASSWORD, email });
  expect(answer.ok).toBe(true);
  return browser;
};
const secretOf = (link: Json) => /#t=([0-9a-f]{64})$/.exec(String(link.url))?.[1] ?? "";
const linkFor = async (user: number) => secretOf(await (await staff()).json("/api/admin/sign-in-links", { user }));

beforeEach(async () => {
  vi.useFakeTimers({ toFake: ["Date"], now: Date.parse("2027-01-10T10:00:00Z") });
  shared = startMemoryEnvironment();
  extra = {};
  const pass = `salt-1:${await pbkdf2(PASSWORD, "salt-1", 20_000)}`;
  const add = (id: number, role: string, phone: string | null, email: string | null, more: Json = {}) =>
    run(
      "INSERT INTO users (id, created, name, role, phone, email, pass, status, trainer_id, lang) VALUES (?, '2026-10-01', ?, ?, ?, ?, ?, ?, ?, 'en')",
      ...[id, `Person ${id}`, role, phone, email, pass, more.status ?? "active", more.trainer ?? null],
    );
  await add(SARA, "student", "01012345678", null, { trainer: OWN_TRAINER });
  await add(CHILD, "student", null, null, { trainer: OWN_TRAINER });
  await add(PARENT, "student", "01112345678", "mona@example.com");
  await add(OWN_TRAINER, "trainer", null, "own@example.com");
  await add(OTHER_TRAINER, "trainer", null, "other@example.com");
  await add(BLOCKED, "student", "01212345678", null, { status: "blocked" });
  await add(PREVIEW, "preview", null, "preview@example.com");
  await run(
    "INSERT INTO family_accounts (user_id, kind, login, made_by, created) VALUES (?, 'child', 'kind.01', ?, ''), (?, 'parent', NULL, NULL, '')",
    ...[CHILD, PARENT, PARENT],
  );
});
afterEach(async () => {
  await settled();
  vi.useRealTimers();
});

describe("a link of the team", () => {
  it("opens the account once, leaves the password as it is, and the student hears of it", async () => {
    const team = await staff("own@example.com");
    const link = await team.json("/api/admin/sign-in-links", { user: SARA });
    expect(link).toMatchObject({ ok: true, phone: "01012345678", name: "Person 1", lang: "en" });
    expect(String(link.url)).toMatch(/^https:\/\/[^?#]+\/account\/reset\/\?lang=en#t=/);

    const t = secretOf(link);
    const browser = new Browser();
    expect(await browser.json("/api/auth/enter", { t })).toMatchObject({ status: 200, ok: true });
    expect(await browser.me()).toBe(SARA);
    expect(await new Browser().json("/api/auth/enter", { t })).toMatchObject({ status: 400, code: "expired" });
    expect(await new Browser().json("/api/auth/reset", { t, password: "a-new-password" })).toMatchObject({
      code: "expired",
    });
    expect((await new Browser().signIn("01012345678")).ok).toBe(true);
    expect(await rows("SELECT k FROM notices WHERE user_id = ?", SARA)).toEqual([{ k: "link" }]);
    expect(await rows("SELECT action, target, actor FROM audit WHERE action = 'sign_in_link'")).toHaveLength(1);
    // the database does not know the secret
    expect(JSON.stringify(await rows("SELECT * FROM email_tokens"))).not.toContain(t);
  });

  it("can set a new password instead, which ends every session from before", async () => {
    const before = new Browser();
    await before.signIn("01012345678");
    const t = await linkFor(SARA);
    vi.setSystemTime(Date.now() + 1000);
    const browser = new Browser();
    expect((await browser.json("/api/auth/reset", { t, password: "a-new-password" })).ok).toBe(true);
    expect(await browser.me()).toBe(SARA);
    vi.setSystemTime(Date.now() + 1000);
    expect(await before.me()).toBeUndefined();
    expect((await new Browser().signIn("01012345678")).status).toBe(403);
  });

  it("works for a child, and goes to the phone of the parent", async () => {
    const link = await (await staff()).json("/api/admin/sign-in-links", { user: CHILD });
    expect(link.phone).toBe("01112345678");
    const browser = new Browser();
    expect(await browser.json("/api/auth/enter", { t: secretOf(link) })).toMatchObject({ ok: true, family: "child" });
    expect(await browser.me()).toBe(CHILD);
  });

  it("is over after a day, with a newer one, and when it is only looked at it stays", async () => {
    const first = await linkFor(SARA);
    const second = await linkFor(SARA);
    expect((await new Browser().json("/api/auth/enter", { t: first })).code).toBe("expired");
    await new Browser().send(`/account/reset/?t=${second}`);
    vi.setSystemTime(Date.now() + DAY - 60_000);
    expect((await new Browser().json("/api/auth/enter", { t: second })).ok).toBe(true);
    const third = await linkFor(SARA);
    vi.setSystemTime(Date.now() + DAY + 1000);
    expect((await new Browser().json("/api/auth/enter", { t: third })).code).toBe("expired");
  });

  it("signs in only one of two who use it at the same moment", async () => {
    const t = await linkFor(SARA);
    const answers = await Promise.all([1, 2, 3].map(() => new Browser().json("/api/auth/enter", { t })));
    expect(answers.filter(({ ok }) => ok)).toHaveLength(1);
  });

  it("is made only for own students, never for the team, the preview or a closed account", async () => {
    const own = await staff("own@example.com");
    const other = await staff("other@example.com");
    const admin = await staff();
    const ask = async (browser: Browser, user: unknown) =>
      (await browser.json("/api/admin/sign-in-links", { user })).status;
    expect(await ask(own, SARA)).toBe(200);
    expect(await ask(other, SARA)).toBe(403);
    expect(await ask(own, PARENT)).toBe(403);
    for (const user of [OWN_TRAINER, OTHER_TRAINER, PREVIEW, 999, "x"]) expect(await ask(admin, user)).toBe(403);
    expect(await ask(admin, BLOCKED)).toBe(409);
    const student = new Browser();
    await student.signIn("01012345678");
    expect(await ask(student, SARA)).toBe(401);
    expect(await ask(new Browser(), SARA)).toBe(401);
    // somebody who became a member of the team, or was blocked, after the link was made
    for (const change of ["role = 'trainer'", "status = 'blocked'"]) {
      const t = await linkFor(SARA);
      await run(`UPDATE users SET ${change} WHERE id = ?`, SARA);
      const browser = new Browser();
      await browser.json("/api/auth/enter", { t });
      expect(await browser.me()).toBeUndefined();
      expect((await browser.send("/api/admin/whoami")).status).toBe(401);
      await run("UPDATE users SET role = 'student', status = 'active' WHERE id = ?", SARA);
    }
  });

  it("is made six times a day for one student at most", async () => {
    const admin = await staff();
    const made = [];
    for (let n = 0; n < 7; n++) made.push((await admin.json("/api/admin/sign-in-links", { user: SARA })).status);
    expect(made).toEqual([200, 200, 200, 200, 200, 200, 429]);
  });
});

describe("«I forgot my password»", () => {
  const asks = async (browser: Browser) => (await browser.json("/api/admin/sign-in-links")).asks as { id: number }[];
  const forgot = async (login: string, browser = new Browser()) => {
    const answer = await browser.json("/api/auth/forgot", { login, lang: "en" });
    await settled();
    return answer;
  };

  it("tells the team when no mail can be sent, and answers the same for everybody", async () => {
    for (const login of ["+20 10 1234 5678", "kind.01", "mona@example.com", "nobody@example.com", "01212345678", ""]) {
      expect(await forgot(login), login).toEqual({ status: 200, ok: true, mail: false });
    }
    const admin = await staff();
    expect((await asks(admin)).map(({ id }) => id).sort()).toEqual([SARA, CHILD, PARENT]);
    expect((await asks(await staff("own@example.com"))).map(({ id }) => id).sort()).toEqual([SARA, CHILD]);
    expect(await asks(await staff("other@example.com"))).toEqual([]);

    await forgot("01012345678");
    expect(await asks(admin)).toHaveLength(3);
    await admin.json("/api/admin/sign-in-links", { user: SARA });
    await admin.json("/api/admin/sign-in-links", { user: CHILD, done: 1 });
    expect((await asks(admin)).map(({ id }) => id)).toEqual([PARENT]);
  });

  it("sends a mail where the account has an address, and asks the team for the others", async () => {
    extra = { MAIL_MOCK: "1" };
    expect(await forgot("01112345678")).toEqual({ status: 200, ok: true, mail: true });
    expect(await forgot("01012345678")).toEqual({ status: 200, ok: true, mail: true });
    expect(await rows("SELECT to_addr FROM mail_log")).toEqual([{ to_addr: "mona@example.com" }]);
    expect((await asks(await staff())).map(({ id }) => id)).toEqual([SARA]);
    const [mail] = await rows<{ body: string }>("SELECT body FROM mail_log");
    const t = /t=([a-f0-9]{64})/.exec(mail?.body ?? "")?.[1];
    vi.setSystemTime(Date.now() + 3_601_000);
    expect((await new Browser().json("/api/auth/enter", { t })).code).toBe("expired");
  });

  it("is answered ten times an hour for one address", async () => {
    for (let n = 0; n < 10; n++) expect((await forgot("nobody@example.com")).status).toBe(200);
    expect((await forgot("nobody@example.com")).status).toBe(429);
    expect((await forgot("nobody@example.com", new Browser("198.51.100.1"))).status).toBe(200);
  });
});

describe("signing in with what people really type", () => {
  it.each([
    ["010 1234 5678", SARA],
    ["٠١٠١٢٣٤٥٦٧٨", SARA],
    ["+20 (0)10-1234-5678", SARA],
    ["0020 1012345678", SARA],
    ["1012345678", SARA],
    ["\u202a+201012345678\u202c", SARA],
    [" Mona@Example.com ", PARENT],
    ["mona@example.com.", PARENT],
    ["Kind.01 ", CHILD],
  ])("«%s»", async (login, id) => {
    const browser = new Browser();
    expect((await browser.signIn(login)).ok).toBe(true);
    expect(await browser.me()).toBe(id);
  });

  it("takes a number from abroad with and without the code of its country", async () => {
    await run("UPDATE users SET phone = '0551234567' WHERE id = ?", SARA);
    expect((await new Browser().signIn("+966 55 123 4567")).ok).toBe(true);
    await run("UPDATE users SET phone = '+4915112345678' WHERE id = ?", SARA);
    expect((await new Browser().signIn("0151 12345678")).ok).toBe(true);
  });

  it("takes a password with Arabic digits or a space around it, and nothing that is only similar", async () => {
    const pass = `salt-1:${await pbkdf2("Sara-2027", "salt-1", 20_000)}`;
    await run("UPDATE users SET pass = ? WHERE id = ?", pass, SARA);
    for (const password of ["Sara-٢٠٢٧", " Sara-2027 "]) {
      expect((await new Browser().signIn("01012345678", password)).ok, password).toBe(true);
    }
    for (const password of ["sara-2027", "Sara-202", "Sara 2027", ""]) {
      expect((await new Browser().signIn("01012345678", password)).status, password).toBe(403);
    }
  });

  it("counts every spelling of a login as the same", () => {
    const one = (login: string) => oneSpelling(cleanLogin(login));
    expect(new Set(["01012345678", "+201012345678", "0020 101 234 5678", "٠١٠١٢٣٤٥٦٧٨"].map(one)).size).toBe(1);
    expect(one("Kind.01")).toBe("kind.01");
  });
});

describe("what protects the sign-in", () => {
  it("gives the same answer with and without an account", async () => {
    const wrong = await new Browser().signIn("01012345678", "not-the-password");
    for (const login of ["01099999999", "nobody@example.com", "own@example.com", "no.child"]) {
      expect(await new Browser().signIn(login, "not-the-password")).toEqual(wrong);
    }
  });

  it("stops guessing from one address, and from many, without telling whether there is an account", async () => {
    const one = new Browser();
    const tries = async (login: string, browser: () => Browser) => {
      let n = 0;
      while ((await browser().signIn(login, "wrong")).status === 403 && n < 300) n++;
      return n;
    };
    expect(await tries("01012345678", () => one)).toBe(40);
    // one address is shut out, the student is not
    expect((await new Browser("198.51.100.1").signIn("01012345678")).ok).toBe(true);
    let address = 0;
    const many = () => new Browser(`198.51.100.${++address}`);
    const known = await tries("01112345678", many);
    expect(known).toBe(200);
    expect(await tries("01099999999", many)).toBe(known);
  });

  it("never takes over a session that was there before the sign-in", async () => {
    const thief = new Browser();
    await thief.signIn("01112345678");
    const victim = new Browser();
    for (const [name, value] of thief.cookies) victim.cookies.set(name, value);
    await victim.signIn("01012345678");
    expect(await thief.me()).toBe(PARENT);
    expect(await victim.me()).toBe(SARA);
    const token = [...victim.cookies.keys()].find((name) => name.endsWith(".session_token")) ?? "";
    expect(victim.cookies.get(token)).not.toBe(thief.cookies.get(token));
  });

  it("keeps its cookies from scripts, from open connections and from other sites", async () => {
    const student = new Browser();
    await student.signIn("01012345678");
    const team = await staff();
    const lines = [...student.lines, ...team.lines].filter((line) => line.includes("session_token"));
    expect(lines).toHaveLength(2);
    for (const line of lines) {
      expect(line).toMatch(/^__Secure-/);
      for (const flag of ["HttpOnly", "Secure", "Path=/"]) expect(line).toContain(flag);
      expect(line).not.toContain("Domain=");
    }
    expect(lines[0]).toMatch(/SameSite=Lax/i);
    expect(lines[1]).toMatch(/SameSite=Strict/i);
  });

  it("refuses what a page of somebody else sends", async () => {
    const browser = new Browser();
    const body = { login: "01012345678", password: PASSWORD };
    const foreign: Record<string, string>[] = [
      { "Sec-Fetch-Site": "cross-site" },
      { Origin: "https://evil.example" },
      { Origin: "https://staging.test.evil.example" },
      { Origin: "null" },
    ];
    for (const headers of foreign) {
      expect((await browser.send("/api/auth/login", body, headers)).status, JSON.stringify(headers)).toBe(403);
      expect(browser.cookies.size).toBe(0);
    }
    const own: Record<string, string>[] = [{ "Sec-Fetch-Site": "same-origin", Origin: ORIGIN }, { Origin: ORIGIN }, {}];
    for (const headers of own) {
      expect((await browser.send("/api/auth/login", body, headers)).status).toBe(200);
    }
  });

  it("gives the team nothing with the session of a student, and a student nothing that is not paid", async () => {
    const student = new Browser();
    await student.signIn("01112345678");
    for (const path of ["/api/admin/students", "/api/admin/settings", "/api/admin/sign-in-links"]) {
      expect((await student.send(path)).status, path).toBe(401);
    }
    const trainer = await staff("own@example.com");
    for (const browser of [new Browser(), student]) {
      for (const path of ["/learn/lv/A1/reading.json", "/learn/lv/C1/exams.json", "/learn/lv/paid/hire.json"]) {
        expect((await browser.send(path)).status, path).toBe(403);
      }
    }
    expect((await trainer.send("/api/admin/settings")).status).toBe(403);
  });
});

describe("a remembered sign-in", () => {
  it("lasts as long as somebody comes back, and half a year after the last visit", async () => {
    const browser = new Browser();
    await browser.signIn("01012345678");
    for (let months = 0; months < 12; months++) {
      vi.setSystemTime(Date.now() + 45 * DAY);
      expect(await browser.me(), `${months}`).toBe(SARA);
    }
    vi.setSystemTime(Date.now() + 181 * DAY);
    expect(await browser.me()).toBeUndefined();
  });

  it("of the team ends after seven days", async () => {
    const team = await staff();
    vi.setSystemTime(Date.now() + 6 * DAY);
    expect((await team.send("/api/admin/whoami")).status).toBe(200);
    vi.setSystemTime(Date.now() + 1.1 * DAY);
    expect((await team.send("/api/admin/whoami")).status).toBe(401);
  });

  it("ends everywhere when the student wants that, also where it was renewed", async () => {
    const [phone, computer] = [new Browser(), new Browser()];
    await phone.signIn("01012345678");
    await computer.signIn("01012345678");
    vi.setSystemTime(Date.now() + 45 * DAY);
    await phone.me();
    await computer.json("/api/auth/logout-all", {});
    vi.setSystemTime(Date.now() + 1000);
    expect(await phone.me()).toBeUndefined();
  });
});
