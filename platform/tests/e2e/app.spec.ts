import AxeBuilder from "@axe-core/playwright";
import type { Browser, Page } from "@playwright/test";
import { collectErrors, expect, LANGUAGES, newPhone, PASSWORD, register, test } from "./helpers";

/** Nothing wider than the screen, no accessibility violation. */
async function expectSoundView(page: Page) {
  const address = page.url();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), address).toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page })
    .include("#view")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`),
    address,
  ).toEqual([]);
}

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
  await expectSoundView(page);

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

test("student app: a page that was left while its script was loading does not hold up the next one", async ({
  page,
}) => {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  let deliver = () => {};
  const left = new Promise<void>((resolve) => {
    deliver = resolve;
  });
  await page.route("**/build/messages*.js", async (route) => {
    await left;
    await route.continue();
  });
  await page.goto("/app/?lang=en&n=1#germany");
  await expect(page.locator("#de-visa")).toBeVisible();
  const open = (view: string) =>
    page.evaluate((name) => {
      const button = document.createElement("button");
      button.dataset.go = name;
      document.body.append(button);
      button.click();
      button.remove();
    }, view);
  const late = page.waitForResponse("**/build/messages*.js");
  await open("msgs");
  await open("acct");
  await expect(page.locator("#famA")).toBeVisible();
  deliver();
  await (await late).finished();
  await page.waitForTimeout(1500);
  await expect(page.locator("#famA")).toBeVisible();
  await expect(page.locator("#chatWho")).toHaveCount(0);
});

/** What the first screen of each view shows. */
const FIRST_LOOK = {
  placement: 'a[href="/test/"]',
  msgs: "#chatWho",
  germany: "#de-visa",
  acct: "#famA",
};
const WITH_SUBSCRIPTION = {
  acct: "[data-parent]",
  watch: "[data-glv=A1]",
  hw: "#hw-now .hwr",
  exam: ".exst",
  sess: "#sessNone, #sessInfo",
  alerts: "#alL",
  home: "#tdSteps, #tdEnd",
  stats: "#planC [data-go=exam]",
  plan: ".dpT",
  mybooks: "#bkWeek, .mb",
  files: 'a[href="/shop/orders/"]',
  certs: "#offF",
  rank: "ol",
};

/** Asks from within the page: outside it, Playwright does not send the secure cookies to a local address. */
const callApi = (page: Page, path: string, data?: object) =>
  page.evaluate(
    async ([address, body]) => {
      const response = await fetch(address, body ? { method: "POST", body } : {});
      return { status: response.status, body: await response.json() };
    },
    [path, data && JSON.stringify(data)] as const,
  );

/** A new student with a subscription for A1, signed in on `page`. */
async function enrol(page: Page, browser: Browser, baseURL: string | undefined, password: string) {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  const { body: me } = await callApi(page, "/api/me");
  const admin = await browser.newPage({ baseURL });
  await admin.goto("/robots.txt");
  expect((await callApi(admin, "/api/admin/login", { password })).body).toMatchObject({ ok: true });
  const enrolment = { id: me.user.id, action: "enroll", levels: ["A1"], package: "a1", months: 1 };
  expect((await callApi(admin, "/api/admin/students", enrolment)).body).toMatchObject({ ok: true });
  await admin.close();
}

async function expectViews(page: Page, language: string, views: Record<string, string>) {
  for (const [name, sign] of Object.entries(views)) {
    await page.goto(`/app/?lang=${language}&n=${name}#${name}`);
    await expect(page.locator(`#view > div ${sign}`).first(), name).toBeAttached();
    await expectSoundView(page);
  }
}

