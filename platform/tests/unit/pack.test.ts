import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";
import { describe, expect, it } from "vitest";
import { byItself, packedRead } from "../../src/db/pack";
import { settings } from "../../src/db/schema";
import { memoryDatabase } from "./memory-database";

/** Many queries in one statement give the same rows as a batch, with fewer statements. */
const database = () => {
  const d1 = memoryDatabase([
    "CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT)",
    `INSERT INTO settings VALUES ('b','{"n":[1,2.50,null,true],"t":"„ä“ \\"x\\""}'),('a','1'),('c',NULL),('d','[ 1 , 2 ]')`,
  ]);
  let statements = 0;
  const counted = {
    ...d1,
    prepare: (query: string) => d1.prepare(query),
    batch: (list: D1PreparedStatement[]) => {
      statements += list.length;
      return d1.batch(list);
    },
  } as D1Database;
  return { db: drizzle(counted), used: () => statements };
};
const { db, used } = database();
const part = (path: string) => sql<unknown>`json_extract(${settings.value}, ${path})`;
const questions = [
  db.select().from(settings).orderBy(desc(settings.key)),
  db.select().from(settings).orderBy(asc(settings.key)).limit(2),
  db
    .select({ key: settings.key, n: part("$.n").as("n"), t: part("$.t").as("t") })
    .from(settings)
    .where(eq(settings.key, "b")),
  db.select().from(settings).where(eq(settings.key, "nobody")),
  db.select({ n: sql<number>`COUNT(*)`.as("n"), half: sql<number>`2.5`.as("half") }).from(settings),
  byItself(
    db
      .select()
      .from(settings)
      .where(and(eq(settings.key, "d"), inArray(settings.key, ["d", "e"]))),
  ),
  db.select().from(settings).orderBy(desc(settings.key)),
] as const;

describe("a packed read", () => {
  it("answers like a batch, in the same order, with the text of a value unchanged", async () => {
    const batch = await db.batch(questions);
    const before = used();
    const packed = await packedRead(db, questions);
    expect(packed).toEqual(batch);
    // all of them in one statement, and the one that asked for a statement of its own
    expect(used() - before).toBe(2);
  });

  it("stays within the 100 values D1 takes in one statement", async () => {
    const keys = Array.from({ length: 40 }, (_, index) => `k${index}`);
    const many = keys.map((key) =>
      db
        .select()
        .from(settings)
        .where(inArray(settings.key, [...keys.slice(1), key, "a"])),
    );
    const before = used();
    const packed = await packedRead(db, many as never);
    expect(packed).toHaveLength(40);
    expect(used() - before).toBe(20);
  });

  it("asks one by one when the answer cannot be put together", async () => {
    const blob = db
      .select({ b: sql<unknown>`x'00ff'`.as("b") })
      .from(settings)
      .limit(1);
    const [rows] = await packedRead(db, [blob]);
    expect(rows).toHaveLength(1);
  });

  it("leaves a batch with a change as it is", async () => {
    const [, rows] = await packedRead(db, [
      db.insert(settings).values({ key: "new", value: "1" }),
      db.select().from(settings).where(eq(settings.key, "new")),
    ]);
    expect(rows).toEqual([{ key: "new", value: "1" }]);
  });
});
