import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { hashForAccount } from "../../src/auth/password";
import {
  BLOCKED,
  type Call,
  CHILD,
  change,
  compareData,
  compareWorkers,
  current,
  type Json,
  NEWCOMER,
  neutral,
  onBoth,
  PAYING,
  PREVIEW,
  TRAINER,
} from "./two-workers";

/** Registration, sign-in, Google, the links of the mails and signing out, beside the existing Worker. */
compareWorkers({
  tables: ["email_tokens", "mail_log", "family_accounts"],
  beforeEachTest: async () => {
    await change("DELETE FROM users WHERE id > 8");
    await change("UPDATE sqlite_sequence SET seq = 8 WHERE name = 'users'");
    await change("UPDATE users SET pass = ?, signed_out = NULL, pw_changed = NULL, google_sub = NULL", password);
    await change("UPDATE users SET phone = '01012345678', email_verified = 0 WHERE id = ?", PAYING);
    await change(
      "INSERT INTO family_accounts (user_id, kind, login, created) VALUES (?, 'child', 'ali.k', 'x')",
      CHILD,
    );
    await onBoth(async (side) => {
      side.bindings = { MAIL_MOCK: "1", GOOGLE_CLIENT_ID: "us", GOOGLE_MOCK: "1", PUBLIC_ORIGIN: SITE };
    });
  },
});
const SITE = "https://dabeideutsch.com";
const PASSWORD = "right-password";
const password = await hashForAccount(PASSWORD);
beforeEach(() => vi.spyOn(Math, "random").mockReturnValue(0.99));
afterEach(() => vi.unstubAllGlobals());

const accounts = "SELECT * FROM users ORDER BY id";
/** Passwords have a salt of their own, so only whether there is a new one can be compared. */
const shown = ({ pass, last_seen: _, ...account }: Json): Json => ({
  ...account,
  pass: pass === password ? "old" : !!pass,
});

/** Who a cookie signs in, on both sides, and the answer with it; what both stored is compared as well. */
/** What only the new site says: which field has an account already, and whether a mail is on its way. */
const withoutNews = ({ code, by: _, mail: __, ...body }: Json) => (code && code !== "taken" ? { ...body, code } : body);
async function enter(path: string, call: Call = {}) {
  const [old, now] = await onBoth(async (side) => {
    const answer = await side.send(path, call);
    await side.settled();
    const own = answer.headers.getSetCookie().filter((cookie) => cookie.startsWith("dds="));
    const { results } = await side.sql(accounts).all<Json>();
    return {
      status: answer.status,
      location: answer.headers.get("Location"),
      body: await answer.text().then((text) => (text.startsWith("{") ? withoutNews(JSON.parse(text)) : "")),
      cookie: own.map((cookie) => cookie.replace(/dds=\d+\.(\d+)\.[^;]+/, "dds=$1")),
      accounts: results.map(shown),
    };
  });
  expect(neutral(now), `${path} ${JSON.stringify(call.body ?? "")}`).toEqual(neutral(old));
  await compareData();
  return now as NonNullable<typeof now>;
}
const post = (path: string, body: unknown, call: Call = {}) => enter(`/api/auth/${path}`, { ...call, body });

const FORM = { first_name: "Nour", last_name: "Adel", phone: "٠١٠٩٨٧٦٥٤٣٢", password: "a-long-password", lang: "en" };

describe("registration", () => {
  it("makes the account from the whole form or the short one", async () => {
    const more = { email: " Nour@Example.com ", birth_date: "2001-02-03", birth_place: "Kairo", country: "EG" };
    expect((await post("register", { ...FORM, ...more, city: "Gizeh" })).cookie).toHaveLength(1);
    await post("register", { name: "Hoda Sami Ali", phone: "+4915112345678", password: "12345678", lang: "de" });
    await post("register", { name: "Hoda", phone: "0151 9999 999", password: "12345678", birth_date: "gestern" });
  });

  it("takes a parent into the family area", async () => {
    expect((await post("register", { ...FORM, kind: "parent" })).body).toEqual({ ok: true, family: "parent" });
  });

  it("refuses what is missing or wrong, and a number or address that has an account", async () => {
    for (const wrong of [
      { first_name: "", last_name: "" },
      { phone: "0100" },
      { password: "short" },
      { email: "nobody" },
      { phone: "+201012345678" },
      { phone: "00201012345678", lang: "ar" },
      { email: "ACCOUNT3@example.com", lang: "de" },
    ])
      expect((await post("register", { ...FORM, ...wrong })).cookie).toEqual([]);
    await post("register", "no JSON");
    await post("register", { ...FORM, note: "x".repeat(5000) });
    await post("register", {});
  });

  it("makes one account when the same form comes twice at the same moment", async () => {
    const body = { ...FORM, kind: "parent" };
    const answers = await Promise.all([1, 2, 3].map(() => current().send("/api/auth/register", { body })));
    expect(answers.map((answer) => answer.status).sort()).toEqual([200, 409, 409]);
    const { results } = await current().sql("SELECT user_id FROM family_accounts WHERE kind = 'parent'").all();
    expect(results).toHaveLength(1);
  });

  it("asks Turnstile and stops after 80 forms from one address", async () => {
    await onBoth(async (side) => {
      side.bindings.TURNSTILE_SECRET = "secret";
    });
    vi.stubGlobal("fetch", async (_: string, { body }: { body: FormData }) =>
      Response.json({ success: body.get("response") === "person" }),
    );
    expect((await post("register", { ...FORM, ts: "robot" })).status).toBe(403);
    expect((await post("register", { ...FORM, ts: "person" })).status).toBe(200);
    await change("UPDATE hits SET n = 80 WHERE k LIKE 'reg:%'");
    expect((await post("register", { ...FORM, ts: "person" })).status).toBe(429);
  });
});

