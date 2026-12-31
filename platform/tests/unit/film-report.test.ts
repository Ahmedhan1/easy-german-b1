import { afterAll, beforeAll, expect, it } from "vitest";
import edge from "../../src/edge/index";
import { type Json, PAYING, PREVIEW, Side } from "./two-workers";

let side: Side;
const call = async (path: string, options: object) => {
  const response = await side.send(path, options);
  return { status: response.status, body: (await response.json()) as Json };
};
const report = (user: number | undefined, body: Json) =>
  call("/api/me/film-report", {
    ...(user ? { user } : {}),
    body: { film: "vIu5q8QQUSY", second: 106, note: "a / b", ...body },
  });
const doubted = async () => (await call("/api/admin/reading?films=1", { staff: "admin" })).body.films as Json[];

beforeAll(async () => {
  side = await Side.start(edge, true, []);
});
afterAll(() => side.stop());

it("a doubted question of a film reaches the administrator once, with the number of students, until it is closed", async () => {
  for (const user of [PAYING, PAYING, PREVIEW]) expect((await report(user, {})).status).toBe(200);
  expect((await report(PAYING, { second: 143 })).status).toBe(200);
  expect(await doubted()).toMatchObject([
    { ref: "vIu5q8QQUSY:106", students: 2, note: "a / b" },
    { ref: "vIu5q8QQUSY:143", students: 1 },
  ]);
  // they are not among the reported words of the daily reading
  expect((await call("/api/admin/reading?reports=1", { staff: "admin" })).body.reports).toEqual([]);

  const [first] = await doubted();
  await call("/api/admin/reading", { staff: "admin", body: { action: "film", id: first?.id } });
  expect(await doubted()).toMatchObject([{ ref: "vIu5q8QQUSY:143" }]);
});

it("takes only the number of a film, from a signed-in student, 20 times a day", async () => {
  expect((await report(PAYING, { film: "../../admin" })).status).toBe(400);
  expect((await report(undefined, {})).status).toBe(401);
  let refused = 0;
  for (let time = 0; time < 21; time++) refused += Number((await report(PREVIEW, {})).status === 429);
  expect(refused).toBeGreaterThan(0);
});
