import AxeBuilder from "@axe-core/playwright";
import { collectErrors, expect, newPhone, register, test } from "./helpers";

test("student app: a locked section, the packages, the PDF books and a package order", async ({ page }) => {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  await expect(page.locator("#nav")).toBeVisible();
  const errors = collectErrors(page);
  const view = page.locator("#view");
  const formOfPro = view.locator("[data-pk=pro]");

  // an own address each time: the app only reads the part after "#" when it starts
  await page.goto("/app/?lang=de&n=1#gram");
  await expect(view.locator(".lockc h3")).toHaveText("Dieser Bereich öffnet sich nach der Buchung");
  await expect(view.locator("[data-trialstart]")).toBeVisible();

  await page.goto("/app/?lang=ar&n=2#shop");
  await expect(view.locator("h2")).toHaveText("الكتب والأسعار");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await view.locator("[data-cart^=k]").first().click();
  await expect(view.locator("[data-cart][aria-pressed=true]")).toHaveCount(1);
  await expect(view.locator('a[href="/shop/#cart"]')).toContainText("(1)");
  await formOfPro.locator("[data-pkbuy]").click();
  await expect(formOfPro.locator("form")).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page })
    .include("#view")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`)).toEqual([]);

  await page.goto("/app/?lang=en&plan=pro&level=A2&n=3#shop");
  await expect(formOfPro.locator("[data-pklv]")).toHaveValue("A2");
  await formOfPro.locator("[data-pkgo]").click();
  await page.waitForURL(/\/shop\/orders\/\?id=/);
  await expect(page.locator("body")).toContainText("Pro + Trainer");
  expect(errors).toEqual([]);
});

test("student app: the old view stands in when the new one cannot be loaded", async ({ page }) => {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  await page.route("**/build/app-views*", (route) => route.abort());
  await page.goto("/app/?lang=en&n=1#shop");
  await expect(page.locator("#view .pks [data-pk=pro] [data-pkbuy]")).toBeVisible();
});
