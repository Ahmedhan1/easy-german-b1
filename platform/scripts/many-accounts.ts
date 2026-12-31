/**
 * What the pages cost when many accounts exist, not when many people come at once (that is scripts/load.ts): a list that reads
 * every student is harmless with 14 accounts and ends the day of the Free plan (5,000,000 read rows) with 20,000.
 *
 *   D1_METER=1 PORT=8796 bun run start:local > meter.log     in another terminal, on a copy of the local database
 *   PORT=8796 bun scripts/many-accounts.ts 20000 meter.log   adds the accounts once, then opens every page of the team
 *                                                            and of a student and prints what it read
 *
 * Only ever a local copy: the statements go through the door of scripts/local-worker.ts, which no deployment has.
 */
import { readFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";

const [wanted = "20000", log = ""] = process.argv.slice(2);
const ACCOUNTS = Number(wanted);
if (!(ACCOUNTS > 0) || !log) throw new Error("say how many accounts and where the log of the meter is");
const SITE = `http://127.0.0.1:${process.env.PORT ?? "8796"}`;
/** The numbers of the made-up accounts begin here. */
const FIRST = 1_000_000;
const TRAINERS = Math.ceil(ACCOUNTS / 200);
/** Statements of this size take a second or two each. */
const AT_ONCE = 5000;
/** A page of the team should not read more than this share of the day. */
const MOST_ROWS = 50_000;
const BOT_CHECK = "XXXX.DUMMY.TOKEN.XXXX";

async function run(statements: string[]) {
  const answer = await fetch(`${SITE}/__local/sql`, { method: "POST", body: JSON.stringify(statements) });
  if (!answer.ok) throw new Error(await answer.text());
  return (await answer.json()) as { results: Record<string, number>[] }[];
}
const time = (daysAgo: string) => `strftime('%Y-%m-%dT%H:%M:%fZ','now',(-(${daysAgo})) || ' days')`;
/** `n` counts the students of this part, `i` the things each of them has. */
const each = (from: number, to: number, things = 1) =>
  `WITH RECURSIVE s(n) AS (SELECT ${from} UNION ALL SELECT n + 1 FROM s WHERE n + 1 < ${to}),
   t(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM t WHERE i + 1 < ${things})`;
const LEVEL = "CASE n % 4 WHEN 0 THEN 'A1' WHEN 1 THEN 'A2' WHEN 2 THEN 'B1' ELSE 'B2' END";

/** Accounts as after some months: a subscription, thirty hand-ins, sixty finished lessons, words, questions, sessions. */
function studentsFrom(from: number, to: number): string[] {
  const id = `${FIRST} + n`;
  const trainer = `${FIRST} - 1 - n % ${TRAINERS}`;
  return [
    `INSERT INTO users (id, created, role, name, first_name, last_name, phone, email, status, trainer_id, last_seen, is_test)
     ${each(from, to)} SELECT ${id}, ${time("n % 200")}, 'student', 'Student ' || n, 'Student', n, '019' || (10000000 + n),
       'student' || n || '@example.invalid', 'active', ${trainer}, ${time("n % 30")}, 0 FROM s`,
    `INSERT INTO enrollments (user_id, created, package, levels, current_level, start, end, status)
     ${each(from, to)} SELECT ${id}, ${time("n % 200")}, 'komplett', '["A1","A2","B1","B2"]', ${LEVEL}, ${time("n % 200")},
       ${time("(n % 200) - 365")}, 'active' FROM s`,
    `INSERT INTO learn_progress (user_id, data, summary, updated)
     ${each(from, to)} SELECT ${id}, '{"days":{"2026-12-30":3},"voc":"' || hex(randomblob(1500)) || '"}', '{}', 1767100000000 FROM s`,
    `INSERT INTO submissions (user_id, assignment_id, created, text, grade, status, reviewed)
     ${each(from, to, 30)} SELECT ${id}, 1 + i, ${time("(29 - i) * 3")}, 'Ich lerne jeden Tag Deutsch und schreibe einen Text.',
       CASE WHEN i > 27 THEN NULL ELSE 60 + (n + i) % 40 END, CASE WHEN i > 27 THEN 'submitted' ELSE 'reviewed' END,
       CASE WHEN i > 27 THEN NULL ELSE ${time("(29 - i) * 3 - 1")} END FROM s, t`,
    `INSERT INTO points (user_id, created, pts, reason)
     ${each(from, to, 30)} SELECT ${id}, ${time("i * 3")}, 10, 'homework' FROM s, t`,
    `INSERT INTO course_progress (user_id, level, k, item, best, tries, passed, last)
     ${each(from, to, 60)} SELECT ${id}, 'A1', 'gram', 'x' || i, 90, 1, ${time("i")}, ${time("i")} FROM s, t`,
    `INSERT INTO course_tries (user_id, level, k, item, created, score)
     ${each(from, to, 60)} SELECT ${id}, 'A1', 'gram', 'x' || i, ${time("i")}, 90 FROM s, t`,
    `INSERT INTO activity (user_id, at, items) ${each(from, to, 30)} SELECT ${id}, ${time("i")}, '[["g","x",90]]' FROM s, t`,
    `INSERT INTO messages (user_id, created, sender, body, seen)
     ${each(from, to, 4)} SELECT ${id}, ${time("(3 - i) * 5")}, CASE i % 2 WHEN 1 THEN 'student' ELSE 'trainer' END, 'Frage', i < 3 FROM s, t`,
    `INSERT INTO notices (user_id, created, k, ref, go) ${each(from, to, 10)} SELECT ${id}, ${time("i")}, 'hw', i, 'hw' FROM s, t`,
    `INSERT INTO exams (user_id, level, created, score, detail, passed)
     ${each(from, to)} SELECT ${id}, 'A1', ${time("n % 90")}, 80, '{}', 1 FROM s WHERE n % 3 = 0`,
    `INSERT INTO slots (id, starts_at, minutes, kind, capacity, booked, title, host, only_user)
     ${each(from, to)} SELECT ${id}, ${time("(n % 60) - 30")}, 60, 'session', 1, 1, 'Session', ${trainer}, ${id} FROM s`,
    `INSERT INTO bookings (slot_id, created, name, status, user_id) ${each(from, to)} SELECT ${id}, ${time("35")}, 'S', 'booked', ${id} FROM s`,
  ];
}
const trainers = `INSERT INTO users (id, created, role, name, email, status)
  ${each(0, TRAINERS)} SELECT ${FIRST} - 1 - n, ${time("300")}, 'trainer', 'Trainer ' || n, 'trainer' || n || '@example.invalid', 'active' FROM s`;

const [known] = await run([`SELECT COUNT(*) AS n FROM users WHERE id >= ${FIRST}`]);
let from = known?.results[0]?.n ?? 0;
if (!from) await run([trainers]);
for (; from < ACCOUNTS; from += AT_ONCE) {
  for (const statement of studentsFrom(from, Math.min(from + AT_ONCE, ACCOUNTS))) await run([statement]);
}

const cookiesOf = (response: Response) =>
  response.headers
    .getSetCookie()
    .map((line) => line.split(";")[0] ?? "")
    .filter((pair) => !pair.endsWith("="))
    .join("; ");
const send = (path: string, body: object, Cookie = "") =>
  fetch(SITE + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: SITE, Cookie },
    body: JSON.stringify(body),
  });

