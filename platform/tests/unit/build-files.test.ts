import { afterAll, beforeAll, expect, it } from "vitest";
import edge from "../../src/edge/index";
import { ORIGIN, startLocalEnvironment } from "./local-worker";

let local: Awaited<ReturnType<typeof startLocalEnvironment>>;
beforeAll(async () => {
  local = await startLocalEnvironment();
  await local.env.UPLOADS.put("build/home-page-Ab_9-xYz.js", "export const old = 1;");
  await local.env.UPLOADS.put("build/secret.txt", "no script");
  await local.env.UPLOADS.put("pdf/band1.pdf", "a paid book");
});
afterAll(() => local.stop());

const ask = async (path: string): Promise<Response> =>
  edge.fetch(new Request(ORIGIN + path) as never, local.env as never, local.ctx as never);

it("a tab from before a release still gets the scripts it was built with", async () => {
  const answer = await ask("/build/home-page-Ab_9-xYz.js");
  expect(answer.status).toBe(200);
  expect(await answer.text()).toBe("export const old = 1;");
  expect(answer.headers.get("Content-Type")).toBe("text/javascript; charset=utf-8");
  expect(answer.headers.get("Cache-Control")).toContain("immutable");
});

it("a file nobody has is a 404 that no browser or server keeps", async () => {
  const answer = await ask("/build/home-page-00000000.js");
  expect(answer.status).toBe(404);
  expect(answer.headers.get("Cache-Control")).toBe("no-store");
});

it.each(["/build/secret.txt", "/build/../pdf/band1.pdf", "/build/%2e%2e/pdf/band1.pdf", "/pdf/band1.pdf"])(
  "nothing else of the bucket can be read this way: %s",
  async (path) => {
    const answer = await ask(path);
    expect(answer.status).toBe(404);
    expect(await answer.text()).not.toMatch(/paid|no script/);
  },
);
