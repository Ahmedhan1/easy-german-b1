import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ask,
  both,
  change,
  compareWorkers,
  EVERYBODY,
  type Json,
  onBoth,
  PAYING,
  PREVIEW,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** The spoken interview of the team, and the public check of certificates. */
compareWorkers({
  tables: [],
  beforeEachTest: async () => {
    await change("DELETE FROM hits");
    await onBoth(async (side) => {
      side.bindings = { GROQ_API_KEY: "gsk_one1111" };
    });
  },
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const history = [
  { r: "iv", t: "Guten Tag! Bitte stellen Sie sich vor.", cut: true },
  { r: "me", t: "Ich bin Mona und komme aus Kairo." },
  { r: "iv", t: "" },
  { r: "me", t: "Wie sind die Schichten?" },
];
/** The questions each server asked, and an answer for it. */
function stubServices(answer: (address: string, body: string) => Response) {
  const calls: string[][] = [[], []];
  let side = 0;
  vi.stubGlobal("fetch", async (address: string, init: RequestInit = {}) => {
    const form =
      init.body instanceof FormData
        ? [...(init.body as unknown as Iterable<[string, unknown]>)].filter(([, value]) => typeof value === "string")
        : null;
    const body = form ? JSON.stringify(form) : String(init.body ?? "");
    calls[side]?.push(`${address} ${body} ${(init.headers as Record<string, string>)?.Authorization}`);
    return answer(address, body);
  });
  return {
    calls,
    async ask(path: string, call: Json) {
      const answers = await onBoth(async (one) => {
        side = calls[0]?.length && calls[1] === undefined ? 1 : side;
        const response = await one.send(path, call as never);
        const text = await response.text();
        side = 1;
        return { status: response.status, type: response.headers.get("Content-Type")?.split(";")[0], text };
      });
      side = 0;
      const [before, after] = answers.map(({ text, ...rest }) => ({
        ...rest,
        text: text.replace(/"(ms|first_ms|total_ms)":\d+/g, '"$1":0'),
      }));
      expect(after).toEqual(before);
      expect(calls[1]).toEqual(calls[0]);
      const counted = "SELECT k, n FROM hits WHERE k LIKE 'cfn:%' OR k LIKE 'm:tok:%' ORDER BY k";
      const [used, usedNow] = await onBoth(async (one) => {
        await one.settled();
        return (await one.sql(counted).all()).results;
      });
      expect(usedNow).toEqual(used);
      return after ?? { status: 0, text: "" };
    },
  };
}
const events = (...list: unknown[]) =>
  list.map((event) => `data: ${typeof event === "string" ? event : JSON.stringify(event)}\n\n`).join("");
const piece = (content: string) => ({ choices: [{ delta: { content } }] });

describe("the live interview", () => {
  it("is for the team and the preview account", async () => {
    for (const user of EVERYBODY) await ask("/api/me/ivchat", { user });
    for (const staff of ["admin", String(TRAINER)]) {
      expect((await ask("/api/me/ivchat", { user: PAYING, staff })).body.tracks).not.toHaveLength(0);
    }
    for (const path of ["stt", "turn", "report"]) {
      expect((await both(`/api/me/ivchat/${path}`, { user: PAYING, body: {} })).status).toBe(403);
      expect((await both(`/api/me/ivchat/${path}`, { body: {} })).status).toBe(401);
    }
  });

  it("asks for the next words with our own guide and passes them on", async () => {
    const usage = {
      prompt_tokens: 900,
      completion_tokens: 20,
      total_tokens: 920,
      prompt_tokens_details: { cached_tokens: 7 },
    };
    const text = events(piece("Guten "), "kein JSON", {}, piece("Tag. ä"), { x_groq: { usage } }, "[DONE]");
    const service = stubServices(() => new Response(text));
    const talks = [
      { track: "callcenter", history },
      { track: "visum", level: "A1", history: [] },
      { track: "studium", level: "Z", history: "x", model: "qwen/qwen3.8-27b" },
      { track: "ausbildung", level: "C1", history: Array.from({ length: 30 }, () => history[1]), model: "other" },
      { track: "luftfahrt", level: "B2", history: [null, 5, { t: "x".repeat(900) }] },
    ];
    for (const body of talks) {
      const { status, text: said } = await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body });
      expect(status).toBe(200);
      expect(said).toContain('"ok":true');
    }
    expect(service.calls[0]).toHaveLength(talks.length);
    expect((await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body: { track: "x" } })).status).toBe(400);
  });

  it("goes on to the next model and then to Workers AI", async () => {
    const service = stubServices((_, body) => new Response("", { status: body.includes("120b") ? 500 : 400 }));
    const body = { track: "callcenter", history };
    // the old server takes an answer that begins within the same millisecond for none, so the clock always goes on
    const clock = Date.now;
    let ticks = 0;
    vi.spyOn(Date, "now").mockImplementation(() => clock() + ticks++);
    expect((await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body })).text).toContain('"error":"ai"');
    await onBoth(async (side) => {
      const run = async () =>
        new Response(events({ response: "Danke. " }, { response: "Und jetzt?", usage: { prompt_tokens: 5 } })).body;
      side.bindings = { ...side.bindings, AI: { run } };
    });
    expect((await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body })).text).toContain("Und jetzt?");
    await onBoth(async (side) => {
      side.bindings = { ...side.bindings, AI: { run: async () => Promise.reject(new Error("busy")) } };
    });
    await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body });
    await saveSetting("ai", { enabled: true, live_model: "own/model", cf_neurons: 0 });
    await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body });
    await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body: { ...body, model: "x" } });
    await saveSetting("ai", { enabled: false });
    expect((await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body })).status).toBe(503);
    await change("DELETE FROM settings WHERE key = 'ai'");
  });

  it("hears the candidate with names and words of the job", async () => {
    const service = stubServices(() => Response.json({ text: " Guten Tag " }));
    const sound = (size: number, type = "audio/wav") => ({
      user: PREVIEW,
      body: new Uint8Array(size),
      headers: { "Content-Type": type },
    });
    for (const track of ["callcenter", "x", ""]) {
      expect((await service.ask(`/api/me/ivchat/stt?track=${track}`, sound(5000))).status).toBe(200);
    }
    expect((await service.ask("/api/me/ivchat/stt", sound(999))).status).toBe(413);
    expect((await service.ask("/api/me/ivchat/stt", sound(5000, "audio/flac"))).status).toBe(415);
  });

  it("judges the conversation and tells which models there are", async () => {
    const service = stubServices((address) =>
      address.endsWith("/models")
        ? Response.json({ data: [{ id: "b" }, { id: "a" }] })
        : Response.json({ choices: [{ message: { content: 'Hier: {"score": 71}' } }] }),
    );
    for (const lang of ["de", "ar", "x"]) {
      const body = { track: "visum", history, lang };
      expect((await service.ask("/api/me/ivchat/report", { user: PREVIEW, body })).text).toContain("71");
    }
    const silent = { track: "visum", history: [history[0]] };
    expect((await service.ask("/api/me/ivchat/report", { user: PREVIEW, body: silent })).status).toBe(400);
    expect((await service.ask("/api/me/ivchat/models", { user: PREVIEW })).text).toContain('["a","b"]');
  });

  it("has a script for local tests", async () => {
    await onBoth(async (side) => {
      side.bindings = { AI_MOCK: "1" };
    });
    const service = stubServices(() => new Response("", { status: 500 }));
    const long = Array.from({ length: 6 }, () => [history[2], history[1]]).flat();
    const talks = [[], history, history.slice(0, 2), long, [{ r: "me", t: "Was ist das Gehalt" }]];
    for (const talk of talks) {
      const body = { track: "callcenter", history: talk };
      await service.ask("/api/me/ivchat/turn", { user: PREVIEW, body });
      await service.ask("/api/me/ivchat/report", { user: PREVIEW, body });
    }
    expect(service.calls[0]).toHaveLength(0);
  });
});

