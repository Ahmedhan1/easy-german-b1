import { afterEach, describe, expect, it, vi } from "vitest";
import { adminApi } from "../../src/web/admin/admin-api";
import { firstPlace, menuOf, placeAt, type Staff } from "../../src/web/admin/menu";

const ADMIN: Staff = { role: "admin", perms: [] };
const trainer = (...perms: string[]): Staff => ({ role: "trainer", perms });
const namesOf = (staff: Staff) => {
  const { items, folded } = menuOf(staff);
  return { items: items.map(({ view }) => view), folded: folded.map(({ view }) => view) };
};

describe("the menu", () => {
  it("shows an administrator every page", () => {
    const { items, folded } = namesOf(ADMIN);
    expect(items).toHaveLength(26);
    expect(new Set(items).size).toBe(26);
    expect(folded).toEqual([]);
  });

  it("shows a trainer the pages of every day first, and nothing of the administrator", () => {
    const { items, folded } = namesOf(trainer());
    expect(items).toEqual(["desk", "times", "queue", "inbox", "students", "groups", "tbook", "books"]);
    expect(folded).toEqual(["follow", "keys"]);
  });

  it("adds what a trainer was allowed", () => {
    expect(namesOf(trainer("shop", "placements")).folded).toEqual(["follow", "keys", "placements", "shop"]);
    // no permission opens these
    expect(namesOf(trainer("settings", "trainers", "ai")).folded).toEqual(["follow", "keys"]);
  });
});

describe("the page that opens first", () => {
  it("is the overview, or the desk of a trainer", () => {
    expect(firstPlace(ADMIN, "")).toEqual({ view: "overview", place: [] });
    expect(firstPlace(trainer(), "")).toEqual({ view: "desk", place: [] });
  });

  it("follows the address of a student and of an order", () => {
    expect(firstPlace(trainer(), "#st/12/hw")).toEqual({ view: "student", place: ["12", "hw"] });
    expect(firstPlace(ADMIN, "#order=AB12CD")).toEqual({ view: "shop", place: ["AB12CD"] });
    expect(firstPlace(trainer(), "#order=AB12CD")).toEqual({ view: "desk", place: [] });
    expect(firstPlace(trainer("shop"), "#order=AB12CD")).toEqual({ view: "shop", place: ["AB12CD"] });
  });

  it("knows the addresses of the desk", () => {
    expect(placeAt("#st/7")).toEqual({ view: "student", place: ["7"] });
    expect(placeAt("#desk")).toEqual({ view: "desk", place: [] });
    expect(placeAt("#st/x")).toBeUndefined();
  });
});

describe("requests of the admin area", () => {
  afterEach(() => vi.unstubAllGlobals());

  function setup(...answers: (Response | Error)[]) {
    const fetched = vi.fn(async (_address: string, _init: RequestInit) => {
      const answer = answers.shift();
      if (!answer || answer instanceof Error) throw answer ?? new Error("nothing left to answer");
      return answer;
    });
    vi.stubGlobal("fetch", fetched);
    vi.stubGlobal("setTimeout", (run: () => void) => run());
    const listener = { onProblem: vi.fn(), onSignedOut: vi.fn() };
    return { api: adminApi(listener), fetched, ...listener };
  }

  it("asks once more when a phone lost its first request", async () => {
    const { api, onProblem } = setup(new Error("lost"), Response.json([1]));
    expect(await api.load("questions")).toEqual([1]);
    expect(onProblem).not.toHaveBeenCalled();
  });

  it("never sends a change twice", async () => {
    const { api, fetched, onProblem } = setup(new Error("lost"));
    expect(await api.send("students", { id: 1 }, "PATCH")).toEqual({ ok: false });
    expect(fetched).toHaveBeenCalledTimes(1);
    expect(fetched.mock.calls[0]?.[1]).toMatchObject({ method: "PATCH", body: '{"id":1}' });
    expect(onProblem).toHaveBeenCalledWith(expect.stringContaining("مفيش اتصال"), false);
  });

  it("shows the sign-in when the session is over", async () => {
    const { api, onSignedOut, onProblem } = setup(Response.json({ ok: false }, { status: 401 }));
    await expect(api.load("overview")).rejects.toThrow("signed out");
    expect(onSignedOut).toHaveBeenCalledOnce();
    expect(onProblem).not.toHaveBeenCalled();
  });

  it("hands on a refusal with its reason, and reports one without", async () => {
    const { api, onProblem } = setup(
      Response.json({ ok: false, error: "no" }, { status: 403 }),
      Response.json({ ok: false }, { status: 500 }),
      new Response("<html>", { status: 502 }),
    );
    expect(await api.send("files")).toEqual({ ok: false, error: "no" });
    expect(onProblem).not.toHaveBeenCalled();
    await expect(api.load("student?id=7")).rejects.toThrow("refused");
    // the report names the address without what it asked for
    expect(onProblem).toHaveBeenLastCalledWith(expect.stringMatching(/500.*student$/), true);
    await expect(api.load("desk")).rejects.toThrow("no JSON");
    expect(onProblem).toHaveBeenLastCalledWith(expect.stringContaining("502"), true);
  });
});
