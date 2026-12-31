import { expect, it } from "vitest";
import type { PlanVolume } from "../../src/web/features/plan/volume";
import { bookAddress, lessonDays } from "../../src/web/frame/day-rules";

const volume = {
  d: [
    { n: 1, tasks: [{ k: "gram", go: ["gram", "A2", "a2-perfekt"], p: ["A2", "gram", "a2-perfekt"] }] },
    { n: 6, tasks: [{ k: "mis", go: ["gram", "A2", "a2-hin-her"], o: 1 }] },
  ],
} as unknown as PlanVolume;

it("a topic beside the course is offered on its day and locked on none", () => {
  expect([...lessonDays(volume).lessons]).toEqual([["gram/A2/a2-perfekt", 1]]);
});

it("a step opens its page of the site, its chapter of a book, or nothing outside the app", () => {
  expect(bookAddress({ l: "/en/aussprache/#ch", ok: false }, "en")).toBe("/en/aussprache/#ch");
  expect(bookAddress({ u: "https://books.dabeideutsch.com/band1/#k2", ok: true }, "ar")).toBe(
    `/api/me/books?to=${encodeURIComponent("/band1/#k2")}&lang=ar`,
  );
  expect(bookAddress({ ok: false }, "ar")).toBe("");
});
