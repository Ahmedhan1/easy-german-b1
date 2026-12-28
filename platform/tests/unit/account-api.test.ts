import { describe, expect, it } from "vitest";
import { useScriptedModel } from "./scripted-model";
import { ago, LEVELS, LICENCE, subscribe } from "./study";
import {
  addRecording,
  ask,
  both,
  CHILD,
  change,
  compareData,
  compareWorkers,
  current,
  EVERYBODY,
  type Json,
  NEWCOMER,
  neutral,
  ON_TRIAL,
  onBoth,
  PAYING,
  PREVIEW,
  saveSetting,
} from "./two-workers";

/** The own account: library, sign-on to the books, free trial, placement test, profile. */
const accounts = () =>
  onBoth((side) =>
    side
      .sql(
        "SELECT id, name, email, email_verified, phone, lang, first_name, last_name, birth_date, birth_place, country, city, lic_key IS NULL no_key, pass IS NULL no_pass, pw_changed IS NULL same_pass FROM users ORDER BY id",
      )
      .all(),
  );
const licences = () =>
  onBoth(async ({ licences: { values } }) =>
    [...values].flatMap(([key, text]) => (key.startsWith("lic:") ? JSON.parse(text) : [])),
  );
const isSame = ([expected, result]: unknown[]) => expect(neutral(result)).toEqual(neutral(expected));
const settled = () => onBoth((side) => side.settled());

compareWorkers({
  tables: ["leads", "placement_runs", "mail_log", "book_sync_fail", "book_progress", "settings"],
  beforeEachTest: async () => {
    await change("UPDATE users SET lic_key = NULL, pass = NULL, email_verified = 0, pw_changed = NULL");
    await change(
      "INSERT INTO leads (created, phone, trial_until, review) VALUES (?, '+201000000008', ?, 'x')",
      ago(1),
      ago(-1),
    );
    await onBoth(async (side) => {
      // both Workers remember the secret they share with the books site
      for (const key of side.licences.values.keys()) if (key.startsWith("lic:")) side.licences.values.delete(key);
      side.licences.writes = 0;
      side.bindings = { PUBLIC_ORIGIN: "https://dabeideutsch.com", MAIL_MOCK: "1" };
    });
    await subscribe("a1", ["A1"], "A1", 5);
  },
});
useScriptedModel();

/** Both answers without reading them as JSON: redirects and files. */
async function answers(path: string, user: number) {
  const [before, after] = await onBoth((side) => side.send(path, { user }));
  if (!before || !after) throw new Error("no answer");
  expect(after.status, path).toBe(before.status);
  return { before, after };
}

