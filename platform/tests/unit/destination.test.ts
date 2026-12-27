import { expect, it } from "vitest";
import { destinationAfterSignIn } from "../../src/web/features/account/destination";

const after = (next: string, family?: string) => destinationAfterSignIn(`?next=${encodeURIComponent(next)}`, family);

it("returns to a page of this site, also to one order", () => {
  for (const next of [
    "/shop/checkout/",
    "/shop/orders/",
    "/shop/orders/?id=DDAB23CD",
    "/shop/orders/?id=DDAB23CD&new=1",
  ]) {
    expect(after(next)).toBe(next);
  }
});

it("never leaves the site", () => {
  for (const next of ["//evil.example", "https://evil.example", "/\\evil.example", "javascript:alert(1)", "/a?b=//x"]) {
    expect(after(next)).toBe("/app/");
    expect(after(next, "parent")).toBe("/parent/");
  }
});

it("opens the chosen plan first", () => {
  expect(destinationAfterSignIn("?plan=pro&level=B1&next=/shop/")).toBe("/app/?plan=pro&level=B1#shop");
});
