import { collectErrors, expect, expectSoundPage, LANGUAGES, test, waitForBotCheck } from "./helpers";

test.beforeEach(({ context }) => context.addInitScript(() => localStorage.setItem("dd_wl", "1")));

for (const language of LANGUAGES) {
  test(`home, contact and the page for a wrong address are sound in ${language}`, async ({ page }) => {
    for (const address of ["/", "/contact", "/no-such-page/"]) {
      await expectSoundPage(page, `${address}?lang=${language}`, language);
    }
  });
}

test("a visitor finds a package and puts one together", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/?lang=en");
  await page.locator("#choosePlan summary").click();
  await page.locator("#goalMode").selectOption({ label: "One level with a trainer" });
  await expect(page.locator("#goalStatus")).toContainText("matching plans");
  await expect(page.locator("#pkGrid .pk").first()).toBeVisible();

  await page.getByRole("button", { name: "Build your own" }).click();
  await page.locator("#builder").getByText("A1", { exact: true }).click();
  await page.locator("#builder").getByText("A2", { exact: true }).click();
  const order = await page.locator("#sum a").getAttribute("href");
  expect(decodeURIComponent(order ?? "")).toContain("A1 + A2");
  expect(errors).toEqual([]);
});

test("a question reaches the team", async ({ page }) => {
  await page.goto("/contact?lang=en");
  await waitForBotCheck(page, "#ts1");
  await page.locator("#qf_name").fill("E2E Visitor");
  await page.locator("#qf_phone").fill("01012345678");
  await page.locator("#qf_msg").fill("Which package fits A2?");
  await page.locator("#qf button[type=submit]").click();
  // where the bot check cannot be loaded, it reports that in a status line of its own
  await expect(page.locator("#qf #m[role=status]")).toContainText("Got it");
});

test("a wrong address answers 404 and keeps the address", async ({ page }) => {
  const response = await page.goto("/no-such-page/deeper");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page).toHaveURL(/no-such-page\/deeper$/);
});

test("the language of a link is kept before the script of the page has arrived", async ({ page }) => {
  await page.route("**/build/main-*.js", (route) => route.abort());
  await page.goto("/?lang=en");
  expect(await page.evaluate(() => localStorage.getItem("dd_lang"))).toBe("en");
});
