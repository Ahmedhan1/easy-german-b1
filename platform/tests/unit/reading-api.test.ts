import { describe, expect, it } from "vitest";
import {
  both,
  CHILD,
  change,
  compareWorkers,
  current,
  EVERYBODY,
  type Json,
  ON_TRIAL,
  old,
  onBoth,
  PAYING,
  PREVIEW,
  type Side,
  saveSetting,
} from "./two-workers";

/** The daily reading answers and saves like the existing Worker. */
const ago = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();
const MAGAZINE = 1;
const PLAIN = 2;
const EXPIRED = 3;
const DRAFT = 4;
const PRACTICE = -5;
const ARTICLES = [MAGAZINE, PLAIN, EXPIRED, DRAFT, PRACTICE, 99];

const WORDS = [{ l: "Kurs", g: "der", k: 1, ar: "دورة" }, { l: "teilnehmen", k: 1 }, { l: "Tag" }];
const PARAGRAPHS = [
  ["Lina ", ["nimmt", 1], " jeden ", ["Tag", 2], " an einem ", ["Kurs", 0], " teil. Das ist gut! Ja?"],
  ["Ein ", ["Kurs", 0], " ohne Punkt"],
];
const QUIZ = [
  { q: "Was macht Lina?", o: ["Kurs", "Schlaf", "Sport"], a: 0, x: "Satz 1" },
  { q: "Wann?", o: ["nie", "jeden Tag"], a: 1 },
];
const PACK = {
  key: [{ l: "Kurs" }, { l: "teilnehmen" }, { l: "Beruf", ar: "مهنة" }],
  ar: "عنوان",
  audio: ["a"],
  talk: "?",
};

async function addArticles(side: Side) {
  const rows: Json[] = [
    { id: MAGAZINE, lv: "A2", topic: "mag:kurse", pack: JSON.stringify(PACK), cat: "Persönliche Entwicklung" },
    { id: 11, lv: "B1", topic: "mag:kurse", pack: JSON.stringify(PACK), cat: "KI", published_at: ago(1.5) },
    { id: PLAIN, lv: "A1", cat: "Unbekannt", published_at: ago(2), quiz: null, words: null, src: null },
    { id: EXPIRED, lv: "A1", published_at: ago(7.1), status: "archived", img: "/x.webp" },
    { id: DRAFT, lv: "A1", status: "draft", published_at: null },
    { id: PRACTICE, lv: "A1", by: "practice", published_at: `${ago(0).slice(0, 10)}T00:00:00.000Z` },
  ];
  for (const row of rows) {
    const article = {
      title: `Text ${row.id}`,
      paras: JSON.stringify(PARAGRAPHS),
      words: JSON.stringify(WORDS),
      quiz: JSON.stringify(QUIZ),
      src: JSON.stringify({ name: "Wikipedia", url: "https://example.org", lic: "CC" }),
      status: "published",
      published_at: ago(1),
      created: ago(1),
      ...row,
    };
    const names = Object.keys(article);
    const query = `INSERT INTO reading_articles (${names.join(", ")}) VALUES (${names.map(() => "?").join(", ")})`;
    await side.sql(query, ...Object.values(article)).run();
  }
  await side
    .sql("INSERT INTO magazine_days (day, key, created) VALUES (?, 'kurse', ?)", ago(0).slice(0, 10), ago(0))
    .run();
}

compareWorkers({
  tables: ["reading_progress", "user_vocab", "xp_events", "points", "reports"],
  prepare: addArticles,
  beforeEachTest: () => change("DELETE FROM settings"),
});

const get = (path: string, user?: number) => both(`/api/me/${path}`, user ? { user } : {});
const post = (path: string, user: number, body: unknown) => both(`/api/me/${path}`, { user, body });
const open = (id: number, user = PAYING) => get(`reading/a?id=${id}`, user);
const answer = (id: number, ans: unknown, user = PAYING) => post("reading/done", user, { id, ans });
const RIGHT = ["Kurs", "jeden Tag"];

