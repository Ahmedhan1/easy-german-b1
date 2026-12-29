import { describe, expect, it } from "vitest";
import {
  ask,
  both,
  change,
  compareData,
  compareWorkers,
  EVERYBODY,
  NEWCOMER,
  ON_TRIAL,
  onBoth,
  PAYING,
  PREVIEW,
  saveSetting,
} from "./two-workers";

/** Messages, corrections, notices, the conversation with the assistant and the ranking: like the existing Worker. */
const ago = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();
const LICENCE = "abcd-efgh 2345";

compareWorkers({
  tables: ["messages", "notices", "work_notes", "coach_chat", "submissions", "student_work", "exams", "book_progress"],
  prepare: async (side) => {
    await side.sql("UPDATE users SET lic_key = ? WHERE id = ?", LICENCE, PAYING).run();
    await side.uploads.put("msgs/mine.webm", "0123456789", { customMetadata: { who: `u${PAYING}` } });
    await side.uploads.put("msgs/other.webm", "0123456789", { customMetadata: { who: "u99" } });
    await side.uploads.put("notes/trainer.webm", "0123456789");
  },
  beforeEachTest: () => change("DELETE FROM service_state"),
});

const get = (path: string, user = PAYING) => both(`/api/me/${path}`, { user });
const post = (path: string, body: unknown, user = PAYING) => both(`/api/me/${path}`, { user, body });

describe("messages", () => {
  const texts = [
    { body: "Hallo" },
    { body: "  Frage  ", go: "#write/A1/3", q: "Welche Übung?", topic: "hw" },
    { body: "Im Buch", go: "/band3/#k2/practice/e1", topic: "nonsense" },
    { body: "Woanders", go: "https://example.com/" },
    { body: 7 },
    { body: "" },
    {},
    { body: "x".repeat(6001) },
    { audio_key: "msgs/mine.webm" },
    { audio_key: "msgs/other.webm" },
    { audio_key: "msgs/none.webm", body: "ohne" },
    { audio_key: "../secret" },
  ];

  it("are taken, refused and listed in the same way", async () => {
    for (const user of [PAYING, NEWCOMER]) for (const text of texts) await post("messages", text, user);
    await post("messages?lang=de", { body: "x".repeat(6001) });
    for (const user of [...EVERYBODY]) await get("messages", user);
    await both("/api/me/messages");
    await get("messages?band=3");
    await get("messages?band=30");
  });

  it("get a first answer of the assistant, once", async () => {
    await onBoth(async (side) => (side.bindings = { AI_MOCK: "1" }));
    const texts: [string, string | null, string | null][] = [
      ["Was heißt [Haus]?", null, null],
      ["كيف أكتب رسالة؟", "Übung {3} `x`", "hw"],
      ["Das Video lädt nicht", null, "tech"],
      ["Kann ich die Stunde verschieben?", null, "sess"],
      ["?", null, null],
      ["Und jetzt?", null, null],
    ];
    await change("DELETE FROM sqlite_sequence WHERE name = 'messages'");
    for (const [body, q, topic] of texts)
      await change(
        "INSERT INTO messages (user_id, created, sender, body, q, topic) VALUES (?,?,'student',?,?,?)",
        ...[PAYING, ago(1), body, q, topic],
      );
    for (const id of [1, 2, 3, 4, 5, 1, 99, 0]) await post("messages/ai", { id });
    await post("messages/ai", { id: 1 }, NEWCOMER);
    await post("messages/ai", {});
    await saveSetting("ai", { enabled: true, chat: false });
    expect((await post("messages/ai", { id: 6 })).body).toEqual({ ok: true, reply: null });
    await change("DELETE FROM settings WHERE key = 'ai'");
    await change(
      "INSERT OR REPLACE INTO hits (k, n, exp) VALUES (?, 40, 99999999999)",
      `am:${PAYING}:${Math.floor(Date.now() / 86_400_000)}`,
    );
    expect((await post("messages/ai", { id: 6 })).body).toEqual({ ok: true, reply: null });
    await change("DELETE FROM hits");
    expect((await post("messages/ai", { id: 6 })).body.reply).toMatchObject({ sender: "ai", re: 6 });
    await both("/api/me/messages/ai", { body: { id: 1 } });
    await onBoth(async (side) => (side.bindings = {}));
  });

  it("count as read when they are shown, in a book only those of the book", async () => {
    const add = (user: number, sender: string, go: string | null, re: number | null) =>
      change(
        "INSERT INTO messages (user_id, created, sender, body, go, re) VALUES (?,?,?,'x',?,?)",
        user,
        ago(1),
        sender,
        go,
        re,
      );
    await change("DELETE FROM sqlite_sequence WHERE name = 'messages'");
    await add(PAYING, "student", "/band3/#k2", null);
    await add(PAYING, "trainer", null, 1);
    await add(PAYING, "trainer", null, null);
    await add(NEWCOMER, "trainer", null, null);
    await change("INSERT INTO notices (user_id, created, k, d) VALUES (?, ?, 'msg', '{\"t\":1}')", PAYING, ago(1));
    await change("INSERT INTO notices (user_id, created, k, d) VALUES (?, ?, 'note', 'broken')", PAYING, ago(1));
    expect((await get("notices")).body.unread).toBe(2);
    await get("messages?band=3");
    expect((await get("notices")).body.unread).toBe(1);
    await get("messages");
    expect((await get("notices")).body.unread).toBe(0);
  });

  it("have a limit for each day", async () => {
    const day = Math.floor(Date.now() / 86_400_000);
    await change("INSERT INTO hits (k, n, exp) VALUES (?, 300, 9e9)", `msg:${PAYING}:${day}`);
    for (const language of ["", "?lang=en", "?lang=xx"]) {
      expect((await post(`messages${language}`, { body: "zu viel" })).status).toBe(429);
    }
  });
});

