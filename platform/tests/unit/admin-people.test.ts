import { beforeEach, expect, it } from "vitest";
import {
  ask as askBoth,
  both,
  type Call,
  CHILD,
  change,
  compareWorkers,
  current,
  ENDED,
  NEWCOMER,
  PAYING,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** The pages of the team about single students: the plan, the results, tasks and sessions. */
compareWorkers({
  tables: [
    ...["submissions", "exams", "messages", "notices", "work_notes", "points", "certificates", "settings", "audit"],
    ...["course_tries", "course_progress", "course_cycles", "activity", "learn_progress", "book_progress"],
    ...["student_work", "student_tasks", "step_ok", "session_log", "slots", "bookings", "official_results"],
    ...["reading_progress", "reading_articles", "user_vocab"],
  ],
});

const ADMIN = { staff: "admin" };
const OTHER_TRAINER = 60;
const AS_TRAINER = { staff: String(TRAINER) };
const ask = (name: string, call: Call = ADMIN) => askBoth(`/api/admin/${name}`, call);
const post = (name: string, body: unknown, call: Call = ADMIN) => both(`/api/admin/${name}`, { ...call, body });
const at = (hours: number) => new Date(Date.now() + hours * 3_600_000).toISOString();
const LICENCE = "ABCD-EFGH-JKLM-NPQR";
const OLD_LICENCE = "ZZZZ-EFGH-JKLM-NPQR";

const task =
  "INSERT OR IGNORE INTO assignments (id, level, title, task, due_days, week, required, src, ref, model) VALUES (?,?,?,?,?,?,?,?,?,?)";
/** PAYING belongs to another trainer, NEWCOMER and CHILD to this one, the others to nobody. */
beforeEach(async () => {
  await change(
    "INSERT OR REPLACE INTO users (id, created, role, name, email, status) VALUES (?, ?, 'trainer', 'Other', 'other@example.com', 'active')",
    OTHER_TRAINER,
    at(0),
  );
  // the same tasks in every test: both servers keep the homework of a level for a while
  await change(task, 1, "A1", "Ich", "Schreib", 7, 1, 1, null, null, "Ich bin Mona.");
  await change(task, 2, "A1", "Lesen", "Lies", 3, 1, 1, null, null, null);
  await change(task, 3, "A1", "Übung", "Buch", 7, 1, 0, "book", '["book",1,"k1"]', null);
  await change(task, 4, "A1", "Shadow", "Sprich", 7, 1, 0, "shadow", '["shadow","A1","x"]', null);
  await change("UPDATE users SET trainer_id = NULL, lic_key = NULL");
  await change("UPDATE users SET trainer_id = ?, lic_key = ? WHERE id = ?", OTHER_TRAINER, LICENCE, PAYING);
  await change("UPDATE users SET trainer_id = ? WHERE id IN (?, ?)", TRAINER, NEWCOMER, CHILD);
  await change("UPDATE enrollments SET start = ?, sessions_total = 8 WHERE user_id = ?", at(-24 * 12), PAYING);
});

const tried = (id: string, kind: string, score: number, hours: number) =>
  change(
    "INSERT INTO course_tries (user_id, level, k, item, created, score) VALUES (?, 'A1', ?, ?, ?, ?)",
    ...[PAYING, kind, id, at(hours), score],
  );
const passed = (id: string, kind: string, best: number, hours: number) =>
  change(
    "INSERT INTO course_progress (user_id, level, k, item, best, tries, last, passed) VALUES (?, 'A1', ?, ?, ?, 1, ?, ?)",
    ...[PAYING, kind, id, best, at(hours), best >= 80 ? at(hours) : null],
  );
const saveWork = (kind: string, item: string, hours: number, data: unknown) =>
  change(
    "INSERT INTO student_work (user_id, at, k, lv, item, score, data) VALUES (?, ?, ?, 'A1', ?, 60, ?)",
    ...[PAYING, at(hours), kind, item, JSON.stringify(data)],
  );
const saveBook = (licence: string, band: number, data: unknown, hours = -5) =>
  change(
    "INSERT INTO book_progress (lic_key, band, data, updated) VALUES (?, ?, ?, ?)",
    ...[licence, band, JSON.stringify(data), Date.parse(at(hours))],
  );
const handIn =
  "INSERT INTO submissions (id, user_id, assignment_id, created, status, text, audio_key, ai, grade, feedback) VALUES (?,?,?,?,?,?,?,?,?,?)";
const AI = JSON.stringify({ writing: { score: 70, corrections: [{ original: "ich bin", corrected: "Ich bin" }] } });

/** Some days of a busy student. */
async function busyStudent() {
  await change(handIn, 1, PAYING, 1, at(-90), "redo", "alt", null, null, 40, "Noch einmal");
  await change(handIn, 2, PAYING, 1, at(-40), "submitted", "ich bin Mona", "hw/a.webm", AI, null, null);
  await change(handIn, 3, PAYING, 3, at(-30), "reviewed", "Übung 1: a\nVideo 1: 3/4", null, null, 90, "Gut");
  await change(handIn, 4, PAYING, 4, at(-20), "submitted", "", "hw/b.webm", null, null, null);
  await change(handIn, 5, PAYING, 4, at(-10), "submitted", "", "hw/c.webm", null, null, null);
  await change(
    "INSERT INTO work_notes (user_id, created, by_id, by_role, src, src_id, part, quote, fix) VALUES (?, ?, 0, 'admin', 'sub', '2', 'text', 'ich', 'Ich')",
    ...[PAYING, at(-39)],
  );
  await tried("a1-alphabet", "gram", 50, -200);
  await tried("a1-alphabet", "gram", 90, -199);
  await tried("a1-sein", "gram", 85, -100);
  await passed("a1-alphabet", "gram", 90, -199);
  await passed("a1-sein", "gram", 85, -100);
  await passed("a1-haben", "gram", 60, -90);
  const answers = [
    ["Ich ___", "bist", 0, "bin"],
    ["Du ___", "bist", 1, "bist"],
    ["Er ___", null, 0, "ist"],
  ];
  await saveWork("gram", "a1-sein", -101, { q: answers, task: "Setz ein", text: "" });
  await saveWork("gram", "a1-sein", -100, { q: [["Ich ___", "bin", 1, "bin"], "x"] });
  await saveWork("book", "3-gram", -70, { q: [] });
  await change(
    "INSERT INTO activity (user_id, at, items) VALUES (?, ?, ?), (?, ?, ?)",
    ...[PAYING, at(-199), '[["gram","a1-alphabet",90],["read","a1-r1",70]]'],
    ...[PAYING, at(-50), '[["kids","k1-hallo",1],["hear","a1-h1",null]]'],
  );
  const learn = {
    gram: { "a1-alphabet": 90, "a1-alt": 1 },
    read: { "a1-r1": 70 },
    kids: { "k1-hallo": { st: 3 }, "k1-tiere": {} },
    words: { a: 1, b: 2 },
    plan: { "a1-60-8/1.words": 1 },
    book: { 1: { st: { start: 90, gram: 70 }, at: 1700000000000, done: 1700000000001 }, 2: {} },
  };
  await change(
    "INSERT INTO learn_progress (user_id, data, summary, updated) VALUES (?, ?, '{}', 1)",
    PAYING,
    JSON.stringify(learn),
  );
  const solved = Date.parse(at(-26));
  await saveBook(LICENCE, 1, {
    opened: { 1: solved, 2: 5 },
    done: { 1: solved },
    ex: {
      "1:e1": { got: 3, max: 4, at: solved, n: 2, f: 1 },
      "1:w1": { got: 2, max: 2, at: solved + 1000, n: 1, f: 2 },
      "2:e1": { got: 0, max: 5 },
      "2:e2": {},
    },
    er: { "1:e1": { w: [["Wie …?", "a", "b … undefined"], ["x"]], ok: 1 } },
    notes: { "1:e3": "Meine Antwort", "2:e1": " " },
  });
  const pages = { "A1-021:59:A1": "ja", "A1-021:59:w": '[["a","b","Wort"],["c","d",""]]', "A1-021:60:A2": "" };
  await saveBook(LICENCE, 101, {
    kb: { a: pages, d: { "c01:9:page": 1, "c01:10:page": 0 }, q: { "9-11": 80 }, at: { p: "9" } },
  });
  await saveBook(LICENCE, 0, { w: { haus: { x: 0 }, auto: { x: 1 } } });
  await saveBook(OLD_LICENCE, 1, { done: { 1: 1 }, ex: { "1:e1": { got: 1, max: 4 } } });
  await saveBook(OLD_LICENCE, 40, { done: { 1: 1 } });
  const before = {
    hw: 3,
    ex: 1,
    cp: [
      { k: "gram", item: "a1-sein", best: 80, last: at(-900) },
      { k: "exam", item: "A1" },
    ],
    learn: { gram: { "a1-sein": 1, "a1-haben": 88 } },
  };
  await change(
    "INSERT INTO course_cycles (user_id, level, since, by, lic_key, data) VALUES (?, 'A1', ?, 'admin', ?, ?)",
    ...[PAYING, at(-800), OLD_LICENCE.replaceAll("-", "").toLowerCase(), JSON.stringify(before)],
  );
  const slot = "INSERT INTO slots (id, kind, title, starts_at, minutes) VALUES (?, ?, ?, ?, 60)";
  const booking = "INSERT INTO bookings (id, slot_id, user_id, created, status, attended) VALUES (?, ?, ?, ?, ?, ?)";
  await change(slot, 1, "session", "Gestern", at(-31));
  await change(slot, 2, "session", "Morgen", at(30));
  await change(slot, 3, "session", "Früher", at(-24 * 9));
  await change(booking, 1, 1, PAYING, at(-60), "booked", 0);
  await change(booking, 2, 2, PAYING, at(-60), "booked", 0);
  await change(booking, 3, 3, PAYING, at(-60), "booked", 1);
  await change(
    "INSERT INTO session_log (user_id, at, by_id, by_name, vol, n, slot_id, note) VALUES (?, ?, 0, 'X', 'a1-60-8', 4, NULL, 'gut'), (?, ?, 0, 'X', 'other', 9, 3, NULL)",
    ...[PAYING, at(-100), PAYING, at(-24 * 9)],
  );
  await change(
    "INSERT INTO student_tasks (user_id, created, by_id, by_name, title, note, go, due, done, answer, ok) VALUES (?, ?, 0, 'X', 'Offen', NULL, '#home', '2030-01-01', NULL, NULL, NULL), (?, ?, 0, 'X', 'Fertig', 'n', NULL, NULL, ?, 'a', ?)",
    ...[PAYING, at(-20), PAYING, at(-50), at(-10), at(-5)],
  );
  await change(
    "INSERT INTO exams (user_id, created, level, score, passed, detail) VALUES (?, ?, 'A1', 60, 2, ?)",
    ...[PAYING, at(-60), JSON.stringify({ writing: "Text", detail: { read: 50 } })],
  );
  await change(
    "INSERT INTO messages (user_id, created, sender, body, seen) VALUES (?, ?, 'student', 'Frage', 0)",
    ...[PAYING, at(-3)],
  );
  await change(
    "INSERT INTO official_results (user_id, level, inst, day, score, passed, at) VALUES (?, 'A1', 'Goethe', '2026-01-02', 80, 1, ?)",
    ...[PAYING, at(-1)],
  );
  await change(
    "INSERT INTO user_vocab (user_id, lemma, created, box) VALUES (?, 'a', ?, 4), (?, 'b', ?, 1)",
    PAYING,
    at(-1),
    PAYING,
    at(-1),
  );
}
const EVERY_CALL = [ADMIN, AS_TRAINER];
const allow = (...permissions: string[]) => saveSetting("trainer_perms", { [TRAINER]: permissions });

it("shows the work page: every student as one line", async () => {
  for (const call of EVERY_CALL) await ask("desk", call);
  await busyStudent();
  const { body } = await ask("desk");
  const lines = body.students as { id: number; redo: number; day: { steps: unknown[] } | null }[];
  expect(lines.map(({ id }) => id).sort()).toEqual([PAYING, CHILD]);
  expect(lines.find(({ id }) => id === PAYING)?.day?.steps.length).toBeGreaterThan(0);
  await ask("desk?o=1");
  await ask("desk?o=99");
  await ask("desk", AS_TRAINER);
  await allow("all_students");
  await ask("desk", AS_TRAINER);
});

it("turns the pages of the work page", async () => {
  for (let id = 200; id < 235; id++) {
    await change(
      "INSERT OR REPLACE INTO users (id, created, role, name, status) VALUES (?, ?, 'student', 'S', 'active')",
      id,
      at(0),
    );
    await change(
      `INSERT INTO enrollments (user_id, created, package, levels, current_level, start, "end", status) VALUES (?, ?, 'a1', '["A1"]', 'A1', ?, ?, 'active')`,
      ...[id, at(0), at(0), at(900)],
    );
  }
  expect((await ask("desk")).body.more).toBe(30);
  expect((await ask("desk?o=30")).body.more).toBeNull();
  await ask("follow?days=7");
  await change("DELETE FROM enrollments WHERE user_id >= 200");
  await change("DELETE FROM users WHERE id >= 200");
});

it("shows one student with day, homework, tasks and sessions", async () => {
  for (const id of [PAYING, NEWCOMER, CHILD, ENDED, TRAINER, 999]) {
    for (const call of EVERY_CALL) await ask(`student?id=${id}`, call);
  }
  await busyStudent();
  const { body } = await ask(`student?id=${PAYING}`);
  expect((body.hw as unknown[]).length).toBe(4);
  expect((body.sessions as { used: number }).used).toBe(4);
  for (const day of ["v=a1-60-8&n=3", "v=a1-60-8", "v=b1-90-0&n=3", "n=5"]) await ask(`student?id=${PAYING}&${day}`);
});

it("reports the plan day by day with the mistakes", async () => {
  for (const id of [PAYING, NEWCOMER, CHILD, ENDED, 999]) {
    for (const call of EVERY_CALL) await ask(`progress?id=${id}`, call);
  }
  await busyStudent();
  const { body } = await ask(`progress?id=${PAYING}`);
  expect((body.days as unknown[]).length).toBeGreaterThan(5);
  await ask(`progress?id=${PAYING}&v=a1-60-8`);
  await ask(`progress?id=${PAYING}&v=nothing`);
});

it("counts a step as done and opens days", async () => {
  const volume = String(
    (await ask(`student?id=${PAYING}`)).body.day && ((await ask(`student?id=${PAYING}`)).body.day as { v: string }).v,
  );
  const step = { user: PAYING, v: volume, q: "1.gram" };
  await post("step", step, AS_TRAINER);
  await post("step", step);
  await post("step", step);
  await post("step", { ...step, q: "99.gram" });
  await post("step", { ...step, v: "c1-90-0" });
  await post("step", { ...step, user: NEWCOMER });
  for (const reach of [5, 6, 999, -1, "x"]) await post("step", { user: PAYING, v: volume, reach });
  await ask(`student?id=${PAYING}`);
  await post("step", { user: PAYING, v: volume, reach: 0 });
  await post("step", { ...step, off: 1 });
  await allow("all_students");
  await post("step", step, AS_TRAINER);
});

it("gives tasks, looks at them and deletes them", async () => {
  await post("task", { user: PAYING, title: "Lies das" }, AS_TRAINER);
  await post(
    "task",
    { user: CHILD, title: "Lies das", note: "bald", go: "#gram/A1/a1-sein", due: "2030-02-01" },
    AS_TRAINER,
  );
  await post("task", { user: PAYING, title: "Sprich", go: "/band1/#k3", due: "morgen" });
  await post("task", { user: PAYING, title: "ab" });
  await post("task", { user: PAYING, title: "Sprich", go: "https://example.com" });
  const rows = (await current().data()).student_tasks as { id: number; user_id: number }[];
  const own = rows.find((row) => row.user_id === CHILD)?.id;
  const other = rows.find((row) => row.user_id === PAYING)?.id;
  await post("task", { ok: other }, AS_TRAINER);
  await post("task", { ok: own }, AS_TRAINER);
  await post("task", { del: own }, AS_TRAINER);
  await post("task", { del: own }, AS_TRAINER);
  await post("task", { del: other });
});

it("closes a session once", async () => {
  await busyStudent();
  await post("session-close", { user: PAYING, n: 5, vol: "a1-60-8", note: "Perfekt geübt" }, AS_TRAINER);
  await post("session-close", { user: PAYING, n: 5, vol: "a1-60-8", note: "Perfekt geübt" });
  await post("session-close", { user: PAYING, n: 5 });
  await change("UPDATE session_log SET at = ? WHERE user_id = ?", at(-1), PAYING);
  await post("session-close", { user: PAYING, n: 500, vol: "x", slot: 1 });
  await post("session-close", { user: PAYING, n: 6, vol: "kids", slot: 0 });
  await change("UPDATE session_log SET at = ? WHERE user_id = ?", at(-1), PAYING);
  await change("UPDATE bookings SET attended = 1");
  await change("DELETE FROM session_log WHERE slot_id = 3");
  await post("session-close", { user: PAYING, slot: 3 });
  await post("session-close", { user: NEWCOMER }, AS_TRAINER);
  const [first] = (await current().data()).session_log as { id: number }[];
  await post("session-close", { del: first?.id }, AS_TRAINER);
  await post("session-close", { del: first?.id });
  await post("session-close", { del: first?.id });
});

it("follows all students and one of them", async () => {
  const table = async (call?: Call) => {
    for (const days of ["", "?days=1", "?days=7", "?days=90", "?days=5"]) await ask(`follow${days}`, call);
  };
  await table();
  await busyStudent();
  await table();
  await table(AS_TRAINER);
  for (const id of [PAYING, NEWCOMER, CHILD, ENDED, 999]) {
    for (const call of EVERY_CALL) await ask(`follow?user=${id}`, call);
  }
  const { body } = await ask(`follow?user=${PAYING}&days=14`);
  expect((body.events as unknown[]).length).toBeGreaterThan(8);
  expect(body.hw).toContain("Lesen");
  expect(body.hw).not.toContain("Ich");
  await change("UPDATE enrollments SET current_level = NULL WHERE user_id = ?", PAYING);
  await ask(`follow?user=${PAYING}`);
  await change("UPDATE enrollments SET current_level = 'A1' WHERE user_id = ?", PAYING);
});

it("opens the file of a student and the answers of an exercise", async () => {
  for (const id of [PAYING, CHILD, 999]) for (const call of EVERY_CALL) await ask(`follow?user=${id}&file=1`, call);
  await busyStudent();
  const { body } = await ask(`follow?user=${PAYING}&file=1`);
  expect((body.cycles as { books: unknown[] }[])[0]?.books).toHaveLength(1);
  const [work] = (await current().data()).student_work as { id: number }[];
  await ask(`follow?user=${PAYING}&work=${work?.id}`);
  await ask(`follow?user=${PAYING}&work=${work?.id}`, AS_TRAINER);
  await ask(`follow?user=${CHILD}&work=${work?.id}`);
});
