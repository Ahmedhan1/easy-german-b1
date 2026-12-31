import { afterAll, beforeAll, describe, expect, it } from "vitest";
import edge from "../../src/edge/index";
import { type Json, Side } from "./two-workers";

/**
 * With thousands of accounts every page of the team shows a part and counts for this part only. What it costs is measured
 * by scripts/many-accounts.ts; here is checked that nobody is lost between two parts.
 */
const FIRST = 1000;
const STUDENTS = 620;
const TRAINER_ID = 900;
const ADMIN = { staff: "admin" };
const AS_TRAINER = { staff: String(TRAINER_ID) };
const at = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString();
const COUNT = `WITH RECURSIVE s(n) AS (SELECT 0 UNION ALL SELECT n + 1 FROM s WHERE n + 1 < ${STUDENTS})`;

let side: Side;
const ask = async (name: string, call: object = ADMIN) =>
  (await (await side.send(`/api/admin/${name}`, call)).json()) as Json;
const idsOf = (list: unknown) => (list as { id: number }[]).map(({ id }) => id);

beforeAll(async () => {
  side = await Side.start(edge, true, []);
  await side.database.batch([
    side.sql("DELETE FROM enrollments"),
    side.sql(
      "INSERT INTO users (id, created, role, name, status) VALUES (?, ?, 'trainer', 'T', 'active')",
      TRAINER_ID,
      at(0),
    ),
    // the oldest three belong to the trainer
    side.sql(
      `INSERT INTO users (id, created, role, name, status, trainer_id) ${COUNT}
       SELECT ${FIRST} + n, ?, 'student', 'S' || n, 'active', CASE WHEN n < 3 THEN ${TRAINER_ID} END FROM s`,
      at(0),
    ),
    side.sql(
      `INSERT INTO enrollments (user_id, created, package, levels, current_level, start, end, status) ${COUNT}
       SELECT ${FIRST} + n, ?1, 'a1', '["A1"]', 'A1', ?1, ?2, 'active' FROM s`,
      at(-60),
      at(30),
    ),
    side.sql(
      "INSERT INTO assignments (id, level, title, task, due_days, week, required) VALUES (1, 'A1', 'Ich', 'Schreib', 7, 1, 1)",
    ),
    side.sql(
      `INSERT INTO submissions (user_id, assignment_id, created, status, text) ${COUNT}
       SELECT ${FIRST} + n, 1, ?, 'submitted', 'ich' FROM s WHERE n % 2 = 0`,
      at(-1),
    ),
    side.sql(
      `INSERT INTO messages (user_id, created, sender, body, seen) ${COUNT} SELECT ${FIRST} + n, ?, 'student', 'Hallo', 0 FROM s`,
      at(-1),
    ),
    side.sql(
      `INSERT INTO slots (id, starts_at, minutes, kind, capacity, booked, host) ${COUNT}
       SELECT ${FIRST} + n, strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '+' || (n + 1) || ' hours'), 45, 'session', 1, 0,
         CASE WHEN n >= ${STUDENTS - 2} THEN ${TRAINER_ID} END FROM s`,
    ),
  ]);
});
afterAll(() => side.stop());

describe("a school with hundreds of students", () => {
  for (const [path, most] of [
    ["follow", 500],
    ["desk", 30],
  ] as const) {
    it(`${path}: the parts together hold everybody once`, async () => {
      for (const call of [ADMIN, AS_TRAINER]) {
        const seen: number[] = [];
        let more: unknown = 0;
        do {
          const page = await ask(`${path}?o=${more}`, call);
          const ids = idsOf(page.students);
          expect(ids.length).toBeLessThanOrEqual(most);
          // the own students of a trainer come first, for everybody else the newest
          if (!seen.length) expect(ids[0]).toBe(call === ADMIN ? FIRST + STUDENTS - 1 : FIRST + 2);
          seen.push(...ids);
          more = page.more;
        } while (more);
        expect(new Set(seen).size).toBe(STUDENTS);
        expect(seen).toHaveLength(STUDENTS);
      }
    });
  }

  it("the queue counts all that wait, and says for how many students it looked for late homework", async () => {
    for (const call of [ADMIN, AS_TRAINER]) {
      const queue = await ask("queue", call);
      expect(queue.total).toBe(STUDENTS / 2);
      expect(queue.items).toHaveLength(200);
      expect(queue.checked).toBe(500);
      const without = (queue.overdue as { id: number; overdue: string[] }[]).filter(({ overdue }) =>
        overdue.includes("Ich"),
      );
      const late = idsOf(without);
      expect(late).toHaveLength(250);
      expect(late.every((id) => id % 2 === 1)).toBe(true);
      expect(late.includes(FIRST + 1)).toBe(call === AS_TRAINER);
    }
  });

  it("the list of the students, the conversations and the live sessions hold the newest or the next ones", async () => {
    const list = await ask("students");
    expect(list.total).toBeGreaterThanOrEqual(STUDENTS);
    expect(idsOf(list.students).slice(0, 2)).toEqual([FIRST + STUDENTS - 1, FIRST + STUDENTS - 2]);
    expect(await ask("messages")).toHaveLength(200);
    const sessions = await ask("sessions");
    expect(sessions.more).toBe(true);
    expect(idsOf(sessions.slots)).toEqual(Array.from({ length: 400 }, (_, n) => FIRST + n));
    const own = idsOf((await ask("sessions", AS_TRAINER)).slots);
    expect(own).toHaveLength(400);
    expect(own.slice(-2)).toEqual([FIRST + STUDENTS - 2, FIRST + STUDENTS - 1]);
  });

  it("searches all hand-ins for lost homework once a day only, when there are many", async () => {
    const lost = async () => (await ask("quality")).items as { k: string; n: number }[];
    const data = async () => (await lost()).find(({ k }) => k === "data")?.n;
    expect(await data()).toBe(0);
    const add = (id: number) =>
      side
        .sql("INSERT INTO submissions (id, user_id, assignment_id, created) VALUES (?, ?, 999, ?)", id, FIRST, at(0))
        .run();
    await side.sql("PRAGMA foreign_keys = OFF").run();
    await add(10_000);
    // few hand-ins: counted every time
    expect(await data()).toBe(1);
    await add(30_000);
    expect(await data()).toBe(2);
    await add(30_001);
    expect(await data()).toBe(2);
    await side.sql("UPDATE service_state SET at = ? WHERE k = 'orphans'", at(-2)).run();
    expect(await data()).toBe(3);
  });
});
