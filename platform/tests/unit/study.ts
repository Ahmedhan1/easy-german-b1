import { ask, change, type Json, PAYING, PREVIEW, type Side } from "./two-workers";

/** Students at work: courses with random but always the same results. */
export const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
export const ago = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();
export const LICENCE = "ABCD-EFGH-JKLM-NPQR";

/** The tables a course and the plan of the days are worked out from. */
export const STUDY_TABLES = [
  "course_progress",
  "course_tries",
  "course_override",
  "course_cycles",
  "submissions",
  "learn_progress",
  "student_work",
  "student_tasks",
  "session_log",
  "step_ok",
  "exams",
  "book_progress",
];

export async function prepareCourse(side: Side) {
  await side.sql("UPDATE users SET lic_key = ? WHERE id IN (?, ?)", LICENCE, PAYING, PREVIEW).run();
  // the homework of the plan is added at the first request for a level
  const levels = JSON.stringify(LEVELS);
  await side
    .sql(
      "INSERT INTO enrollments (user_id, created, package, levels, current_level, start, status) VALUES (?, ?, 'komplett', ?, 'A1', ?, 'active')",
      PREVIEW,
      ago(40),
      levels,
      ago(40),
    )
    .run();
  // a task from before the plan, which is not shown any more
  const starters = { A1: "Einkaufen", A2: "Beim Arzt", B1: "Meine Meinung", B2: "Vortrag", C1: "Stellungnahme" };
  for (const [level, title] of Object.entries(starters)) {
    await side.sql("INSERT INTO assignments (level, title, task) VALUES (?, ?, 'x')", level, title).run();
  }
  for (const level of LEVELS) await side.send(`/api/me/course?lv=${level}`, { user: PREVIEW });
}

/** Always the same numbers, so that a failure can be repeated. */
export function randomNumbers(seed: number) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 1_103_515_245) + 12_345) >>> 0;
    return state / 2 ** 32;
  };
}

interface CourseAnswer {
  weeks: { items: { k: string; id: string; asg?: number; lock?: unknown }[] }[];
}
export const lessonsOf = async (level: string) => {
  const { body } = await ask(`/api/me/course?lv=${level}`, { user: PREVIEW });
  return (body as unknown as CourseAnswer).weeks.flatMap((week, index) =>
    week.items.map((item) => ({ ...item, index })),
  );
};
export const subscribe = (packageName: string, levels: string[], current: string, days: number, sessions = 0) =>
  change(
    "UPDATE enrollments SET package = ?, levels = ?, current_level = ?, start = ?, sessions_total = ? WHERE user_id = ?",
    packageName,
    JSON.stringify(levels),
    current,
    ago(days),
    sessions,
    PAYING,
  );

const REVIEWS = [
  null,
  JSON.stringify({ writing: { score: 85 } }),
  JSON.stringify({ writing: { score: "60" }, speaking: { score: 90 } }),
  JSON.stringify({ speaking: { fluency: 80, grammar: 85, vocabulary: 90, task: 70 } }),
  JSON.stringify({ writing: { score: 95, copied: true } }),
  "no json",
];
const STATUS = ["submitted", "reviewed", "redo", "done"];

/** Work of a student who got to about `share` of the level. */
export async function workIn(level: string, share: number, random: () => number) {
  const lessons = (await lessonsOf(level)).filter(({ k }) => k !== "exam");
  const learned: Record<string, Record<string, number>> = {};
  for (const { k, id, asg } of lessons.slice(0, Math.ceil(lessons.length * share))) {
    if (random() < 0.12) continue;
    const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)] as T;
    learned[k] = { ...learned[k], [id]: pick([1, 55, 80, 100]) };
    if (asg) {
      const status = pick(STATUS);
      const grade = status === "reviewed" ? pick([79, 80, 100, null]) : null;
      await change(
        "INSERT INTO submissions (user_id, assignment_id, created, status, grade, ai) VALUES (?, ?, ?, ?, ?, ?)",
        ...[PAYING, asg, ago(5), status, grade, pick(REVIEWS)],
      );
    } else {
      const isPassed = random() < 0.9;
      await change(
        "INSERT INTO course_progress (user_id, level, k, item, best, tries, passed) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ...[
          PAYING,
          level,
          k,
          id,
          isPassed ? 90 : 40,
          1 + Math.floor(random() * 3),
          isPassed ? ago(20 * random()) : null,
        ],
      );
    }
  }
  return learned;
}
export const saveLearning = (user: number, data: Json) =>
  change("INSERT OR REPLACE INTO learn_progress (user_id, data, updated) VALUES (?, ?, 1)", user, JSON.stringify(data));
