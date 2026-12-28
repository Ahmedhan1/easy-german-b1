import { describe, expect, test } from "vitest";
import {
  activityOf,
  byAbsence,
  eventName,
  eventResult,
  type Followed,
  type FollowedStudent,
  followUp,
  lastDays,
  reportText,
  type StudyEvent,
} from "../../src/web/features/admin/desk/follow";
import {
  chaptersOf,
  type FiledWork,
  lessonOf,
  type OpenedBook,
  placeOf,
  shareOf,
} from "../../src/web/features/admin/desk/student-file";
import { bookFiles, nextSession, packageFor, type TrainerBook } from "../../src/web/features/admin/desk/trainer-book";

const NOW = Date.parse("2027-01-10T12:00:00Z");
const event = (at: string, k: string, own: Partial<StudyEvent> = {}): StudyEvent => ({ at, k, id: k, ...own });
const followed = (own: Partial<Followed>): Followed => ({
  ...{ ok: true, user: { id: 1, name: "Mona", phone: null, last_seen: null }, pkg: "pro", start: null, end: null },
  ...{ sessions_total: 12, sessions_used: 1, vols: [], sum: null, plan: null, level: "A1", course: null },
  ...{ kids: null, hw: [], events: [] },
  ...own,
});

describe("the follow-up", () => {
  test("the last days end today", () => {
    expect(lastDays("2027-01-02", 3)).toEqual(["2026-12-31", "2027-01-01", "2027-01-02"]);
  });

  test("who has been away longest comes first", () => {
    const one = (id: number, last: string | null, today = false) =>
      ({ id, last, days: today ? { "2027-01-10": { n: 1, s: 0, c: 0 } } : {} }) as unknown as FollowedStudent;
    const students = [
      one(1, "2027-01-10T08:00:00Z", true),
      one(2, "2027-01-09T08:00:00Z"),
      one(3, "2027-01-01T08:00:00Z"),
      one(4, null),
    ];
    expect(students.map((student) => activityOf(student, "2027-01-10", NOW))).toEqual(["on", "mid", "off", "off"]);
    // the list itself reads the clock; all but the first are away by now
    expect(byAbsence({ ok: true, today: "2027-01-10", students }).at(-1)?.id).toBe(1);
  });

  test("days, streak, averages and what is still open", () => {
    const figures = followUp(
      followed({
        start: "2027-01-07T00:00:00Z",
        events: [
          event("2027-01-09T09:00:00Z", "gram", { score: 60 }),
          event("2027-01-09T10:00:00Z", "hear", { score: 90 }),
          event("2027-01-08T10:00:00Z", "book", { band: 1, st: "ex", n: 4, score: 75 }),
          event("2027-01-08T11:00:00Z", "hw", { score: 10 }),
          // tomorrow's booked session is no work yet
          event("2027-01-11T10:00:00Z", "sess", { st: "booked" }),
        ],
        course: {
          weeks: [
            { w: 1, items: [{ k: "gram", id: "a", t: "A", st: "pass" }] },
            { w: 2, items: [{ k: "read", id: "b", t: "B", st: "open" }] },
          ],
        },
      }),
      30,
      NOW,
    );
    // nothing done today yet: the days before still count
    expect(figures).toMatchObject({ active: 2, span: 4, streak: 2, exercises: 4, homework: 1, sessions: 1, week: 2 });
    expect(figures.average).toBe(75);
    expect(figures.skills.map(({ k }) => k)).toEqual(["gram", "book", "hear"]);
    expect(figures.course).toEqual({ done: 1, all: 2 });
    expect(figures.open.map(({ id }) => id)).toEqual(["b"]);
  });

  test("the report names what is strong, what is weak and the next step", () => {
    const student = followed({
      events: [
        event("2027-01-10T09:00:00Z", "gram", { score: 50 }),
        event("2027-01-10T09:30:00Z", "hear", { score: 95 }),
      ],
      sum: { steps: [3, 4], les: 0, hw: 0, ex: 0, pc: null, kb: 0 },
    });
    const text = reportText(student, followUp(student, 7, NOW), 7);
    expect(text).toContain("📊 تقرير الأسبوع – Mona");
    expect(text).toContain("3 من 4 (75%)");
    expect(text).toContain("الأقوى: استماع (95%)");
    expect(text).toContain("يحتاج تدريبًا أكثر: قواعد");
    expect(text).not.toContain("undefined");
  });

  test("an entry of the timeline", () => {
    expect(eventName(event("", "book", { band: 3, id: 4, st: "ex" }), null)).toBe("Band 3 · Kapitel 4");
    expect(eventName(event("", "book", { band: 101, id: 17, st: "page", nm: "Netzwerk" }), null)).toBe(
      "Netzwerk · Seite 17",
    );
    expect(eventResult(event("", "hw", { st: "redo", late: 1 })).text).toBe("طُلب تعديله · متأخر");
    expect(eventResult(event("", "hw", { score: 0 })).text).toBe("0%");
    expect(eventResult(event("", "gram", { score: 0 })).score).toBe(0);
  });
});