describe("corrections", () => {
  const addWorks = async () => {
    const add = (query: string, ...values: unknown[]) => change(query, ...values);
    const homework: [number, string, string | null, string | null][] = [
      [1, "Übung 1: a\nÜbung 2.1 (Dativ): b\nVideo 2: 3/5", '["book",3,"k2","A1-2"]', "book"],
      [2, "Seite", '["book",103,"17-2","A1-2"]', "book"],
      [3, "Text", '["write","A1",4]', "plan"],
      [4, "Memo", '["u3","memo"]', "hire"],
      [5, "Nachsprechen", null, "shadow"],
      [6, "Übung 1: a\n■ neu", '["book",3,"k2"]', "book"],
      [7, "frei", "{broken", null],
    ];
    await add("DELETE FROM assignments");
    for (const [id, text, ref, src] of homework) {
      await add(
        "INSERT INTO assignments (id, level, title, task, ref, src) VALUES (?, 'A1', ?, 'Aufgabe', ?, ?)",
        id,
        `T${id}`,
        ref,
        src,
      );
      await add(
        "INSERT INTO submissions (id, user_id, assignment_id, created, text, audio_key, grade, status, feedback) VALUES (?,?,?,?,?,?,80,'done','Gut')",
        id,
        PAYING,
        id,
        ago(id),
        text,
        id === 4 ? "msgs/mine.webm" : null,
      );
    }
    await add("INSERT INTO submissions (id, user_id, assignment_id, created) VALUES (20, ?, 99, ?)", PAYING, ago(1));
    const exercises: [string, string | null][] = [
      ["gram", "g1"],
      ["write", "A1#2"],
      ["book", "3-memo"],
      ["book", "3-e1"],
      ["book", "x"],
      ["kids", "u1-read"],
      ["hire", "u4"],
      ["voc", "v"],
      ["beruf", "b"],
    ];
    for (const [index, [kind, item]] of exercises.entries()) {
      const data = index % 2 ? '{"q":[["Frage","a",1,"a"]]}' : '{"text":"Mein Text","task":"Schreib"}';
      await add(
        "INSERT INTO student_work (id, user_id, at, k, lv, item, score, data) VALUES (?,?,?,?,'A1',?,50,?)",
        index + 1,
        PAYING,
        ago(1),
        kind,
        item,
        data,
      );
    }
    await add(
      "INSERT INTO exams (id, user_id, created, level, score, detail) VALUES (1, ?, ?, 'A1', 70, ?)",
      PAYING,
      ago(1),
      '{"writing":"Brief","audio_key":"msgs/mine.webm"}',
    );
    const book = {
      kb: { a: { "A1-2:17": "Antwort" } },
      notes: { "2:e1:0": "Notiz", "2:w": '[[0,0,"Das"],[0,0,"Haus"]]' },
      ex: { "2:w1": { got: 3, max: 4 }, "2:e5": { got: 0, max: 0 } },
    };
    for (const band of [3, 21, 77, 103, 110]) {
      await add(
        "INSERT INTO book_progress (lic_key, band, data, updated) VALUES ('ABCD-EFGH-2345', ?, ?, ?)",
        band,
        JSON.stringify(book),
        band === 21 ? 0 : 1.7e12,
      );
    }
  };
  const works = [
    ...[1, 2, 3, 4, 5, 6, 7, 20, 99].map((id) => `src=sub&id=${id}`),
    ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 99].map((id) => `src=work&id=${id}`),
    "src=exam&id=1",
    "src=exam&id=2",
    ...[
      "3.2:e1:0",
      "3.2:w",
      "3.2:w1",
      "3.2:e5",
      "3.9:e1",
      "21.2:e1:0",
      "77.2:w1",
      "103.A1-2:17",
      "110.A1-2:17",
      "9.2:w",
      "x",
    ].map((id) => `src=book&id=${id}`),
    "src=other&id=1",
  ];

  it("show the work as it is, whatever it is", async () => {
    await addWorks();
    for (const work of works) await get(`notes?${work}`);
    for (const work of works.slice(0, 3)) await get(`notes?${work}`, PREVIEW);
  });

  it("are listed, seen and ticked", async () => {
    await addWorks();
    const add = (src: string, id: string, quote: string, title: string) =>
      change(
        "INSERT INTO work_notes (user_id, created, by_role, src, src_id, part, a, b, quote, fix, body, title) VALUES (?,?,'trainer',?,?,'t',1,3,?,'fix','body',?)",
        PAYING,
        ago(1),
        src,
        id,
        quote,
        title,
      );
    await change("DELETE FROM sqlite_sequence WHERE name = 'work_notes'");
    await add("sub", "3", "ein Zitat ".repeat(20), "Hausaufgabe");
    await add("sub", "3", "noch eins", "Hausaufgabe");
    await add("work", "1", "", "Aus dem Titel der Korrektur");
    await get("notes");
    await get("notes?src=sub&id=3");
    await get("notes?src=work&id=1");
    await post("notes", { done: 1 });
    await post("notes", { done: 2 }, PREVIEW);
    await get("notes");
    await post("notes", { done: 1, off: 1 });
    await post("notes", { done: 3 });
  });
});

