import type { Browser, Page } from "@playwright/test";
import {
  callApi,
  collectErrors,
  expect,
  expectSoundPage,
  LANGUAGES,
  newPhone,
  PASSWORD,
  register,
  test,
} from "./helpers";

const WORDS = {
  ar: {
    show: "إظهار",
    phone: /كود الدولة/,
    known: /عليه حساب/,
    team: "أرسل لي الرابط على واتساب",
    enter: "ادخل حسابي الآن",
  },
  en: {
    show: "Show",
    phone: /country code/,
    known: /already has an account/,
    team: /on WhatsApp/,
    enter: "Open my account now",
  },
  de: {
    show: "Anzeigen",
    phone: /Ländervorwahl/,
    known: /schon ein Konto/,
    team: /per WhatsApp/,
    enter: "Mein Konto jetzt öffnen",
  },
};

async function newAccount(browser: Browser, baseURL: string | undefined, phone: string) {
  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();
  await register(page, phone);
  await page.waitForURL(/\/app\//);
  await context.close();
}
async function asAdmin(page: Page) {
  await page.goto("/robots.txt");
  const password = process.env.E2E_ADMIN_PASSWORD;
  expect((await callApi(page, "/api/admin/login", { password })).body).toMatchObject({ ok: true });
}

for (const language of LANGUAGES) {
  const words = WORDS[language];

  test(`a new account in ${language}: every mistake is named at its field, and nothing typed is lost`, async ({
    page,
  }) => {
    await page.goto(`/account/?lang=${language}#register`);
    await page.locator("#bR").click();
    await expect(page.locator("#rFirstI")).toBeFocused();
    await expect(page.locator("#fR [role=alert]")).toHaveCount(4);
    await expect(page.locator("#rPhoneI-error")).toHaveText(words.phone);
    await page.locator("#rFirstI").fill("Lina");
    await expect(page.locator("#rFirstI-error")).toHaveCount(0);
    await page.locator("#rPhoneI").fill("0101");
    await page.locator("#rPwI").fill("secret-not-kept");
    await page.reload();
    await expect(page.locator("#rFirstI")).toHaveValue("Lina");
    await expect(page.locator("#rPhoneI")).toHaveValue("0101");
    await expect(page.locator("#rPwI")).toHaveValue("");
    expect(await page.evaluate(() => JSON.stringify(sessionStorage))).not.toContain("secret-not-kept");
  });

  test(`a link of the team in ${language}: opened with one tap, sound and only once`, async ({
    page,
    browser,
    baseURL,
  }) => {
    test.skip(!process.env.E2E_ADMIN_PASSWORD, "needs the password of the local administrator");
    const errors = collectErrors(page);
    const phone = newPhone();
    await newAccount(browser, baseURL, phone);

    await page.goto(`/account/?lang=${language}`);
    await page.locator("#lLoginI").fill(phone);
    await page.locator("#fgLink").click();
    await expect(page.locator("#fgLI")).toHaveValue(phone);
    await page.locator("#fgB").click();
    await expect(page.locator("#m")).not.toBeEmpty();
    const team = page.locator("#fgTeam").getByRole("link", { name: words.team });
    await expect(team).toHaveAttribute("href", new RegExp(`^https://wa\\.me/\\d+\\?text=.*${phone}`));

    const office = await browser.newContext({ baseURL });
    const desk = await office.newPage();
    await asAdmin(desk);
    const { asks } = (await callApi(desk, "/api/admin/sign-in-links")).body;
    const ask = asks.find((one: { phone: string }) => one.phone === phone);
    const { url } = (await callApi(desk, "/api/admin/sign-in-links", { user: ask.id })).body;
    await office.close();

    const link = new URL(url);
    const address = `${link.pathname}?lang=${language}${link.hash}`;
    await expectSoundPage(page, address, language);
    await expect(page).not.toHaveURL(/[0-9a-f]{64}/);
    await page.getByRole("button", { name: words.enter }).click();
    await page.waitForURL(/\/app\//);

    const stranger = await browser.newContext({ baseURL });
    const late = await stranger.newPage();
    await late.goto(address);
    await late.locator("#enter").click();
    await expect(late.locator("#m")).not.toBeEmpty();
    await expect(late.locator("#enter")).toHaveCount(0);
    expect((await callApi(late, "/api/me")).status).toBe(401);
    await stranger.close();
    expect(errors).toEqual([]);
  });
}

test("a number that has an account leads to the sign-in form, which takes it along", async ({
  page,
  browser,
  baseURL,
}) => {
  const phone = newPhone();
  await newAccount(browser, baseURL, phone);
  await register(page, `+2${phone}`);
  await expect(page.locator("#rPhoneI-error")).toHaveText(WORDS.en.known);
  await page.locator("#rKnown").click();
  await expect(page.locator("#lLoginI")).toHaveValue(`+2${phone}`);
  await page.locator("#lPwI").fill(PASSWORD);
  await page.locator("#bL").click();
  await page.waitForURL(/\/app\//);
});

test("the password can be looked at, and the fields are right for password managers", async ({ page }) => {
  await page.goto("/account/?lang=en");
  const password = page.locator("#lPwI");
  await password.fill("one");
  await expect(password).toHaveAttribute("type", "password");
  await page.locator("#fL").getByRole("button", { name: "Show password" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await expect(password).toHaveValue("one");
  await page.locator("#fL").getByRole("button", { name: "Hide password" }).click();
  await expect(password).toHaveAttribute("type", "password");
  await password.fill("سارة");
  await password.press("Shift");
  await expect(page.locator("#lPwI-hint")).toContainText("Arabic");

  const attributes = (id: string, ...names: string[]) =>
    page.locator(id).evaluate((input, names) => names.map((name) => input.getAttribute(name)), names);
  expect(await attributes("#lLoginI", "name", "autocomplete", "autocapitalize")).toEqual(["login", "username", "none"]);
  expect(await attributes("#lPwI", "name", "autocomplete")).toEqual(["password", "current-password"]);
  expect(await attributes("#rPwI", "autocomplete")).toEqual(["new-password"]);
  expect(await attributes("#rPhoneI", "autocomplete", "type")).toEqual(["tel", "tel"]);
});

test("the team sees who cannot get in, and sends the link to the number of the account", async ({
  page,
  browser,
  baseURL,
}) => {
  test.skip(!process.env.E2E_ADMIN_PASSWORD, "needs the password of the local administrator");
  const phone = newPhone();
  await newAccount(browser, baseURL, phone);
  await asAdmin(page);
  await callApi(page, "/api/auth/forgot", { login: phone });
  // the request is noted after the answer
  const waiting = async () => JSON.stringify((await callApi(page, "/api/admin/sign-in-links")).body);
  await expect.poll(waiting).toContain(phone);
  await page.goto("/admin/");
  await expect(page.locator(".kpi").first()).toBeVisible();
  // on a phone the menu is folded away
  await page.locator('.side button[data-v="students"]').dispatchEvent("click");
  const row = page.locator("#asks li", { hasText: phone });
  await row.locator("[data-link]").click();
  const send = row.getByRole("link");
  await expect(send).toHaveAttribute("href", new RegExp(`^https://wa\\.me/2${phone}\\?text=.*reset`));
  await row.getByRole("button", { name: /خلاص/ }).click();
  await expect(row).toHaveCount(0);
});
