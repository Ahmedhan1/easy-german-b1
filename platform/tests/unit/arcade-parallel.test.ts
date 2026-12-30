import { expect, it, vi } from "vitest";
import { signLegacyValue } from "../../src/auth/legacy-cookies";
import { newKey, OPEN, saveRules, setUpArcade, start, startBody, unfoldSteps } from "./arcade-local";
import { both, change, current, EVERYBODY, type Json, NEWCOMER, old, PAYING, PREVIEW, TRAINER } from "./two-workers";

/** What needs the real local database and bucket: requests at the same moment, and files. */
setUpArcade();

it("opens the files of a chapter only for those who may play it", async () => {
  const file = "/arcade/media/last60/c1/voice.mp3";
  for (const user of [...EVERYBODY, undefined]) await both(file, user ? { user } : {});
  await both(file, { staff: "admin" });
  await both(file, { staff: String(TRAINER) });
  const statuses = async (name: string, headers = {}) =>
    (await both(`/arcade/media/last60/c1/${name}`, { user: PAYING, headers })).status;
  expect(await statuses("chapter.json")).toBe(200);
  expect(await statuses("missing.mp3")).toBe(404);
  expect(await statuses("key.json")).toBe(404);
  expect(await statuses("voice.mp3", { Range: "bytes=2-5" })).toBe(206);
  expect(await statuses("voice.mp3", { Range: "bytes=-3" })).toBe(206);
  expect(await statuses("voice.mp3", { Range: "bytes=50-" })).toBe(416);
  const headersOf = async (side: Pick<ReturnType<typeof old>, "send">, name: string) => {
    const { headers } = await side.send(`/arcade/media/last60/c1/${name}`, { user: PAYING });
    return ["Content-Type", "Cache-Control", "Accept-Ranges", "Content-Length"].map((key) => headers.get(key));
  };
  for (const name of ["voice.mp3", "chapter.json"]) {
    expect(await headersOf(current(), name)).toEqual(await headersOf(old(), name));
  }
});

it("sends several spoken lines in one answer, to those who may play the chapter", async () => {
  const ask = (names: string, user?: number) =>
    current().send(`/arcade/media/last60/c1/voices?f=${names}`, user ? { user } : {});
  const single = await (await current().send("/arcade/media/last60/c1/voice.mp3", { user: PAYING })).text();
  const answer = await ask("voice.mp3,missing.mp3,voice.mp3", PAYING);
  expect(answer.headers.get("X-Sizes")).toBe(`${single.length},0,${single.length}`);
  expect(answer.headers.get("Cache-Control")).toBe("private, max-age=86400");
  expect(await answer.text()).toBe(single + single);
  for (const user of [...EVERYBODY, undefined]) {
    const alone = await current().send("/arcade/media/last60/c1/voice.mp3", user ? { user } : {});
    expect((await ask("voice.mp3", user)).status).toBe(alone.status);
  }
  for (const names of ["", "key.json", "../c02/voice.mp3", "a.mp3,key.json", Array(17).fill("voice.mp3").join()])
    expect((await ask(names, PAYING)).status).toBe(404);
});

it("looks up the account once for the pictures and voices of a chapter", async () => {
  const issuedAt = new Date();
  const session = async (user: number) =>
    `dds=${await signLegacyValue(current().secret, { realm: "student", identity: String(user), issuedAt })}`;
  const paying = await session(PAYING);
  const status = async (file: string, Cookie: string) =>
    (await current().send(`/arcade/media/${file}`, { headers: { Cookie } })).status;
  const first = await current().send("/arcade/media/last60/c1/voice.mp3", { headers: { Cookie: paying } });
  const set = first.headers.getSetCookie().find((line) => line.startsWith("ddg=")) ?? "";
  expect(set).toMatch(/; Path=\/arcade\/media\/last60\/c1\/; HttpOnly; Secure; SameSite=Lax; Max-Age=900$/);
  const pass = set.split(";")[0] ?? "";
  // the subscription ends now: what the pass opens stays open for its few minutes
  await change("UPDATE users SET status = 'paused' WHERE id = ?", PAYING);
  expect(await status("last60/c1/voice.mp3", paying)).toBe(403);
  expect(await status("last60/c1/voice.mp3", `${paying}; ${pass}`)).toBe(200);
  expect(await status("last60/c1/voices?f=voice.mp3", `${paying}; ${pass}`)).toBe(200);
  // not the texts, another chapter, another account, nobody, or a pass somebody changed
  expect(await status("last60/c1/chapter.json", `${paying}; ${pass}`)).toBe(403);
  expect(await status("last60/c02/voice.mp3", `${paying}; ${pass}`)).toBe(403);
  expect(await status("last60/c1/voice.mp3", `${await session(NEWCOMER)}; ${pass}`)).toBe(403);
  expect(await status("last60/c1/voice.mp3", pass)).toBe(403);
  const [until = "", signature = ""] = pass.slice("ddg=".length).split(".");
  expect(await status("last60/c1/voice.mp3", `${paying}; ddg=${Number(until) + 1}.${signature}`)).toBe(403);
  const now = vi.spyOn(Date, "now").mockReturnValue(Number(until) + 1);
  expect(await status("last60/c1/voice.mp3", `${paying}; ${pass}`)).toBe(403);
  now.mockRestore();
  await change("UPDATE users SET status = 'active' WHERE id = ?", PAYING);
});

