import { and, asc, desc, eq, getTableColumns, gt } from "drizzle-orm";
import type { Context } from "hono";
import * as z from "zod";
import { bodyOf } from "../api/context";
import { bookings, leads, questions, slots } from "../db/schema";
import { anything, integer, text } from "../shared/fields";
import { json } from "../shared/http";
import { storedRow } from "../shared/stored-row";
import { ago } from "../shared/values";
import type { AdminApi } from "./staff";

/** Visitors who left something: registrations, questions, and the calls they booked. */
const ROWS_SHOWN = 500;
const BOOKINGS_SHOWN = 300;
const SLOTS_SHOWN = 500;
const SLOTS_AT_ONCE = 100;
const CALL_MINUTES = 20;
const DAY_MS = 86_400_000;

export async function leadList(c: Context<AdminApi>) {
  const rows = await c.var.db.select().from(leads).orderBy(desc(leads.id)).limit(ROWS_SHOWN);
  return json(rows.map((row) => storedRow(leads, row)));
}
const leadSchema = z.object({ id: integer(), status: text(20), note: text(1000) });
export async function changeLead(c: Context<AdminApi>) {
  const { id, status, note } = await bodyOf(c, 5000, leadSchema);
  await c.var.db.update(leads).set({ status, note }).where(eq(leads.id, id));
  return json({ ok: true });
}

export async function questionList(c: Context<AdminApi>) {
  return json(await c.var.db.select().from(questions).orderBy(desc(questions.id)).limit(ROWS_SHOWN));
}
const questionSchema = z.object({ id: integer(), status: text(20), answer: text(3000) });
export async function answerQuestion(c: Context<AdminApi>) {
  const { id, status, answer } = await bodyOf(c, 8000, questionSchema);
  await c.var.db.update(questions).set({ status, answer }).where(eq(questions.id, id));
  return json({ ok: true });
}

export async function slotList(c: Context<AdminApi>) {
  const { db } = c.var;
  const [free, booked] = await db.batch([
    db
      .select()
      .from(slots)
      .where(gt(slots.startsAt, ago(DAY_MS)))
      .orderBy(asc(slots.startsAt))
      .limit(SLOTS_SHOWN),
    db
      .select({ ...getTableColumns(bookings), startsAt: slots.startsAt })
      .from(bookings)
      .innerJoin(slots, eq(slots.id, bookings.slotId))
      .orderBy(desc(slots.startsAt))
      .limit(BOOKINGS_SHOWN),
  ]);
  return json({
    slots: free.map((row) => storedRow(slots, row)),
    bookings: booked.map(({ startsAt, ...row }) => ({ ...storedRow(bookings, row), starts_at: startsAt })),
  });
}
const slotSchema = z.object({ delete: anything, starts: anything, minutes: integer(CALL_MINUTES) });
export async function changeSlots(c: Context<AdminApi>) {
  const { db } = c.var;
  const { delete: unwanted, starts, minutes } = await bodyOf(c, 20_000, slotSchema);
  if (unwanted) {
    // a call that somebody booked stays
    await db.delete(slots).where(and(eq(slots.id, Number(unwanted)), eq(slots.booked, 0)));
    return json({ ok: true });
  }
  const times = (Array.isArray(starts) ? starts : [])
    .map((start) => Date.parse(String(start)))
    .filter((time) => !Number.isNaN(time))
    .slice(0, SLOTS_AT_ONCE);
  const [first, ...others] = times.map((time) =>
    db.insert(slots).values({ startsAt: new Date(time).toISOString(), minutes, capacity: 1 }),
  );
  if (first) await db.batch([first, ...others]);
  return json({ ok: true, added: times.length });
}
