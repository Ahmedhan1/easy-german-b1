import { collectErrors, expect, expectSoundPage, LANGUAGES, newPhone, register, test } from "./helpers";

for (const language of LANGUAGES) {
  test(`parent page in ${language}: direction, no script errors, accessible`, async ({ page }) => {
    const errors = collectErrors(page);
    await expectSoundPage(page, `/parent/?lang=${language}`, language);
    await expect(page.locator('a[href*="as=parent"]')).toHaveCount(2);
    expect(errors).toEqual([]);
  });
}

test("an unknown report link says so, and an e-mail link waits for a click", async ({ page }) => {
  await page.goto(`/parent/?lang=en#${"a".repeat(48)}`);
  await expect(page.locator("#v")).toContainText("not valid");
  await page.goto("/verify/");
  await page.goto(`/parent/?lang=en#m.1.${"a".repeat(48)}.stop`);
  await page.locator("#go").click();
  await expect(page.locator("#v")).toContainText("not valid");
});

test("a parent creates a child's account, and the child signs in with it", async ({ page, browser }) => {
  const login = `kid${Date.now()}`;
  await register(page, newPhone(), "/account/?lang=en&as=parent#register");
  await page.waitForURL(/\/parent\//);
  await page.locator("#fa [name=name]").fill("Adam");
  await page.locator("#fa [name=age]").fill("9");
  await page.locator("#fa [name=login]").fill(login);
  await page.locator("#fa [name=password]").fill("adam-123");
  await page.locator("#fa button").click();
  await expect(page.getByRole("status").first()).toContainText(login);
  await expect(page.locator(".tabs")).toContainText("Adam");

  const child = await browser.newPage();
  await child.goto("/account/?lang=en");
  await child.locator("#lLoginI").fill(login);
  await child.locator("#lPwI").fill("adam-123");
  await child.locator("#bL").click();
  await child.waitForURL(/\/app\//);
  await child.goto("/parent/?lang=en");
  await expect(child.locator("#v")).toContainText("This page is for parents");
  await child.close();
});
