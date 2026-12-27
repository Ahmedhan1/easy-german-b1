import type { Page } from "@playwright/test";
import { collectErrors, expect, expectSoundPage, LANGUAGES, newPhone, register, test } from "./helpers";

const PICTURE = { name: "receipt.png", mimeType: "image/png", buffer: Buffer.alloc(5000, 1) };

const addBook = (page: Page, band: number) => page.locator(`[data-addb="${band}"]`).click();

/** A new customer with book A1.1 in the cart, at the checkout. */
async function toCheckout(page: Page) {
  await page.goto("/shop/?lang=en");
  await addBook(page, 1);
  await page.locator("#cartBtn").click();
  await page.locator("#drawer [data-go]").click();
  await expect(page.locator("#place")).toBeDisabled();
  const signIn = await page.locator('a[href*="/account/"][href*="checkout"]').first().getAttribute("href");
  await register(page, newPhone(), `${signIn}#register`);
  await page.waitForURL(/\/shop\/checkout\//);
}

for (const language of LANGUAGES) {
  test(`shop pages in ${language}: direction, no overflow, no script errors, accessible`, async ({ page }) => {
    const errors = collectErrors(page);
    for (const path of ["/shop/", "/shop/checkout/", "/shop/orders/"]) {
      await expectSoundPage(page, `${path}?lang=${language}`, language);
    }
    expect(errors).toEqual([]);
  });
}

test("the cart keeps its books, and a bundle takes the place of its books", async ({ page }) => {
  await page.goto("/shop/?lang=en");
  await addBook(page, 1);
  await addBook(page, 12);
  await page.reload();
  await page.locator("#cartBtn").click();
  await expect(page.locator("#drawer .ci")).toHaveCount(2);
  await page.keyboard.press("Escape");
  await expect(page.locator("#drawer")).toBeHidden();
  await page.locator('#bun [data-addk="A1"]').click();
  await expect(page.locator("#drawer .ci")).toHaveCount(2);
  await page.locator("#drawer .ci", { hasText: "A1" }).getByRole("button").click();
  await expect(page.locator("#drawer .ci")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(page.locator('[data-addb="1"]')).toBeVisible();
});

test("from the shelf to an order, its payment details and its cancellation", async ({ page }) => {
  await toCheckout(page);
  await expect(page.locator("#place")).toBeEnabled();
  const total = (await page.locator("#place").textContent())?.match(/[\d.]+/)?.[0];
  await page.locator("#place").click();
  await page.waitForURL(/\/shop\/orders\/\?id=DD[A-Z2-9]{6}/);
  const id = new URL(page.url()).searchParams.get("id") ?? "";
  await expect(page.locator("main, body").first()).toContainText(id);
  await expect(page.locator("body")).toContainText(String(total));

  // inside Egypt the receipt is uploaded on this page; abroad the team sends the transfer details
  if (await page.locator("#rf").count()) {
    await page.locator("#rf input[type=file]").setInputFiles(PICTURE);
    await page.locator("#rf button").click();
    await expect(page.locator(`[data-cancel="${id}"]`)).toHaveCount(0);
    return;
  }
  page.on("dialog", (dialog) => void dialog.accept());
  await page.locator(`[data-cancel="${id}"]`).click();
  await expect(page.locator(`[data-cancel="${id}"]`)).toHaveCount(0);
  const orders = await page.evaluate(async () => (await fetch("/api/shop/orders?lang=en")).json());
  expect(orders.orders).toMatchObject([{ id, status: "cancelled" }]);
});

test("someone else's order stays hidden", async ({ page, browser }) => {
  await toCheckout(page);
  await page.locator("#place").click();
  await page.waitForURL(/id=DD/);
  const stranger = await browser.newPage();
  await register(stranger, newPhone());
  await stranger.waitForURL(/\/app\//);
  const seen = await stranger.evaluate(async () => (await fetch("/api/shop/orders?lang=en")).json());
  expect(seen.orders).toEqual([]);
  await stranger.close();
});
