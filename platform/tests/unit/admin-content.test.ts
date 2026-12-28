import { describe, expect, it } from "vitest";
import { cairoMoment } from "../../src/web/features/admin/cairo";
import { linesOf, movedUp, textIn, withText } from "../../src/web/features/admin/content";

describe("a time in Cairo", () => {
  it.each([
    ["in winter it is two hours ahead", "2027-01-15", "18:00", "2027-01-15T16:00:00.000Z"],
    ["in summer it is three hours ahead", "2027-07-15", "18:00", "2027-07-15T15:00:00.000Z"],
    ["an hour alone", "2027-07-15", "9", "2027-07-15T06:00:00.000Z"],
    ["shortly after midnight", "2027-07-15", "0:30", "2027-07-14T21:30:00.000Z"],
    ["on the evening after the clocks went forward (30 April 2027)", "2027-04-30", "18:00", "2027-04-30T15:00:00.000Z"],
    ["on the evening before", "2027-04-29", "18:00", "2027-04-29T16:00:00.000Z"],
  ])("%s", (_, day, time, moment) => expect(cairoMoment(day, time)?.toISOString()).toBe(moment));

  it.each(["", "abc", "25:00", "10:75", "10-30"])("%j is no time", (time) =>
    expect(cairoMoment("2027-07-15", time)).toBeUndefined(),
  );
  it("needs a day", () => expect(cairoMoment("", "10:00")).toBeUndefined());
});

describe("texts of the site in three languages", () => {
  it("takes a text without a language for Arabic", () => {
    expect(textIn("باقة", "ar")).toBe("باقة");
    expect(textIn("باقة", "de")).toBeUndefined();
    expect(withText("باقة", "de", "Paket")).toEqual({ ar: "باقة", de: "Paket" });
  });
  it("takes an empty text out, so that the Arabic one is shown", () =>
    expect(withText({ ar: "باقة", de: "Paket" }, "de", "")).toEqual({ ar: "باقة" }));
  it("works with lists, and with nothing", () => {
    expect(withText(["أ"], "en", ["a", "b"])).toEqual({ ar: ["أ"], en: ["a", "b"] });
    expect(withText(null, "ar", [])).toEqual({});
    expect(linesOf(" a \n\n b")).toEqual(["a", "b"]);
  });
});

it("moves an entry up, but not the first one", () => {
  expect(movedUp(["a", "b", "c"], 2)).toEqual(["a", "c", "b"]);
  expect(movedUp(["a", "b", "c"], 0)).toEqual(["a", "b", "c"]);
});