for (const language of LANGUAGES) {
  test(`student app in ${language}: the views of a new student`, async ({ page }) => {
    await register(page, newPhone());
    await page.waitForURL(/\/app\//);
    const errors = collectErrors(page);
    await expectViews(page, language, FIRST_LOOK);
    await page.locator('#view [data-go="profile"]').click();
    await expect(page.locator("#view > div #cpf")).toBeVisible();
    await expectSoundView(page);
    expect(errors).toEqual([]);
  });

  test(`student app in ${language}: the views of a subscriber`, async ({ page, browser, baseURL }) => {
    const password = process.env.E2E_ADMIN_PASSWORD;
    test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
    await enrol(page, browser, baseURL, String(password));
    const errors = collectErrors(page);
    await expectViews(page, language, WITH_SUBSCRIPTION);
    expect(errors).toEqual([]);
  });
}

test("student app: the level exam of the preview account, and a homework that is handed in", async ({
  page,
  browser,
  baseURL,
}) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  const errors = collectErrors(page);
  await enrol(page, browser, baseURL, String(password));
  await page.goto("/app/?lang=en#hw");
  const card = page.locator("#hw-now .hwr:has(textarea)").first();
  await card.locator("summary").first().click();
  await expectSoundView(page);
  await card
    .locator("textarea")
    .fill("Liebe Frau Wagner, ich bin krank und kann morgen nicht kommen. Viele Grüße, Lina");
  await card.locator("[data-send]").click();
  await expect(page.locator("#hw-wait .hwr[open]")).toContainText("Your trainer has it");
  await expectSoundView(page);
  expect(errors).toEqual([]);

  const context = await browser.newContext({ baseURL });
  const staff = await context.newPage();
  await staff.goto("/robots.txt");
  await callApi(staff, "/api/admin/login", { password });
  expect((await callApi(staff, "/api/admin/preview", {})).body).toMatchObject({ ok: true });
  expect((await callApi(staff, "/api/me/preview-level", { level: "A1" })).body).toMatchObject({ ok: true });
  await staff.goto("/app/?lang=en#exam");
  await staff.locator("#exGo").click();
  await expect(staff.locator("#exCnt")).toContainText("0 /");
  await staff.locator("input[name=g0]").first().check();
  await expect(staff.locator("#exCnt")).toContainText("1 /");
  await expectSoundView(staff);
  await staff.locator("#exAsk").click();
  await expect(staff.locator("#exConfT")).toContainText("Writing and speaking are empty");
  await expect(staff.locator("#exSend")).toBeFocused();
  await staff.locator("#exSend").click();
  await expect(staff.locator("#view h2").nth(1)).toBeVisible();
  await context.close();
});

test("student app: account settings, a new password and the profile", async ({ page }) => {
  const phone = newPhone();
  await register(page, phone);
  await page.waitForURL(/\/app\//);
  await page.goto("/app/?lang=en#acct");
  const message = page.locator("#pm");
  await page.locator("#pfN").fill("another-secret-1");
  await page.locator("#pf button[type=submit]").click();
  await expect(message).toContainText("current password");
  await expect(page.locator("#pfC")).toBeFocused();
  await page.locator("#pfC").fill(PASSWORD);
  await page.locator("#pf button[type=submit]").click();
  await expect(message).toHaveText(/Saved/);

  await page.locator("[data-fc]").click();
  await expect(page.locator("[data-code]")).toHaveText(/\w{4,}/);

  await page.locator('#view [data-go="profile"]').click();
  await page.locator("#cpFirst").fill("لينا");
  await expect(page.locator("#cpLat")).toContainText("Arabic script");
  await page.locator("#cpFirst").fill("Mona");
  await page.locator("#cpCity").fill("Cairo");
  // the app changes its address and starts again: going on before it has would collide with that
  const restarted = page.waitForEvent("load");
  await page.locator("#cpf button[type=submit]").click();
  await restarted;
  await page.waitForURL(/#home/);
  await page.goto("/app/?lang=en&n=2#acct");
  await expect(page.locator("#view")).toContainText("Mona Test");

  // the language is saved with the account and the app starts again in it
  await page.goto("/app/#acct");
  await page.locator("#pfL").selectOption("de");
  await page.locator("#pf button[type=submit]").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await page.locator("#acctOut").click();
  await page.waitForURL((url) => url.pathname === "/");
  expect((await callApi(page, "/api/me")).status).toBe(401);
});

test("life in Germany: the ticks stay", async ({ page }) => {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  await page.goto("/app/?lang=en#germany");
  await page.locator("[data-ph=arrive]").click();
  await page.locator("#de-week1 summary").click();
  await page.locator("[data-ck=week10]").check();
  await expect(page.locator("#de-week1 summary")).toContainText("1/");
  await page.reload();
  await expect(page.locator("#de-week1 summary")).toContainText("1/");
});

test("student app: a message with a topic, a voice message, and a question that comes with the address", async ({
  page,
}) => {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  await page.goto("/app/?lang=en&ask=Chapter+1%3A+#msgs");
  const input = page.locator("#mi");
  await expect(input).toHaveValue("Chapter 1: ");
  await input.fill("The video does not start.");
  await page.locator("[data-tp=tech]").click();
  await page.locator("#mf button").click();
  await expect(page.locator("#mM")).toContainText("Your message has arrived");
  await expect(input).toHaveValue("");
  await expect(page.locator("#chat .me")).toContainText("Something does not work");

  await page.locator("#mvR").click();
  await expect(page.locator("#mvT")).toHaveText("0:02", { timeout: 10_000 });
  await page.locator("#mvR").click();
  await page.locator("#mvS").click();
  await expect(page.locator("#chat .me audio")).toBeAttached();
});
