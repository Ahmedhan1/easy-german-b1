import { drizzle } from "drizzle-orm/d1";
import * as auth from "./auth-schema";
import * as app from "./schema";

export const createDatabase = (d1: D1Database) => drizzle(d1, { schema: { ...app, ...auth } });

export type Database = ReturnType<typeof createDatabase>;
