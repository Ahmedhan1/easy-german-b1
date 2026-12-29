import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Access } from "../../src/web/features/overview/overview";
import { rightsOf } from "../../src/web/frame/contents";
import type { CourseState } from "../../src/web/frame/course-state";
import { createLessonBooks } from "../../src/web/frame/lesson-books";
import { createLessonKeeper, homeworkIn } from "../../src/web/frame/lesson-keeper";
import { createLocks, type LockOptions } from "../../src/web/frame/locks";
import { dayName, type Progress } from "../../src/web/frame/progress-data";
import { createWords } from "../../src/web/frame/words";

vi.mock("../../src/web/lib/speech", () => ({
  speak: () => undefined,
  stopSpeaking: () => undefined,
  isRecorded: () => false,
  germanVoices: () => [],
  playedPart: () => undefined,
}));

/** The progress of a student without a server behind it. */
function openProgress(data: Progress = {}) {
  const has = (kind: string, id: string) => (data as Record<string, Record<string, unknown>>)[kind]?.[id] != null;
  const days = () => (data.days ??= {});
  return {
    data,
    has,
    ready: Promise.resolve(),
    save: vi.fn(),
    flush: vi.fn(async () => undefined),
    countForToday: vi.fn(() => {
      days()[dayName()] = (days()[dayName()] ?? 0) + 1;
    }),
    mark: vi.fn((kind: string, id: string, result = 1) => {
      const results = data as Record<string, Record<string, number>>;
      results[kind] = { ...results[kind], [id]: Math.max(results[kind]?.[id] ?? 0, result) };
    }),
    grade: vi.fn(),
    daysInARow: () => 3,
    keyOf: (name: string) => `u1:${name}`,
  } as never;
}

const lesson = (k: string, id: string, more: object = {}) => ({
  k,
  id,
  t: `Lektion ${id}`,
  st: "open",
  go: [k === "voc" ? "words" : k, "A1", k === "voc" ? `t:${id}` : id],
  ...more,
});
const course = (...items: object[]) =>
  ({
    ok: true,
    gate: true,
    n: 1,
    cur: 1,
    pct: 0,
    next: null,
    weeks: [{ w: 1, open: true, done: false, miss: [], extra: [], items }],
  }) as unknown as CourseState;

/** The answers of the server, and what was sent to it. */
function serve(answers: Record<string, unknown>) {
  const sent: { path: string; body: unknown }[] = [];
  vi.stubGlobal("fetch", async (path: string, init?: RequestInit) => {
    sent.push({ path, body: typeof init?.body === "string" ? JSON.parse(init.body) : init?.body });
    const answer = answers[path.split("?")[0] ?? ""];
    return Response.json(answer ?? {}, { status: answer ? 200 : 404 });
  });
  return sent;
}

let events: { type: string; detail: unknown }[];
beforeEach(() => {
  events = [];
  const target = new EventTarget();
  const dispatch = target.dispatchEvent.bind(target);
  target.dispatchEvent = (event) => {
    events.push({ type: event.type, detail: (event as CustomEvent).detail });
    return dispatch(event);
  };
  vi.stubGlobal("window", target);
});

describe("the student's own words", () => {
  it("are kept once, and one that is taken out is remembered as such", () => {
    const progress = openProgress();
    const words = createWords(progress);
    expect(words.saveWords([["Haus", "بيت", "house"]])).toBe(1);
    expect(words.saveWords([["Haus", "بيت", "house"]])).toBe(0);
    expect(words.isSaved("Haus")).toBe(true);
    expect(words.toggleWord(["Haus", "بيت", "house"])).toBe(false);
    expect((progress as { data: Progress }).data.words).toEqual({ Haus: 0 });
    expect(words.deck()).toEqual([]);
    expect(words.toggleWord(["Haus", "بيت", "house"], "das")).toBe(true);
    expect(words.deck()).toEqual([{ de: "Haus", g: "das", ar: "بيت", en: "house", s: { b: 0, d: 0 } }]);
  });
});

