import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { getTableConfig, SQLiteTable } from "drizzle-orm/sqlite-core";
import { expect, test } from "vitest";
import * as authSchema from "../../src/db/auth-schema";
import * as schema from "../../src/db/schema";

const ROOT = join(import.meta.dirname, "../../..");
const migrationsIn = (folder: string) =>
  readdirSync(join(ROOT, folder))
    .filter((name) => name.endsWith(".sql"))
    .sort()
    .map((name) => join(ROOT, folder, name));

/** The existing Worker creates these on first use; the new code does not read them yet. */
const MADE_BY_THE_WORKER =
  /^(arcade_(best|daily|runs|trial)|l60_(log|state)|life_(log|state)|packages|placement_runs)$/;

/** A database made only from the files in Git, as a new installation or a restore gets it. */
function newDatabase() {
  const database = new DatabaseSync(":memory:");
  const files = [
    join(ROOT, "10_platform/schema.sql"),
    ...migrationsIn("10_platform/migrations"),
    ...migrationsIn("platform/migrations"),
  ];
  for (const file of files) {
    for (const statement of readFileSync(file, "utf8").split(/--> statement-breakpoint|;\s*\n/)) {
      if (!statement.replace(/--[^\n]*/g, "").trim()) continue;
      try {
        database.exec(statement);
      } catch (error) {
        // schema.sql already holds what the first migrations add
        if (!String(error).includes("duplicate column")) throw error;
      }
    }
  }
  return database;
}

test("a new database has every table and column the typed schema reads", () => {
  const database = newDatabase();
  const missing = Object.values({ ...schema, ...authSchema })
    .filter((table) => table instanceof SQLiteTable)
    .flatMap((table) => {
      const { name, columns } = getTableConfig(table);
      if (MADE_BY_THE_WORKER.test(name)) return [];
      const existing = database.prepare(`SELECT name FROM pragma_table_info('${name}')`).all();
      return columns
        .filter((column) => !existing.some((found) => found.name === column.name))
        .map((column) => `${name}.${column.name}`);
    });
  expect(missing).toEqual([]);
});
