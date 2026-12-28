import { beforeEach, describe, expect, it } from "vitest";
import {
  addRecording,
  ask as askBoth,
  BLOCKED,
  both,
  type Call,
  CHILD,
  change,
  compareData,
  compareWorkers,
  current,
  ENDED,
  type Json,
  NEWCOMER,
  old,
  onBoth,
  PAYING,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** The list of the students and what the team does with an account. */
compareWorkers({
  tables: [
    ...["submissions", "exams", "messages", "notices", "points", "certificates", "settings", "audit", "leads"],
    ...["course_tries", "course_progress", "course_cycles", "course_override", "learn_progress", "book_progress"],
    ...["book_sync_fail", "shop_orders", "family_links", "family_accounts", "parent_notes", "packages2"],
  ],
});

const ADMIN = { staff: "admin" };
const AS_TRAINER = { staff: String(TRAINER) };
const OTHER_TRAINER = 60;
const HELPER = 61;
const EXTRA = 70;
const LICENCE = "ABCD-EFGH-JKLM-NPQR";
const at = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString();
const get = (address: string, call: Call = ADMIN) => askBoth(`/api/admin/${address}`, call);
/** Accounts, subscriptions and keys are looked at too: they stay from test to test, so they are not in `tables`. */
async function post(body: Json, call: Call = ADMIN) {
  const result = await both("/api/admin/students", { ...call, body });
  await sameAccounts();
  return result;
}
async function sameAccounts() {
  const [before, now] = await onBoth(async (side) => {
    const read = async (query: string) => (await side.sql(query).all<Json>()).results;
    const accounts = await read("SELECT * FROM users ORDER BY id");
    const licences = await Promise.all(
      accounts.map(async ({ lic_key }) =>
        lic_key ? JSON.parse((await side.licences.get(`lic:${lic_key}`)) ?? "null") : null,
      ),
    );
    return {
      // the hash has a random salt, the key is random
      accounts: accounts.map((row) => ({ ...row, pass: row.pass ? "<hash>" : null })),
      enrollments: await read("SELECT * FROM enrollments ORDER BY user_id, id"),
      licences: licences.map((licence) => licence && { ...licence, key: "<key>" }),
    };
  });
  const simple = (value: unknown) =>
    JSON.parse(
      JSON.stringify(value)
        .replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, (time) => time.slice(0, 13))
        .replace(/([A-Z2-9]{4}-){3}[A-Z2-9]{4}/g, "<licence>"),
    );
  expect(simple(now)).toEqual(simple(before));
}

let accounts: Json[] = [];
beforeEach(async () => {
  // the old server puts tasks of its own into a level that has none
  const task = "INSERT OR IGNORE INTO assignments (id, level, title, task) VALUES (?, ?, 'Ich', 'Schreib')";
  for (const [index, level] of ["A1", "B1"].entries()) await change(task, index + 1, level);
  if (!accounts.length) accounts = (await current().sql("SELECT * FROM users ORDER BY id").all<Json>()).results;
  await change("DELETE FROM users");
  await change("DELETE FROM enrollments");
  for (const row of accounts) {
    const names = Object.keys(row);
    await change(`INSERT INTO users (${names}) VALUES (${names.map(() => "?")})`, ...Object.values(row));
  }
  const team = "INSERT INTO users (id, created, role, name, email, status) VALUES (?, ?, 'trainer', ?, ?, 'active')";
  await change(team, OTHER_TRAINER, at(0), "Other", "other@example.com");
  await change(team, HELPER, at(0), "Helper", "helper@example.com");
  await saveSetting("trainer_perms", { [HELPER]: ["staff_only"] });
  const plan =
    "INSERT INTO enrollments (user_id, created, package, levels, current_level, start, end, sessions_total, status) VALUES (?,?,?,?,?,?,?,8,?)";
  await change(plan, PAYING, at(-40), "a1", '["A1"]', "A1", at(-40), at(-10), "ended");
  await change(plan, PAYING, at(-10), "a1", '["A1"]', "A1", at(-10), at(30), "active");
  await change(plan, ENDED, at(-90), "b1", '["B1"]', "B1", at(-90), at(-20), "active");
  await change(plan, CHILD, at(-10), "kids", '["A1"]', "A1", at(-10), at(30), "active");
  await change("UPDATE users SET trainer_id = ?, lic_key = ? WHERE id = ?", OTHER_TRAINER, LICENCE, PAYING);
  await change("UPDATE users SET trainer_id = ? WHERE id = ?", TRAINER, NEWCOMER);
  const licence = {
    ...{ key: LICENCE, name: "Mona", email: "", note: `dabei:user:${PAYING}`, books: [1], maxDevices: 3 },
    ...{ expires: at(37).slice(0, 13), active: true, created: "2026-01-01", devices: [] },
  };
  await onBoth((side) => side.licences.put(`lic:${LICENCE}`, JSON.stringify(licence)));
});

