import { sql } from "drizzle-orm";
import type { AnySQLiteColumn } from "drizzle-orm/sqlite-core";
import { users } from "../db/schema";

/** The licence number of an account the way the books write it: groups of four. */
export const bookLicence = (key: string) =>
  key
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .replace(/(.{4})(?=.)/g, "$1-");

const GROUPS = [1, 5, 9, 13, 17, 21, 25, 29];

/** The same for the account of a query. */
export function savedLicence(column: AnySQLiteColumn = users.licKey) {
  const key = sql`UPPER(REPLACE(REPLACE(${column}, '-', ''), ' ', ''))`;
  const groups = sql.join(
    GROUPS.map((start) => sql`SUBSTR(${key}, ${sql.raw(String(start))}, 4)`),
    sql` || '-' || `,
  );
  return sql<string>`RTRIM(${groups}, '-')`;
}

/** The same as a query of its own, so that the books of an account can be read before the account itself is known. */
export const licenceOfUser = (userId: number) =>
  sql<string>`(SELECT ${savedLicence()} FROM ${users} WHERE ${users.id} = ${userId})`;
