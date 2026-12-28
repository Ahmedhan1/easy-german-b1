import { describe, expect, it } from "vitest";
import { cairoClock, cairoMoment, dayName, hourName, hourOf } from "../../src/web/features/admin/cairo";
import { fullRules, isOpen, TRIAL, withAccess, withDefaults } from "../../src/web/features/admin/plan-access";
import { changedSettings, type Settings } from "../../src/web/features/admin/settings";
import { checkedLinks, FAQS, STATS, TESTIMONIALS } from "../../src/web/features/admin/settings-text";
import { byDay, type Slot } from "../../src/web/features/admin/times";

const PLANS = ["a1", "b1", "pro"];

describe("the sections a package opens", () => {
  it("closes a common section for one package and leaves it open for all others", () => {
    const rule = withAccess({ trial: true, pkgs: "*" }, "pro", false, PLANS);
    expect(rule).toEqual({ trial: true, pkgs: ["a1", "b1", "hire"] });
    expect(withAccess(rule, "pro", true, PLANS).pkgs).toEqual(["a1", "b1", "hire", "pro"]);
  });
  it("keeps the trial apart from the packages", () => {
    const rule = withAccess({ trial: true, pkgs: "*" }, TRIAL, false, PLANS);
    expect(rule).toEqual({ trial: false, pkgs: "*" });
    expect([isOpen(rule, TRIAL), isOpen(rule, "a1")]).toEqual([false, true]);
  });
  it("does not touch a rule that already fits", () => {
    const rule = { trial: false, pkgs: "*" as const };
    expect(withAccess(rule, "pro", true, PLANS)).toBe(rule);
  });
  it("brings one package back to its first sections", () => {
    const rules = fullRules({ write: { pkgs: ["a1"] }, interview: { pkgs: ["a1", "pro"] } });
    const back = withDefaults(rules, "a1", PLANS);
    expect(isOpen(back.interview, "a1")).toBe(false);
    expect(back.interview?.pkgs).toEqual(["pro"]);
    expect(back.write?.pkgs).toEqual(["a1"]);
    expect(withDefaults(rules, "pro", PLANS).write?.pkgs).toEqual(["a1", "pro"]);
  });
});

describe("lists that are edited as text", () => {
  const stats = [
    { n: "500+", t: { ar: "طالب", de: "Lernende" } },
    { n: "12", t: "كتاب" },
  ];
  it("reads what it wrote, with the other languages", () => {
    expect(STATS.write(stats, "ar")).toBe("500+ | طالب\n12 | كتاب");
    expect(STATS.read("500+ | طالب\n12 | كتاب", stats, "ar")).toEqual([stats[0], { n: "12", t: { ar: "كتاب" } }]);
    expect(STATS.read("600 | Schüler", stats, "de")).toEqual([{ n: "600", t: { ar: "طالب", de: "Schüler" } }]);
  });
  it("reads questions with their answers, in Arabic or Latin letters", () => {
    const text = "س: كام؟\nج: 999\nQ: Wie lange?\nA: 60 Tage\nج: 90";
    expect(FAQS.read(text, [], "ar")).toEqual([
      { q: { ar: "كام؟" }, a: { ar: "999" } },
      { q: { ar: "Wie lange?" }, a: { ar: "90" } },
    ]);
    expect(FAQS.read("ج: من غير سؤال", [], "ar")).toEqual([]);
  });
  it("leaves out opinions without a text", () =>
    expect(TESTIMONIALS.read("Mona | B1 |\nAli | A2 | Super", [], "de")).toEqual([
      { name: "Ali", meta: { de: "A2" }, text: { de: "Super" } },
    ]));
});

describe("addresses", () => {
  it("leaves out what does not belong to the medium, and says so", () => {
    const { links, wrong } = checkedLinks({
      facebook: " https://www.facebook.com/dabeideutsch ",
      instagram: "https://evil.example.com/x",
      tiktok: "javascript:alert(1)",
    });
    expect(links).toMatchObject({ facebook: "https://www.facebook.com/dabeideutsch", instagram: "", tiktok: "" });
    expect(links.books).toBe("https://books.dabeideutsch.com/");
    expect(wrong).toEqual(["إنستجرام", "تيك توك"]);
  });
});

it("sends only what was changed", () => {
  const saved: Settings = { phones: {}, hero: { title: "أهلا" }, jobs: {}, travel: {}, trial: { hours: 24 } };
  expect(changedSettings(saved, { ...saved, hero: { title: "أهلا" } })).toEqual({});
  expect(changedSettings(saved, { ...saved, trial: { hours: 48 } })).toEqual({ trial: { hours: 48 } });
});

it("shows the end of an offer as it was entered, in summer and in winter", () => {
  for (const [day, time] of [
    ["2027-07-15", "23:59"],
    ["2027-01-15", "00:00"],
  ] as const)
    expect(cairoClock(cairoMoment(day, time)?.toISOString())).toBe(`${day}T${time}`);
  expect(cairoClock("")).toBe("");
});

describe("days and hours in Cairo", () => {
  it("puts a session late in the evening on the day of Cairo, also in summer", () => {
    const slot = (id: number, starts_at: string) => ({ id, starts_at }) as Slot;
    const days = byDay([
      slot(1, "2027-01-31T21:30:00Z"),
      slot(2, "2027-01-31T22:30:00Z"),
      slot(3, "2027-07-01T20:59:00Z"),
      slot(4, "2027-07-01T21:00:00Z"),
    ]);
    expect(days.map(([day, slots]) => [day, slots.map(({ id }) => id)])).toEqual([
      ["2027-01-31", [1]],
      ["2027-02-01", [2]],
      ["2027-07-01", [3]],
      ["2027-07-02", [4]],
    ]);
  });
  it("names a day and an hour without moving them", () => {
    expect(dayName("2027-01-31")).toContain("31 يناير");
    expect(hourName("19:00")).toMatch(/^7:00/);
    expect(hourOf("2027-07-01T16:00:00Z")).toMatch(/^7:00/);
  });
});
