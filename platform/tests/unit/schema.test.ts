import { getTableConfig, type SQLiteTable } from "drizzle-orm/sqlite-core";
import { afterAll, beforeAll, expect, it } from "vitest";
import * as authSchema from "../../src/db/auth-schema";
import * as schema from "../../src/db/schema";
import { startLocalEnvironment } from "./local-worker";

let local: Awaited<ReturnType<typeof startLocalEnvironment>>;
beforeAll(async () => {
  local = await startLocalEnvironment();
  await local.migrate();
});
afterAll(() => local.stop());

it("describes exactly the tables and columns of the database", async () => {
  const { results } = await local.env.DB.prepare(
    `SELECT m.name || '.' || c.name AS id, lower(c.type) AS type FROM sqlite_schema m, pragma_table_info(m.name) c
     WHERE m.type = 'table' AND m.name NOT LIKE 'sqlite_%' AND m.name NOT LIKE '_cf_%'`,
  ).all<{ id: string; type: string }>();
  const actual = new Map(results.map((row) => [row.id, row.type]));
  const described = new Map(
    Object.values({ ...schema, ...authSchema } as Record<string, SQLiteTable>).flatMap((table) => {
      const config = getTableConfig(table);
      return config.columns.map((column) => [`${config.name}.${column.name}`, column.getSQLType()] as const);
    }),
  );
  expect(Object.fromEntries(described)).toEqual(Object.fromEntries(actual));
});
