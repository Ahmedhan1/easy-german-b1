import type { BatchItem, BatchResponse } from "drizzle-orm/batch";
import type { Context } from "hono";
import { type StudentApi, studentOf } from "../api/context";
import { countUse } from "../shared/rate-limit";
import { today } from "../shared/values";
import { readAccess } from "./access";

interface Entry<Queries> {
  day?: string;
  /** How often this account may call the route: `max` times in `seconds`. */
  limit?: { name: string; max: number; seconds: number };
  /** What the route itself reads; it travels with the rest. */
  queries?: Queries;
  /** One step inside a chapter that is already open (see readAccess). */
  isStep?: boolean;
}

/** The student of a request with what they may play; null when the session is no longer valid. */
export async function enter<const Queries extends readonly BatchItem<"sqlite">[] = []>(
  c: Context<StudentApi>,
  { day = today(), limit, queries, isStep }: Entry<Queries>,
) {
  const { db, sessions, session } = c.var;
  const uses = limit ? [countUse(db, `${limit.name}:${session.userId}`, limit.seconds)] : [];
  const all = await readAccess(db, { sessions, day, isStep, queries: [...(queries ?? []), ...uses] });
  const student = studentOf(c, all.accounts);
  if (!student) return null;
  const own = queries?.length ?? 0;
  const [use] = (all.rows[own] ?? []) as { uses: number }[];
  return {
    student,
    access: all.access,
    rules: all.rules,
    limited: limit !== undefined && (use?.uses ?? 0) > limit.max,
    rows: all.rows.slice(0, own) as unknown as BatchResponse<Queries>,
  };
}