describe("sign-in", () => {
  const login = (name: string, tried = PASSWORD, more: Json = {}) =>
    post("login", { login: name, password: tried, ...more });

  it("knows an account by number, address or the name of a child", async () => {
    for (const name of [
      "01012345678",
      "+20 101 2345678",
      "٠١٠١٢٣٤٥٦٧٨",
      "Account1@example.com ",
      "ALI.K",
      "account7@example.com",
    ])
      expect((await login(name)).status, name).toBe(200);
  });

  it("tells nobody which part was wrong", async () => {
    for (const name of ["01012345678", "account9@example.com", "ali.k", "account6@example.com", "", "ali"])
      await login(name, name === "account6@example.com" ? PASSWORD : "wrong", { lang: "de" });
    await change("UPDATE users SET pass = NULL WHERE id = ?", PAYING);
    await login("01012345678", "", { lang: "en" });
    await enter("/api/auth/login?lang=en", { body: { login: 5, password: null } });
    await post("login", "no JSON");
  });

  it("stops guessing from one address, and at one child from everywhere", async () => {
    const guess = (name: string, address: string) =>
      post("login", { login: name, password: "wrong" }, { headers: { "CF-Connecting-IP": address } });
    for (let n = 0; n < 21; n++) await guess("ali.k", `10.0.0.${n}`);
    expect((await login("ali.k")).status).toBe(403);
    expect((await login("01012345678")).status).toBe(200);
    await guess("01012345678", "10.0.1.1");
    await change("UPDATE hits SET n = 40 WHERE k LIKE 'lgf:10.0.1.1:%'");
    expect((await guess("01012345678", "10.0.1.1")).status).toBe(429);
  });

  it("signs out here, and everywhere", async () => {
    await enter("/api/auth/logout", { user: PAYING });
    await post("logout", {}, { user: PAYING });
    expect((await post("logout-all", {}, { user: PAYING })).accounts[0]?.signed_out).toBeTruthy();
    for (const user of [undefined, BLOCKED, TRAINER]) expect((await post("logout-all", {}, { user })).status).toBe(401);
  });

  it("looks accounts up without reading all of them", async () => {
    const reads: string[] = [];
    const { database } = current();
    const batch = vi.spyOn(database, "batch");
    await current().send("/api/auth/login", { body: { login: "01012345678", password: PASSWORD } });
    await current().send("/api/auth/login", { body: { login: "ali.k", password: PASSWORD } });
    expect(batch).toHaveBeenCalled();
    batch.mockRestore();
    for (const condition of [
      "phone IN ('1','2') OR email = 'a'",
      "id IN (SELECT user_id FROM family_accounts WHERE login = 'a')",
    ]) {
      const { results } = await database
        .prepare(`EXPLAIN QUERY PLAN SELECT * FROM users WHERE +role = 'student' AND (${condition})`)
        .all<{ detail: string }>();
      reads.push(...results.map(({ detail }) => detail));
    }
    expect(reads.filter((step) => /^SCAN users/.test(step))).toEqual([]);
  });
});

