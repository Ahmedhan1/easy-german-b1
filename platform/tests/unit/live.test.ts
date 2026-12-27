import { describe, expect, test } from "vitest";
import {
  type BookedLesson,
  calendarLink,
  canCancel,
  changesBetween,
  HOUR,
  type OpenLesson,
  sortLessons,
  timeLeft,
} from "../../src/web/features/live/lessons";

const NOW = Date.parse("2027-01-10T12:00:00Z");
const booked = (id: number, hours: number, part: Partial<BookedLesson> = {}): BookedLesson => ({
  id,
  starts_at: new Date(NOW + hours * HOUR).toISOString(),
  minutes: 45,
  ...part,
});

describe("live lessons", () => {
  test("a lesson stays on the page until half an hour after its end", () => {
    const mine = [booked(1, 30), booked(2, -1), booked(3, -2), booked(4, 2), booked(5, -1, { attended: 1 })];
    const open: OpenLesson[] = [4, 9].map((id) => ({ ...booked(id, 2), capacity: 1, booked: 0 }));
    const sorted = sortLessons({ total: 4, mine, open }, NOW);
    const ids = Object.fromEntries(Object.entries(sorted).map(([name, list]) => [name, list.map(({ id }) => id)]));
    expect(ids).toEqual({ coming: [2, 4, 1], past: [5, 3], open: [9] });
  });
  test("cancelling ends 12 hours before", () => {
    expect([canCancel(booked(1, 12), NOW), canCancel(booked(1, 12.1), NOW)]).toEqual([false, true]);
  });
  test("the page asks again when the door opens and when the lesson starts, once each", () => {
    const at = (before: number, now: number) => changesBetween(NOW, NOW + before, NOW + now);
    expect([at(-HOUR - 1, -HOUR), at(-HOUR, -HOUR + 1), at(-1, 0), at(0, 1)]).toEqual([true, false, true, false]);
    // a phone that slept through both
    expect(at(-5 * HOUR, HOUR)).toBe(true);
  });
  test("the countdown shows minutes only on the last day", () => {
    const left = (minutes: number, language: "ar" | "en" | "de") => timeLeft(NOW + minutes * 60_000, language, NOW);
    expect([left(2 * 1440 + 61, "en"), left(125, "de"), left(60, "en"), left(0, "en")]).toEqual([
      "2 d 1 h",
      "2 Std 5 Min",
      "1 h",
      "0 min",
    ]);
    expect(left(1440 + 180, "ar")).toBe("يوم و3 ساعات");
  });
  test("the entry for the calendar has the start and the end in UTC", () => {
    const link = new URL(calendarLink(booked(1, 0, { title: "Perfekt üben" }), "Live lessons"));
    expect(link.searchParams.get("dates")).toBe("20270110T120000Z/20270110T124500Z");
    expect(link.searchParams.get("text")).toBe("dabei Deutsch – Perfekt üben");
  });
});