describe("the chapters about a grammar topic", () => {
  const map = {
    b: { 1: ["Band 1"], C1: ["C1"] },
    lv: { A1: [1], C1: ["C1"] },
    ch: { 1: [["Hallo"], ["Familie"], ["Essen"]], C1: [["Diskurs"]] },
    gram: {
      sein: [
        [1, 1],
        [1, 2],
        [1, 3],
      ],
      stil: [["C1", 1]],
    },
  };
  const open = (isTrial: boolean, reach = 2) =>
    createLessonBooks({
      progress: openProgress({ book: { 1: { done: 1, st: { start: 1 } } } } as never),
      server: { load: async () => ({ items: [{ band: 1, kap: 1, done: 1, dk: [1] }] }) as never },
      day: { chapterDays: async () => ({ reach, days: { "1/1": 1, "1/2": 2, "1/3": 5 } }) },
      isTrial,
      hasPlan: !isTrial,
    });
  it("say which are done and which day opens the others", async () => {
    serve({ "/app/bookmap.json": map });
    const chapters = await open(false).chaptersAbout("sein", "A1");
    expect(chapters.map(({ title, isDone, opensOn }) => [title, isDone, opensOn])).toEqual([
      ["Hallo", true, undefined],
      ["Familie", false, undefined],
      ["Essen", false, 5],
    ]);
  });
  it("are only the free ones in a trial", async () => {
    serve({ "/app/bookmap.json": map });
    expect((await open(true).chaptersAbout("sein", "A1")).map(({ chapter }) => chapter)).toEqual([1, 2]);
  });
});

describe("closed lessons", () => {
  const sequence = { gram: ["a", "b", "c"].map((id) => ({ id, t: `Regel ${id}`, go: ["gram", "A1", id] })) };
  const open = (more: Partial<LockOptions>, state?: CourseState) =>
    createLocks({
      progress: { has: (kind, id) => kind === "gram" && id === "a" },
      day: { lockOf: () => null, loadDays: async () => null, current: () => null },
      hasDayPlan: false,
      course: { known: () => state, load: async () => state ?? null, onItsWay: () => undefined } as never,
      runsCourse: () => !!state,
      isInOrder: true,
      loadSequence: async () => sequence,
      ...more,
    });
  it("open one after the other without a course", async () => {
    const locks = open({});
    const heard = vi.fn();
    locks.subscribe(heard);
    expect(locks.at(["gram", "A1", "c"])).toEqual([]);
    await locks.prepare(["gram", "A1", "c"]);
    expect(heard).toHaveBeenCalled();
    expect(locks.at(["gram", "A1", "a"])).toEqual([]);
    expect(locks.at(["gram", "A1", "b"])).toEqual([]);
    expect(locks.at(["gram", "A1", "c"])).toEqual([{ by: "order", first: sequence.gram[1] }]);
    expect(locks.prepare(["gram", "A1", "c"])).toBeNull();
    expect(locks.prepare(["gram", "A1"])).toBeNull();
  });
  it("name the plan first and then the course", async () => {
    const lock = { r: "prev", t: "Regel b" };
    const state = course(lesson("gram", "b"), lesson("gram", "c", { lock }));
    const locks = open({ hasDayPlan: true, day: { lockOf: () => ({ day: 4, reach: 2 }) } as never }, state);
    expect(locks.at(["gram", "A1", "c"])).toMatchObject([
      { by: "plan", lock: { day: 4 } },
      { by: "course", lock },
    ]);
    expect(open({}, state).at(["gram", "A1", "b"])).toEqual([]);
  });
  it("wait for the new state of the course before they are called locked", async () => {
    const state = course(lesson("gram", "c", { lock: { r: "prev", t: "Regel b" } }));
    const renewal = Promise.resolve();
    const store = { known: () => state, load: async () => state, onItsWay: () => renewal } as never;
    const locks = open({ course: store, isInOrder: false }, state);
    expect(locks.prepare(["gram", "A1", "c"])).toBeInstanceOf(Promise);
  });
});