describe("Google", () => {
  const google = (answer: Json, more: Json = {}) =>
    post("google", {
      credential: `mock:${JSON.stringify({ aud: "us", sub: "g-9", email_verified: "true", ...answer })}`,
      ...more,
    });

  it("makes an account with the first sign-in and finds it again", async () => {
    const who = { email: "Neu@Example.com", name: "Neu Hier", given_name: "Neu", family_name: "Hier" };
    expect((await google(who, { lang: "de", kind: "parent" })).body).toEqual({
      ok: true,
      needPhone: true,
      family: "parent",
    });
    await google(who);
    await google({ ...who, email: "moved@example.com" });
    await google({ sub: "g-10", email: "nameless@example.com", email_verified: true });
  });

  it("joins an existing account; an unconfirmed one loses its old password", async () => {
    await google({ email: "account1@example.com" });
    await change("UPDATE users SET email_verified = 1 WHERE id = ?", NEWCOMER);
    await google({ sub: "g-3", email: "account3@example.com" });
    await google({ sub: "g-2", email: `account${PREVIEW}@example.com` });
    await google({ sub: "g-4", email: `account${CHILD}@example.com` });
  });

  it("refuses the team, other sites and addresses that are not confirmed", async () => {
    await google({ email: `account${TRAINER}@example.com` }, { lang: "en" });
    await google({ email: "a@example.com", aud: "them" }, { lang: "ar" });
    await google({ email: "a@example.com", email_verified: "false" });
    await google({ email: "a@example.com", sub: "" });
    await post("google", { credential: "mock:{" });
    vi.stubGlobal("fetch", async (url: string) =>
      Response.json(
        url.endsWith("=good%20one") ? { aud: "us", sub: "g-1", email: "x@example.com", email_verified: "true" } : {},
      ),
    );
    expect((await post("google", { credential: "good one" })).status).toBe(200);
    await post("google", { credential: "bad" });
    await post("google", {});
    await onBoth(async (side) => void delete side.bindings.GOOGLE_CLIENT_ID);
    expect((await google({ email: "a@example.com" })).status).toBe(503);
  });
});

describe("links in mails", () => {
  /** The secret of the newest mail, which differs on both sides. */
  const secrets = () =>
    onBoth(async (side) => {
      const mail = await side.sql("SELECT body FROM mail_log ORDER BY id DESC LIMIT 1").first<{ body: string }>();
      return /t=([a-f0-9]{64})/.exec(mail?.body ?? "")?.[1] ?? "";
    });
  const withSecret = async (action: () => Promise<unknown>) => {
    const values = await secrets();
    let next = 0;
    await onBoth(async (side) => {
      const own = values[next++] ?? "";
      side.rewrite = (body) => body.replace("SECRET", own);
    });
    await action();
    await onBoth(async (side) => {
      side.rewrite = (body) => body;
    });
  };
  const forgot = (login: string, more: Json = {}) => post("forgot", { login, ...more });
  const reset = (more: Json = {}) => post("reset", { t: "SECRET", password: "the-new-password", ...more });

  it("changes the password once and ends the sessions from before", async () => {
    await forgot("+201012345678", { lang: "de" });
    await withSecret(async () => {
      expect((await reset({ password: "short", lang: "de" })).status).toBe(400);
      expect((await reset()).cookie).toHaveLength(1);
      expect((await reset()).body).toEqual({ ok: false, code: "expired" });
    });
    for (const t of ["", "abc", "0".repeat(64)]) await reset({ t });
  });

  it("takes only the newest link, and none that is over", async () => {
    await forgot("account3@example.com");
    await withSecret(async () => {
      await change("UPDATE users SET email = 'other@example.com' WHERE id = ?", NEWCOMER);
      await forgot("other@example.com");
      expect((await reset()).status).toBe(400);
    });
    await withSecret(async () => {
      await change("UPDATE email_tokens SET expires = ?", new Date(Date.now() - 1000).toISOString());
      expect((await reset()).status).toBe(400);
    });
    await change("UPDATE users SET email = 'account3@example.com' WHERE id = ?", NEWCOMER);
  });

  it("answers the same with and without an account, and sends three mails an hour", async () => {
    for (const login of ["account5@example.com", "nobody@example.com", "", "no.child", `account${TRAINER}@example.com`])
      expect((await forgot(login)).body, login).toEqual({ ok: true });
    for (let n = 0; n < 4; n++) await forgot("account5@example.com");
    await forgot("a");
    expect((await forgot("a")).status).toBe(429);
    await change("DELETE FROM hits");
  });

  it("confirms an address once, unless it was changed since", async () => {
    const open = async () => {
      const values = await secrets();
      let next = 0;
      const answers = await onBoth(async (side) => {
        const answer = await side.send(`/api/auth/verify?t=${values[next++]}`);
        const { results } = await side.sql("SELECT email, email_verified FROM users ORDER BY id").all();
        return [answer.status, answer.headers.get("Location"), results];
      });
      expect(answers[1]).toEqual(answers[0]);
      return String(answers[1]?.[1]);
    };
    await post("register", { ...FORM, email: "nour@example.com" });
    expect(await open()).toBe(`${SITE}/app/?verified=1`);
    expect(await open()).toBe(`${SITE}/account/?verify=failed`);
    await post("register", { ...FORM, phone: "01055555555", email: "zwei@example.com" });
    await change("UPDATE users SET email = 'drei@example.com' WHERE email = 'zwei@example.com'");
    await open();
    await enter("/api/auth/verify");
    await enter("/api/auth/verify?t=x");
  });
});
