import { and, eq, isNull, sql } from "drizzle-orm";
import type { Database } from "../db/client";
import { notices } from "../db/schema";
import { timestamp } from "../shared/values";

interface Notice {
  /** What happened: "note", "msg", "reviewed" … */
  kind: string;
  /** What it is about, such as "sub/12". */
  ref: string;
  detail: Record<string, string | number | null | undefined>;
  /** Where a tap on it leads. */
  go: string;
}

/** A notice for a student. One about the same thing that is still unread is replaced and counted, not repeated. */
export function noticeQueries(db: Database, userId: number, { kind, ref, detail, go }: Notice) {
  const same = and(eq(notices.userId, userId), eq(notices.k, kind), eq(notices.ref, ref), isNull(notices.seen));
  const before = sql`(SELECT json_extract(d, '$.c') FROM ${notices} WHERE ${same} ORDER BY id DESC LIMIT 1)`;
  return [
    db.insert(notices).select(sql`SELECT NULL, ${userId}, ${timestamp()}, ${kind}, ${ref},
      json_set(${JSON.stringify(detail)}, '$.c', COALESCE(${before}, 0) + 1), ${go}, NULL`),
    db.delete(notices).where(and(same, sql`${notices.id} < last_insert_rowid()`)),
  ] as const;
}
