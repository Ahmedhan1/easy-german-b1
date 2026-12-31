import { type Column, type SQL, sql } from "drizzle-orm";

/** The column is one of these numbers, however many there are: the database takes at most a hundred values one by one. */
export const isOneOf = (column: Column | SQL, ids: readonly number[]): SQL =>
  sql`${column} IN (SELECT value FROM json_each(${JSON.stringify(ids)}))`;
