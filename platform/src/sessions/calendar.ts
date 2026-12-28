import { type SQL, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { slots } from "../db/schema";
import { cairoDay, dayAfter, minutesAhead } from "../shared/cairo";
import { timestamp } from "../shared/values";

/** The times of the trainers: rules in SQL, so that one statement decides and writes. */
const WEEKS_AHEAD_DAYS = 28;
/** A session lasts three hours at most: an index finds what can touch a time. */
const LONGEST = "-180 minutes";
const ISO = "%Y-%m-%dT%H:%M:%fZ";

/** When a session ends. `slot` is the name of the table in the query. */
export const slotEnd = (slot: string) =>
  sql.raw(`strftime('${ISO}', ${slot}.starts_at, '+' || COALESCE(${slot}.minutes, 45) || ' minutes')`);

type Value = SQL | string | number | null;
interface Span {
  start: Value;
  end: Value;
  /** A session that does not count, because it is the one that moves. */
  except?: number;
}
const touches = ({ start, end, except = 0 }: Span) =>
  sql`z.id <> ${except} AND z.starts_at < ${end} AND ${slotEnd("z")} > ${start}`;

/** The trainer has another session then. Their free hours give way to a session that is `booked` for somebody. */
export const isHostBusy = (host: Value, span: Span, { isBooking = false } = {}) => sql`EXISTS (SELECT 1 FROM slots z
  WHERE z.host = ${host} AND z.kind = 'session' AND z.starts_at > strftime(${ISO}, ${span.start}, ${LONGEST})
    AND ${touches(span)} ${isBooking ? sql`AND NOT (z.booked = 0 AND COALESCE(z.own, 0) = 1)` : sql``})`;

/** The student has another booking then. */
export const isStudentBusy = (userId: Value, span: Span) => sql`EXISTS (SELECT 1 FROM bookings y
  CROSS JOIN slots z ON z.id = y.slot_id WHERE y.user_id = ${userId} AND y.status = 'booked' AND ${touches(span)})`;

/** The free hours of a trainer that touch a session somebody just booked. */
export const freeHoursAt = (host: number, { start, end }: Span) =>
  sql`host = ${host} AND kind = 'session' AND booked = 0 AND own = 1
    AND starts_at > strftime(${ISO}, ${start}, ${LONGEST}) AND starts_at < ${end} AND ${slotEnd("slots")} > ${start}`;

/**
 * Makes the times of the next weeks from the fixed hours of the trainers (`host`: of one of them), except on days off and
 * where the trainer has a session already. Returns how many are new.
 */
export async function fillTimes(db: Database, host = 0): Promise<number> {
  const first = cairoDay(timestamp());
  const days = Array.from({ length: WEEKS_AHEAD_DAYS }, (_, index) => {
    const day = dayAfter(first, index);
    return { d: day, w: new Date(`${day}T00:00:00Z`).getUTCDay(), o: minutesAhead(day) };
  });
  const moment = (more = sql``) =>
    sql`strftime('%Y-%m-%dT%H:%M:00.000Z', x.d || ' ' || r.hm, '-' || x.o || ' minutes' ${more})`;
  const added = await db
    .insert(slots)
    .select(
      sql`SELECT NULL, q.at, q.minutes, 'session', q.capacity, 0, q.level, q.title, NULL, NULL, q.host, q.id, NULL, 1
        FROM (SELECT x.d, r.*, ${moment()} at, ${moment(sql`, '+' || r.minutes || ' minutes'`)} fin
          FROM (SELECT json_extract(value, '$.d') d, json_extract(value, '$.w') w, json_extract(value, '$.o') o
            FROM json_each(${JSON.stringify(days)})) x
          JOIN avail_rules r ON r.dow = x.w
          JOIN users t ON t.id = r.host AND t.role = 'trainer' AND t.status = 'active'
          WHERE ${host} = 0 OR r.host = ${host}) q
        WHERE q.at > ${timestamp()} AND NOT EXISTS (SELECT 1 FROM avail_off f WHERE f.host = q.host
            AND ((f.at IS NULL AND q.d BETWEEN f.from_day AND f.to_day) OR f.at = q.at))
          AND NOT ${isHostBusy(sql`q.host`, { start: sql`q.at`, end: sql`q.fin` })}`,
    )
    .returning({ id: slots.id });
  return added.length;
}
