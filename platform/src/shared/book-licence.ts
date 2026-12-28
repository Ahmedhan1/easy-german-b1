import { sql } from "drizzle-orm";
import { users } from "../db/schema";

/** The licence number of an account the way the books write it: groups of four. */
export const bookLicence = (key: string) =>
  key
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .replace(/(.{4})(?=.)/g, "$1-");

const GROUPS = [1, 5, 9, 13, 17, 21, 25, 29];

/** The same inside a query, so that the books of an account can be read before the account itself is known. */
export function licenceOfUser(userId: number) {
  const key = sql`UPPER(REPLACE(REPLACE(${users.licKey}, '-', ''), ' ', ''))`;
  const groups = sql.join(
    GROUPS.map((start) => sql`SUBSTR(${key}, ${sql.raw(String(start))}, 4)`),
    sql` || '-' || `,
  );
  return sql<string>`(SELECT RTRIM(${groups}, '-') FROM ${users} WHERE ${users.id} = ${userId})`;
}
