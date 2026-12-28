import type { Context } from "hono";
import { type StudentApi, studentOf } from "../api/context";
import type { Student } from "../auth/student";
import { countUse } from "../shared/rate-limit";
import { today } from "../shared/values";
import { type Access, readAccess } from "./access";
import type { ArcadeRules } from "./rules";

interface Entry {
  day?: string;
  /** How often this account may call the route: `max` times in `seconds`. */
  limit?: { name: string; max: number; seconds: number };
}
interface Visit {
  student: Student;
  access: Access;
  rules: ArcadeRules;
  limited: boolean;
}

/** The student of a request with what they may play; null when the session is no longer valid. */
export async function enter(c: Context<StudentApi>, { day = today(), limit }: Entry): Promise<Visit | null> {
  const { db, cookies, session } = c.var;
  const { userId } = session;
  const [{ accounts, access, rules }, uses] = await Promise.all([
    readAccess(db, { secret: c.env.SECRET, cookies, day }),
    limit ? countUse(db, `${limit.name}:${userId}`, limit.seconds) : [],
  ]);
  const student = studentOf(c, accounts);
  return student && { student, access, rules, limited: Boolean(limit) && (uses[0]?.uses ?? 0) > (limit?.max ?? 0) };
}
