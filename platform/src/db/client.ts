import { drizzle } from "drizzle-orm/d1";
import * as auth from "./auth-schema";
import * as app from "./schema";

export const createDatabase = (d1: D1Database) => drizzle(d1, { schema: { ...app, ...auth } });

export type Database = ReturnType<typeof createDatabase>;

/** The rows of several queries that ran in one batch. */
export type RowsOf<Queries extends readonly unknown[]> = { readonly [K in keyof Queries]: Awaited<Queries[K]> };

type Groups<T extends readonly (readonly unknown[])[]> = { readonly [K in keyof T]: RowsOf<T[K]> };

/** The rows of one batch in the groups of queries they were asked for. */
export function inGroups<const T extends readonly (readonly unknown[])[]>(
  queries: T,
  rows: readonly unknown[],
): Groups<T> {
  const ends = queries.map((_, index) => queries.slice(0, index + 1).flat().length);
  return ends.map((end, index) => rows.slice(ends[index - 1] ?? 0, end)) as unknown as Groups<T>;
}