it("ticks one notice, or all of them", async () => {
  await change("DELETE FROM sqlite_sequence WHERE name = 'notices'");
  for (const user of [PAYING, PAYING, PAYING, NEWCOMER]) {
    await change("INSERT INTO notices (user_id, created, k, d, go) VALUES (?, ?, 'plan', '{}', '#plan')", user, ago(1));
  }
  for (const body of [{}, { id: 1 }, { id: 4 }, { all: true }]) await post("notices", body);
});

it("keeps the conversation with the assistant", async () => {
  for (const user of [PAYING, PREVIEW]) await post("coach", { q: " Was heißt das? ", a: "Das heißt …" }, user);
  await post("coach", { q: "", a: "nichts gefragt" });
  await post("coach", { q: "ohne Antwort" });
  await get("coach");
  await change(
    "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 420) INSERT INTO coach_chat (user_id, at, q) SELECT ?, ?, 'q' || i FROM n",
    PAYING,
    ago(0.2),
  );
  await post("coach", { q: "eine zu viel" });
  await get("coach");
  await get("coach?before=60");
  await get("coach?before=x");
});

describe("the ranking", () => {
  const give = async (user: number, points: number, at = ago(0)) =>
    change("INSERT INTO points (user_id, created, pts, reason) VALUES (?, ?, ?, 'x')", user, at, points);
  const month = `${ago(0).slice(0, 7)}-01T00:00:00.000Z`;

  it("shows the best ten of the month and the own place below them", async () => {
    for (let id = 100; id < 116; id++) {
      const email = id === 105 ? "qa@example.com" : `s${id}@students.de`;
      const name = id === 106 ? "Test Konto" : id === 107 ? "Einzeln" : `Vorname${id} Nachname`;
      await change(
        "INSERT OR IGNORE INTO users (id, created, name, email, role) VALUES (?,?,?,?,?)",
        id,
        month,
        name,
        email,
        id === 108 ? "trainer" : "student",
      );
      await give(id, id * 10, month);
    }
    await give(PAYING, 5);
    await give(PAYING, 5000, "2020-01-01T00:00:00.000Z");
    await give(ON_TRIAL, 1105);
    for (const user of EVERYBODY) {
      await change("DELETE FROM service_state");
      await get("leaderboard", user);
    }
  });
});

it("is refused without a session", async () => {
  await saveSetting("reading", {});
  for (const path of ["messages", "notices", "notes", "coach", "leaderboard", "note-audio?id=1", "msg-audio?id=1"]) {
    expect((await ask(`/api/me/${path}`)).status).toBe(401);
  }
  await compareData();
});