await run(["DELETE FROM hits"]);
const admin = cookiesOf(await send("/api/admin/login", { password: process.env.ADMIN_PW ?? "local-test-pass-123" }));
const person = {
  first_name: "One",
  last_name: "Student",
  phone: `012${String(Date.now()).slice(-8)}`,
  password: BOT_CHECK,
};
const student = cookiesOf(await send("/api/auth/register", { ...person, ts: BOT_CHECK }));
if (!admin || !student) throw new Error("the sign-in did not work");
const { user } = (await (await fetch(`${SITE}/api/me`, { headers: { Cookie: student } })).json()) as {
  user: { id: number };
};
const enrolment = { id: user.id, action: "enroll", levels: ["A1", "A2"], package: "komplett", months: 6, sessions: 4 };
await send("/api/admin/students", enrolment, admin);

const own = { edit: FIRST - 1, name: "Trainer 0", email: "trainer0@example.invalid", password: BOT_CHECK };
await send("/api/admin/trainers", own, admin);
const trainer = cookiesOf(await send("/api/admin/login", { email: own.email, password: own.password, ts: BOT_CHECK }));
if (!trainer) throw new Error("the trainer could not sign in");

const ONE = FIRST + 7;
const TEAM = [
  ...[
    "overview",
    "capacity",
    "quality",
    "official",
    "placements",
    "placement-runs",
    "audit",
    "trainers",
    "messages",
    "queue",
  ],
  ...[
    "exams",
    "students",
    "students?q=Student%20777",
    "desk",
    "sessions",
    "times",
    "slots",
    "leads",
    "questions",
    "shop/orders",
  ],
  ...[
    "students/export",
    "follow",
    `follow?user=${ONE}`,
    `student?id=${ONE}`,
    `progress?id=${ONE}`,
    `course?id=${ONE}`,
    "clean",
  ],
].map((path) => `/api/admin/${path}`);
const TRAINER = [
  ...["desk", "queue", "follow", "messages", "students", "sessions", "times", "exams"],
  ...[`student?id=${FIRST}`, `follow?user=${FIRST}`],
].map((path) => `/api/admin/${path}`);
const STUDENT = [
  ...[
    "?pre=1&l=ar&c=1&v=1",
    "/day",
    "/course?level=A1",
    "/assignments",
    "/sessions",
    "/notices",
    "/messages",
    "/leaderboard",
  ],
  ...["/exam", "/words", "/reading", "/files", "/xp", "/continue", "/learn"],
].map((path) => `/api/me${path}`);

