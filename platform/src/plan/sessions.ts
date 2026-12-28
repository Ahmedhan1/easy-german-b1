import { sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { bookings, enrollments, sessionLog, slots } from "../db/schema";
import { type EvidenceRows, evidenceOf } from "./evidence";
import { planPosition } from "./position";
import { loadVolume, type PlanOwner, volumeLength, volumesOf } from "./volumes";

/**
 * Live sessions of the running subscription: the booked ones, and those a trainer closed without a booking (Meet, phone).
 * `planned` leaves out Train to Hire, which has sessions of its own.
 */
export const sessionsUsedQuery = (db: Database, userId: number) => {
  const booked = (condition = sql``) => sql`(SELECT COUNT(*) FROM ${bookings} b JOIN ${slots} s ON s.id = b.slot_id
    WHERE b.user_id = enrollments.user_id AND s.kind = 'session' AND b.status = 'booked'
      AND s.starts_at >= enrollments.start ${condition})`;
  const closed = sql`(SELECT COUNT(*) FROM ${sessionLog} l
    WHERE l.user_id = enrollments.user_id AND l.slot_id IS NULL AND l.at >= enrollments.start)`;
  return db
    .select({
      n: sql<number>`${booked()} + ${closed}`.as("n"),
      planned: sql<number>`${booked(sql`AND COALESCE(s.level, '') <> 'HIRE'`)} + ${closed}`.as("planned"),
    })
    .from(enrollments)
    .where(sql`user_id = ${userId} AND status = 'active'`)
    .orderBy(sql`id DESC`)
    .limit(1);
};

const WITHOUT_SESSIONS = /-\d+-0$|^career$|^kids$/;
/** So many days before its day in the plan a session can be booked: time to find a date. */
const DAYS_AHEAD = 5;

type Owner = PlanOwner & Parameters<typeof planPosition>[1];
interface PlanOfStudent {
  owner: Owner;
  planSetting: string | undefined;
  rows: EvidenceRows;
  /** Sessions used so far, without Train to Hire. */
  used: number;
}

/**
 * The next live session in the plan of the days, which has its sessions on more days than the course has weeks: whether it
 * can be booked already, from which day on, and the day the student is at. Null for a plan without sessions.
 */
export async function nextPlannedSession(assets: Fetcher, { owner, planSetting, rows, used }: PlanOfStudent) {
  const sessions: { all: number; day: number }[] = [];
  let before = 0;
  for (const name of volumesOf(owner)) {
    const days = WITHOUT_SESSIONS.test(name) ? [] : ((await loadVolume(assets, name, "ar"))?.d ?? []);
    for (const { n, live } of days) if (live) sessions.push({ all: before + n, day: n });
    before += volumeLength(name);
  }
  const next = sessions[Math.min(used + 1, sessions.length) - 1];
  if (!next) return null;
  const evidence = await evidenceOf(assets, rows, { packageName: owner.package, planSetting, isPreview: false });
  const position = await planPosition(assets, owner, evidence, "ar");
  if (!position) return null;
  const isOpen = !position.pos || position.lead >= next.all - DAYS_AHEAD;
  return { isOpen, from: Math.max(1, next.day - DAYS_AHEAD), at: position.pos };
}