describe("books and videos", () => {
  it("shows the library of every account", async () => {
    const manifest = { bands: [1, 2, 6, 21].map((band) => ({ band, pages: 90 + band, bytes: 1_234_567 * band })) };
    await onBoth((side) => side.uploads.put("pdf/manifest.json", JSON.stringify(manifest)));
    for (const band of [1, 2, 3, 6, 101]) {
      const data = {
        done: { 1: 5, 2: 0, 3: true, ...(band === 3 && { 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1, 10: 1, 11: 1 }) },
      };
      const row = [LICENCE, band, JSON.stringify(data), 5];
      await change("INSERT INTO book_progress (lic_key, band, data, updated) VALUES (?, ?, ?, ?)", ...row);
    }
    await change("UPDATE users SET lic_key = ? WHERE id IN (?, ?)", LICENCE, PAYING, PREVIEW);
    for (const user of EVERYBODY) await ask("/api/me/library", { user });
    for (const name of ["komplett", "kids_pro", "pro", "hire"]) {
      await subscribe(name, ["A1", "B1", "B2"], "B1", 5);
      const { body } = await ask("/api/me/library", { user: PAYING });
      expect((body.books as unknown[]).length > 0).toBe(name !== "kids_pro");
    }
  });

  it("gives the PDF of a book of the own levels, eight times a day", async () => {
    for (const band of [1, 6]) await onBoth((side) => side.uploads.put(`pdf/band${band}.pdf`, "%PDF"));
    for (const user of EVERYBODY) {
      for (const band of [1, 2, 6, 99, "x"]) {
        const { before, after } = await answers(`/api/me/book-pdf?band=${band}&lang=de`, user);
        for (const name of ["Content-Disposition", "Cache-Control"]) {
          expect(after.headers.get(name), name).toBe(before.headers.get(name));
        }
        if (!after.ok) expect(await after.json()).toEqual(await before.json());
      }
    }
    for (let time = 2; time <= 9; time++) {
      const { after } = await answers("/api/me/book-pdf?band=1", PAYING);
      expect(after.status).toBe(time <= 8 ? 200 : 429);
    }
  });

  it("shows the videos of the own levels, with the changes of the team", async () => {
    await saveSetting("videos", { "a1-praesens": [{ id: "x", c: "y", t: "z", d: "1:00" }], "a1-sein-haben": [] });
    for (const user of EVERYBODY) await ask("/api/me/videos", { user });
  });

  const ticketOf = (address: string) => address.replace(/([?&]t=)[^&]+/, "$1<ticket>");
  it("opens the books site with one click", async () => {
    await change("UPDATE users SET lic_key = ? WHERE id IN (?, ?)", LICENCE, PAYING, ON_TRIAL);
    const pages = [
      "",
      "/band1/",
      "/band1/#k3/ueben",
      "/band1/?review=1",
      "/buch/beg-a1",
      "//example.com",
      "/band1/#u=ABC",
    ];
    for (const user of [PAYING, ON_TRIAL, NEWCOMER, PREVIEW]) {
      for (const page of pages) {
        for (const lang of ["", "de", "fr"]) {
          const { before, after } = await answers(`/api/me/books?to=${encodeURIComponent(page)}&lang=${lang}`, user);
          const address = after.headers.get("Location") ?? "";
          expect(ticketOf(address)).toBe(ticketOf(before.headers.get("Location") ?? ""));
        }
      }
    }
    await saveSetting("links", { books: "http://books.test" });
    const { after } = await answers("/api/me/books", PAYING);
    expect(after.headers.get("Location")).toMatch(/^http:\/\/books\.test\/sso\?t=/);
  });

  it("makes tickets the books site can read", async () => {
    await change("UPDATE users SET lic_key = ? WHERE id = ?", LICENCE, PAYING);
    const { after } = await answers("/api/me/books", PAYING);
    const ticket = new URL(after.headers.get("Location") ?? "").searchParams.get("t") ?? "";
    const bytes = (text: string) => Buffer.from(text, "base64url");
    const [iv = "", content = ""] = ticket.split(".");
    const secret = current().licences.values.get("sso:secret");
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`sso-aes:${secret}`));
    const key = await crypto.subtle.importKey("raw", digest, "AES-GCM", false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(iv) }, key, bytes(content));
    const { k, n, e } = JSON.parse(new TextDecoder().decode(plain)) as { k: string; n: string; e: number };
    expect([k, n]).toEqual([LICENCE, "Mona Kamal"]);
    expect(Math.abs(e - Date.now() - 120_000)).toBeLessThan(5000);
  });

  it("renews the key in the days of grace, and writes it once only", async () => {
    await change("UPDATE users SET lic_key = ? WHERE id = ?", LICENCE, PAYING);
    await change('UPDATE enrollments SET "end" = ? WHERE user_id = ?', ago(2), PAYING);
    const licence = { key: LICENCE, name: "x", note: "dabei:user:1", books: [9], expires: ago(2), devices: ["d"] };
    await onBoth((side) => side.licences.put(`lic:${LICENCE}`, JSON.stringify(licence)));
    await change("INSERT INTO book_sync_fail VALUES (?, ?, 'x')", PAYING, ago(1));
    current().licences.writes = 0;
    for (let time = 0; time < 3; time++) await answers("/api/me/books", PAYING);
    isSame(await onBoth(async ({ licences: { values } }) => JSON.parse(values.get(`lic:${LICENCE}`) ?? "")));
    expect(current().licences.writes).toBe(1);
    await both("/api/me/library", { user: PAYING });
    await change('UPDATE enrollments SET "end" = ? WHERE user_id = ?', ago(-30), PAYING);
  });
});