describe("the list", () => {
  beforeEach(async () => {
    const add = "INSERT INTO users (id, created, name, phone, email, status, note) VALUES (?, ?, ?, ?, ?, ?, ?)";
    await change(add, EXTRA, at(-3), "أحمد فتحى الشاذلة", "+20 101-234 5678", "ahmad@mail.de", "active", "");
    await change(add, EXTRA + 1, at(-2), "Test Konto", null, "someone@mail.de", "archived", "");
    await change("INSERT INTO points (user_id, created, pts, reason) VALUES (?, ?, 15, 'x')", PAYING, at(0));
    await change("INSERT INTO book_sync_fail (user_id, at, error) VALUES (?, ?, 'x')", PAYING, at(0));
    await change(
      "INSERT INTO messages (user_id, created, sender, body, seen) VALUES (?, ?, 'student', 'Hallo', 0)",
      ...[PAYING, at(0)],
    );
    await change(
      "INSERT INTO book_progress (lic_key, band, data, updated) VALUES (?, 1, ?, 0)",
      ...[LICENCE, JSON.stringify({ ex: { a: 1, b: 2 } })],
    );
    await change("INSERT INTO family_links (parent_id, child_id, created) VALUES (?, ?, ?)", PAYING, CHILD, at(0));
    await change(
      "INSERT INTO family_accounts (user_id, kind, login, age, created) VALUES (?, 'child', 'ali.k', 9, ?)",
      ...[CHILD, at(0)],
    );
  });

  it("shows the admin everybody, and a trainer the own students and the free ones", async () => {
    const { body } = await get("students");
    expect(body.total).toBe(7);
    expect(body.plans).not.toEqual([]);
    await get("students?archived=1");
    await get("students?n=1");
    const own = await get("students", AS_TRAINER);
    expect(own.body.plans).toEqual([]);
    await saveSetting("trainer_perms", { [TRAINER]: ["all_students", "manage_students"], [HELPER]: ["staff_only"] });
    await get("students", AS_TRAINER);
    await get("students", {});
  });

  it("finds a name in any spelling, an address and a number", async () => {
    const searches = [
      "احمد فتحي",
      "الشاذله",
      "ACCOUNT1@",
      "01012345678",
      "+20 101 234",
      "٠١٠١٢٣٤٥٦٧٨",
      "10%_1",
      "nobody",
      "%",
    ];
    const found: Record<string, unknown> = {};
    for (const search of searches) {
      found[search] = (await get(`students?q=${encodeURIComponent(search)}`)).body.total;
    }
    expect(found).toMatchObject({ "احمد فتحي": 1, "ACCOUNT1@": 1, "01012345678": 1, nobody: 0 });
  });

  it("exports everybody of some days, and writes it down", async () => {
    const order =
      "INSERT INTO shop_orders (id, created, user_id, name, phone, status, total, currency, items, bands) VALUES (?, ?, ?, 'M', '1', ?, ?, ?, '[]', '[]')";
    await change(order, "o1", at(-3), PAYING, "approved", 500, "EGP");
    await change(order, "o2", at(-2), PAYING, "approved", 20.5, "USD");
    await change(order, "o3", at(-1), PAYING, "approved", 30, "SAR");
    await change(order, "o4", at(0), PAYING, "cancelled", 30, "SAR");
    const export_ = (query = "") => both(`/api/admin/students/export${query}`, ADMIN);
    expect((await export_()).body.rows).toHaveLength(8);
    await export_(`?from=${at(-3).slice(0, 10)}&to=${at(-2).slice(0, 10)}`);
    await export_("?from=x&to=y");
    await both("/api/admin/students/export", AS_TRAINER);
  });
});

