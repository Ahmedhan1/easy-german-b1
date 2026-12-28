import { describe, expect, it } from "vitest";
import { ago, LEVELS, prepareCourse, randomNumbers, STUDY_TABLES, subscribe, workIn } from "./study";
import {
  ask,
  both,
  change,
  compareWorkers,
  current,
  ENDED,
  EVERYBODY,
  type Json,
  NEWCOMER,
  onBoth,
  PAYING,
  PREVIEW,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** Live sessions, files and official results: the same answers and rows as from the existing Worker. */
compareWorkers({
  tables: [
    ...STUDY_TABLES,
    ...["slots", "bookings", "live_rooms", "live_visits", "files", "downloads", "official_results"],
  ],
  prepare: prepareCourse,
  beforeEachTest: async () => {
    await change("UPDATE users SET trainer_id = NULL");
    await setGrades("0");
  },
});

const SESSIONS = "/api/me/sessions";
interface Slot {
  days: number;
  level?: string | null;
  week?: number | null;
  capacity?: number;
  booked?: number;
  host?: number | null;
  own?: number | null;
  only?: number | null;
  kind?: string;
  link?: string | null;
}
const addSlot = (id: number, { days, ...slot }: Slot) => {
  const { level = null, week = null, capacity = 4, booked = 0, host = null, own = null } = slot;
  const { only = null, kind = "session", link = null } = slot;
  return change(
    `INSERT INTO slots (id, starts_at, minutes, kind, capacity, booked, level, title, link, week, host, only_user, own)
     VALUES (?, ?, 45, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ...[id, ago(-days), kind, capacity, booked, level, `Sprechen ${id}`, link, week, host, only, own],
  );
};
const addBooking = (slot: number, user = PAYING) =>
  change("INSERT INTO bookings (slot_id, created, status, user_id) VALUES (?, ?, 'booked', ?)", slot, ago(1), user);
/** The team counts all weeks of the level as complete, so that no lesson stands before a session. */
const openWeeks = (user = PAYING) =>
  change("INSERT INTO course_override (user_id, level, upto, at) VALUES (?, 'A1', 99, ?)", user, ago(1));
const list = (user = PAYING) => ask(SESSIONS, { user });
const book = (slot: unknown, more: Json = {}, user = PAYING) =>
  both(SESSIONS, { user, body: { slot_id: slot, lang: "de", ...more } });
const setGrades = (value: string) =>
  onBoth(async (side) => {
    side.bindings = { COURSE_FINAL_GRADES: value };
  });

const LINKS = ["https://meet.google.com/abc-defg-hij", "https://example.com/x", "http://zoom.us/j/1234", "x", null];

describe("live sessions", () => {
  it("shows and books them for students at every place of course and plan", async () => {
    const random = randomNumbers(11);
    const plans: [string, string[], number, number][] = [
      ["a1", ["A1"], 5, 0],
      ["pro", ["A1", "A2"], 30, 12],
      ["komplett", LEVELS, 80, 24],
      ["intensiv", ["A1"], 15, 8],
      ["club", ["A1"], 10, 4],
      ["private", ["A1", "A2"], 25, 10],
      ["exam", ["B1"], 25, 4],
      ["hire", ["B1", "B2", "C1"], 25, 48],
    ];
    const seen = new Set<number>();
    for (const [name, levels, days, total] of plans) {
      for (const share of [0, 0.3, 0.8]) {
        await onBoth((side) => side.clear());
        const level = levels[0] as string;
        await subscribe(name, levels, level, days, total);
        await workIn(level, share, random);
        await change("UPDATE users SET trainer_id = ? WHERE id = ?", share > 0.5 ? TRAINER : null, PAYING);
        let id = 0;
        for (const place of [
          { days: 1 },
          { days: 2, level },
          { days: 3, level, week: 1 },
          { days: 4, level, week: 3 },
          { days: 5, level: "C1" },
          { days: 6, level: "HIRE" },
          { days: 7, level, capacity: 1, booked: 1 },
          { days: 8, level, capacity: 3, booked: 3 },
          { days: 9, level, only: PAYING },
          { days: 10, level, only: PREVIEW },
          { days: 11, level, own: 1, host: TRAINER },
          { days: 12, level, own: 1, host: PREVIEW },
          { days: 60, level },
          { days: -1, level },
          { days: 13, kind: "consult" },
        ]) {
          await addSlot(++id, place);
        }
        await list();
        for (let slot = 1; slot <= id; slot++) seen.add((await book(slot)).status);
        await list();
        await book(1);
        await book(99);
      }
    }
    expect([...seen].sort()).toEqual([200, 400, 403, 409]);
  }, 60_000);

  it("shows at most forty, those of the own trainer first", async () => {
    await subscribe("pro", ["A1"], "A1", 20, 12);
    await change("UPDATE users SET trainer_id = ? WHERE id = ?", TRAINER, PAYING);
    for (let id = 1; id <= 45; id++)
      await addSlot(id, { days: 1 + id / 10, level: "A1", host: id > 40 ? TRAINER : null });
    expect((await list()).body.open).toHaveLength(40);
  });

  it("opens a session of a week when the week is complete, with fixed weeks as well", async () => {
    const random = randomNumbers(4);
    for (const grades of ["0", "1"]) {
      await setGrades(grades);
      for (const share of [0, 0.4, 1]) {
        await onBoth((side) => side.clear());
        await subscribe("pro", ["A1", "A2"], "A1", 40, 12);
        await workIn("A1", share, random);
        await change("UPDATE submissions SET status = 'reviewed', grade = 95");
        const places = [null, 1, 2, 3, 8, 99].flatMap((week) => ["A1", "A2", ""].map((level) => ({ week, level })));
        for (const [index, place] of places.entries()) await addSlot(index + 1, { days: index / 100, ...place });
        await addBooking(3);
        await addBooking(5);
        await addBooking(7);
        await list();
        for (let slot = 1; slot <= places.length; slot++) {
          await book(slot, { lang: slot % 2 ? "ar" : "en" });
          await both(`${SESSIONS}/join`, { user: PAYING, body: { slot_id: slot } });
        }
        await list();
      }
    }
  }, 60_000);

  it("answers every kind of account", async () => {
    await addSlot(1, { days: 1 });
    for (const user of EVERYBODY) {
      await list(user);
      await book(1, {}, user);
      await both(`${SESSIONS}/join`, { user, body: { slot_id: 1 } });
    }
    await subscribe("pro", ["A1"], "A1", -3, 12);
    await list();
    await book(1);
  });

  it("books nothing after the last day, twice, at the same time or beyond the package", async () => {
    await subscribe("pro", ["A1"], "A1", 20, 2);
    const end = (days: number) => change('UPDATE enrollments SET "end" = ? WHERE user_id = ?', ago(-days), PAYING);
    await openWeeks();
    await end(3);
    await addSlot(1, { days: 2 });
    await addSlot(2, { days: 2.01 });
    await addSlot(3, { days: 9 });
    await addSlot(4, { days: 12 });
    await addSlot(5, { days: 5 });
    await list();
    const expectStatus = async (slot: number, status: number, more: Json = {}) =>
      expect((await book(slot, more)).status, `session ${slot}`).toBe(status);
    for (const lang of ["ar", "en", "de"]) await expectStatus(4, 400, { lang });
    await saveSetting("access", { grace_days: 1 });
    await list();
    await expectStatus(3, 400);
    await saveSetting("access", { enforce_end: false });
    await list();
    await change("DELETE FROM settings WHERE key = 'access'");
    await expectStatus(1, 200);
    await expectStatus(1, 409);
    // at the same time as the first one
    await expectStatus(2, 409);
    await expectStatus(5, 200);
    // both sessions of the package are used
    await expectStatus(3, 400);
    await end(30);
  });

  it("gives a place away once, however many ask for it at the same moment", async () => {
    const students = [PAYING, NEWCOMER, ENDED];
    await subscribe("pro", ["A1"], "A1", 9, 12);
    for (const user of students) await openWeeks(user);
    for (const user of [NEWCOMER, ENDED]) {
      await change(
        `INSERT INTO enrollments (user_id, created, package, levels, current_level, start, "end", sessions_total, status)
         VALUES (?, ?, 'pro', '["A1"]', 'A1', ?, ?, 12, 'active')`,
        ...[user, ago(9), ago(9), ago(-30)],
      );
    }
    await addSlot(1, { days: 2, capacity: 1, only: null });
    await addSlot(2, { days: 3, capacity: 4 });
    const statusOf = async (slot: number, user: number) =>
      (await current().send(SESSIONS, { user, body: { slot_id: slot } })).status;
    const many = await Promise.all(students.map((user) => statusOf(1, user)));
    expect(many.sort()).toEqual([200, 409, 409]);
    const clicks = await Promise.all([1, 2, 3].map(() => statusOf(2, PAYING)));
    expect(clicks.sort()).toEqual([200, 409, 409]);
    const { results } = await current().sql("SELECT booked FROM slots ORDER BY id").all();
    expect(results).toEqual([{ booked: 1 }, { booked: 1 }]);
    await change("DELETE FROM enrollments WHERE user_id IN (?, ?) AND package = 'pro'", NEWCOMER, ENDED);
  });

  it("cancels until twelve hours before", async () => {
    await subscribe("pro", ["A1"], "A1", 20, 12);
    await addSlot(1, { days: 0.4, booked: 1 });
    await addSlot(2, { days: 2, booked: 1 });
    await addSlot(3, { days: 3, booked: 1, only: PAYING });
    await addSlot(4, { days: 3, booked: 1 });
    for (const slot of [1, 2, 3]) await addBooking(slot);
    const statuses = [];
    for (const slot of [1, 2, 2, 3, 4, 77]) statuses.push((await book(slot, { cancel: true })).status);
    expect(statuses).toEqual([400, 200, 400, 200, 400, 400]);
    await addBooking(4, PREVIEW);
    await book(4, { cancel: 1 }, PREVIEW);
  });

  it("needs the units before the next session of Train to Hire", async () => {
    await subscribe("hire", ["B1", "B2", "C1"], "B1", 20, 48);
    for (const slot of [1, 2, 3, 4]) await addSlot(slot, { days: slot, level: "HIRE" });
    for (const slot of [1, 2]) await book(slot);
    for (const lang of ["ar", "en", "de"]) await book(3, { lang });
    await list();
    await subscribe("a1", ["A1"], "A1", 20, 4);
    await book(4);
  });

  it("lets those in who booked, while the room is open", async () => {
    await subscribe("pro", ["A1"], "A1", 20, 12);
    const join = (slot: unknown) => both(`${SESSIONS}/join`, { user: PAYING, body: { slot_id: slot } });
    await change("INSERT INTO service_state (k, v, at) VALUES (?, ?, ?)", `room:${TRAINER}`, LINKS[0], ago(1));
    await change("INSERT INTO service_state (k, v, at) VALUES ('room:0', 'https://zoom.us/j/1', ?)", ago(1));
    let id = 0;
    const statuses = new Set<number>();
    for (const link of LINKS) {
      for (const [days, host] of [
        [0.02, TRAINER],
        [0.02, null],
        [0.05, TRAINER],
        [-0.04, TRAINER],
        [-0.06, TRAINER],
      ] as const) {
        await addSlot(++id, { days, host, link });
        await addBooking(id);
        statuses.add((await join(id)).status);
      }
    }
    expect([...statuses].sort()).toEqual([200, 409]);
    await addSlot(++id, { days: 0.01, link: "https://meet.google.com/x", kind: "consult" });
    await addBooking(id);
    await join(id);
    await change("INSERT INTO live_rooms (slot_id, started, note, rec_url) VALUES (1, ?, 'Notiz', 'r')", ago(0.1));
    await list();
    await join(0);
  });
});

describe("files and official results", () => {
  it("gives the files of the levels, fifty times each", async () => {
    await subscribe("pro", ["A1", "B1"], "A1", 20, 12);
    for (const [id, level] of ["B1", "A1", "A2", "A1"].entries()) {
      const key = `files/${id + 1}.pdf`;
      await change("INSERT INTO files VALUES (?, ?, ?, ?, ?, 9)", id + 1, ago(1), level, `Datei ${id} «ä»`, key);
      if (id !== 3) await onBoth((side) => side.uploads.put(key, "%PDF"));
    }
    for (const user of EVERYBODY) await ask("/api/me/files", { user });
    for (const id of [1, 1, 2, 3, 4, 9, "x"]) {
      const [before, after] = await onBoth((side) => side.send(`/api/me/file?id=${id}`, { user: PAYING }));
      expect(after.status).toBe(before.status);
      expect(after.headers.get("Content-Disposition")).toBe(before.headers.get("Content-Disposition"));
      expect(after.headers.get("Cache-Control")).toBe(before.headers.get("Cache-Control"));
    }
    await ask("/api/me/files", { user: PAYING });
    await change("UPDATE downloads SET n = 50");
    expect((await ask("/api/me/file?id=1", { user: PAYING })).status).toBe(429);
  });

  it("gives the plan on paper to those who have it", async () => {
    await onBoth(async ({ uploads }) => {
      for (const name of ["a1-60-0.ar", "a1-90-12.de", "kids.ar"]) await uploads.put(`plans/${name}.pdf`, "%PDF");
    });
    await subscribe("pro", ["A1"], "A1", 20, 12);
    for (const user of [PAYING, PREVIEW, ...EVERYBODY]) {
      for (const query of ["v=a1-90-12&l=de", "v=a1-90-12&l=fr", "v=a1-60-0", "v=kids", "v=../x", ""]) {
        const [before, after] = await onBoth((side) => side.send(`/api/me/plan-pdf?${query}`, { user }));
        expect(after.status, `${user} ${query}`).toBe(before.status);
        expect(after.headers.get("Content-Disposition")).toBe(before.headers.get("Content-Disposition"));
      }
    }
  });

  it("keeps the results of official exams", async () => {
    const send = (body: Json, user = PAYING) => both("/api/me/official", { user, body });
    const result = { level: "a1", inst: "goethe", day: "2025-03-04", score: 80, passed: true };
    for (const user of EVERYBODY) {
      await ask("/api/me/official", { user });
      await send(result, user);
    }
    await send({ ...result, score: "", passed: false });
    for (const wrong of [
      ...[{ level: "D1" }, { day: "2014-12-31" }, { day: "2025-13-01" }, { day: "2999-01-01" }, { inst: "x" }],
      ...[{ score: 101 }, { score: 5.5 }, { score: "9" }, { passed: 1 }, { day: null }],
    ]) {
      await send({ ...result, ...wrong });
    }
    await send({ ...result, del: 1 });
    for (let day = 1; day <= 31; day++) await send({ ...result, day: `2024-01-${String(day).padStart(2, "0")}` });
    await ask("/api/me/official", { user: PAYING });
  });
});
