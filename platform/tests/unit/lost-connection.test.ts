import { expect, it } from "vitest";
import { answerFailure } from "../../src/edge/failures";
import { startMemoryEnvironment } from "./local-worker";

const report = async (error: Error) => {
  const { DB } = startMemoryEnvironment().env;
  const work: Promise<unknown>[] = [];
  const answer = answerFailure(error, "/api/auth/register", DB, { waitUntil: (part) => void work.push(part) });
  await Promise.all(work);
  const { results } = await DB.prepare("SELECT k, v FROM service_state WHERE k LIKE 'err:%'").all<{ v: string }>();
  return { status: answer.status, kept: results.map(({ v }) => JSON.parse(v).why) };
};

it("keeps an unexpected error for the daily look at the site", async () => {
  expect(await report(new Error("no such table"))).toEqual({ status: 503, kept: ["Error: no such table"] });
});

it("does not call it an error of the site when a phone lost its connection while sending", async () => {
  const error = new TypeError("Can't read from request stream because client disconnected.");
  expect(await report(error)).toEqual({ status: 503, kept: [] });
});
