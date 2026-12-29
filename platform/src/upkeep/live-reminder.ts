import { and, eq, gt, isNotNull, isNull, lte, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { bookings, liveRooms, messages, slots } from "../db/schema";
import { noticeQueries } from "../notes/notice";
import { dayAndHour } from "../shared/cairo";
import { timestamp } from "../shared/values";

const BEFORE_MS = 3 * 3_600_000;
const AT_ONCE = 10;

const reminder = (title: string | null, startsAt: string) =>
  `⏰ تذكير: حصتك المباشرة ${title ? `«${title}» ` : ""}موعدها ${dayAndHour(startsAt)} (بتوقيت القاهرة). ادخلها من قسم «الحصص المباشرة»، وباب الدخول يُفتح قبلها بساعة.`;

/** Writes everybody who booked one of the next live lessons, once per lesson. Returns how many lessons there were. */
export async function remindOfLessons(db: Database): Promise<number> {
  const now = timestamp();
  const isComing = and(
    eq(slots.kind, "session"),
    gt(slots.booked, 0),
    gt(slots.startsAt, now),
    lte(slots.startsAt, new Date(Date.now() + BEFORE_MS).toISOString()),
  );
  const lessons = await db
    .select({ id: slots.id, startsAt: slots.startsAt, title: slots.title })
    .from(slots)
    .leftJoin(liveRooms, eq(liveRooms.slotId, slots.id))
    .where(and(isComing, isNull(liveRooms.reminded)))
    .limit(AT_ONCE);
  for (const { id, startsAt, title } of lessons) {
    const isBooked = and(eq(bookings.slotId, id), eq(bookings.status, "booked"), isNotNull(bookings.userId));
    const [mine, students] = await db.batch([
      // two timers at the same moment: only one of them gets the row
      db
        .insert(liveRooms)
        .values({ slotId: id, reminded: now })
        .onConflictDoUpdate({
          target: liveRooms.slotId,
          set: { reminded: sql`excluded.reminded` },
          setWhere: isNull(liveRooms.reminded),
        })
        .returning({ id: liveRooms.slotId }),
      db.select({ userId: bookings.userId }).from(bookings).where(isBooked),
    ]);
    if (!mine.length) continue;
    const body = reminder(title, startsAt);
    const detail = { t: title || "", at: startsAt };
    const [first, ...others] = students.flatMap(({ userId }) =>
      userId
        ? [
            db.insert(messages).values({ userId, created: now, sender: "admin", body }),
            ...noticeQueries(db, userId, { kind: "live", ref: `live/${id}`, detail, go: "#sess" }),
          ]
        : [],
    );
    if (first) await db.batch([first, ...others]);
  }
  return lessons.length;
}
