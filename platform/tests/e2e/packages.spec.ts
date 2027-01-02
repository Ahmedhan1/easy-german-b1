import type { BrowserContext } from "@playwright/test";
import packages from "../../src/shop/default-packages.json" with { type: "json" };
import { marketOf } from "../../src/shop/money";
import { callApi, collectErrors, expect, expectSoundView, newPhone, register, test } from "./helpers";

/** One country for every currency; in Syria the prices are in dollars, in Arabic. */
const MARKETS = ["EG", "US", "SA", "AE", "QA", "BH", "OM", "JO", "IQ", "LY", "TN", "DZ", "MA"];
/** The order of the page: what holds the most first. */
const ORDER = [
  ...["komplett", "ziel", "pro", "a1", "a2", "b1", "b2", "c1"],
  ...["kids", "kids_pro", "exam", "club", "private"],
];

const priceIn = (country: string, id: string) => {
  const found = packages.find((item) => item.id === id);
  if (!found) throw new Error(`No package ${id}`);
  return marketOf(country, undefined).planPrice(found.price_new, found.prices).toLocaleString("en-US");
};
const visitFrom = async (context: BrowserContext, country: string) => {
  await context.addInitScript(() => localStorage.setItem("dd_wl", "1"));
  await context.setExtraHTTPHeaders({ "X-Test-Market": country });
};

for (const [place, country] of MARKETS.entries()) {
  const { currency } = marketOf(country, undefined);

  test(`every package stands on the home page in ${currency}`, async ({ page, context }) => {
    await visitFrom(context, country);
    const errors = collectErrors(page);
    await page.goto("/?lang=en");
    const cards = page.locator("#packages [data-package]");
    await expect(cards).toHaveCount(ORDER.length);
    expect(await cards.evaluateAll((list) => list.map((card) => card.getAttribute("data-package")))).toEqual(ORDER);
    for (const id of ORDER) {
      const card = page.locator(`#packages [data-package=${id}]`);
      await expect(card).toContainText(`${priceIn(country, id)}${currency}`);
      await expect(card.getByRole("link", { name: /^Choose this package/ })).toHaveAttribute(
        "href",
        `/account/?plan=${id}&level=`,
      );
    }
    await page.locator("#builder").getByText("A1", { exact: true }).click();
    await expect(page.locator("#sum")).toContainText(`${priceIn(country, "a1")} ${currency}`);
    // nothing wider than the screen: the table scrolls in itself
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  // the packages take turns, so that each is ordered once: every pair of both is in tests/unit/shop.test.ts
  const ordered = ORDER[place] ?? "pro";
  test(`a student chooses ${ordered} in the app and orders it in ${currency}`, async ({ page, context }) => {
    await visitFrom(context, country);
    await register(page, newPhone());
    await page.waitForURL(/\/app\//);
    const errors = collectErrors(page);
    await page.goto("/app/?lang=en&n=1#shop");
    const cards = page.locator("#view [data-pk]");
    await expect(cards).toHaveCount(ORDER.length);
    for (const id of ORDER) {
      await expect(page.locator(`#view [data-pk=${id}] .pkp`)).toHaveText(`${priceIn(country, id)} ${currency}`);
    }
    const card = page.locator(`#view [data-pk=${ordered}]`);
    await card.locator("[data-pkbuy]").click();
    await expect(card.locator("[data-pkgo]")).toBeVisible();
    if (place < 2) await expectSoundView(page);
    await card.locator("[data-pkgo]").click();
    await page.waitForURL(/\/shop\/orders\/\?id=/);
    await expect(page.locator("body")).toContainText(priceIn(country, ordered));
    await expect(page.locator("body")).toContainText(currency);
    expect(errors).toEqual([]);
  });
}

test("the button of a package leads through the account to its order", async ({ page, context }) => {
  await visitFrom(context, "EG");
  await page.goto("/?lang=en");
  await page.locator("#packages [data-package=komplett] a[href^='/account/']").click();
  await page.waitForURL(/\/account\/\?plan=komplett/);
  await register(page, newPhone(), "/account/?plan=komplett&lang=en#register");
  await page.waitForURL(/\/app\/.*plan=komplett/);
  await expect(page.locator("#view [data-pk=komplett] [data-pkgo]")).toBeVisible();
});

test("who renews sees and pays the price less the discount", async ({ page, context, browser, baseURL }) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await visitFrom(context, "EG");
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  const { body: me } = await callApi(page, "/api/me");
  const admin = await browser.newPage({ baseURL: baseURL ?? "" });
  await admin.goto("/robots.txt");
  expect((await callApi(admin, "/api/admin/login", { password })).body).toMatchObject({ ok: true });
  const enrolment = { id: me.user.id, action: "enroll", levels: ["A1"], package: "pro", months: 1 };
  expect((await callApi(admin, "/api/admin/students", enrolment)).body).toMatchObject({ ok: true });
  await admin.close();

  await page.goto("/app/?lang=ar&n=1#shop");
  const card = page.locator("#view [data-pk=pro]");
  await expect(card.locator(".pkp")).toHaveText("5,850 ج.م");
  await expect(card.locator("[data-renewal]")).toContainText("6,499 ج.م");
  await expect(page.locator("#view [data-renewal]")).toHaveCount(1);
  await expect(page.locator("#view [data-pk=komplett] .pkp")).toHaveText("23,999 ج.م");
  await expectSoundView(page);
  await card.locator("[data-pkbuy]").click();
  await card.locator("[data-pkgo]").click();
  await page.waitForURL(/\/shop\/orders\/\?id=/);
  await expect(page.locator("body")).toContainText("5,850");
  await expect(page.locator("body")).toContainText("خصم التجديد 10%");
});