describe("free trial and placement test", () => {
  const trial = (user: number) => both("/api/me/trial", { user, body: {}, headers: { "Accept-Language": "de-DE" } });

  it("begins once for each account and phone number", async () => {
    for (const user of EVERYBODY) {
      await trial(user);
      await trial(user);
    }
    isSame(await accounts());
    isSame(await licences());
    await change("UPDATE leads SET trial_until = ?", ago(1));
    expect((await trial(NEWCOMER)).status).toBe(409);
    await saveSetting("trial", { hours: 72 });
    await change("DELETE FROM leads");
    const { body } = await trial(NEWCOMER);
    expect(Date.parse(String((body.ent as Json).until)) || (body.ent as Json).until).toBeGreaterThan(
      Date.now() + 71 * 3_600_000,
    );
  });

  const test = {
    ...{ sid: "browser-run-1", goal: "Beruf", level: "B1", lang: "de", package: "pro" },
    ...{ scores: { g: 12, l: "x" }, detail: { a: [1, 2] }, task: "Schreib über dich.", speak_task: "Erzähl." },
    writing: "Ich heiße Omar und wohne seit drei Jahren in Kairo, weil meine Arbeit hier ist.",
    speaking_key: "tests/omar.webm",
  };
  const send = (body: Json, user = NEWCOMER) => both("/api/placement?lang=en", { user, body });

  it("sends one test at a time to the trainer, with a first opinion", async () => {
    await addRecording("tests/omar.webm", NEWCOMER);
    await ask("/api/me/placement", { user: NEWCOMER });
    for (const user of EVERYBODY) {
      const speak_task = `Erzähl von Tag ${user}.`;
      await send({ ...test, sid: `run-of-account-${user}`, speak_task }, user);
    }
    await settled();
    await send({ ...test, sid: `run-of-account-${NEWCOMER}` });
    await compareData();
    const { results } = await current().sql("SELECT ai FROM leads WHERE ai IS NOT NULL").all<{ ai: string }>();
    const parts = results.flatMap(({ ai }) => Object.keys(JSON.parse(ai) as object));
    expect(new Set(parts)).toEqual(new Set(["writing", "speaking"]));
    expect((await send(test)).status).toBe(409);
    await ask("/api/me/placement", { user: NEWCOMER });
    const final = JSON.stringify({ level: "B1" });
    await change("UPDATE leads SET review = 'released', final = ?, cert_id = 'c', note = 'gut'", final);
    await ask("/api/me/placement", { user: NEWCOMER });
    for (const strange of [{}, { sid: "x", scores: null, speaking_key: "../x", lang: "fr" }]) {
      await send(strange);
      await settled();
      await change("UPDATE leads SET review = 'released'");
    }
  });

  it("begins once when two devices ask at the same moment", async () => {
    const send = () => current().send("/api/me/trial", { user: NEWCOMER, body: {} });
    expect((await Promise.all([send(), send(), send()])).map(({ status }) => status)).toEqual([200, 200, 200]);
    const { results } = await current().sql("SELECT id FROM leads WHERE user_id = ?", NEWCOMER).all();
    expect(results).toHaveLength(1);
  });

  it("stores a test once when it is sent twice at the same moment, and twelve a day", async () => {
    const at = () => current().send("/api/placement", { user: NEWCOMER, body: test });
    const ids = await Promise.all([at(), at()].map(async (answer) => ((await (await answer).json()) as Json).id));
    expect(ids[0]).toBe(ids[1]);
    for (let time = 3; time <= 13; time++) {
      expect((await at()).status).toBe(time <= 12 ? 200 : 429);
    }
  });
});

