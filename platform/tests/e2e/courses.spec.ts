import { collectErrors, expect, expectSound, test } from "./helpers";

test("pronunciation course: a finished lesson is kept", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/aussprache/#vokale");
  const lesson = page.locator("#vokale");
  const questions = lesson.locator(".xqz li");
  await expect(questions.first()).toBeVisible();
  await expect(page.locator("#pTxt")).toHaveText("0 من 12 أنهيت");

  // a wrong answer first: the sentence is played again and the question stays open
  const first = questions.first();
  await first.locator('.opt:not([data-ok="1"])').first().click();
  await expect(first.locator(".xfb")).toHaveText("لا، استمع مرة أخرى");
  for (const question of await questions.all()) await question.locator('.opt[data-ok="1"]').click();
  await expect(lesson.locator(".xres")).toContainText("أنهيت الدرس ✓");
  await page.reload();
  await expect(page.locator("#pTxt")).toHaveText("1 من 12 أنهيت");
  await expectSound(page, "body");
  expect(errors).toEqual([]);
});

test("job form: the answers arrive as labelled lines", async ({ page }) => {
  let sent: { topic?: string; message?: string; name?: string } = {};
  await page.route("**/api/question*", (route) => {
    sent = route.request().postDataJSON();
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/en/train-to-hire/");
  const form = page.locator("#tf");
  await expect(form.locator("#ts1")).toBeAttached();
  await form.locator("#tf_name").fill("Test Student");
  await form.locator("#tf_phone").fill("01000000000");
  await form.locator("#tf_level").selectOption("B1");
  await form.locator("[name=consent]").check();
  await form.locator("button.gold").click();
  await expect(form.locator(".msg")).toHaveText("Application received ✓ We will contact you on WhatsApp soon.");
  expect(sent).toMatchObject({ topic: "Train to Hire · متقدم", name: "Test Student" });
  expect(sent.message).toContain("Your German level now: B1\n");
  expect(sent.message).toMatch(/\/en\/train-to-hire\/$/);
  await expect(form.locator("#tf_name")).toHaveValue("");
});

const CERTIFICATE = {
  id: "DD-TEST-1",
  level: "B1",
  name: "Mona Test",
  score: 84,
  issued: "2026-05-01T10:00:00Z",
  type: "exam",
  detail: { points: { Grammatik: 20, Hören: 21.5, Lesen: 22, Schreiben: 20.5 } },
};

test("certificate: exam and course sheet, each on one page of paper", async ({ page, browserName }) => {
  const errors = collectErrors(page);
  await page.route("**/api/cert?*", (route) => route.fulfill({ json: { ok: true, cert: CERTIFICATE, signature: {} } }));
  await page.goto("/cert/?id=DD-TEST-1");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Zertifikat Deutsch B1");
  await expect(page).toHaveTitle("Zertifikat B1 – Mona Test");
  await expect(page.getByRole("img", { name: "https://dabeideutsch.com/verify/?id=DD-TEST-1" })).toBeVisible();
  const pagesOnPaper = async () =>
    (await page.pdf({ preferCSSPageSize: true })).toString("latin1").match(/\/Type\s*\/Page\b/g)?.length;
  if (browserName === "chromium") expect(await pagesOnPaper()).toBe(1);
  await page.getByRole("button", { name: "Kursabschluss" }).click();
  await expect(page.getByText("CERTIFICATE OF COMPLETION")).toBeVisible();
  if (browserName === "chromium") expect(await pagesOnPaper()).toBe(1);
  expect(errors).toEqual([]);
});

test("certificate: an unknown number", async ({ page }) => {
  await page.goto("/cert/?id=DD-NONE");
  await expect(page.getByRole("heading")).toHaveText("Zertifikat nicht gefunden · Certificate not found");
});