describe("certificates", () => {
  it("shows a certificate to whoever knows its number", async () => {
    await saveSetting("signature", { img: "data:image/png;base64,xx", name: "Sara" });
    const row =
      "INSERT INTO certificates (id, user_id, level, name, score, issued, type, detail, first_name, birth_date) VALUES";
    await change(
      `${row} ('DD-A1-ABCDE-FGHIJ', 1, 'A1', 'Mona Ali', 88, '2026-12-01T10:00:00.000Z', 'exam', '{"points":{"g":20}}', 'Mona', '1999-01-01')`,
    );
    await change(
      `${row} ('DD-B1-ABCDE-FGHIJ', 1, 'B1', 'Mona Ali', NULL, '2026-12-01T10:00:00.000Z', 'test', NULL, NULL, NULL)`,
    );
    for (const id of ["DD-A1-ABCDE-FGHIJ", "dd-b1-abcde-fghij", "DD-A1", ""]) {
      await ask(`/api/cert?id=${id}`);
      const { body } = await ask(`/api/cert?id=${id}&brief=1`);
      expect(JSON.stringify(body)).not.toContain("birth");
    }
    for (let index = 0; index < 125; index++) await onBoth((side) => side.send("/api/cert?id=DD-A1-ABCDE-FGHIJ"));
    expect((await ask("/api/cert?id=DD-A1-ABCDE-FGHIJ")).status).toBe(429);
    expect((await ask("/api/cert?id=DD-A1-ABCDE-FGHIJ&brief=1")).status).toBe(200);
  });
});