describe("who may read", () => {
  const settings: [string, Json][] = [
    ["by default", {}],
    ["for everybody", { reading: { who: "all", practice: false, days: 30 } }],
    ["switched off", { reading: { enabled: false } }],
    [
      "not in the trial",
      { reading: { who: "all" }, plan_access: { sections: { read: { trial: false, pkgs: ["b1"] } } } },
    ],
    ["subscriptions never close", { access: { enforce_end: false } }],
  ];

  it.each(settings)("is the same for every account: %s", async (_, values) => {
    for (const [key, value] of Object.entries(values)) await saveSetting(key, value);
    for (const user of [...EVERYBODY, undefined]) {
      for (const path of ["reading", "vocab", "xp"]) await get(path, user);
      for (const id of ARTICLES) await get(`reading/a?id=${id}`, user);
    }
  });

  it("fails rather than opens when the rules of the packages cannot be read", async () => {
    await change("INSERT INTO settings (key, value) VALUES ('plan_access', '{broken')");
    const statuses = [old(), current()].map(
      async (side) => (await side.send("/api/me/reading", { user: PAYING })).status,
    );
    expect(await Promise.all(statuses)).toEqual([500, 503]);
  });

  it("lets a visitor with the cookie of the placement test read, not one with a changed cookie", async () => {
    await saveSetting("reading", { who: "all" });
    const until = Date.now() + 60_000;
    for (const cookie of [`ddt=${until}.7.wrong`, "ddt=", `ddt=${until}`]) {
      await both("/api/me/reading", { user: PAYING, headers: { Cookie: cookie } });
    }
  });
});

describe("an article", () => {
  it("shows the answers only after the quiz is passed", async () => {
    await open(MAGAZINE);
    const failed = await answer(MAGAZINE, ["Schlaf", "nie"]);
    expect(failed.body).toMatchObject({ pass: false, keys: null, xp: 0 });
    await open(MAGAZINE);
    const passed = await answer(MAGAZINE, RIGHT);
    expect(passed.body).toMatchObject({ pass: true, score: 100, xp: 55, streak: 1 });
    await open(MAGAZINE);
    await get("reading", PAYING);
    await get("xp", PAYING);
  });

  it("gives points once", async () => {
    await answer(MAGAZINE, RIGHT);
    expect((await answer(MAGAZINE, RIGHT)).body.xp).toBe(0);
    expect((await answer(PLAIN, [])).body.xp).toBe(15);
    expect((await answer(MAGAZINE, RIGHT, PREVIEW)).body.xp).toBe(0);
    await saveSetting("reading", { pass: 50, xp: { read: 0, day: 0 } });
    await answer(11, ["Kurs", 7]);
    await answer(11, "Kurs");
  });

  it("stays readable for those who opened it, without points", async () => {
    expect((await open(EXPIRED)).status).toBe(404);
    await change(
      "INSERT INTO reading_progress (user_id, article_id, opened) VALUES (?, ?, ?)",
      PAYING,
      EXPIRED,
      ago(5),
    );
    expect((await open(EXPIRED)).status).toBe(200);
    expect((await answer(EXPIRED, RIGHT)).body).toMatchObject({ expired: true, xp: 0 });
    expect((await open(DRAFT)).status).toBe(404);
    expect((await open(DRAFT, PREVIEW)).status).toBe(200);
  });

  it("allows 60 tries and 20 reports", async () => {
    const until = (seconds: number) => Math.floor(Date.now() / 1000 / seconds);
    await change("INSERT INTO hits (k, n, exp) VALUES (?, 60, 9e9)", `rdq:${PAYING}:${MAGAZINE}:${until(21_600)}`);
    expect((await answer(MAGAZINE, RIGHT)).status).toBe(429);
    const report = { a: MAGAZINE, pi: 0, ti: "1", note: " wrong " };
    expect((await post("reading/report", PAYING, report)).status).toBe(200);
    await change("INSERT OR REPLACE INTO hits (k, n, exp) VALUES (?, 20, 9e9)", `rdrep:${PAYING}:${until(86_400)}`);
    expect((await post("reading/report", PAYING, report)).status).toBe(429);
    expect((await post("reading/report", PAYING, { a: 99 })).status).toBe(404);
  });

  it("counts the days in a row", async () => {
    for (const days of [1, 2, 3, 5]) {
      const event = `day:${ago(days).slice(0, 10)}`;
      await change("INSERT INTO xp_events (user_id, ev, pts, created) VALUES (?, ?, 10, ?)", PAYING, event, ago(days));
    }
    expect((await get("xp", PAYING)).body.streak).toBe(3);
    expect((await answer(MAGAZINE, RIGHT)).body.streak).toBe(4);
  });
});

