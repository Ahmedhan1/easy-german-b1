import { drizzle } from "drizzle-orm/d1";
import * as auth from "./auth-schema";
import * as app from "./schema";

export const createDatabase = (d1: D1Database) => drizzle(d1, { schema: { ...app, ...auth } });

export type Database = ReturnType<typeof createDatabase>;

/** The rows of several queries that ran in one batch. */
export type RowsOf<Queries extends readonly unknown[]> = { readonly [K in keyof Queries]: Awaited<Queries[K]> };
