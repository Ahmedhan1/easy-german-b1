import { and, eq, gte, inArray, sql } from "drizzle-orm";
import type { Context } from "hono";
import { accountVisit } from "../access/visit";
import type { StudentApi } from "../api/context";
import type { Database } from "../db/client";
import { points, serviceState, users } from "../db/schema";
import { json } from "../shared/http";
import { parseJson, timestamp, today } from "../shared/values";

/**
 * The points of a month. Adding them up reads every point of every student, so the sums are kept for ten minutes, among
 * many students for an hour, and shared by all; only the student's own number is always read fresh.
 */
const KEPT_MS = 600_000;
const KEPT_AMONG_MANY_MS = 6 * KEPT_MS;
const MANY = 500;
const STATE_KEY = "rank";
const SHOWN = 10;
/** Test accounts are left out of the list, so more are read than shown. */
const CANDIDATES = 40;

export const currentMonth = () => today().slice(0, 7);

interface KeptSums {
  m: string;
  /** Pairs of user and sum. */
  s: [number, number][];
}

export const keptSumsQuery = (db: Database) => db.select().from(serviceState).where(eq(serviceState.k, STATE_KEY));

/** The sums of this month, from the row of keptSumsQuery() if it is recent enough. */
export async function monthSums(
  db: Database,
  row: typeof serviceState.$inferSelect | undefined,
): Promise<KeptSums["s"]> {
  const month = currentMonth();
  const kept = parseJson<KeptSums>(row?.v);
  if (kept?.m === month) {
    const longest = kept.s.length > MANY ? KEPT_AMONG_MANY_MS : KEPT_MS;
    if (Date.now() - Date.parse(row?.at ?? "") <= longest) return kept.s;
  }
  const rows = await db
    .select({ userId: points.userId, sum: sql<number>`SUM(${points.pts})` })
    .from(points)
    .where(gte(points.created, month))
    .groupBy(points.userId);
  const sums = rows.map(({ userId, sum }): [number, number] => [userId, sum]);
  const value = { v: JSON.stringify({ m: month, s: sums } satisfies KeptSums), at: timestamp() };
  await db
    .insert(serviceState)
    .values({ k: STATE_KEY, ...value })
    .onConflictDoUpdate({ target: serviceState.k, set: value });
  return sums;
}

export const rankOf = (sums: KeptSums["s"], userId: number, own: number) =>
  1 + sums.filter(([user, sum]) => user !== userId && sum > own).length;

type Person = Pick<typeof users.$inferSelect, "id" | "name" | "email" | "firstName" | "lastName" | "note">;

const looksLikeTest = ({ email, name, firstName, lastName, note }: Person) =>
  /@(example\.(com|org|net)|test\.|mailinator)/i.test(email ?? "") ||
  /\b(test|qa|demo|تجرب|تست)\b/i.test([name, firstName, lastName, note].join(" "));

/** The first name, and only the first letter of the second one. */
const shortName = (name: string) => {
  const [first = "", second] = name.split(" ");
  return second ? `${first} ${second[0]}.` : first;
};

/** The best students of the month; whoever is further down sees the own place below them. */
export async function leaderboard(c: Context<StudentApi>) {
  const { db, session } = c.var;
  const { userId } = session;
  const { student, rows } = await accountVisit(
    c,
    keptSumsQuery(db),
    db
      .select({ sum: sql<number>`COALESCE(SUM(${points.pts}), 0)` })
      .from(points)
      .where(and(eq(points.userId, userId), gte(points.created, currentMonth()))),
  );
  const [[kept], [mine]] = rows;
  const own = mine?.sum ?? 0;
  const sums = await monthSums(db, kept);
  const best: KeptSums["s"] = sums.filter(([user]) => user !== userId);
  if (own) best.push([userId, own]);
  best.sort(([firstUser, first], [secondUser, second]) => second - first || firstUser - secondUser);
  const candidates = best.slice(0, CANDIDATES);
  const people = candidates.length
    ? await db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          firstName: users.firstName,
          lastName: users.lastName,
          note: users.note,
        })
        .from(users)
        .where(
          and(
            inArray(
              users.id,
              candidates.map(([user]) => user),
            ),
            // the plus keeps the database from reading every student there is by their role
            sql`+${users.role} = 'student'`,
          ),
        )
    : [];
  const byId = new Map(people.map((person) => [person.id, person]));
  const top = candidates
    .flatMap(([user, sum]) => {
      const person = byId.get(user);
      return person && (user === userId || !looksLikeTest(person)) ? [{ person, sum }] : [];
    })
    .slice(0, SHOWN);
  const isListed = top.some(({ person }) => person.id === userId);
  return json({
    ok: true,
    top: top.map(({ person, sum }) => ({ name: shortName(person.name), pts: sum, me: person.id === userId })),
    ...(!isListed &&
      own > 0 && { me: { rank: rankOf(sums, userId, own), pts: own, name: student.name.split(" ")[0] } }),
  });
}