describe("the words of a student", () => {
  const save = (body: Json, user = PAYING) => post("vocab", user, { a: MAGAZINE, ...body });

  it("come from the stored text", async () => {
    for (const [pi, ti] of [
      [0, 1],
      [0, 3],
      [0, 5],
      [1, 1],
    ]) {
      expect((await save({ pi, ti, l: "forged" })).status).toBe(200);
    }
    for (const place of [{ pi: 0, ti: 0 }, { pi: 7, ti: 1 }, { ti: 99 }, { a: 99 }]) await save(place);
    await save({ a: PLAIN, pi: 0, ti: 1 });
    expect((await save({ all: true })).body).toEqual({ ok: true, n: 3 });
    await save({ all: true, a: PLAIN });
    await save({ all: true }, CHILD);
  });

  it("are listed, searched and repeated in growing distances", async () => {
    await save({ all: 1 });
    await save({ pi: 0, ti: 3 });
    // stored within the same millisecond they would have no order
    await change(
      `UPDATE user_vocab SET created = '2026-12-01T10:00:0' || length(lemma) % 10 || '.000Z',
        due = '2026-12-01T10:00:0' || length(lemma) % 10 || '.000Z'`,
    );
    const filters = [
      "",
      "?q=kurs",
      "?q=%25",
      "?q=xyz",
      "?lv=A2",
      "?lv=B1",
      "?lv=Z",
      "?st=due",
      "?st=learned",
      "?page=1",
      "?page=-3",
    ];
    for (const filter of filters) await get(`vocab${filter}`, PAYING);
    const idOf = async (side: Side) =>
      (await side.sql("SELECT id FROM user_vocab WHERE lemma = 'Kurs'").first<{ id: number }>())?.id;
    await onBoth(async (side) => {
      const id = await idOf(side);
      side.rewrite = (body) => body.replace('"<Kurs>"', String(id));
    });
    const boxes: unknown[] = [];
    for (const ok of [1, 1, 1, 1, 1, 1, 1, 0, 1]) {
      boxes.push((await post("vocab/review", PAYING, { id: "<Kurs>", ok })).body.box);
    }
    expect(boxes).toEqual([1, 2, 3, 4, 5, 6, 6, 0, 1]);
    await get("vocab?st=due", PAYING);
    await post("vocab/review", PREVIEW, { id: "<Kurs>", ok: 1 });
    await post("vocab/del", PREVIEW, { id: "<Kurs>" });
    await post("vocab/del", PAYING, { id: "<Kurs>" });
    await post("vocab/review", PAYING, { id: "<Kurs>", ok: 1 });
  });

  it("have a limit", async () => {
    await change(
      "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 5000) INSERT INTO user_vocab (user_id, lemma, created) SELECT ?, 'w' || i, ? FROM n",
      PAYING,
      ago(0),
    );
    expect((await save({ pi: 0, ti: 1 })).body.error).toBe("full");
    await save({ all: true });
  });
});

it("refuses what is no JSON or too large", async () => {
  await post("vocab", PAYING, "{");
  await post("reading/done", PAYING, { note: "x".repeat(9000) });
  await post("reading/done", ON_TRIAL, { id: MAGAZINE });
});