describe("a subscription", () => {
  const enroll = (body: Json, call?: Call) => post({ action: "enroll", id: PAYING, ...body }, call);

  it("starts with the levels and the time the team chose", async () => {
    await enroll({ package: "own", levels: ["A1", "A2"], months: 2, sessions: 5, trainer_id: TRAINER });
    await enroll({ package: "own", levels: ["A2"], months: 12, sessions: 0, trainer_id: null });
    await enroll({ package: "own", levels: ["A2", "B1"], days: 10, start: "2026-12-01" });
    await enroll({ package: "own", levels: ["A2"], months: "x" });
    await enroll({ id: NEWCOMER, package: "b1", levels: ["B1"], months: 1 });
    await enroll({ id: BLOCKED, package: "kids", levels: ["A1"], months: 1 });
  });

  it("goes on at the next level when the exam of the last one is passed", async () => {
    const award = "INSERT INTO certificates (id, user_id, issued, level, type, name) VALUES (?, ?, ?, ?, 'exam', 'M')";
    await change(award, "c1", ENDED, at(-30), "B1");
    await enroll({ id: ENDED, package: "komplett", levels: ["A2", "B1", "B2"], months: 3 });
    const query = "SELECT current_level FROM enrollments WHERE user_id = ? AND status = 'active'";
    expect(await current().sql(query, ENDED).first()).toEqual({ current_level: "B2" });
    await enroll({ id: ENDED, package: "komplett", levels: ["A2", "B2"], months: 3 });
  });

  it("follows the package of the shop, with a trainer when it is sold with one", async () => {
    const { body } = await get("students");
    for (const { id, ent } of body.plans as { id: string; ent: { pick: string[] | null } }[]) {
      await enroll({ package: id, catalog: true, levels: ent.pick?.slice(0, 1) ?? [], months: 99, sessions: 99 });
      await enroll({ id: NEWCOMER, package: id, catalog: true, levels: [], trainer_id: TRAINER });
      await enroll({ id: ENDED, package: id, catalog: true, levels: ent.pick?.slice(0, 1) ?? [] });
    }
    await enroll({ package: "gone", catalog: true });
  });

  it("refuses wrong levels, trainers that do not work, and members without the right", async () => {
    for (const levels of [[], ["X9"], "A1", undefined]) await enroll({ package: "own", levels, months: 1 });
    await change("UPDATE users SET status = 'blocked' WHERE id = ?", OTHER_TRAINER);
    await enroll({ package: "own", levels: ["A1"], months: 1, trainer_id: OTHER_TRAINER });
    await enroll({ package: "own", levels: ["A1"], months: 1 }, AS_TRAINER);
    await saveSetting("trainer_perms", { [TRAINER]: ["manage_students"] });
    await enroll({ package: "own", levels: ["A1"], months: 1, trainer_id: TRAINER }, AS_TRAINER);
    await enroll({ package: "own", levels: ["A1"], months: 1, trainer_id: OTHER_TRAINER }, AS_TRAINER);
    await enroll({ id: 999, package: "own", levels: ["A1"] });
    // the old server failed here
    const wrongStart = { action: "enroll", id: PAYING, package: "own", levels: ["A1"], start: "soon" };
    expect((await current().send("/api/admin/students", { ...ADMIN, body: wrongStart })).status).toBe(400);
  });

  it("starts a level again without losing the old work", async () => {
    const passed =
      "INSERT INTO course_progress (user_id, level, k, item, best, tries, passed, last) VALUES (?, ?, 'gram', ?, 90, 1, ?, ?)";
    await change(passed, PAYING, "A1", "g-a1-01", at(-2), at(-2));
    await change(passed, PAYING, "A2", "g-a2-01", at(-2), at(-2));
    await change(
      "INSERT INTO course_override (user_id, level, upto, by, at, note) VALUES (?, 'A1', 2, 'admin', ?, 'x')",
      ...[PAYING, at(-3)],
    );
    const learned = {
      gram: { "g-a1-01": 90, "g-a2-01": 80 },
      plan: { "a1-2-8:1:0": 1, "b1-2-8:1:0": 1 },
      fun: { "fun-a1-01": 1 },
      kids: { "u1-1": 1 },
      words: { Haus: 1 },
    };
    await change(
      "INSERT INTO learn_progress (user_id, data, updated) VALUES (?, ?, 0)",
      ...[PAYING, JSON.stringify(learned)],
    );
    const solved = "INSERT INTO book_progress (lic_key, band, data, updated) VALUES (?, ?, ?, 5)";
    for (const band of [0, 1, 5, 9]) await change(solved, LICENCE, band, JSON.stringify({ ex: { a: band } }));
    const again = await enroll({ package: "a1", levels: ["A1"], months: 1, fresh: true });
    expect(again.body.again).toEqual(["A1"]);
    // nothing to put aside in the second one
    expect((await enroll({ package: "a1", levels: ["B2"], months: 1, fresh: true })).body.again).toEqual([]);
    await enroll({ id: NEWCOMER, package: "a1", levels: ["A1"], months: 1, fresh: true });
    const oldKey = await Promise.all([old(), current()].map((side) => side.licences.get(`lic:${LICENCE}`)));
    expect(oldKey.map((licence) => JSON.parse(licence ?? "{}").active)).toEqual([false, false]);
  });

  it("notes when the books could not be opened, and opens them later", async () => {
    await onBoth(async (side) => {
      side.bindings = {
        LIC: { get: () => Promise.reject(new Error("no answer")), put: () => Promise.reject(new Error("no answer")) },
      };
    });
    expect((await enroll({ package: "own", levels: ["A2"], months: 1 })).body.books_ok).toBe(false);
    expect((await post({ action: "resync_books", id: PAYING })).status).toBe(502);
    await onBoth(async (side) => {
      side.bindings = {};
    });
    expect((await post({ action: "resync_books", id: PAYING })).status).toBe(200);
    await post({ action: "resync_books", id: NEWCOMER });
  });
});

