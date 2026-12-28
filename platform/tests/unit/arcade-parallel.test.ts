import { expect, it } from "vitest";
import { newKey, OPEN, saveRules, setUpArcade, start, startBody } from "./arcade-local";
import { both, current, EVERYBODY, type Json, old, PAYING, PREVIEW, TRAINER } from "./two-workers";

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
  const data = await current().data();
  const table = game === "last60" ? "l60" : "life";
  expect(data[`${table}_state`]).toMatchObject([{ ver: data[`${table}_log`]?.length }]);
});

it("leaves the view of the team as a student to the existing Worker", async () => {
  await both("/api/me/arcade", { user: PAYING, headers: { Cookie: "ddv=broken" } });
});