describe("the keeper of the lessons", () => {
  const paid: Access = { paid: true, levels: ["A1"] } as Access;
  function open(options: { access?: Access; data?: Progress; state?: CourseState } = {}) {
    const access = options.access ?? paid;
    const progress = openProgress(options.data);
    const store = { state: options.state };
    const reload = vi.fn(async (_level: string, answer?: unknown) => {
      if (answer) store.state = answer as CourseState;
      return store.state ?? null;
    });
    const keeper = createLessonKeeper({
      access,
      rights: rightsOf(access, "A1"),
      language: "en",
      contents: { load: async () => ({}), announce: () => undefined, forget: () => undefined } as never,
      progress,
      words: createWords(progress),
      course: { known: () => store.state, load: async () => store.state ?? null, reload } as never,
      runsCourse: () => true,
      path: { load: async () => ({}) as never },
      books: { chaptersAbout: async () => [] },
      corrects: true,
      chooseLevel: () => undefined,
      explainLock: () => undefined,
      nextStep: () => null,
    });
    return { keeper, reload, data: (progress as { data: Progress }).data };
  }
  const place = { k: "write" as const, lv: "A1", id: "w1" };

  it("knows a homework only while the course has opened it", () => {
    const homework = lesson("write", "w1", { asg: 7, st: "todo" });
    expect(homeworkIn(course(homework), place)).toMatchObject({ asg: 7 });
    expect(homeworkIn(course({ ...homework, lock: { r: "week", w: 1 } }), place)).toBeUndefined();
    expect(homeworkIn({ ...course(homework), gate: false }, place)).toBeUndefined();
    expect(open({ state: course(homework), data: { write: { w1: 90 } } }).keeper.isDone(place)).toBe(false);
    expect(open({ state: course({ ...homework, st: "wait" }) }).keeper.isDone(place)).toBe(true);
    expect(open({ data: { write: { w1: 90 } } }).keeper.isDone(place)).toBe(true);
  });

  it("hands a homework in once, also after a lost connection", async () => {
    const homework = { k: "write", id: "w1", st: "todo" as const, asg: 7 };
    const { keeper, data } = open({ state: course(lesson("write", "w1", { asg: 7, st: "pass", g: 88 })) });
    const answer = { text: "Liebe Anna" } as { text: string; job?: string };
    serve({});
    const steps: string[] = [];
    expect(await keeper.handIn(place, homework, answer, (step) => steps.push(step))).toMatchObject({ ok: false });
    const { job } = answer;
    const sent = serve({ "/api/me/submit": { ok: true, ai: null } });
    const result = await keeper.handIn(place, homework, answer, (step) => steps.push(step));
    expect(result).toMatchObject({ ok: true, homework: { st: "pass", g: 88 } });
    expect(sent[0]?.body).toMatchObject({ assignment_id: 7, text: "Liebe Anna", audio_key: null, request_id: job });
    expect(steps).toEqual(["marking", "marking"]);
    expect(data.write).toEqual({ w1: 88 });
  });

  it("says why a homework is not taken", async () => {
    const homework = { k: "write", id: "w1", st: "todo" as const, asg: 7 };
    serve({ "/api/me/submit": { ok: false, error: "locked", lock: { r: "week", w: 2 } } });
    expect(await open().keeper.handIn(place, homework, {}, () => undefined)).toEqual({
      ok: false,
      problem: "failed",
      reason: "This week opens when week 2 is complete.",
    });
    expect(open().keeper.lockText(null)).toBe("This lesson is still locked");
  });

  it("keeps the best mock exam and tells the plan of the day", () => {
    const sent = serve({});
    const { keeper, data } = open();
    keeper.mockDone("A1", 2, 70, true, { q: [] } as never);
    keeper.mockDone("A1", 2, 55, true, { q: [] } as never);
    expect(data.mock).toEqual({ "A1:a": 55, "A1@2": 70, "A1:n": 2, A1: 70 });
    expect(keeper.bestMock("A1", 2)).toEqual({ v: 70 });
    expect(open({ data: { mock: { "A1#1": 40 } } }).keeper.bestMock("A1", 1)).toEqual({ v: 40, old: 1 });
    expect(events).toContainEqual({ type: "dd:done", detail: { k: "mock", id: "A1", v: 1 } });
    expect(sent[0]).toMatchObject({ path: "/api/me/work", body: { k: "mock", lv: "A1", id: "A1#2", score: 70 } });
  });

  it("asks the words of a text only when the course counts them", async () => {
    const answer = { ok: true, items: [{ q: "Haus" }], quiz_version: "v1" };
    const sent = serve({ "/api/me/course/voc": answer });
    const words = (more: object) => open({ state: course(lesson("voc", "t1", more)) }).keeper.wordsQuiz("A1", "t1");
    expect(await words({ st: "pass" })).toBeNull();
    expect(await words({ lock: { r: "week", w: 1 } })).toBeNull();
    expect(sent).toEqual([]);
    expect(await words({})).toEqual({
      questions: answer.items,
      place: { lv: "A1", k: "voc", id: "t1", version: "v1" },
    });
  });

  it("explains a closed level in the way of the account", () => {
    const note = (access: object) => open({ access: access as Access }).keeper.levelNote("B1");
    expect(note({ all: true })).toBeNull();
    expect(note({ paid: true, levels: ["A1"] })).toEqual({ kind: "level", open: ["A1"] });
    expect(note({ trial: true, levels: [] })).toEqual({ kind: "trial" });
    expect(note({ levels: [] })).toEqual({ kind: "none" });
    expect(open({ access: { trial: true, levels: [] } as never }).keeper.levelNote("A1")).toEqual({ kind: "sample" });
  });

  it("counts a finished chapter for the day", () => {
    const { keeper, data } = open();
    keeper.keepChapter(3, { st: { start: 1 } } as never);
    expect(data.book).toEqual({ 3: { st: { start: 1 } } });
    expect(data.days).toEqual({ [dayName()]: 1 });
    expect(events).toContainEqual({ type: "dd:done", detail: { k: "book", id: 3 } });
  });
});
