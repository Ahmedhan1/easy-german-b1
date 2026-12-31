import { describe, expect, it, vi } from "vitest";
import type { Env } from "../../src/api/context";
import { answerAtDesk, needsDesk } from "../../src/edge/desk";

vi.mock("../../src/api/app", () => ({
  answerApi: async (request: Request) => new Response(`worker ${request.method} ${await request.text()}`),
}));

type Fetch = (request: Request) => Promise<Response>;
function envWith(fetch: Fetch) {
  const asked: { name: string; place: unknown }[] = [];
  const DESK = {
    idFromName: (name: string) => name,
    get: (name: string, place: unknown) => {
      asked.push({ name, place });
      return { fetch };
    },
  };
  return { asked, env: { DESK, DESK_PLACE: "weur" } as unknown as Env };
}
const ctx = { waitUntil: () => undefined } as unknown as ExecutionContext;
const ask = (path: string, init?: RequestInit) => new Request(`https://school.test${path}`, init);
const textOf = async (answer: Promise<Response>) => (await answer).text();
const desk: Fetch = async (request) => new Response(`desk ${request.method} ${await request.text()}`);

describe("work that takes longer than 10 ms of processor time", () => {
  it("goes to a desk: signing in, opening the app, marking, lessons", () => {
    for (const path of [
      "/api/auth/login",
      "/api/auth/register",
      "/api/admin/login",
      "/api/me",
      "/api/me/course/check",
      "/learn/pack/listening.json",
      "/arcade/media/germanlife/s01e01/voices",
    ]) {
      expect(needsDesk("POST", path, 100), path).toBe(true);
    }
  });

  it("leaves pictures, recordings, uploads and long waits to the Worker", () => {
    for (const path of [
      "/arcade/media/germanlife/s01e01/a.webp",
      "/voice/h1.mp3",
      "/api/upload",
      "/api/ai/chat",
      "/magazin/a1",
    ]) {
      expect(needsDesk("GET", path, 0), path).toBe(false);
    }
    expect(needsDesk("POST", "/api/me/homework", 5_000_000)).toBe(false);
  });

  it("arrives whole, near the database, always at the same desk for the same visitor", async () => {
    const { env, asked } = envWith(desk);
    const signIn = () => ask("/api/auth/login", { method: "POST", body: "secret", headers: { Cookie: "a=1" } });
    expect(await textOf(answerAtDesk(signIn(), env, ctx))).toBe("desk POST secret");
    await answerAtDesk(signIn(), env, ctx);
    expect(asked[0]).toEqual({ name: expect.stringMatching(/^desk-[0-7]$/), place: { locationHint: "weur" } });
    expect(asked[1]).toEqual(asked[0]);
  });

  it("spreads the visitors over all desks", async () => {
    const { env, asked } = envWith(desk);
    for (let visitor = 0; visitor < 200; visitor++) {
      await answerAtDesk(ask("/api/me", { headers: { Cookie: `s=${visitor * 7919}` } }), env, ctx);
    }
    expect(new Set(asked.map(({ name }) => name)).size).toBe(8);
  });
});

describe("without a desk", () => {
  const lost = async () => {
    throw new Error("Network connection lost.");
  };
  const usedUp = async () => {
    throw new Error("Exceeded allowed duration in Durable Objects free tier.");
  };
  const busy = async () => {
    throw Object.assign(new Error("too many"), { overloaded: true });
  };
  const change = () => ask("/api/me/learn", { method: "POST", body: "progress" });

  it("the Worker answers itself where nothing is set up", async () => {
    expect(await textOf(answerAtDesk(change(), {} as Env, ctx))).toBe("worker POST progress");
  });

  it("the Worker answers what only reads, and what the desk did not start", async () => {
    expect(await textOf(answerAtDesk(ask("/api/me"), envWith(lost).env, ctx))).toBe("worker GET ");
    expect(await textOf(answerAtDesk(change(), envWith(usedUp).env, ctx))).toBe("worker POST progress");
    expect(await textOf(answerAtDesk(change(), envWith(busy).env, ctx))).toBe("worker POST progress");
  });

  it("a change that may have been carried out is not done twice", async () => {
    await expect(answerAtDesk(change(), envWith(lost).env, ctx)).rejects.toThrow("connection lost");
  });
});