describe("an account", () => {
  it("is made by the team", async () => {
    const create = async (body: Json) => {
      const call = { ...ADMIN, body: { action: "create", ...body } };
      const [before, now] = await onBoth(async (side) => {
        const response = await side.send("/api/admin/students", call);
        return { status: response.status, body: (await response.json()) as Json };
      });
      if (!body.password && now.status === 200) {
        expect(now.body.password).toMatch(/^[a-z2-9]{10}$/);
        before.body.password = now.body.password;
      }
      expect({ ...now, body: { ...now.body, id: 0 } }).toEqual({ ...before, body: { ...before.body, id: 0 } });
      await compareData();
      await sameAccounts();
      return now;
    };
    expect((await create({ name: "Lena Marie Kurz", phone: "0101 111 2233", lang: "de" })).status).toBe(200);
    await create({
      first_name: "Ola",
      phone: "+4917012345678",
      email: "Ola@Mail.de",
      password: "geheim123",
      city: "Ulm",
    });
    expect((await create({ name: "Other", phone: "+201011112233" })).status).toBe(409);
    await create({ name: "Other", phone: "01099999999", email: "ola@mail.de" });
    await create({ name: "Other", phone: "01099999999", password: "short" });
    await create({ name: "Other", phone: "01099999999", email: "no address" });
    await create({ name: "", phone: "01099999999" });
    await create({ name: "Other", phone: "12" });
    await post({ action: "create", name: "Other", phone: "01099999999" }, AS_TRAINER);
  });

  it("is changed step by step", async () => {
    for (const status of ["paused", "active", "blocked", "x"]) await post({ action: "status", id: PAYING, status });
    await post({ action: "trainer", id: PAYING, trainer_id: TRAINER });
    await post({ action: "trainer", id: PAYING, trainer_id: 999 });
    await post({ action: "trainer", id: PAYING, trainer_id: "" });
    await post({ action: "level", id: PAYING, level: "B1" });
    await post({ action: "level", id: PAYING, level: "X" });
    await post({ action: "level", id: NEWCOMER, level: "B1" });
    await post({ action: "password", id: PAYING, password: "short" });
    await post({ action: "password", id: PAYING, password: "long enough" });
    for (const note of ["Gut gemacht", "Sehr gut", " "]) await post({ action: "parent_note", id: PAYING, note });
    await post({ action: "note", id: PAYING, note: " ruft an " });
    for (const value of [true, 0]) await post({ action: "test", id: PAYING, value });
    await post({ action: "unknown", id: PAYING });
    await post({ action: "parent_weekly" });
    await post({ action: "parent_weekly" }, AS_TRAINER);
    await post({ action: "trainer", id: PAYING, trainer_id: TRAINER }, AS_TRAINER);
    await post({ action: "note", id: PAYING, note: "x" }, {});
  });

  it("goes into the archive and comes back as it was", async () => {
    await post({ action: "note", id: PAYING, note: "ruft an" });
    for (const id of [PAYING, BLOCKED, NEWCOMER]) {
      for (const action of ["archive", "archive", "restore", "restore"]) await post({ action, id });
    }
  });
});

