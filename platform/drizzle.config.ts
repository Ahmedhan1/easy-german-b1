import { defineConfig } from "drizzle-kit";

// The 65 existing tables are already in production (db/baseline.sql); migrations only ever add to them.
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/auth-schema.ts",
  out: "./migrations",
});
