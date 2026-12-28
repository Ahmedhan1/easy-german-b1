import { afterEach, describe, expect, it, vi } from "vitest";
import { ago } from "./study";
import {
  ask,
  both,
  CHILD,
  change,
  compareData,
  compareWorkers,
  current,
  EVERYBODY,
  type Json,
  NEWCOMER,
  neutral,
  onBoth,
  PAYING,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** What visitors send without an account: forms, counts, errors, recordings. */
compareWorkers({
  tables: ["leads", "placement_runs", "questions", "slots", "bookings", "settings"],
  beforeEachTest: () =>
    onBoth(async (side) => {
      side.bindings = {};
    }),
});
afterEach(() => vi.unstubAllGlobals());

const isSame = ([expected, result]: unknown[]) => expect(neutral(result)).toEqual(neutral(expected));
/** Status, headers that matter and the text of both answers. */
async function answers(path: string, call: Parameters<typeof ask>[1] = {}, names = ["Cache-Control"]) {
  const found = await onBoth(async (side) => {
    const answer = await side.send(path, call);
    const headers = names.map((name) =>
      answer.headers
        .get(name)
        ?.replace(/^ddt=[^;]+/, "ddt=")
        .replace("; charset=utf-8", ""),
    );
    return {
      status: answer.status,
      headers,
      text: (await answer.text()).replace('"+encodeURIComponent("/trial/")', '%2Ftrial%2F"'),
    };
  });
  isSame(found);
  return found[1] as { status: number; headers: (string | undefined)[]; text: string };
}
/** The totals of today that the admin area shows. */
const totals = () => onBoth((side) => side.sql("SELECT k, n FROM hits WHERE k LIKE 'm:activity%' ORDER BY k").all());

describe("counts", () => {
  it("counts visits and tests without anything about the visitor", async () => {
    for (const stage of ["visit", "start", "finish", "visit", "x", 5, null])
      await ask("/api/activity", { body: { stage } });
    isSame(await totals());
    const [, now] = await totals();
    expect(now?.results).toHaveLength(3);
    for (let index = 0; index < 130; index++) {
      await onBoth((side) => side.send("/api/activity", { body: { stage: "visit" } }));
    }
    expect((await ask("/api/activity", { body: { stage: "visit" } })).status).toBe(429);
    isSame(await totals());
  });

  it("keeps every finished placement test once", async () => {
    const run = { sid: "browser-run-1", level: "A2", label: "A2 stark", goal: "Beruf", lang: "de", minutes: 12.4 };
    const scores = { Grammatik: 71.6, Lesen: "90", Hören: 130, Schreiben: null, Sprechen: "x", Fremd: 5 };
    const phone = { "User-Agent": "Mozilla/5.0 (iPhone)", "X-Test-Market": "DE" };
    await both("/api/placement/run", { body: { ...run, scores }, headers: phone });
    await both("/api/placement/run", { body: { ...run, level: "B1", minutes: 9999, scores: "x", lang: "ar" } });
    await both("/api/placement/run", { body: { ...run, sid: "browser-run-2", level: "", minutes: -5, lang: "xx" } });
    for (const wrong of [{ sid: "x" }, { level: "Z9" }, { sid: 5 }]) {
      expect((await both("/api/placement/run", { body: { ...run, ...wrong } })).status).toBe(400);
    }
  });

  it("keeps the last hundred errors of browsers", async () => {
    const send = (body: Json) =>
      answers("/api/client-error", { body, headers: { "User-Agent": "Browser", "CF-Connecting-IP": `${body.path}` } });
    for (const body of [
      { path: "/a", msg: 'Fehler "1"' },
      { path: "/b", msg: "x".repeat(900), ua: "eigener" },
      { path: "/c" },
    ]) {
      expect((await send(body)).status).toBe(204);
      await compareData();
    }
    await saveSetting(
      "client_errors",
      Array.from({ length: 100 }, (_, index) => ({ msg: `alt ${index}` })),
    );
    await send({ path: "/d", msg: "neu" });
    await compareData();
    await change("UPDATE settings SET value = 'no json' WHERE key = 'client_errors'");
    await send({ path: "/e", msg: "danach" });
    await compareData();
    for (let index = 0; index < 21; index++) await send({ path: "/f", msg: `Fehler ${index}` });
    await compareData();
  });
});

describe("forms", () => {
  const person = { name: "Nour", phone: "+20 100 555 66 77" };
  const lead = {
    ...{
      ...person,
      email: "n@example.com",
      goal: "Reise",
      level: "A2",
      package: "a2",
      lang: "en",
      sid: "browser-run-7",
    },
    ...{ scores: { g: 1 }, detail: { a: [1] }, writing: "Hallo", speaking_key: "tests/a.webm" },
  };

  it("registers a visitor after the placement test and begins the free days once", async () => {
    const first = await answers("/api/lead", { body: lead }, ["Set-Cookie"]);
    expect(first.status).toBe(200);
    await compareData();
    await saveSetting("trial", { hours: 48 });
    for (const other of [
      {},
      { phone: "0100 111 2222" },
      { scores: null, detail: null, speaking_key: "hw/../a", sid: "?", lang: 5 },
    ]) {
      await both("/api/lead", { body: { ...lead, ...other } });
    }
    await change("UPDATE leads SET trial_until = ?", ago(1));
    expect((await both("/api/lead", { body: lead })).body.trial).toBe("used");
    for (const wrong of [{ name: "N" }, { phone: "12 34" }, { phone: null }]) {
      expect((await both("/api/lead?lang=de", { body: { ...lead, ...wrong } })).status).toBe(400);
    }
  });

  it("gives the free days to the browser with a cookie both servers read", async () => {
    const [before, after] = await onBoth((side) => side.send("/api/lead", { body: lead }));
    for (const answer of [before, after]) {
      const cookie = answer?.headers.getSetCookie().find((one) => one.startsWith("ddt=")) ?? "";
      expect(cookie).toMatch(/HttpOnly; Secure; SameSite=Lax; Max-Age=86400$/);
      const headers = { Cookie: cookie.split(";")[0] ?? "" };
      expect((await ask("/api/trial/status", { headers })).body.active).toBe(true);
    }
    for (const Cookie of ["", "ddt=1.2.x", "ddt=x"]) await ask("/api/trial/status", { headers: { Cookie } });
  });

  it("takes questions", async () => {
    const body = { ...person, topic: "Preis", message: "Was kostet der Kurs?" };
    expect((await both("/api/question", { body })).status).toBe(200);
    for (const wrong of [{ message: "?" }, { phone: "1" }, { message: 5 }])
      await both("/api/question", { body: { ...body, ...wrong } });
    for (let index = 0; index < 21; index++) await onBoth((side) => side.send("/api/question", { body }));
    expect((await both("/api/question", { body })).status).toBe(429);
    expect((await both("/api/question", { body, headers: { "CF-Connecting-IP": "10.0.0.2" } })).status).toBe(200);
  });

  it("books a free call, one person for one place", async () => {
    const calls = [
      ["consult", -1, 0, 1],
      ["consult", -2, 1, 2],
      ["consult", -3, 1, 1],
      ["consult", 1, 0, 1],
      ["live", -1, 0, 5],
    ] as const;
    for (const [index, [kind, days, booked, capacity]] of calls.entries()) {
      await change(
        "INSERT INTO slots (id, starts_at, kind, booked, capacity) VALUES (?, ?, ?, ?, ?)",
        index + 1,
        ago(days),
        kind,
        booked,
        capacity,
      );
    }
    expect((await ask("/api/slots")).body.slots).toHaveLength(2);
    const body = { ...person, note: "abends" };
    for (const slot_id of [1, 1, "2", 3, 4, 99, "x", null]) await both("/api/book", { body: { ...body, slot_id } });
    await both("/api/book", { body: { slot_id: 2 } });
    await ask("/api/slots");
    await change("UPDATE slots SET booked = 0 WHERE id = 1");
    await change("DELETE FROM bookings");
    const book = () => current().send("/api/book", { body: { ...body, slot_id: 1 } });
    const status = (await Promise.all([book(), book(), book()])).map((answer) => answer.status);
    expect(status.sort()).toEqual([200, 409, 409]);
    expect((await current().sql("SELECT * FROM bookings").all()).results).toHaveLength(1);
  });

  it("accepts a form only from a person", async () => {
    await onBoth(async (side) => {
      side.bindings = { TURNSTILE_SECRET: "secret" };
    });
    const checked: FormData[] = [];
    vi.stubGlobal("fetch", async (_url: string, { body }: { body: FormData }) => {
      checked.push(body);
      if (body.get("response") === "down") throw new Error("offline");
      return Response.json({ success: body.get("response") === "good" });
    });
    const forms = { lead, question: { ...person, message: "Eine Frage" }, book: { ...person, slot_id: 1 } };
    for (const [name, body] of Object.entries(forms)) {
      for (const ts of ["good", "bad", "down", undefined]) {
        const { status } = await both(`/api/${name}`, {
          body: { ...body, ts },
          headers: { "CF-Connecting-IP": "1.2.3.4" },
        });
        expect(status === 403).toBe(ts !== "good");
      }
    }
    expect(checked.every((form) => form.get("secret") === "secret" && form.get("remoteip") === "1.2.3.4")).toBe(true);
  });
});

describe("recordings", () => {
  const voice = new Uint8Array(2000);
  const upload = async (
    path: string,
    user?: number,
    body: Uint8Array = voice,
    type = "audio/webm;codecs=opus",
    Cookie = "",
  ) => {
    const call = {
      ...(user && { user }),
      body,
      headers: { "Content-Type": type, "CF-Connecting-IP": "9.9.9.9", Cookie },
    };
    const found = await onBoth(async (side) => {
      const answer = await side.send(path, call);
      const { key, ...rest } = (await answer.json()) as { key?: string };
      const stored = key ? await side.uploads.get(key) : null;
      const file = stored && [stored.customMetadata, stored.httpMetadata, (await stored.blob()).size];
      return { status: answer.status, rest, key: key?.replace(/\d+-[\da-f]{8}/, "#"), file };
    });
    isSame(found);
    return found[1] as { status: number; key?: string };
  };

  it("stores the voice of a signed-in student", async () => {
    for (const user of EVERYBODY) await upload("/api/upload?kind=hw", user);
    for (const kind of ["hw", "msg", "x", ""]) await upload(`/api/upload?kind=${kind}`, PAYING);
    // the old server took the name of a function for a folder
    const strange = await current().send("/api/upload?kind=toString", {
      user: PAYING,
      body: voice,
      headers: { "Content-Type": "audio/ogg" },
    });
    expect(((await strange.json()) as Json).key).toMatch(/^tests\//);
    await onBoth((side) => side.sql("DELETE FROM hits").run());
    for (const type of ["audio/mp4", "audio/x-m4a", "audio/flac", "text/html", ""])
      await upload("/api/upload", PAYING, voice, type);
    for (const size of [999, 1000, 3e6, 3e6 + 1]) {
      const { status } = await upload("/api/upload?kind=msg", CHILD, new Uint8Array(size));
      expect(status).toBe(size === 1000 || size === 3e6 ? 200 : 413);
    }
    for (let index = 0; index < 55; index++)
      await onBoth((side) => side.send("/api/upload", { user: PAYING, body: voice }));
    expect((await upload("/api/upload", PAYING)).status).toBe(429);
  });

  it("stores nothing for strangers, except homework in the free days", async () => {
    for (const kind of ["hw", "msg", "tests"]) expect((await upload(`/api/upload?kind=${kind}`)).status).toBe(403);
    const lead = await current().send("/api/lead", { body: { name: "Nour", phone: "01005556677" } });
    const cookie = lead.headers.getSetCookie()[0]?.split(";")[0] ?? "";
    expect((await upload("/api/upload?kind=hw", undefined, voice, "audio/ogg", cookie)).status).toBe(200);
    expect((await upload("/api/upload?kind=msg", undefined, voice, "audio/ogg", cookie)).status).toBe(403);
  });

  it("plays the magazine to students and the team", async () => {
    const file = "der-wald-B1-3-0a1b2c3d.mp3";
    await onBoth((side) => side.uploads.put(`mag/${file}`, new Uint8Array(5000)));
    const headers = ["Content-Type", "Cache-Control", "Content-Length", "Accept-Ranges"];
    for (const call of [
      {},
      { user: NEWCOMER },
      { user: 7 },
      { staff: "admin" },
      { staff: String(TRAINER) },
      { staff: "1" },
    ]) {
      await answers(`/api/mag/${file}`, call, headers);
    }
    await answers("/api/mag/other-B1-3-0a1b2c3d.mp3", { user: PAYING }, []);
    expect((await current().send("/api/mag/..%2Fhw%2Fa.webm", { user: PAYING })).status).toBe(404);
  });
});

describe("the page of the free chapter from before the app", () => {
  it("signs in, starts the trial and opens the app", async () => {
    await change("DELETE FROM leads");
    const headers = ["Content-Type", "Cache-Control", "X-Content-Type-Options"];
    for (const user of [undefined, ...EVERYBODY]) await answers("/trial/book-data.js", user ? { user } : {}, headers);
    await compareData();
    await change("UPDATE leads SET trial_until = ?", ago(1));
    expect((await answers("/trial/book-data.js", { user: NEWCOMER }, headers)).text).toContain("/app/#home");
  });
});
