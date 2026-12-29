import { collectErrors, expect, expectSound, test } from "./helpers";

const ARTICLE = "/grammar/a1-akkusativ/";

test("an article can be read without scripts, with header, footer and phone numbers", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto(ARTICLE);
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toContainText("Akkusativ");
  await expect(page.getByRole("contentinfo")).toContainText("01011876425");
  await context.close();
});

test("an article works and is accessible", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto(ARTICLE);
  await page.waitForLoadState("networkidle");
  await expectSound(page, "body");
  const recording = page.waitForRequest(/\/voice\/\w+\.mp3/);
  await page.locator(".say").first().click();
  await recording;
  expect(errors).toEqual([]);
});

test("whoever chose another language reads the article in it", async ({ page }) => {
  await page.goto(`${ARTICLE}?lang=en`);
  await expect(page).toHaveURL(/\/en\/grammar\/a1-akkusativ\/\?lang=en/);
  await page.goto(ARTICLE);
  await expect(page).toHaveURL(/\/en\/grammar\/a1-akkusativ\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("an article is read without React; the first press on the menu loads it and opens the menu", async ({ page }) => {
  const errors = collectErrors(page);
  const scripts: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "script") scripts.push(request.url());
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(ARTICLE);
  await page.waitForLoadState("networkidle");
  expect(scripts.filter((address) => /\/react-/.test(address))).toEqual([]);
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#mainnav")).toBeVisible();
  await page.getByRole("button", { name: /Language/ }).click();
  await page.locator('[data-l="en"]').click();
  await expect(page).toHaveURL(/\/en\/grammar\/a1-akkusativ\/$/);
  expect(errors).toEqual([]);
});

test("the offer above an article counts down, and the footer takes over the settings", async ({ page }) => {
  const offer = {
    active: true,
    label: "Angebot",
    note: "bald vorbei",
    ends_at: new Date(Date.now() + 9e7).toISOString(),
  };
  const phones = { sales: [{ number: "01000000001", whatsapp: true }] };
  await page.route(/\/api\/config/, (route) => route.fulfill({ json: { flash: offer, phones, wa_ask: "Hallo" } }));
  await page.goto(ARTICLE);
  const bar = page.locator("#flash");
  await expect(bar).toContainText("Angebot – bald vorbei");
  // the bar takes the place kept free for it, and nothing moves
  const heights = await page.evaluate(() => {
    const bottomOf = (selector: string) => document.querySelector(selector)?.getBoundingClientRect().bottom;
    const header = document.querySelector("header");
    return [bottomOf("#flash"), header?.getBoundingClientRect().top, document.querySelectorAll("#top > div").length];
  });
  expect(heights[1]).toBe(heights[0]);
  expect(heights[2]).toBe(1);
  const seconds = bar.locator("[data-offer-part]").last();
  const first = await seconds.textContent();
  await expect(seconds).not.toHaveText(first ?? "");
  await expect(page.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/201000000001/);
  await page.locator("#bottom footer").scrollIntoViewIfNeeded();
  await expect(page.getByRole("contentinfo")).toContainText("01000000001");
});