let tooMany = 0;
console.log(
  `${ACCOUNTS} accounts, ${TRAINERS} trainers\n\n| Page | Status | ms | KB | Statements | Rows read |\n|${" -- |".repeat(6)}`,
);
for (const [who, cookie, paths] of [
  ["admin", admin, TEAM],
  ["trainer", trainer, TRAINER],
  ["student", student, STUDENT],
] as const) {
  console.log(`| **${who}** |${" |".repeat(5)}`);
  for (const path of paths) {
    const before = readFileSync(log, "utf8").length;
    const start = performance.now();
    const response = await fetch(SITE + path, { headers: { Cookie: cookie } });
    const size = (await response.arrayBuffer()).byteLength;
    const duration = performance.now() - start;
    await pause(150);
    const queries = readFileSync(log, "utf8")
      .slice(before)
      .split("\n")
      .filter((line) => /^\[meter\] \S+ d1 /.test(line))
      .map((line) => ({ rows: Number(line.split(" ")[3]), query: line.split(" ").slice(5).join(" ") }));
    const rows = queries.reduce((sum, query) => sum + query.rows, 0);
    const mark = rows > MOST_ROWS ? " **too many**" : "";
    if (mark) tooMany++;
    console.log(
      `| ${path} | ${response.status} | ${Math.round(duration)} | ${Math.round(size / 1024)} | ${queries.length} | ${rows}${mark} |`,
    );
    if (mark && process.env.EXPLAIN)
      for (const { rows: read, query } of queries.filter((one) => one.rows > MOST_ROWS / 10))
        console.log(`    ${read}: ${query}`);
  }
}
console.log(`\n${tooMany} pages read more than ${MOST_ROWS} rows`);
process.exit(tooMany ? 1 : 0);