describe("deleting an account", () => {
  const remove = (body: Json, call?: Call) => post({ action: "delete", id: PAYING, ...body }, call);

  it("needs the word or the name, and a second yes when there is something to lose", async () => {
    await remove({ confirm: "حذف", name: "Mona Kamal" }, AS_TRAINER);
    await saveSetting("trainer_perms", { [TRAINER]: ["manage_students"] });
    await remove({ confirm: "حذف", name: "Mona Kamal" }, AS_TRAINER);
    for (const confirm of ["", "delete", undefined]) await remove({ confirm, name: "Mona Kamal" });
    await remove({ confirm: "حذف", name: "Somebody else" });
    const answer = await remove({ confirm: "حذف", name: "Mona Kamal" });
    expect(answer.body).toMatchObject({ need: "force", has: { paid: 0, certs: 0, sub: 1 } });
  });

  it("removes everything about a student, only a payment stays, without a name", async () => {
    const order =
      "INSERT INTO shop_orders (id, created, user_id, name, phone, status, total, currency, items, bands, receipt_key) VALUES (?, ?, ?, 'Mona', '1', ?, 500, 'EGP', '[]', '[]', ?)";
    await change(order, "o1", at(-3), PAYING, "approved", "receipts/approved-receipt.png");
    await change(order, "o2", at(-3), PAYING, "rejected", "receipts/rejected-receipt.png");
    await change(
      "INSERT INTO submissions (user_id, assignment_id, created, status, text, audio_key) VALUES (?, 1, ?, 'submitted', 'x', 'hw/recording-one.webm')",
      ...[PAYING, at(-1)],
    );
    await change("INSERT INTO messages (user_id, created, sender, body) VALUES (?, ?, 'admin', 'Hi')", PAYING, at(0));
    await change("INSERT INTO messages (user_id, created, sender, body) VALUES (?, ?, 'admin', 'Hi')", ENDED, at(0));
    await change("UPDATE users SET phone = '01000000001' WHERE id = ?", PAYING);
    const lead = "INSERT INTO leads (created, name, phone, user_id) VALUES (?, 'x', '01000000001', ?)";
    for (const user of [null, PAYING, ENDED]) await change(lead, at(0), user);
    await change("INSERT INTO family_links (parent_id, child_id, created) VALUES (?, ?, ?)", PAYING, CHILD, at(0));
    await change("INSERT INTO book_progress (lic_key, band, data, updated) VALUES (?, 1, '{}', 0)", LICENCE);
    const keys = ["receipts/approved-receipt.png", "receipts/rejected-receipt.png", "hw/recording-one.webm"];
    for (const key of keys) await addRecording(key);
    // how the new server signs somebody in; the old one knows nothing of it
    const identity = "INSERT INTO auth_user (id, name, email, created_at, updated_at) VALUES (?, 'M', ?, 0, 0)";
    for (const id of [PAYING, ENDED]) await current().sql(identity, String(id), `${id}@x`).run();

    const answer = await remove({ confirm: "حذف", name: "Mona Kamal", force: true });
    expect(answer.body.deleted).toMatchObject({
      enrollments: 2,
      submissions: 1,
      messages: 1,
      shop_orders: 1,
      files: 2,
    });
    for (const side of [old(), current()]) {
      const left = await Promise.all(keys.map(async (key) => (await side.uploads.head(key)) !== null));
      expect(left).toEqual([true, false, false]);
      expect(await side.licences.get(`lic:${LICENCE}`)).toBeNull();
    }
    expect((await current().sql("SELECT id FROM auth_user").all()).results).toEqual([{ id: String(ENDED) }]);
    expect((await remove({ confirm: "حذف", name: "Mona Kamal", force: true })).status).toBe(404);
  });

  it("keeps the key of another account, and one that was sold on the books site", async () => {
    await onBoth((side) =>
      side.licences.put("lic:SOLD", JSON.stringify({ key: "SOLD", note: "order 12", books: [1] })),
    );
    await change("UPDATE users SET lic_key = 'SOLD' WHERE id = ?", NEWCOMER);
    await post({ action: "delete", id: NEWCOMER, confirm: "account3@example.com" });
    expect(await current().licences.get("lic:SOLD")).not.toBeNull();
  });
});