describe("profile", () => {
  const save = async (body: Json, user = PAYING) => {
    const result = await ask("/api/me/profile", { user, body });
    await settled();
    await compareData();
    isSame(await accounts());
    return result.status;
  };

  it("keeps names, phone and language", async () => {
    const names = { profile: 1, first_name: " Mona ", last_name: "Kamal" };
    expect(await save(names)).toBe(200);
    expect(await save({ ...names, birth_date: "2001-02-03", birth_place: "Kairo", country: "EG", city: "" })).toBe(200);
    expect(await save({ ...names, birth_date: "3.2.2001", country: null })).toBe(200);
    expect(await save({ ...names, last_name: "" })).toBe(400);
    for (const lang of ["de", "xx", "en"]) expect(await save({ lang })).toBe(200);
    for (const phone of ["٠١٠٠٠٠٠٠٠٠٨", "01000000001", "+20 100 000 0001", "123", "+4915112345678"])
      await save({ phone });
    await save({});
    for (const user of EVERYBODY) await save({ phone: `0100000010${user}` }, user);
    await change("UPDATE users SET phone = CASE id WHEN ? THEN '+201000000008' END", ON_TRIAL);
  });

  it("asks for the password before it changes password or email", async () => {
    expect(await save({ password: "first-password" })).toBe(200);
    expect(await save({ password: "short" })).toBe(403);
    expect(await save({ password: "short", current: "first-password" })).toBe(400);
    expect(await save({ password: "another-password", current: "wrong" })).toBe(403);
    expect(await save({ email: "new@example.org" })).toBe(403);
    expect(await save({ email: "new@example.org", current: "first-password" })).toBe(200);
    expect(await save({ email: "no address", current: "first-password" })).toBe(400);
    expect(await save({ email: "ACCOUNT2@example.com", current: "first-password" })).toBe(409);
    expect(await save({ email: " NEW@example.org " })).toBe(200);
    for (let time = 0; time < 5; time++) await save({ password: "x", current: "guess" });
    expect(await save({ email: "last@example.org", current: "first-password" })).toBe(429);
  });

  it("ends every other session with a new password; the old server reads it too", async () => {
    const before = await current().send("/api/me/xp", { user: PAYING });
    expect(before.status).toBe(200);
    const answer = await current().send("/api/me/profile", { user: PAYING, body: { password: "brand-new-password" } });
    const cookie = answer.headers.getSetCookie().find((one) => one.startsWith("dds=")) ?? "";
    const stillIn = await current().send("/api/me/xp", { headers: { Cookie: cookie.split(";")[0] ?? "" } });
    expect(stillIn.status).toBe(200);
    await current().sql("UPDATE users SET pw_changed = ? WHERE id = ?", ago(-0.001), PAYING).run();
    expect((await current().send("/api/me/xp", { user: PAYING })).status).toBe(401);
    const stored = await current().sql("SELECT pass FROM users WHERE id = ?", PAYING).first<{ pass: string }>();
    expect(stored?.pass).toMatch(/^[\da-f-]{36}:[\w-]{43}$/);
    await change("UPDATE users SET pw_changed = NULL, pass = ? WHERE id = ?", stored?.pass, PAYING);
    expect(await save({ password: "one-more-password", current: "brand-new-password" })).toBe(200);
  });

  it("stores nothing when a part of the form is wrong", async () => {
    const answer = await current().send("/api/me/profile", {
      user: PAYING,
      body: { password: "good-password", phone: "+201000000008", lang: "en" },
    });
    expect(answer.status).toBe(409);
    const stored = await current().sql("SELECT pass FROM users WHERE id = ?", PAYING).first<{ pass: string | null }>();
    expect(stored?.pass).toBeNull();
  });

  it("sends the mail that confirms an address", async () => {
    for (const user of EVERYBODY) {
      await both("/api/me/verify-email", { user, body: {} });
      await change("UPDATE users SET lang = CASE lang WHEN 'ar' THEN 'de' ELSE 'en' END");
    }
    for (let time = 2; time <= 4; time++) {
      const { status } = await both("/api/me/verify-email", { user: PAYING, body: {} });
      expect(status).toBe(time <= 3 ? 200 : 429);
    }
    await change("UPDATE users SET email_verified = 1 WHERE id = ?", CHILD);
    await both("/api/me/verify-email", { user: CHILD, body: {} });
    for (let mail = 0; mail < 95; mail++)
      await change("INSERT INTO mail_log (created, status) VALUES (?, 'sent')", new Date().toISOString());
    expect((await both("/api/me/verify-email", { user: NEWCOMER, body: {} })).body.ok).toBe(false);
    await onBoth(async (side) => {
      side.bindings = {};
    });
    expect((await both("/api/me/verify-email", { user: NEWCOMER, body: {} })).status).toBe(503);
  });

  it("lets the preview account look at every level", async () => {
    await change(
      "INSERT INTO enrollments (user_id, created, package, levels, current_level, start, status) VALUES (?, ?, 'komplett', ?, 'A1', ?, 'active')",
      ...[PREVIEW, ago(40), JSON.stringify(LEVELS), ago(40)],
    );
    for (const user of EVERYBODY)
      for (const level of ["B2", "D1", 5]) await ask("/api/me/preview-level", { user, body: { level } });
    const row = await current().sql("SELECT current_level l FROM enrollments WHERE user_id = ?", PREVIEW).first();
    expect(row).toEqual({ l: "B2" });
  });
});