describe("the file of a student", () => {
  test("where something was written", () => {
    expect(placeOf("1")).toBe("الفصل 1 · ملاحظاته");
    expect(placeOf("1:e9:0")).toBe("الفصل 1 · تمرين 11، سؤال 1");
    expect(placeOf("A1-021:59:A1:n")).toBe("الوحدة 21 · صفحة 59 · تمرين A1");
  });

  test("chapters in order, exercises by the number printed in the book", () => {
    const book: OpenedBook = {
      ...{ band: 1, code: "A1.1", title: "Erste Schritte", ch: 12, updated: 0, kbDone: 0, ans: [] },
      opened: { 10: 1, 2: Date.parse("2027-01-01") },
      done: { 2: 1 },
      ex: [
        ["2:e1", 1, 2],
        ["2:w1", 2, 2],
        ["3:gram", 0, 1],
      ],
    };
    const chapters = chaptersOf(book);
    expect(chapters.map(({ chapter, state }) => `${chapter} ${state}`)).toEqual(["2 done", "3 exercises", "10 opened"]);
    expect(chapters[0]?.exercises.map(({ number }) => number)).toEqual([1, 3]);
    expect(chapters[2]?.at).toBeUndefined();
    expect(shareOf(book)).toBe(60);
    expect(shareOf({ ...book, ex: [] })).toBe(0);
  });

  test("the page an exercise belongs to", () => {
    const work = (own: Partial<FiledWork>): FiledWork => ({
      ...{ id: 1, k: "gram", t: "", lv: "A1", item: "x", score: null, at: null },
      ...own,
    });
    expect(lessonOf(work({}))).toBe("#gram/A1/x");
    expect(lessonOf(work({ k: "book", item: "3-memo" }))).toBe("#book/3/speak");
    expect(lessonOf(work({ k: "kids", item: "k1-read" }))).toBe("#kids/k1/read");
    expect(lessonOf(work({ lv: null }))).toBeUndefined();
  });
});

describe("the trainer's book", () => {
  const session = (n: number, last: number) => ({
    n,
    t: { ar: "", en: "" },
    g: null,
    d: [last - 6, last] as [number, number],
  });
  const book: TrainerBook = {
    ok: true,
    v: { a1: [session(1, 7), session(2, 14)], a2: [session(1, 7), session(2, 14), session(3, 21)] },
    g: { "pro/a1": { ar: { 2: 9 } }, "ziel/a1": {}, "komplett/a2": {} },
    s: {},
  };

  test("the next session by those already held, over the volumes of the student", () => {
    expect(nextSession(book, ["a1", "a2"], { held: 1 })).toMatchObject({ volume: "a1", session: { n: 2 } });
    expect(nextSession(book, ["a1", "a2"], { held: 2 })).toMatchObject({ volume: "a2", session: { n: 1 }, volumes: 2 });
    expect(nextSession(book, ["a1", "a2"], { held: 99 })).toMatchObject({ volume: "a2", session: { n: 3 } });
    expect(nextSession(book, ["career"], {})).toBeUndefined();
  });

  test("a chosen session, or the one of the student's day", () => {
    const at = (number: number, day = 0) => nextSession(book, ["a1", "a2"], { chosen: { volume: "a2", number }, day });
    expect(at(2)?.session.n).toBe(2);
    expect(at(0, 15)?.session.n).toBe(3);
    expect(at(0, 99)?.session.n).toBe(1);
  });

  test("the files of a package, at the page of the session", () => {
    expect(packageFor(book, "ziel", "a1")).toBe("ziel");
    expect(packageFor(book, "a1", "a1")).toBe("pro");
    expect(bookFiles(book, "pro", "a1", "ar", 2).manual).toMatch(/guide-pro-a1\.ar\.pdf#page=9$/);
    expect(bookFiles(book, "pro", "a1", "en", 2).screen).toMatch(/screen-a1\.en\.pdf$/);
  });
});
