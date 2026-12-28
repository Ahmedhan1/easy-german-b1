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
