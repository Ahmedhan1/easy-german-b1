import { describe, expect, it } from "vitest";
import { ago, LICENCE, subscribe } from "./study";
import {
  ask,
  both,
  CHILD,
  change,
  compareData,
  compareWorkers,
  current,
  ENDED,
  EVERYBODY,
  type Json,
  NEWCOMER,
  neutral,
  onBoth,
  PAYING,
  PREVIEW,
  type Side,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** Parents: accounts for children, codes, the private link, the weekly mail and the report they all lead to. */
const MOTHER = NEWCOMER;
const FATHER = ENDED;
const TABLES = ["family_accounts", "family_links", "parent_mail", "parent_notes"];
const DAY_MS = 86_400_000;

const follow = (parent: number, child: number, at = 1) =>
  change("INSERT INTO family_links (parent_id, child_id, created) VALUES (?, ?, ?)", parent, child, ago(at));
const isSame = ([expected, result]: unknown[]) => expect(neutral(result)).toEqual(neutral(expected));
const accounts = () =>
  onBoth((side) =>
    side
      .sql(
        "SELECT id, name, lang, first_name, last_name, role, status, pass IS NULL no_pass, pw_changed IS NULL same_pass FROM users ORDER BY id",
      )
      .all(),
  );
const family = (user: number, body?: Json) => ask("/api/me/family?lang=de", { user, ...(body && { body }) });

/** What a busy student leaves behind in a few weeks. */
async function studyFor(user: number, kids = true) {
  const day = (days: number) => ago(days).slice(0, 10);
  const unit = (done: number | null, marks: unknown[]) => ({
    st: { ...marks },
    ...(done !== null && { done: Date.now() - done * DAY_MS }),
  });
  const progress = {
    days: { [day(0)]: 3, [day(1)]: 1, [day(2)]: 5, [day(9)]: 2, [day(50)]: 1 },
    ...{ read: { a: 90, b: 40 }, test: { a: 80, b: 71, c: "x" }, words: { der: 1, die: 0 }, fun: { x: 1 } },
    ...(kids && {
      kids: {
        "k1-hallo": unit(2, [90, 100, "x"]),
        "k1-familie": unit(20, [50]),
        "k1-zahlen": unit(null, [70, 71]),
        "k2-tag": { done: 5 },
        bad: null,
      },
    }),
  };
  await change(
    "INSERT INTO learn_progress (user_id, data, updated) VALUES (?, ?, ?)",
    user,
    JSON.stringify(progress),
    ago(0),
  );
  const tries = [
    ["A1", "gram", "a1-sein-haben", 0.1, 80],
    ["A1", "read", "a1-02", 0.3, 65],
    ["A2", "gram", "a2-perfekt", 3, 100],
  ] as const;
  for (const [level, k, item, days, score] of tries) {
    await change(
      "INSERT INTO course_tries (user_id, level, k, item, created, score) VALUES (?, ?, ?, ?, ?, ?)",
      user,
      level,
      k,
      item,
      ago(days),
      score,
    );
  }
  const items = [
    ["gram", "a1-sein-haben", 80],
    ["voc", "essen", null],
    ["kids", "k1-hallo", 90],
  ];
  await change("INSERT INTO activity (user_id, at, items) VALUES (?, ?, ?)", user, ago(0.11), JSON.stringify(items));
  await change("INSERT INTO activity (user_id, at, items) VALUES (?, ?, 'no json')", user, ago(0.2));
  await change(
    "INSERT OR REPLACE INTO assignments (id, level, title, task) VALUES (?, 'A1', ?, 'x')",
    9000 + user,
    `Aufgabe ${user}`,
  );
  for (const [days, assignment, grade] of [
    [0.4, 9000 + user, 90],
    [0.5, 9000 + user, null],
    [6, 1, 70],
    [20, 2, 50],
    [300, 3, 60],
  ] as const) {
    await change(
      "INSERT INTO submissions (user_id, assignment_id, created, text, grade, late, status) VALUES (?, ?, ?, 'x', ?, 1, 'reviewed')",
      user,
      assignment,
      ago(days),
      grade,
    );
  }
  const hours = [
    [-0.2, "booked", 0],
    [-3, "booked", 0],
    [0.3, "booked", 1],
    [0.6, "booked", 0],
    [0.7, "cancelled", 0],
    [-9, "cancelled", 0],
  ] as const;
  for (const [index, [days, status, attended]] of hours.entries()) {
    const id = 100 * user + index;
    await change(
      "INSERT INTO slots (id, starts_at, minutes, title) VALUES (?, ?, 30, ?)",
      id,
      ago(days),
      `Termin ${id}`,
    );
    await change(
      "INSERT INTO bookings (slot_id, created, user_id, status, attended) VALUES (?, ?, ?, ?, ?)",
      id,
      ago(9),
      user,
      status,
      attended,
    );
  }
  for (const [days, score, passed] of [
    [0.8, 90, 1],
    [40, 40, 0],
    [60, 77, 1],
  ]) {
    await change(
      "INSERT INTO exams (user_id, level, created, score, passed) VALUES (?, 'A1', ?, ?, ?)",
      user,
      ago(days ?? 0),
      score,
      passed,
    );
  }
  await change(
    "INSERT INTO messages (user_id, created, sender, body) VALUES (?, ?, 'student', 'geheim')",
    user,
    ago(0.05),
  );
  await change(
    "INSERT INTO certificates (id, user_id, level, name, issued, type) VALUES (?, ?, 'A1', 'x', ?, 'exam')",
    `c${user}`,
    user,
    ago(0.9),
  );
  await change("INSERT INTO parent_notes (user_id, note, at) VALUES (?, 'Sehr <gut> & fleißig!', ?)", user, ago(1));
  const at = (days: number) => Date.now() - days * DAY_MS;
  const books = {
    1: {
      ...{ opened: { 1: at(0.2), 2: at(3), 3: true }, done: { 1: at(0.15), 2: 0 } },
      ex: {
        "1:a": { at: at(0.21), got: 3, max: 4 },
        "1:b": { at: at(0.22), got: 1, max: 2 },
        "2:a": { at: at(3), got: 5, max: 5 },
        "2:b": { at: 5, max: 1 },
        x: null,
      },
    },
    101: { kb: { at: { p: 14 }, a: { 1: "ja", 2: " " }, d: { 3: 1 } } },
    102: { kb: {} },
  };
  await change("UPDATE users SET lic_key = ?, trainer_id = ? WHERE id = ?", LICENCE, TRAINER, user);
  for (const [band, data] of Object.entries(books)) {
    await change(
      "INSERT INTO book_progress (lic_key, band, data, updated) VALUES (?, ?, ?, ?)",
      LICENCE,
      band,
      JSON.stringify(data),
      at(0.25),
    );
  }
}

compareWorkers({
  tables: [...TABLES, "mail_log"],
  beforeEachTest: async () => {
    const study = ["learn_progress", "course_tries", "activity", "submissions", "slots", "bookings", "exams"];
    for (const table of [
      ...study,
      "messages",
      "certificates",
      "family_codes",
      "parent_links",
      "book_progress",
      "packages2",
      "settings",
    ]) {
      await change(`DELETE FROM ${table}`);
    }
    await change("UPDATE users SET last_seen = ?", ago(0.01));
    await change("UPDATE users SET lic_key = NULL, trainer_id = NULL, pass = NULL, pw_changed = NULL");
    await change('UPDATE enrollments SET "end" = ? WHERE user_id = ?', ago(-60), PAYING);
    await onBoth(async (side) => {
      side.bindings = { PUBLIC_ORIGIN: "https://dabeideutsch.com", MAIL_MOCK: "1" };
    });
    await subscribe("a1", ["A1"], "A1", 5);
  },
});

/** The key at the end of the last mail; both Workers sign with the same secret. */
async function keyInMail(side: Side) {
  const mail = await side.sql("SELECT body FROM mail_log ORDER BY id DESC LIMIT 1").first<{ body: string }>();
  const [, id, token] = /#m\.(\d+)\.([\da-f]{48})/.exec(mail?.body ?? "") ?? [];
  return { mail: Number(id), token };
}

// must stay the first test: a Worker looks for due mails every ten minutes at most
describe("the weekly mail", () => {
  it("is written like that of the old server and goes out once", async () => {
    await studyFor(PAYING);
    await change("UPDATE enrollments SET package = 'kids' WHERE user_id = ?", PAYING);
    await studyForMail(PAYING, "de");
    await ask("/api/me/learn", { user: CHILD });
    await onBoth((side) => side.settled());
    await compareData();
    const mails = await current().sql("SELECT status, body FROM mail_log").all<Json>();
    expect(mails.results).toHaveLength(1);
    expect(mails.results[0]?.body).toMatch(/Nächste Einheit: Zahlen und Farben[\s\S]*fleißig/);
  });
});
const studyForMail = (user: number, lang: string) =>
  change(
    "INSERT INTO parent_mail (user_id, mail, lang, ok, created) VALUES (?, ?, ?, 1, ?)",
    user,
    `p${user}@example.com`,
    lang,
    ago(9),
  );

describe("the family", () => {
  it("shows the children with their day and report", async () => {
    for (const user of EVERYBODY) await family(user);
    await studyFor(PAYING);
    await change(
      "INSERT INTO family_accounts (user_id, kind, login, age, made_by, created) VALUES (?, 'child', 'adam1', 9, ?, 'x')",
      CHILD,
      MOTHER,
    );
    for (const [index, child] of [CHILD, PAYING, ENDED, PREVIEW, 7].entries()) await follow(MOTHER, child, 9 - index);
    await follow(FATHER, PAYING);
    for (const name of ["a1", "kids", "komplett", "unknown"]) {
      await subscribe(name, ["A1"], "A1", 5);
      const { body } = await family(MOTHER);
      expect((body.children as unknown[]).length).toBe(4);
    }
    const data = JSON.stringify({ name: { ar: "س", de: "Mein Paket" }, price_new: 5 });
    await change(
      "INSERT INTO packages2 (id, data, active, sort) VALUES ('a1', ?, 1, 1), ('kids', '{\"name\":\"Alt\"}', 0, 2)",
      data,
    );
    for (const name of ["a1", "kids"]) {
      await subscribe(name, ["A1"], "A1", 5);
      await family(MOTHER);
    }
    await saveSetting("access", { grace_days: 0 });
    await change('UPDATE enrollments SET "end" = ? WHERE user_id = ?', ago(1), PAYING);
    for (const user of EVERYBODY) await family(user);
  });

  it("makes accounts for children, six at most", async () => {
    const child = { act: "child", name: "Adam Ali Kamal", age: 9, login: " Adam.2016 ", password: "geheim" };
    for (const wrong of [
      { name: "A" },
      { age: 3 },
      { age: "18" },
      { login: "12345" },
      { login: "أدم" },
      { password: "x" },
    ]) {
      expect((await family(MOTHER, { ...child, ...wrong })).status).toBe(400);
    }
    for (const user of [PAYING, TRAINER, PREVIEW]) await family(user, { ...child, login: `kid.of.${user}` });
    for (let index = 1; index <= 7; index++) {
      const { status } = await family(MOTHER, {
        ...child,
        login: `kid${index}`,
        name: index === 2 ? "Lina" : child.name,
      });
      expect(status).toBe(index <= 6 ? 200 : 409);
    }
    expect((await family(FATHER, { ...child, login: "KID1" })).status).toBe(409);
    isSame(await accounts());
    await compareData();
    await family(MOTHER);
    await change("DELETE FROM users WHERE id > 8");
  });

  it("keeps nothing of the second account when two parents choose the same name at once", async () => {
    const body = { act: "child", name: "Adam", age: 9, login: "same.name", password: "geheim" };
    const answers = await Promise.all([MOTHER, FATHER].map((user) => current().send("/api/me/family", { user, body })));
    expect(answers.map(({ status }) => status).sort()).toEqual([200, 409]);
    const { results } = await current().sql("SELECT id FROM users WHERE name = 'Adam'").all();
    expect(results).toHaveLength(1);
    await change("DELETE FROM users WHERE id > 8");
    await change("DELETE FROM family_accounts");
    await change("DELETE FROM family_links");
  });

  it("lets a parent change the password only of an account it made", async () => {
    await change(
      "INSERT INTO family_accounts (user_id, kind, login, age, made_by, created) VALUES (?, 'child', 'adam1', 9, ?, 'x')",
      CHILD,
      MOTHER,
    );
    await follow(MOTHER, CHILD);
    await follow(MOTHER, PAYING);
    await follow(FATHER, CHILD);
    for (const user of [MOTHER, FATHER, TRAINER]) {
      for (const child of [CHILD, PAYING, 99]) {
        for (const password of ["short", "long enough"]) await family(user, { act: "pass", child, password });
      }
    }
    isSame(await accounts());
    for (const user of [CHILD, MOTHER, FATHER]) {
      for (const child of [CHILD, PAYING, 99]) await family(user, { act: "unlink", child });
    }
    for (const act of ["child", "pass", "link", "leave", "unlink"]) await family(CHILD, { act, parent: MOTHER });
    for (const act of ["toString", "", null, 5]) await family(MOTHER, { act });
    await compareData();
  });

  it("follows a student with a code that works once", async () => {
    const codeOf = async (user: number) => {
      const [before, after] = await onBoth((side) => side.send("/api/me/family", { user, body: { act: "code" } }));
      return Promise.all(
        [before, after].map(async (answer) => String(((await answer?.json()) as Json | undefined)?.code)),
      );
    };
    const link = async (user: number, codes: string[]) => {
      let index = 0;
      const answers = await onBoth(async (side) => {
        const answer = await side.send("/api/me/family?lang=en", { user, body: { act: "link", code: codes[index++] } });
        return { status: answer.status, body: await answer.json() };
      });
      isSame(answers);
      await compareData();
      return answers[1]?.status;
    };
    await codeOf(PAYING);
    const codes = await codeOf(PAYING);
    expect(codes[1]).toMatch(/^[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    expect(await link(PAYING, codes)).toBe(400);
    expect(
      await link(
        MOTHER,
        codes.map((code) => ` ${code.toLowerCase().replace("-", " ")}`),
      ),
    ).toBe(200);
    expect(await link(FATHER, codes)).toBe(404);
    const late = await codeOf(CHILD);
    await change("UPDATE family_codes SET exp = ?", Date.now() - 1);
    expect(await link(MOTHER, late)).toBe(404);
    for (let index = 3; index <= 10; index++) await link(MOTHER, ["x", "x"]);
    expect(await link(MOTHER, ["x", "x"])).toBe(429);
    for (const parent of [99, FATHER, MOTHER]) await family(PAYING, { act: "leave", parent });
    expect((await family(MOTHER)).body.children).toEqual([]);
  });

  it("gives the code to one of two parents who type it at the same moment", async () => {
    const answer = await current().send("/api/me/family", { user: PAYING, body: { act: "code" } });
    const { code } = (await answer.json()) as Json;
    const type = (user: number) => current().send("/api/me/family", { user, body: { act: "link", code } });
    const answers = await Promise.all([type(MOTHER), type(FATHER), type(PREVIEW)]);
    expect(answers.map(({ status }) => status).sort()).toEqual([200, 403, 404]);
    expect((await current().sql("SELECT * FROM family_links").all()).results).toHaveLength(1);
  });

  it("allows forty changes in an hour", async () => {
    for (let index = 0; index < 40; index++)
      await onBoth((side) => side.send("/api/me/family", { user: MOTHER, body: {} }));
    expect((await family(MOTHER, { act: "code" })).status).toBe(429);
  });
});

describe("what parents can open", () => {
  const access = (body: Json, user = PAYING) => ask("/api/me/parent?lang=en", { user, body });
  const read = (body: Json) => ask("/api/parent", { body });

  it("gives a private link, one at a time", async () => {
    await studyFor(PAYING);
    const linkOf = async (side: Side) => {
      const answer = await side.send("/api/me/parent", { user: PAYING, body: {} });
      return String(((await answer.json()) as Json).token);
    };
    const open = async (side: Side, token: string) => {
      const answer = await side.send("/api/parent", { body: { token } });
      return { status: answer.status, body: await answer.json() };
    };
    const first = await onBoth(linkOf);
    const second = await onBoth(linkOf);
    let index = 0;
    const answers = await onBoth((side) => open(side, second[index++] ?? ""));
    isSame(answers);
    expect(answers[1]?.status).toBe(200);
    expect(JSON.stringify(answers[1])).not.toMatch(/geheim|@|\+20/);
    expect((await open(current(), first[1] ?? "")).status).toBe(404);
    await change("UPDATE users SET status = 'blocked' WHERE id = ?", PAYING);
    expect((await open(current(), second[1] ?? "")).status).toBe(404);
    await change("UPDATE users SET status = 'active' WHERE id = ?", PAYING);
    await access({ off: 1 });
    expect((await open(current(), second[1] ?? "")).status).toBe(404);
    for (const token of ["", "x", "a".repeat(48), "A".repeat(48)]) expect((await read({ token })).status).toBe(404);
  });

  it("sends the weekly mail only after the owner of the address agreed", async () => {
    await studyFor(PAYING, false);
    expect((await access({ mail: "no address", lang: "de" })).status).toBe(400);
    for (const lang of ["de", "en", "xx"]) {
      await access({ mail: " Mutter@Example.com ", lang });
      await compareData();
    }
    expect((await access({ mail: "mutter@example.com" })).status).toBe(429);
    await access({ state: 1 });
    const link = await keyInMail(current());
    expect(await onBoth(keyInMail)).toEqual([link, link]);
    expect((await read(link)).status).toBe(404);
    expect((await read({ ...link, token: "a".repeat(48), act: "ok" })).status).toBe(404);
    expect((await read({ ...link, mail: CHILD, act: "ok" })).status).toBe(404);
    expect((await read({ ...link, act: "ok" })).status).toBe(200);
    await access({ state: 1 });
    expect((await read(link)).status).toBe(200);
    expect((await read({ ...link, act: "stop" })).status).toBe(200);
    expect((await read(link)).status).toBe(404);
    await access({ mail: "" });
    await onBoth(async (side) => {
      side.bindings = {};
    });
    expect((await access({ mail: "p@example.com" }, CHILD)).status).toBe(503);
    await access({ state: 1 }, CHILD);
    expect((await access({ state: 1 }, PREVIEW)).status).toBe(403);
  });

  it("limits how often it is tried", async () => {
    for (let index = 0; index < 20; index++) await both("/api/me/parent", { user: PAYING, body: { state: 1 } });
    expect((await access({ state: 1 })).status).toBe(429);
    for (let index = 0; index < 60; index++) await onBoth((side) => side.send("/api/parent", { body: { token: "x" } }));
    expect((await read({ token: "x" })).status).toBe(429);
  });
});
