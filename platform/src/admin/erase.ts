import { and, eq, getTableColumns, getTableName, inArray, is, isNull, ne, or } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import { type SQLiteColumn, SQLiteTable } from "drizzle-orm/sqlite-core";
import type { Student } from "../auth/student";
import { deleteLicence } from "../books/licences";
import { authAccount, authSession, authUser } from "../db/auth-schema";
import type { Database } from "../db/client";
import * as schema from "../db/schema";
import { bookLicence } from "../shared/book-licence";

/** Every table with rows of single students: a new one is found by itself. */
type OwnedTable = SQLiteTable & { userId: SQLiteColumn };
const OWNED = Object.values(schema).filter(
  (table): table is OwnedTable & typeof table => is(table, SQLiteTable) && "userId" in getTableColumns(table),
) as OwnedTable[];
const MOST_ROWS = 5000;
/** How the rows name a recording or a picture in the private store. */
const FILES = /\b(?:hw|tests|notes|msgs|voice|shadow|receipts)\/[\w.-]{8,80}\.[a-z0-9]{2,5}\b/gi;

/**
 * Deletes a student for good: the rows of every table, how they sign in, the recordings and pictures, the keys of the
 * books and what was solved in them. What stays is a confirmed payment without name and contact, for the accounts of the
 * school, and one line in the log. Returns how many rows went, per table.
 */
export async function eraseStudent(
  db: Database,
  { UPLOADS, LIC }: { UPLOADS: R2Bucket; LIC: KVNamespace },
  { id, phone, licKey }: Student,
): Promise<Record<string, number>> {
  const { shopOrders, familyLinks, leads, bookProgress, users } = schema;
  const ownRows = (table: OwnedTable) =>
    and(eq(table.userId, id), table === shopOrders ? ne(shopOrders.status, "approved") : undefined);
  const [first, ...others] = OWNED.map((table) => db.select().from(table).where(ownRows(table)).limit(MOST_ROWS));
  const found = first ? await db.batch([first, ...others]) : [];
  const filled = OWNED.flatMap((table, index) => {
    const rows = found[index] ?? [];
    return rows.length ? [{ table, rows }] : [];
  });
  const files = new Set(JSON.stringify(filled.map(({ rows }) => rows)).match(FILES));
  const saved = filled.flatMap(({ rows }) => rows.map((row) => row.licKey));
  const keys = [...new Set([licKey, ...saved])].filter((key): key is string => typeof key === "string" && key !== "");

  const deletions: BatchItem<"sqlite">[] = filled.map(({ table }) => db.delete(table).where(ownRows(table)));
  if (keys.length) {
    deletions.push(db.delete(bookProgress).where(inArray(bookProgress.licKey, [...keys, ...keys.map(bookLicence)])));
  }
  if (phone) {
    const isTheirs = and(eq(leads.phone, phone), or(isNull(leads.userId), eq(leads.userId, id)));
    deletions.push(db.delete(leads).where(isTheirs));
  }
  const identity = String(id);
  // all or nothing: after a failure the account is still there, and the deletion can be repeated
  await db.batch([
    db
      .update(shopOrders)
      .set({ userId: 0, name: "حساب محذوف", phone: null, email: null, payerRef: null, note: null })
      .where(and(eq(shopOrders.userId, id), eq(shopOrders.status, "approved"))),
    db.delete(familyLinks).where(or(eq(familyLinks.parentId, id), eq(familyLinks.childId, id))),
    ...deletions,
    db.delete(authSession).where(eq(authSession.userId, identity)),
    db.delete(authAccount).where(eq(authAccount.userId, identity)),
    db.delete(authUser).where(eq(authUser.id, identity)),
    db.delete(users).where(and(eq(users.id, id), eq(users.role, "student"))),
  ]);
  const ignore = () => undefined;
  if (files.size) await UPLOADS.delete([...files]).catch(ignore);
  for (const key of keys) await deleteLicence(LIC, key, id).catch(ignore);
  const counts = filled.map(({ table, rows }) => [getTableName(table), rows.length]);
  return { ...Object.fromEntries(counts), files: files.size };
}