it("takes no more sessions than a day has, also at the same moment", async () => {
  await saveRules({ ...OPEN, tiers: { entry: { daily: 2 } } });
  const chapters = ["c1", "c02", "c03", "c04", "c05", "c06"];
  const answers = await Promise.all(
    chapters.map((chapter) =>
      current().send("/api/me/arcade/start", {
        user: PAYING,
        body: startBody("last60", chapter),
      }),
    ),
  );
  expect(answers.map(({ status }) => status).sort()).toEqual([200, 200, 429, 429, 429, 429]);
  const data = await current().data();
  expect(data.arcade_runs).toHaveLength(2);
  expect(data.arcade_daily).toMatchObject([{ used: 2, allowance: 2 }]);
});

it("begins a run once when the same request arrives twice", async () => {
  const body = startBody("last60", "c1");
  const answers = await Promise.all(
    [1, 2, 3].map(() => current().send("/api/me/arcade/start", { user: PAYING, body })),
  );
  const ids = await Promise.all(answers.map(async (answer) => ((await answer.json()) as { run: Json }).run.id));
  expect(new Set(ids).size).toBe(1);
  expect((await current().data()).arcade_daily).toMatchObject([{ used: 1 }]);
});

it.each([
  ["germanlife", "s01e01"],
  ["last60", "c02"],
])("plays an action of %s once, whatever arrives at the same moment", async (game, ep) => {
  await start(PREVIEW, game, ep);
  const idem = newKey();
  const body = { game, ep, act: "next", idem };
  const twice = await Promise.all([1, 2].map(() => current().send("/api/me/arcade/life/act", { user: PREVIEW, body })));
  expect(twice.map(({ status }) => status)).toEqual([200, 200]);
  const other = [1, 2, 3].map(() =>
    current().send("/api/me/arcade/life/act", { user: PREVIEW, body: { ...body, idem: newKey(), level: "x" } }),
  );
  await Promise.all(other);
  const data = unfoldSteps(await current().data());
  const table = game === "last60" ? "l60" : "life";
  expect(data[`${table}_state`]).toMatchObject([{ ver: data[`${table}_log`]?.length }]);
});

it("knows its own action again when the other request began the life in between", async () => {
  await start(PREVIEW, "germanlife", "s01e01");
  const side = current();
  const act = () =>
    side.send("/api/me/arcade/life/act", {
      user: PREVIEW,
      body: { game: "germanlife", ep: "s01e01", act: "next", idem },
    });
  const idem = newKey();
  const { database } = side;
  let faster: Response | undefined;
  const prepare = (query: string) => {
    const statement = database.prepare(query);
    if (!/^insert into "life_state"/i.test(query)) return statement;
    const bind = (...values: unknown[]) => {
      const bound = statement.bind(...values);
      const run = async () => {
        side.bindings = {};
        faster = await act();
        return bound.run();
      };
      return { run, all: run, raw: run };
    };
    return { bind };
  };
  side.bindings = { DB: { prepare, batch: database.batch.bind(database) } };
  const slower = await act().finally(() => {
    side.bindings = {};
  });
  expect(faster?.status).toBe(200);
  expect(slower.status).toBe(200);
  expect(await slower.json()).toMatchObject({ repeat: true, ver: 1 });
  expect(unfoldSteps(await side.data()).life_log).toHaveLength(1);
});