describe("the course of a student", () => {
  const decide = (body: Json, call: Call = ADMIN) => both("/api/admin/course", { ...call, body });

  it("shows the levels of the subscription and the last tries", async () => {
    await change(
      "INSERT INTO course_tries (user_id, level, k, item, created, score) VALUES (?, 'A1', 'gram', 'g-a1-01', ?, 70)",
      ...[PAYING, at(0)],
    );
    for (const query of [`user=${PAYING}`, `user=${PAYING}&level=B1`, `user=${PAYING}&level=X`, `user=${NEWCOMER}`]) {
      await get(`course?${query}`);
    }
    await get(`course?user=${ENDED}`);
    await get(`course?user=${PAYING}`, AS_TRAINER);
    await get(`course?user=${NEWCOMER}`, AS_TRAINER);
    await get("course?user=999");
  });

  it("counts the first weeks as done when the admin says so, and writes it down", async () => {
    await decide({ user: PAYING, level: "A1", upto: 3, note: "anderer Kurs" });
    await get(`course?user=${PAYING}`);
    await decide({ user: PAYING, level: "A1", upto: 99, note: "anderer Kurs" });
    await decide({ user: PAYING, level: "A1", upto: 0, note: "zurück" });
    await decide({ user: PAYING, level: "A1", upto: 3, note: "x" });
    await decide({ user: PAYING, level: "X", upto: 3, note: "anderer Kurs" });
    await decide({ user: 999, level: "A1", upto: 3, note: "anderer Kurs" });
    await decide({ user: PAYING, level: "A1", upto: 3, note: "anderer Kurs" }, AS_TRAINER);
  });
});
