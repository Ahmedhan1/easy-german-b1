import { describe, expect, test } from "vitest";
import { isRenewal, renewalPrice } from "../../src/shared/renewal";

const NOW = Date.parse("2027-03-01T12:00:00Z");
const ends = (days: number) => new Date(NOW + days * 86_400_000).toISOString();
const renews = (had: string, end: string | null, wanted: string) => isRenewal({ package: had, end }, wanted, NOW);

describe("who renews", () => {
  test("the same package, while it runs and 30 days after", () => {
    expect(renews("pro", ends(40), "pro")).toBe(true);
    expect(renews("pro", ends(-29), "pro")).toBe(true);
    expect(renews("pro", ends(-31), "pro")).toBe(false);
    expect(renews("komplett", null, "komplett")).toBe(true);
  });

  test("the next level without a trainer", () => {
    expect(renews("a1", ends(3), "a2")).toBe(true);
    expect(renews("a1", ends(-31), "a2")).toBe(false);
  });

  test("a small package is no way to a discount on a large one", () => {
    expect(renews("a1", ends(3), "komplett")).toBe(false);
    expect(renews("club", ends(3), "pro")).toBe(false);
    expect(renews("pro", ends(3), "a2")).toBe(false);
  });

  test("nobody without a subscription", () => {
    expect(isRenewal(null, "a1", NOW)).toBe(false);
    expect(isRenewal({ package: null, end: null }, "a1", NOW)).toBe(false);
  });
});

test("whole units, rounded up", () => {
  expect([renewalPrice(6499, 10), renewalPrice(23_999, 10), renewalPrice(26, 10), renewalPrice(100, 10)]).toEqual([
    5850, 21_600, 24, 90,
  ]);
  expect(renewalPrice(1499, 0)).toBe(1499);
});
