import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cairoDay, cairoMoment, dayAfter } from "../../src/shared/cairo";
import {
  addRecording,
  ask as askBoth,
  both,
  type Call,
  CHILD,
  change,
  compareData,
  compareWorkers,
  current,
  ENDED,
  type Json,
  onBoth,
  PAYING,
  PREVIEW,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** Live sessions, the times of the trainers, the week of a student, and the daily clean-up. */
compareWorkers({
  tables: [
    ...["slots", "bookings", "avail_rules", "avail_off", "live_rooms", "live_visits", "points"],
    ...["notices", "messages", "audit", "session_log", "settings", "submissions", "course_tries", "student_work"],
    ...["work_notes", "assignments", "exams"],
  ],
});

const ADMIN = { staff: "admin" };
const AS_TRAINER = { staff: String(TRAINER) };
const OTHER_TRAINER = 60;
const AS_OTHER = { staff: String(OTHER_TRAINER) };

const DAY_MS = 86_400_000;
const MEET = "https://meet.google.com/abc-defg-hij";
const TODAY = cairoDay(new Date().toISOString());
const at = (days: number) => new Date(Date.now() + days * DAY_MS).toISOString();
/** An hour in Cairo, some days from now. */
const then = (days: number, time = "10:00") => (cairoMoment(dayAfter(TODAY, days), time) as Date).toISOString();
const get = (address: string, call: Call = ADMIN) => askBoth(`/api/admin/${address}`, call);

/** The rows with their exact times: compareData() only sees that there is a time. */
async function sameTimes() {
  const [before, now] = await onBoth(async (side) => [
    (await side.sql("SELECT id, starts_at, minutes, booked, host, rule_id, only_user, own, title FROM slots").all())
      .results,
    (await side.sql("SELECT id, slot_id, user_id, status, attended, note FROM bookings").all()).results,
    (await side.sql("SELECT host, from_day, to_day, at, note FROM avail_off").all()).results,
    (await side.sql("SELECT user_id, k, ref, d, go FROM notices").all()).results,
    (await side.sql("SELECT user_id, sender, body FROM messages").all()).results,
    // the old server also notes there which tables it has made
    (await side.sql("SELECT k, v FROM service_state WHERE k <> 'tables' ORDER BY k").all()).results,
  ]);
  expect(now).toEqual(before);
}
async function post(address: string, body: Json, call: Call = ADMIN) {
  const result = await both(`/api/admin/${address}`, { ...call, body });
  await sameTimes();
  return result;
}
const slot = (id: number, startsAt: string, more: Json = {}) => {
  const row = { id, starts_at: startsAt, minutes: 45, kind: "session", capacity: 1, booked: 0, host: TRAINER, ...more };
  const names = Object.keys(row);
  return change(
    `INSERT INTO slots (${names.join()}) VALUES (${names.map(() => "?").join()})`,
    ...(Object.values(row) as string[]),
  );
};
const booking = async (id: number, slotId: number, user = PAYING) => {
  await change(
    "INSERT INTO bookings (id, slot_id, created, user_id, status) VALUES (?,?,?,?,'booked')",
    id,
    slotId,
    at(0),
    user,
  );
  await change("UPDATE slots SET booked = booked + 1 WHERE id = ?", slotId);
};
const room = (host: number, address = MEET) =>
  change("INSERT INTO service_state (k, v, at) VALUES (?, ?, ?)", `room:${host}`, address, at(0));

beforeEach(async () => {
  await change("UPDATE users SET trainer_id = ? WHERE id = ?", TRAINER, PAYING);
  await change("UPDATE enrollments SET sessions_total = 4, start = ? WHERE user_id = ?", at(-20), PAYING);
  await change(
    `INSERT OR IGNORE INTO users (id, created, name, email, role, status)
      VALUES (${OTHER_TRAINER}, ?, 'Berta', 'berta@example.com', 'trainer', 'active')`,
    at(0),
  );
  await change("UPDATE users SET trainer_id = ? WHERE id = ?", OTHER_TRAINER, CHILD);
  await change("DELETE FROM service_state");
  await change("DELETE FROM sqlite_sequence");
});
afterEach(() => {
  vi.useRealTimers();
});

describe("live sessions", () => {
  it("shows the rooms, the trainers, the sessions and who comes", async () => {
    await room(TRAINER);
    await slot(1, at(1), { level: "A1", week: 2, title: "Hallo" });
    await slot(2, at(-3), { host: null });
    await slot(3, at(-20));
    await slot(4, at(2), { kind: "consult" });
    await booking(1, 1);
    await booking(2, 2, CHILD);
    await change(
      "INSERT INTO live_rooms (slot_id, started, note, rec_url) VALUES (2, ?, 'gut', 'https://x.de/1')",
      at(-3),
    );
    await change("INSERT INTO live_visits (slot_id, user_id, joined) VALUES (2, ?, ?)", CHILD, at(-3));
    const { body } = await get("sessions");
    expect(body.slots).toHaveLength(2);
    expect(body.bookings).toHaveLength(2);
    expect((await get("sessions", AS_TRAINER)).body.room).toBe(MEET);
    await get("sessions", { user: PAYING });
  });

  it("gives points for coming once", async () => {
    await slot(1, at(-0.1));
    await booking(1, 1);
    await post("sessions", { attend: 1 }, AS_TRAINER);
    await post("sessions", { attend: 1 }, AS_TRAINER);
    await post("sessions", { attend: 99 }, AS_TRAINER);
    const { results } = await current().sql("SELECT pts FROM points").all();
    expect(results).toEqual([{ pts: 10 }]);
  });

  it("keeps the room of a trainer", async () => {
    for (const address of [
      MEET,
      "https://example.com/x",
      "",
      "http://meet.google.com/abc-defg",
      " https://us02web.zoom.us/j/1234 ",
    ])
      await post("sessions", { room: address }, AS_TRAINER);
  });

  it("opens a session in the room of its trainer or of who stands in", async () => {
    await slot(1, at(0.01));
    await slot(2, at(3));
    await slot(3, at(0), { link: "https://teams.microsoft.com/l/meetup/1" });
    expect((await post("sessions", { open: 1 }, AS_OTHER)).status).toBe(400);
    await room(OTHER_TRAINER);
    for (const id of [1, 1, 2, 3, 99]) await post("sessions", { open: id }, AS_OTHER);
    const { results } = await current().sql("SELECT slot_id FROM live_rooms ORDER BY slot_id").all();
    expect(results).toEqual([{ slot_id: 1 }, { slot_id: 3 }]);
  });

  it("stores the note and the recording afterwards", async () => {
    await slot(1, at(-1));
    await post("sessions", { after: 1, note: " gut ", rec_url: "https://drive.google.com/file/1" }, AS_TRAINER);
    await post("sessions", { after: 1, note: "", rec_url: "" }, AS_TRAINER);
    await post("sessions", { after: 1, rec_url: "javascript:alert(1)" }, AS_TRAINER);
    await post("sessions", { after: 9, note: "x" }, AS_TRAINER);
  });

  it("cancels a session, and every student reads about it", async () => {
    await slot(1, at(2), { capacity: 6 });
    await slot(2, at(-2));
    await booking(1, 1);
    await booking(2, 1, CHILD);
    expect((await post("sessions", { cancel: 1 }, AS_TRAINER)).status).toBe(403);
    await saveSetting("trainer_perms", { [TRAINER]: ["sessions"] });
    expect((await post("sessions", { cancel: 1 }, AS_TRAINER)).body.students).toBe(2);
    expect((await post("sessions", { cancel: 2 })).status).toBe(400);
    expect((await post("sessions", { cancel: 1 })).status).toBe(404);
  });

  it("adds, changes and deletes sessions", async () => {
    const more = { level: "A2", week: 3, title: "Übung", link: MEET, capacity: 8, minutes: 60, host: TRAINER };
    expect((await post("sessions", { starts: [at(1), "nie", at(2)], ...more })).body.added).toBe(2);
    await post("sessions", { starts: [at(3)], level: "HIRE", week: 3 });
    await post("sessions", { starts: [at(4)], level: "Z9", week: 40, capacity: 0 });
    expect((await post("sessions", { starts: [at(5)] }, AS_TRAINER)).status).toBe(403);
    expect((await post("sessions", { delete: 1 }, AS_TRAINER)).status).toBe(403);
    await saveSetting("trainer_perms", { [TRAINER]: ["sessions"] });
    await post("sessions", { starts: [at(5)], host: OTHER_TRAINER }, AS_TRAINER);
    await post("sessions", { update: 1, link: "https://zoom.us/j/99887766" }, AS_TRAINER);
    await booking(1, 1);
    await post("sessions", { delete: 1 });
    await post("sessions", { delete: 2 });
    await post("sessions", {});
  });
});

describe("the times of a trainer", () => {
  it("makes sessions of the fixed hours for four weeks", async () => {
    const { body } = await post(
      "times",
      { add: { dows: [0, 1, 2, 3, 4, 5, 6, 6, 9], hm: "18:30", capacity: 2 } },
      AS_TRAINER,
    );
    expect(Number(body.added)).toBeGreaterThan(26);
    await get("times", AS_TRAINER);
    await get(`times?user=${PAYING}`);
    await get(`times?host=${TRAINER}`);
    await get("times");
    expect((await get(`times?user=${CHILD}`, AS_TRAINER)).status).toBe(403);
  });

  it("refuses what cannot be a fixed hour", async () => {
    await post("times", { add: { dows: [2], hm: "18:00", minutes: 60, level: "A1", title: "Sprechen" } }, AS_TRAINER);
    for (const add of [
      ...[
        { dows: [2], hm: "18:30" },
        { dows: [2], hm: "17:30" },
        { dows: [], hm: "10:00" },
        { dows: [1], hm: "25:00" },
      ],
      ...[{ dows: [2], hm: "19:00", minutes: 5, capacity: 99, level: "X" }, { hm: "10:00" }],
    ])
      await post("times", { add }, AS_TRAINER);
    expect((await post("times", { add: { dows: [1], hm: "10:00" } })).status).toBe(400);
    await post("times", { host: OTHER_TRAINER, add: { dows: [2], hm: "18:30" } });
    await post("times", {}, AS_TRAINER);
  });

  it("goes around other sessions and does not come back after it was taken away", async () => {
    await slot(1, then(3, "18:30"));
    await post("times", { add: { dows: [0, 1, 2, 3, 4, 5, 6], hm: "18:00" } }, AS_TRAINER);
    const { results } = await current()
      .sql("SELECT id FROM slots WHERE rule_id IS NOT NULL ORDER BY starts_at")
      .all<Json>();
    const [first, second] = results.map(({ id }) => Number(id));
    await booking(1, Number(second));
    await post("times", { skip: first }, AS_TRAINER);
    expect((await post("times", { skip: second }, AS_TRAINER)).status).toBe(409);
    expect((await post("times", { skip: first }, AS_OTHER)).status).toBe(404);
    await post("times", { undo: 0 }, AS_TRAINER);
    expect((await post("times", { del: 1 }, AS_TRAINER)).body.ok).toBe(true);
  });

  it("knows days off", async () => {
    await post("times", { add: { dows: [0, 1, 2, 3, 4, 5, 6], hm: "09:00" } }, AS_TRAINER);
    await slot(500, then(5, "23:30"));
    await booking(1, 500);
    const off = { from: dayAfter(TODAY, 4), to: dayAfter(TODAY, 6), note: "Urlaub" };
    expect((await post("times", { off }, AS_TRAINER)).body).toMatchObject({ removed: 3, booked: 1 });
    await get("times", AS_TRAINER);
    await post("times", { off: { from: dayAfter(TODAY, 9) } }, AS_TRAINER);
    for (const wrong of [{ from: "morgen" }, { from: off.to, to: off.from }, { from: TODAY, to: dayAfter(TODAY, 200) }])
      expect((await post("times", { off: wrong }, AS_TRAINER)).status).toBe(400);
    expect((await post("times", { undo: 1 }, AS_TRAINER)).body.added).toBe(3);
  });

  it("adds a single time", async () => {
    await post("times", { once: { at: at(2), title: "Extra", level: "B1", capacity: 3 } }, AS_TRAINER);
    expect((await post("times", { once: { at: at(2.01) } }, AS_TRAINER)).status).toBe(409);
    for (const wrong of [at(-1), at(500), "x"]) await post("times", { once: { at: wrong } }, AS_TRAINER);
  });
});

describe("a session for one student", () => {
  it("books a free time", async () => {
    await slot(1, then(2), { own: 1 });
    await slot(2, then(2, "10:15"), { host: OTHER_TRAINER });
    await slot(3, then(60));
    await slot(4, then(4), { capacity: 5, title: "Gruppe" });
    expect((await post("book", { user: PAYING, slot: 1, title: "Dativ" }, AS_TRAINER)).status).toBe(200);
    expect((await post("book", { user: PAYING, slot: 1 }, AS_TRAINER)).status).toBe(409);
    expect((await post("book", { user: PAYING, slot: 2 }, AS_TRAINER)).status).toBe(404);
    expect((await post("book", { user: PAYING, slot: 2 })).status).toBe(409);
    expect((await post("book", { user: PAYING, slot: 3 })).status).toBe(400);
    await post("book", { user: PAYING, slot: 4, title: "Ich" });
    expect((await post("book", { user: CHILD, slot: 4 }, AS_TRAINER)).status).toBe(403);
    expect((await post("book", { user: PREVIEW, slot: 4 })).status).toBe(403);
  });

  it("stops when the package has no session left", async () => {
    await change("UPDATE enrollments SET sessions_total = 1 WHERE user_id = ?", PAYING);
    await slot(1, then(2));
    await slot(2, then(3));
    await post("book", { user: PAYING, slot: 1 });
    expect((await post("book", { user: PAYING, slot: 2 })).status).toBe(400);
    expect((await post("book", { user: PAYING, at: then(4) }, AS_TRAINER)).status).toBe(400);
  });

  it("makes a new session, and free hours give way", async () => {
    await slot(1, then(2, "10:30"), { own: 1 });
    await slot(2, then(2, "14:00"), { own: 1 });
    expect((await post("book", { user: PAYING, at: then(2), title: "Neu", minutes: 60 }, AS_TRAINER)).status).toBe(200);
    const { results } = await current().sql("SELECT id FROM slots ORDER BY id").all();
    expect(results).toEqual([{ id: 2 }, { id: 3 }]);
    expect((await post("book", { user: PAYING, at: then(2, "10:30") }, AS_TRAINER)).status).toBe(409);
    await post("book", { user: PAYING, at: then(3), host: OTHER_TRAINER, minutes: 45 });
    await post("book", { user: PAYING, at: at(-1) });
    expect((await post("book", { user: PAYING, at: at(45) })).status).toBe(400);
    expect((await post("book", { user: ENDED, at: then(3) })).status).toBe(400);
  });

  it("moves a session of its own and a place in a group", async () => {
    await slot(1, then(2), { rule_id: 7, own: 1 });
    await slot(2, then(3), { capacity: 4 });
    await slot(3, then(5, "10:15"), { own: 1 });
    await booking(1, 1);
    await booking(2, 2);
    await booking(3, 2, CHILD);
    await change("INSERT INTO live_rooms (slot_id, reminded) VALUES (1, ?)", at(0));
    expect((await post("book", { move: 1, at: then(5), title: "Später" }, AS_TRAINER)).status).toBe(200);
    expect((await post("book", { move: 2, at: then(5, "10:30") }, AS_TRAINER)).status).toBe(409);
    expect((await post("book", { move: 2, at: then(6), minutes: 30 }, AS_TRAINER)).status).toBe(200);
    expect((await post("book", { move: 2, at: then(7) }, AS_TRAINER)).status).toBe(404);
    expect((await post("book", { move: 3, at: then(7) }, AS_TRAINER)).status).toBe(403);
  });

  it("cancels a booking", async () => {
    await slot(1, then(2), { only_user: PAYING });
    await slot(2, at(-0.01));
    await slot(3, then(3), { host: OTHER_TRAINER });
    for (const id of [1, 2, 3]) await booking(id, id);
    expect((await post("book", { cancel: 1 }, AS_TRAINER)).status).toBe(200);
    expect((await post("book", { cancel: 1 }, AS_TRAINER)).status).toBe(404);
    expect((await post("book", { cancel: 2 }, AS_TRAINER)).status).toBe(400);
    expect((await post("book", { cancel: 3 }, AS_TRAINER)).status).toBe(403);
    expect((await post("book", { cancel: 3 })).status).toBe(200);
  });
});

describe("the week of a student", () => {
  it("has advice for an empty week", async () => {
    const { body } = await get(`week?user=${PAYING}`, AS_TRAINER);
    expect(body.steps).toHaveLength(7);
    expect((await get(`week?user=${CHILD}`, AS_TRAINER)).status).toBe(403);
    expect((await get(`week?user=${ENDED + 90}`)).status).toBe(403);
    await get(`week?user=${CHILD}`);
  });

  it("sums up lessons, mistakes, questions and homework", async () => {
    await change("UPDATE enrollments SET package = 'pro', sessions_total = 8 WHERE user_id = ?", PAYING);
    const tries: [string, string, number][] = [
      ...([
        ["gram", "a1-praesens", 40],
        ["gram", "a1-praesens", 95],
        ["voc", "a1-1", 60],
      ] as [string, string, number][]),
      ...([
        ["exam", "A1", 90],
        ["read", "a1-cafe", 100],
        ["hear", "x", 82],
      ] as [string, string, number][]),
    ];
    for (const [index, [k, item, score]] of tries.entries())
      await change(
        "INSERT INTO course_tries (user_id, level, k, item, created, score) VALUES (?,'A1',?,?,?,?)",
        ...[PAYING, k, item, at(-6 + index), score],
      );
    const data = {
      q: [
        ["Wo?", "da", 0, "dort"],
        ["Wer?", "", 0, "ich"],
        ["Was?", "x", 1],
      ],
    };
    for (const [item, score] of [
      ["a1-sein", 50],
      ["a1-sein", 90],
      ["a1-praesens", 10],
    ] as const)
      await change(
        "INSERT INTO student_work (user_id, at, k, item, score, data) VALUES (?,?,'gram',?,?,?)",
        ...[PAYING, at(-1), item, score, JSON.stringify(data)],
      );
    await change(
      `INSERT INTO assignments (id, level, week, title, task, skill, required, active) VALUES (1,'A1',1,'Brief','x','write',1,1),
        (2,'A1',1,'Vorstellen','x','speak',1,1), (3,'A1',9,'Später','x','write',1,1)`,
    );
    const review = {
      writing: { corrections: [{ original: "ein Hund", corrected: "einen Hund", explanation: "Akkusativ" }] },
    };
    for (const grade of [null, 85])
      await change(
        "INSERT INTO submissions (user_id, assignment_id, created, status, grade, text, ai) VALUES (?,1,?,'submitted',?,?,?)",
        ...[PAYING, at(-1), grade as number, "Ich habe ein Hund.", JSON.stringify(review)],
      );
    await change(
      "INSERT INTO work_notes (user_id, created, src, src_id, part, quote, fix, body) VALUES (?,?,'hw','1','text','ich habt','ich habe','haben')",
      ...[PAYING, at(-2)],
    );
    for (const [topic, solved, days] of [
      ["hw", null, -30],
      ["q", null, -30],
      ["book", null, -1],
      ["hw", at(0), -2],
    ] as const)
      await change(
        "INSERT INTO messages (user_id, created, sender, body, topic, solved) VALUES (?,?,'student',?,?,?)",
        ...([PAYING, at(days), "Warum mit dem Bus?", topic, solved] as string[]),
      );
    await change(
      "INSERT INTO session_log (user_id, at, by_name, n, note) VALUES (?,?,'Trainer',2,'gut')",
      PAYING,
      at(-3),
    );
    await slot(1, then(2), { minutes: 60, title: "Sprechen" });
    await booking(1, 1);
    const { body } = await get(`week?user=${PAYING}`, AS_TRAINER);
    expect(body.err).toHaveLength(2);
    expect(body.ask).toHaveLength(3);
    expect(body.good).not.toHaveLength(0);
    expect((body.steps as { m: number }[]).reduce((sum, { m }) => sum + m, 0)).toBe(60);
  });
});

describe("the daily clean-up", () => {
  it("is for the admin only and keeps the days within bounds", async () => {
    await get("clean");
    for (const days of [0, 1, 30, 4000, "x", null]) await post("clean", { days });
    for (const staff of [AS_TRAINER, {}]) await get("clean", staff);
    await get("clean");
  });

  it("removes what nobody needs", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const now = Date.now();
    vi.setSystemTime(now - 30 * DAY_MS);
    const old = [
      "hw/unused.webm",
      "hw/used.webm",
      "hw/exam.webm",
      "notes/unused.webm",
      "msgs/heard.webm",
      "msgs/open.webm",
    ];
    for (const key of old) await addRecording(key, PAYING);
    vi.setSystemTime(now);
    await addRecording("hw/new.webm", PAYING);
    const message = (key: string, topic: string | null, seen: number) =>
      change(
        "INSERT INTO messages (user_id, created, sender, body, audio_key, topic, seen) VALUES (?,?,'student','x',?,?,?)",
        ...([PAYING, at(-20), key, topic, seen] as string[]),
      );
    await message("msgs/heard.webm", null, 1);
    await message("msgs/open.webm", "hw", 1);
    await message("msgs/unheard.webm", null, 0);
    await change(
      "INSERT INTO submissions (user_id, assignment_id, created, audio_key) VALUES (?,1,?,'hw/used.webm')",
      ...[PAYING, at(-20)],
    );
    await change(
      "INSERT INTO exams (user_id, level, created, detail) VALUES (?,'A1',?,?)",
      ...[PAYING, at(-20), JSON.stringify({ parts: [{ speak: "hw/exam.webm" }] })],
    );
    await slot(1, at(-20), { own: 1 });
    await slot(2, at(-20), { own: 1 });
    await booking(1, 2);
    await change(
      "INSERT INTO avail_off (host, from_day, to_day, created) VALUES (6, '2020-01-01', '2020-01-02', ?)",
      at(0),
    );
    await change("INSERT INTO notices (user_id, created, k, seen) VALUES (1, ?, 'msg', ?)", at(-90), at(-80));
    // one folder every time
    for (const _ of Array(5)) await post("clean", { run: 1 });
    const [before, left] = await onBoth(async ({ uploads }) => (await uploads.list()).objects.map(({ key }) => key));
    expect(left).toEqual(["hw/exam.webm", "hw/new.webm", "hw/used.webm", "msgs/open.webm"]);
    expect(left).toEqual(before);
    await compareData();
  });

  it("does nothing while it is switched off", async () => {
    await saveSetting("retention", { days: 0 });
    await post("clean", { run: 1 });
  });
});
