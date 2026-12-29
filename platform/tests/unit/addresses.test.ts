import { expect, it } from "vitest";
import { compareWorkers, onBoth, PAYING } from "./two-workers";

/** Addresses that do not exist, and those asked in the wrong way: a page that is still open somewhere may ask for them. */
compareWorkers({ tables: [] });

const PATHS = ["/api/x", "/api/", "/api/me/x", "/api/auth/x", "/api/admin/x", "/api/shop/x", "/nothing/"];
/** Addresses that only know the other method. */
const TURNED = ["/api/me/bookwork", "/api/auth/login", "/api/admin/login", "/api/shop/order", "/api/lead", "/api/book"];
const READING = ["/api/me", "/api/config", "/api/slots", "/api/status", "/api/cert"];

it("answers wrong addresses and methods like the existing Worker", async () => {
  const differences: string[] = [];
  const calls = [
    ...[...PATHS, ...TURNED].map((path) => [path, "GET"] as const),
    ...[...PATHS, ...READING].map((path) => [path, "POST"] as const),
    ...["/api/me", "/api/config", "/api/x"].flatMap((path) => [[path, "PUT"] as const, [path, "DELETE"] as const]),
  ];
  for (const who of [{}, { user: PAYING }, { staff: "admin" }]) {
    for (const [path, method] of calls) {
      const [expected, result] = await onBoth(async (side) => {
        const answer = await side.send(path, { ...who, method, ...(method === "GET" ? {} : { body: {} }) });
        return `${answer.status} ${(await answer.text()).slice(0, 80)}`;
      });
      if (expected !== result) differences.push(`${method} ${path} ${JSON.stringify(who)}: ${expected} → ${result}`);
    }
  }
  expect(differences).toEqual([]);
});
