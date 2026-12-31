import { expect, it } from "vitest";
import { studentRoutes } from "../../src/api/student-routes";
import { BLOCKED, compareWorkers, onBoth } from "./two-workers";

/** Links from outside, such as «sign in with your account» on the books site, lead to addresses of the API. */
compareWorkers({ tables: ["hits"] });
const PATHS = [
  ...new Set(studentRoutes.routes.filter(({ method }) => method === "GET").map(({ path }) => `/api/me${path}`)),
]
  .map((path) => path.replace(/\/$/, ""))
  .filter((path) => !/[:*]/.test(path));

it("sends whoever is signed out where the existing Worker sent them", async () => {
  expect(PATHS.length).toBeGreaterThan(30);
  for (const user of [undefined, BLOCKED]) {
    for (const path of PATHS) {
      const [expected, result] = await onBoth(async (side) => {
        const answer = await side.send(path, user ? { user } : {});
        return [answer.status, answer.headers.get("Location")];
      });
      expect(result, `${path} as ${user ?? "nobody"}`).toEqual(expected);
      if (path.endsWith("/books")) expect(result).toEqual([302, "/account/?next=/api/me/books"]);
    }
  }
});