it("writes one row for a step of a story, and the steps of an episode into the log together", async () => {
  await start(PREVIEW, "germanlife", "s01e01");
  const body = { game: "germanlife", ep: "s01e01" };
  const send = (more: Json) =>
    current().send("/api/me/arcade/life/act", { user: PREVIEW, body: { ...body, ...more, idem: newKey() } });
  await send({ act: "next" });
  const { life_log, life_state } = await current().data();
  expect(life_log).toEqual([]);
  // seventy steps that are refused or accepted: at the latest with the sixtieth accepted one the log gets them
  const { trail } = JSON.parse(String(life_state?.[0]?.state)) as { trail: { steps: Json[] } };
  const many = { steps: Array.from({ length: 59 }, (_, k) => ({ ...trail.steps[0], k: `k${k}` })), window: 1, uses: 9 };
  const save = (value: object) =>
    change("UPDATE life_state SET state = json_set(state, '$.trail', json(?))", JSON.stringify(value));
  await save(many);
  const last = await (await send({ act: "next" })).json();
  expect(last).toMatchObject({ ok: true });
  expect((last as { state: Json }).state.trail).toBeUndefined();
  expect((await current().data()).life_log).toMatchObject([{ act: "steps:60" }]);
  expect(unfoldSteps(await current().data()).life_log).toHaveLength(60);
});

it("lets nobody play faster than a person can, and still knows a repeated step", async () => {
  await start(PREVIEW, "germanlife", "s01e01");
  const idem = newKey();
  const send = (key: string) =>
    current().send("/api/me/arcade/life/act", {
      user: PREVIEW,
      body: { game: "germanlife", ep: "s01e01", act: "next", idem: key },
    });
  expect((await send(idem)).status).toBe(200);
  const window = Math.floor(Date.now() / 600_000);
  await change("UPDATE life_state SET state = json_set(state, '$.trail.uses', 400, '$.trail.window', ?)", window);
  expect((await send(newKey())).status).toBe(429);
  expect(await (await send(idem)).json()).toMatchObject({ repeat: true });
  await change("UPDATE life_state SET state = json_set(state, '$.trail.window', ?)", window - 1);
  expect((await send(newKey())).status).toBe(200);
});

it("goes to the database twice for a step of a game: once to read, once to save", async () => {
  await start(PREVIEW, "germanlife", "s01e01");
  const side = current();
  const { database } = side;
  const act = () =>
    side.send("/api/me/arcade/life/act", {
      user: PREVIEW,
      body: { game: "germanlife", ep: "s01e01", act: "next", idem: newKey() },
    });
  // the first step also begins the life
  await act();
  let batches = 0;
  const single: string[] = [];
  const counted = (query: string, statement: D1PreparedStatement): D1PreparedStatement =>
    new Proxy(statement, {
      get(target, name) {
        if (name === "bind") return (...values: unknown[]) => counted(query, target.bind(...values));
        if (name === "all" || name === "run" || name === "raw" || name === "first") single.push(query);
        const value = Reflect.get(target, name);
        return typeof value === "function" ? value.bind(target) : value;
      },
    });
  const originals = new Map<D1PreparedStatement, D1PreparedStatement>();
  const prepare = (query: string) => {
    const bind = (...values: unknown[]) => {
      const bound = database.prepare(query).bind(...values);
      const shown = counted(query, bound);
      originals.set(shown, bound);
      return shown;
    };
    return { bind };
  };
  const batch = (statements: D1PreparedStatement[]) => {
    batches++;
    return database.batch(statements.map((statement) => originals.get(statement) ?? statement));
  };
  side.bindings = { DB: { prepare, batch } };
  // what a tenth of the requests write for the numbers of the admin area is left out
  const random = vi.spyOn(Math, "random").mockReturnValue(0.99);
  const answer = await act().finally(() => {
    side.bindings = {};
    random.mockRestore();
  });
  expect(answer.status).toBe(200);
  const saves = single.filter((query) => !/auth_/.test(query));
  expect([batches, saves]).toEqual([1, [expect.stringMatching(/^update "life_state"/)]]);
});

it("leaves the view of the team as a student to the existing Worker", async () => {
  await both("/api/me/arcade", { user: PAYING, headers: { Cookie: "ddv=broken" } });
});

it("a step of a story does not read the saved progress or the sessions of the day again", async () => {
  const asked: string[] = [];
  const DB = current().database as unknown as D1Database;
  const prepare = (query: string) => {
    asked.push(query);
    return DB.prepare(query);
  };
  current().bindings = { DB: { prepare, batch: DB.batch.bind(DB) } };
  const tablesFor = async (path: string, body?: Json) => {
    asked.length = 0;
    await current().send(path, { user: PAYING, ...(body && { body }) });
    return ["learn_progress", "arcade_daily", "enrollments"].filter((table) =>
      asked.some((query) => new RegExp(`from "${table}"`).test(query)),
    );
  };
  expect(await tablesFor("/api/me/arcade")).toEqual(["learn_progress", "arcade_daily", "enrollments"]);
  const step = { game: "germanlife", ep: "s01e01", act: "next", at: "b1", idem: newKey() };
  expect(await tablesFor("/api/me/arcade/life/act", step)).toEqual(["enrollments"]);
  current().bindings = {};
});
