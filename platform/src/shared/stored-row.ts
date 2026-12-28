import { getTableColumns } from "drizzle-orm";
import type { SQLiteTable } from "drizzle-orm/sqlite-core";

/** A row with the names of its columns in the database: some answers of the API have always shown whole rows. */
export function storedRow<T extends SQLiteTable>(table: T, row: T["$inferSelect"]): Record<string, unknown> {
  const values = row as Record<string, unknown>;
  return Object.fromEntries(Object.entries(getTableColumns(table)).map(([key, column]) => [column.name, values[key]]));
}
