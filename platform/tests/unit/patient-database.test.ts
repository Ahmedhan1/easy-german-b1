import { beforeEach, expect, it, vi } from "vitest";
import { patientDatabase } from "../../src/db/patient";

const REFUSED = "D1_ERROR: D1 DB is overloaded. Too many resources consumed within a 10 second window.";

/** A database that fails with these errors, one after the other, and then answers. */
function failing(...errors: string[]) {
  const asked: string[] = [];
  const answer = async (name: string) => {
    asked.push(name);
    const error = errors.shift();
    if (error) throw new Error(error);
    return name;
  };
  const statement = (query: string): object => ({
    bind: (...values: unknown[]) => statement(`${query} ${values}`),
    ...Object.fromEntries(["first", "run", "all", "raw"].map((name) => [name, () => answer(`${name} ${query}`)])),
    query,
  });
  const batch = (statements: { query: string }[]) => answer(statements.map(({ query }) => query).join(";"));
  return { asked, database: patientDatabase({ prepare: statement, batch } as unknown as D1Database) };
}

beforeEach(() => {
  vi.useFakeTimers();
  return () => vi.useRealTimers();
});

it("asks again after a random wait when the database refuses, also for a write and a batch", async () => {
  const { asked, database } = failing(REFUSED, REFUSED);
  const write = database.prepare("UPDATE x").bind(1).run();
  await vi.advanceTimersByTimeAsync(100);
  expect(asked).toHaveLength(1);
  await vi.runAllTimersAsync();
  expect(await write).toBe("run UPDATE x 1");
  expect(asked).toHaveLength(3);
  const together = failing(REFUSED);
  const batch = together.database.batch(["A", "B"].map((query) => together.database.prepare(query).bind(2)));
  await vi.runAllTimersAsync();
  expect(await batch).toBe("A 2;B 2");
});

it("gives up after five attempts", async () => {
  const { asked, database } = failing(...Array(9).fill(REFUSED));
  const result = database
    .prepare("SELECT 1")
    .all()
    .catch((error: Error) => error.message);
  await vi.runAllTimersAsync();
  expect(await result).toBe(REFUSED);
  expect(asked).toHaveLength(5);
});

it.each([
  "D1_ERROR: Network connection lost.",
  "D1_ERROR: D1 DB storage operation exceeded timeout which caused object to be reset.",
  "D1_ERROR: UNIQUE constraint failed: users.phone",
])("does not repeat what may have been saved already: %s", async (error) => {
  const { asked, database } = failing(error);
  await expect(database.prepare("INSERT INTO x").run()).rejects.toThrow(error);
  expect(asked).toHaveLength(1);
});
