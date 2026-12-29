import { expect, it } from "vitest";
import { nearDatabase } from "../../src/db/replicas";

const BOOKMARK = "00000001-00000000-00004e2f-0a83ea2fceebc654de0640c422be4653";
function open(method: string, bookmark?: string) {
  const begun: string[] = [];
  const withSession = (start: string) => {
    begun.push(start);
    return { prepare: () => ({}), batch: () => [], getBookmark: () => "bookmark-after" };
  };
  const near = nearDatabase({ withSession } as unknown as D1Database, method, bookmark);
  return { begun, ...near };
}

it("reads anywhere, but never behind what this browser has changed", () => {
  expect(open("GET").begun).toEqual(["first-unconstrained"]);
  expect(open("GET", BOOKMARK).begun).toEqual([BOOKMARK]);
  // somebody else's text in the cookie never reaches the database
  expect(open("GET", "first-primary' OR 1").begun).toEqual(["first-unconstrained"]);
  expect(open("POST", BOOKMARK).begun).toEqual(["first-primary"]);
});

it("gives the browser a bookmark only when something was changed", () => {
  const reading = open("GET");
  reading.database.prepare("SELECT 1");
  reading.database.prepare('insert into "hits" ("k") values (?)');
  reading.database.prepare('delete from "hits" where 1');
  expect(reading.cookie()).toBeUndefined();
  const writing = open("POST");
  writing.database.prepare("SELECT 1");
  writing.database.prepare("  update x SET a = 1");
  expect(writing.cookie()).toBe("ddb=bookmark-after; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=3600");
});

it("works with a database that has no sessions", () => {
  const plain = {} as D1Database;
  expect(nearDatabase(plain, "GET", undefined).database).toBe(plain);
});
