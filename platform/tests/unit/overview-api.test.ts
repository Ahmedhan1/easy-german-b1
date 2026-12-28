import { describe, expect, it } from "vitest";
import { ago, LEVELS, prepareCourse, randomNumbers, STUDY_TABLES, saveLearning, subscribe, workIn } from "./study";
import {
  ask,
  both,
  type Call,
  CHILD,
  change,
  compareWorkers,
  current,
  ENDED,
  EVERYBODY,
  NEWCOMER,
  ON_TRIAL,
  PAYING,
  PREVIEW,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** The start of the app (/api/me) shows the same as the existing Worker, whatever an account has done or bought. */
const TRIAL_ENDS = ago(-2);
compareWorkers({
  tables: [
    ...STUDY_TABLES,
    "points",
    "certificates",
    "notices",
    "messages",
    "bookings",
    "slots",
    "live_rooms",
    "family_accounts",
    "family_links",
    "service_state",
    "settings",
  ],
  prepare: async (side) => {
    await prepareCourse(side);
    await side.sql("UPDATE leads SET trial_until = ?", TRIAL_ENDS).run();
    // creates the tables of the family accounts
    for (const user of EVERYBODY) await side.send("/api/me", { user });
  },
});

/** The account alone, and with everything its first screen needs. */
const start = async (call: Call) => {
  await ask("/api/me?pre=1&l=de", call);
  await ask("/api/me?pre=1&c=1&v=1", call);
  return ask("/api/me", call);
};
const everybody = async () => {
  for (const user of EVERYBODY) await start({ user });
};
const later = (hours: number) => ago(-hours / 24);

describe("the start of the app", () => {
  it("is the same for every account, and needs a session", async () => {
    await everybody();
    await ask("/api/me");
    await start({ headers: { Cookie: "dds=1.2.3" } });
  });

  it("tells every subscriber once about the daily plan", async () => {
    await both("/api/me", { user: PAYING });
    await both("/api/me", { user: PAYING });
    await Promise.all([1, 2, 3].map(() => current().send("/api/me", { user: CHILD })));
    const { notices } = await current().data();
    expect(notices?.filter((row) => row.user_id === CHILD)).toHaveLength(1);
  });

  it("opens the sections for work with their level, or when somebody has worked there", async () => {
    for (const level of LEVELS) {
      for (const name of ["komplett", "pro", "hire", "private"]) {
        await subscribe(name, LEVELS, level, 9, 12);
        await start({ user: PAYING });
      }
    }
    await subscribe("komplett", LEVELS, "A1", 9, 12);
    await change("INSERT INTO student_work (user_id, at, k, data) VALUES (?, ?, 'interview', '{}')", PAYING, ago(1));
    await start({ user: PAYING });
    await change(
      "INSERT OR IGNORE INTO assignments (id, level, title, task, src) VALUES (9100, 'HIRE', 'x', 'x', 'hire')",
    );
    await change("INSERT INTO submissions (user_id, assignment_id, created) VALUES (?, 9100, ?)", PAYING, ago(1));
    await start({ user: PAYING });
  });

  it("follows the rules the team can change", async () => {
    await saveSetting("access", { grace_days: 30 });
    await everybody();
    await saveSetting("access", { enforce_end: false });
    await everybody();
    await saveSetting("access", { grace_days: 0 });
    await saveSetting("plan_access", { sections: { kids: { trial: true }, read: { pkgs: ["b1"] } } });
    await saveSetting("reading", { who: "all" });
    await saveSetting("arcade", { enabled: true, staff_only: true });
    await everybody();
    await saveSetting("arcade", { enabled: true, staff_only: false });
    await saveSetting("reading", { enabled: false });
    await everybody();
  });

  it("opens the arcade for the team", async () => {
    await saveSetting("arcade", { enabled: false });
    for (const staff of ["admin", String(TRAINER), String(PAYING)]) await start({ user: NEWCOMER, staff });
    await saveSetting("admin_hash", { h: "x", at: Date.now() + 60_000 });
    await start({ user: NEWCOMER, staff: "admin" });
  });

  it("counts points, rank and days in a row", async () => {
    const add = (user: number, points: number, days: number) =>
      change("INSERT INTO points (user_id, created, pts, reason) VALUES (?, ?, ?, 'x')", user, ago(days), points);
    for (const [user, points, days] of [
      [PAYING, 10, 0],
      [PAYING, 5, 1],
      [PAYING, 5, 1],
      [PAYING, 7, 3],
      [CHILD, 90, 0],
      [ENDED, 300, 60],
      [NEWCOMER, 4, 1],
    ] as const) {
      await add(user, points, days);
    }
    await everybody();
    const day = (days: number) => ago(days).slice(0, 10);
    await saveLearning(PAYING, { days: { [day(2)]: 1, [day(4)]: 0, [day(5)]: 3 } });
    await saveLearning(NEWCOMER, { days: { [day(0)]: 0 } });
    await everybody();
  });

  it("shows trainer, messages, certificates, placement and family", async () => {
    await change(
      "UPDATE users SET trainer_id = ?, phone = '+2010', first_name = 'M', last_name = 'K' WHERE id = ?",
      TRAINER,
      PAYING,
    );
    await change(
      "UPDATE users SET trainer_id = ?, birth_date = '2000-01-01', country = 'EG', phone = '+2011', first_name = 'S', last_name = 'N', lic_key = 'AB' WHERE id = ?",
      CHILD,
      ENDED,
    );
    for (const sender of ["team", "student", "trainer"]) {
      await change(
        "INSERT INTO messages (user_id, sender, body, created, seen) VALUES (?, ?, 'x', ?, 0)",
        PAYING,
        sender,
        ago(1),
      );
    }
    for (const [id, days] of [
      ["DD-2", 1],
      ["DD-1", 3],
    ] as const) {
      await change(
        "INSERT INTO certificates (id, user_id, level, name, score, issued, detail) VALUES (?, ?, 'A1', 'Mona', 80, ?, '{}')",
        id,
        PAYING,
        ago(days),
      );
    }
    const lead = "INSERT INTO leads (created, user_id, level, review, final, cert_id) VALUES (?, ?, 'B1', ?, ?, 'C')";
    await change(lead, ago(3), PAYING, "pending", null);
    await change(lead, ago(3), ENDED, "released", '{"level":"A2"}');
    await change(lead, ago(2), ENDED, "trial", null);
    await change(
      "INSERT INTO family_accounts (user_id, kind, login, age, created) VALUES (?, 'child', 'ali', 9, ?)",
      CHILD,
      ago(9),
    );
    await change("INSERT INTO family_accounts (user_id, kind, created) VALUES (?, 'parent', ?)", NEWCOMER, ago(9));
    for (const child of [CHILD, ON_TRIAL]) {
      await change(
        "INSERT INTO family_links (parent_id, child_id, created) VALUES (?, ?, ?)",
        ENDED,
        child,
        ago(child),
      );
    }
    await change(
      "INSERT INTO notices (user_id, created, k, ref, d, go) VALUES (?, ?, 'msg', 'x', '{\"a\":1}', '#m')",
      PAYING,
      ago(1),
    );
    await everybody();
    await change("UPDATE users SET status = 'pending' WHERE id = ?", PAYING);
    await everybody();
    await change("UPDATE users SET status = 'active' WHERE id = ?", PAYING);
  });

  it("shows the next session, with its link only when it may be used", async () => {
    await subscribe("komplett", LEVELS, "A1", 9, 12);
    const slot = (id: number, hours: number, kind: string, more: { week?: number; level?: string } = {}) =>
      change(
        "INSERT INTO slots (id, starts_at, minutes, kind, link, host, week, level, title) VALUES (?, ?, 45, ?, 'https://x', ?, ?, ?, 'T')",
        ...[id, later(hours), kind, TRAINER, more.week ?? null, more.level ?? null],
      );
    const book = (id: number, attended = 0) =>
      change(
        "INSERT INTO bookings (slot_id, created, user_id, attended) VALUES (?, ?, ?, ?)",
        id,
        ago(1),
        PAYING,
        attended,
      );
    const seen = () => start({ user: PAYING });
    await slot(1, 90, "session");
    await book(1);
    await seen();
    await slot(2, 0.5, "session");
    await book(2);
    await change("INSERT INTO live_rooms (slot_id, started) VALUES (2, ?)", ago(0));
    await seen();
    await book(2, 1);
    await slot(3, -0.5, "consult");
    await book(3);
    await seen();
    for (const [id, week, level] of [
      [4, 1, "A1"],
      [5, 9, "A1"],
      [6, 2, "HIRE"],
      [7, 1, null],
    ] as const) {
      await change("DELETE FROM bookings");
      await slot(id, 5, "club", { week, ...(level && { level }) });
      await book(id);
      await seen();
    }
    await change("DELETE FROM bookings");
    await book(4);
    await change("INSERT INTO course_override (user_id, level, upto, at) VALUES (?, 'A1', 1, ?)", PAYING, ago(1));
    const { body } = await seen();
    expect(body.next_session).toMatchObject({ link: "https://x" });
    await slot(8, -80, "session");
    await book(8, 1);
    await change("INSERT INTO session_log (user_id, at) VALUES (?, ?)", PAYING, ago(3));
    await seen();
  });

  it("knows who may take the exam", async () => {
    const random = randomNumbers(8);
    for (const share of [0, 0.5, 1]) {
      for (const table of ["submissions", "exams", "course_progress", "course_tries"])
        await change(`DELETE FROM ${table}`);
      await subscribe("komplett", LEVELS, "A1", 40, 12);
      await workIn("A1", share, random);
      await start({ user: PAYING });
      await saveSetting("rules", { exam_review: true });
      await start({ user: PAYING });
      await saveSetting("rules", { exam_review: false });
      for (const [passed, days] of [
        [0, 5],
        [0, 1],
        [2, 1],
        [1, 1],
      ] as const) {
        await change(
          "INSERT INTO exams (user_id, level, created, score, detail, passed) VALUES (?, 'A1', ?, 66, ?, ?)",
          ...[PAYING, ago(days), JSON.stringify({ detail: { Lesen: 80, Hören: 59, Sprechen: "60" } }), passed],
        );
        await start({ user: PAYING });
      }
      await start({ user: PREVIEW });
      await change(
        "INSERT INTO course_cycles (user_id, level, since, data) VALUES (?, 'A1', ?, '{}')",
        PAYING,
        ago(0.1),
      );
      await start({ user: PAYING });
      await change("DELETE FROM course_cycles");
    }
  });
});
