import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { assignmentsOf } from "../../src/course/assignments";
import { createDatabase } from "../../src/db/client";
import { LEVELS } from "../../src/shared/levels";
import { SITE, startMemoryEnvironment } from "./local-worker";

it("puts the whole homework plan into a new database, once", async () => {
  const { env } = startMemoryEnvironment();
  const db = createDatabase(env.DB);
  const plan = JSON.parse(readFileSync(join(SITE, "learn/hwplan.json"), "utf8")) as Record<string, { ref: string[] }[]>;
  for (const level of LEVELS) {
    const refs = (await assignmentsOf(db, env.ASSETS, level)).map(({ ref }) => ref);
    expect(refs.toSorted(), level).toEqual((plan[level] ?? []).map(({ ref }) => JSON.stringify(ref)).toSorted());
  }
});
