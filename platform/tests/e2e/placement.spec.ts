import type { Page } from "@playwright/test";
import {
  collectErrors,
  expect,
  expectSoundPage,
  LANGUAGES,
  newPhone,
  PASSWORD,
  test,
  waitForBotCheck,
} from "./helpers";

for (const language of LANGUAGES) {
  test(`placement test in ${language}: direction, no script errors, accessible`, async ({ page }) => {
    const errors = collectErrors(page);
    await expectSoundPage(page, `/test/?lang=${language}`, language);
    await page.locator("#go").click();
    await expect(page.locator("#gwarn")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

/** Skips the questions of the parts up to the writing. */
async function goToWriting(page: Page) {
  const title = page.locator("#app h1");
  for (let step = 0; step < 20; step++) {
    const now = (await title.textContent()) ?? "";
    if (now.includes("Schreiben")) return;
    if (now.includes("Hören") && step % 2) await page.locator("#play").click();
    await page.locator("#nx").click();
    await expect(title).not.toHaveText(now);
  }
}

test("the whole test: audio, writing, a recording, and the result goes to the trainers", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/test/?lang=en");
  await page.locator("#goal").selectOption({ index: 3 });
  await page.locator("#go").click();
  await goToWriting(page);

  await page.locator("#wt").fill("Hallo Anna");
  await page.locator("#nx").click();
  await expect(page.locator("#wwarn")).toContainText("only 2 words");
  await page
    .locator("#wt")
    .fill("Liebe Anna, ich kann am Samstag nicht kommen, weil ich arbeite. Hast du am Sonntag Zeit?");
  await page.locator("#nx").click();

  await page.locator("#rec").click();
  await expect(page.locator("#rs")).toContainText("Recording… 2s", { timeout: 10_000 });
  await page.locator("#nx").click();
  await expect(page.locator("#rf")).toBeVisible();

  // the browser is closed before the result was sent: it is still there
  await page.reload();
  await page.locator("#outGo").click();
  const form = page.locator("#rf");
  const phone = newPhone();
  const fields = { first_name: "Lina", last_name: "Test", phone, email: `${phone}@example.com`, city: "Kairo" };
  for (const [name, value] of Object.entries({ ...fields, birth_date: "1999-02-03", password: PASSWORD }))
    await form.locator(`[name=${name}]`).fill(value);
  await waitForBotCheck(page);
  const upload = page.waitForResponse((response) => response.url().includes("/api/upload"));
  await form.getByRole("button", { name: "Send to trainer" }).click();
  expect((await upload).ok()).toBe(true);
  await expect(page.locator("#app h1")).toContainText("Sent to the certified trainer", { timeout: 20_000 });

  await page.goto("/test/?lang=en");
  await expect(page.locator("#plPend")).toBeVisible();
  await expect(page.locator("#go")).toBeDisabled();
  expect(errors).toEqual([]);
});
