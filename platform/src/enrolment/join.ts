import { and, desc, eq, ne, sql } from "drizzle-orm";
import type { Database, RowsOf } from "../db/client";
import { enrollments, shopOrders } from "../db/schema";
import { LEVELS, type Level } from "../shared/levels";
import { subscriptionQuery } from "../shared/subscription";
import { parseJson, timestamp } from "../shared/values";
import { excludeEachOther } from "../shop/packages";

/**
 * A paid order never takes away what is already paid. The running subscription and the new one are joined:
 * - the same package again: more time and more sessions. When the team had switched on this very purchase by hand in the
 *   days before, it is no second one;
 * - a smaller package beside a bigger one (club, exam, private, one level): its sessions are added;
 * - a bigger or another package: it starts today, the open levels stay open, sessions not used yet move along.
 */
const DAY_MS = 86_400_000;
const SWITCHED_ON_BY_HAND_MS = 7 * DAY_MS;
const RANKS: Record<string, number | undefined> = {
  ...{ club: 0, exam: 2, private: 2, hire: 2, pro: 3, ziel: 4, komplett: 5 },
};
const ONE_LEVEL = 1;
const rankOf = (name: string | null) => RANKS[(name ?? "").toLowerCase()] ?? ONE_LEVEL;
/** Sold for one level: a second one is for another level. */
const FOR_A_LEVEL = ["pro", "exam", "private", "club"];

/** What decides how an order is joined. `orderId`: this order, which does not count as an earlier one. */
export const runningQueries = (db: Database, userId: number, orderId: string) =>
  [
    subscriptionQuery(db, userId),
    db
      .select({ decidedAt: shopOrders.decidedAt })
      .from(shopOrders)
      .where(
        and(
          ...[eq(shopOrders.userId, userId), ne(shopOrders.id, orderId)],
          ...[eq(shopOrders.bands, "[]"), eq(shopOrders.status, "approved")],
        ),
      )
      .orderBy(desc(shopOrders.decidedAt))
      .limit(1),
    // sessions that took place; those booked for later count in the new subscription
    db
      .select({
        n: sql<number>`(SELECT COUNT(*) FROM bookings b JOIN slots s ON s.id = b.slot_id
            WHERE b.user_id = enrollments.user_id AND s.kind = 'session' AND b.status = 'booked'
              AND s.starts_at >= enrollments.start AND s.starts_at < ${timestamp()})
          + (SELECT COUNT(*) FROM session_log l
            WHERE l.user_id = enrollments.user_id AND l.slot_id IS NULL AND l.at >= enrollments.start)`.as("n"),
      })
      .from(enrollments)
      .where(and(eq(enrollments.userId, userId), eq(enrollments.status, "active")))
      .orderBy(desc(enrollments.id))
      .limit(1),
  ] as const;
type RunningRows = RowsOf<ReturnType<typeof runningQueries>>;

/** The subscription whose end has not come yet. */
export const runningPlan = ([[subscription]]: RunningRows) =>
  subscription && Date.parse(subscription.end ?? "") > Date.now() ? subscription : undefined;

interface Order {
  package: string;
  levels: readonly string[];
  sessions: number;
  /** How long it was bought for. */
  length: number;
}
interface Joined {
  levels: Level[];
  end: string;
  sessions: number;
  /** The running subscription goes on; without it the order starts a new one, at `currentLevel`. */
  goesOn?: number;
  currentLevel?: string;
}

/** Null when nothing runs that the order could be joined with. */
export function joinPlans(rows: RunningRows, order: Order, passed: readonly { level: string | null }[]): Joined | null {
  const running = runningPlan(rows);
  if (!running || excludeEachOther(running.package, order.package)) return null;
  const [, [earlier], [used]] = rows;
  const had = parseJson<string[]>(running.levels) ?? [];
  const levels = LEVELS.filter((level) => had.includes(level) || order.levels.includes(level));
  const endsAt = Date.parse(running.end ?? "");
  const sessions = running.sessionsTotal ?? 0;
  const now = Date.now();
  const later = new Date(Math.max(endsAt, now + order.length)).toISOString();

  const isSameLevel = order.levels.every((level) => had.includes(level));
  if (running.package === order.package && (isSameLevel || !FOR_A_LEVEL.includes(order.package))) {
    const since = Date.parse(running.created || running.start);
    const wasOrdered = Date.parse(earlier?.decidedAt ?? "") >= since - 60_000;
    if (now - since < SWITCHED_ON_BY_HAND_MS && !wasOrdered) {
      return { levels, end: later, sessions: Math.max(sessions, order.sessions), goesOn: running.id };
    }
    const end = new Date(endsAt + order.length).toISOString();
    return { levels, end, sessions: sessions + order.sessions, goesOn: running.id };
  }
  if (rankOf(running.package) > rankOf(order.package)) {
    return { levels, end: later, sessions: sessions + order.sessions, goesOn: running.id };
  }
  const left = Math.max(0, sessions - (used?.n ?? 0));
  const current: string = running.currentLevel || (levels[0] ?? "");
  const next = levels[(levels as readonly string[]).indexOf(current) + 1];
  const goesUp = next && order.levels.includes(next) && passed.some(({ level }) => level === current);
  return { levels, end: later, sessions: order.sessions + left, currentLevel: goesUp ? next : current };
}
