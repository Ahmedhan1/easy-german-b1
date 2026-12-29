import AxeBuilder from "@axe-core/playwright";
import { test as base, expect, type Page } from "@playwright/test";
import { LANGUAGES, type Language } from "../../src/shared/languages";

export { expect, LANGUAGES };

export const test = base.extend<{ record: undefined }>({
  record: [
    async ({ context, page }, use, info) => {
      // Google and Cloudflare are not part of what is tested here
      await context.route(/accounts\.google\.com|static\.cloudflareinsights\.com/, (route) => route.abort());
      const calls: string[] = [];
      const start = Date.now();
      const note = (text: string) => calls.push(`${String(Date.now() - start).padStart(6)} ms  ${text}`);
      const isApi = (url: string) => new URL(url).pathname.startsWith("/api/");
      context.on("request", (request) => isApi(request.url()) && note(`-> ${request.method()} ${request.url()}`));
      context.on("response", (response) => isApi(response.url()) && note(`<- ${response.status()} ${response.url()}`));
      page.on("framenavigated", (frame) => note(`   at ${frame.url()}`));
      await use(undefined);
      // what the browser asked and got, for a failure that only happens on another machine
      if (info.status !== info.expectedStatus) console.log(calls.slice(-40).join("\n"));
    },
    { auto: true },
  ],
});
export const PASSWORD = "e2e-secret-1";

export const newPhone = () =>
  `011${String(Date.now()).slice(-4)}${String(Math.floor(Math.random() * 1e4)).padStart(4, "0")}`;

export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    const { url } = message.location();
    // all tests together count more visits than one address may have on staging: the counter then refuses, and only it
    if (/status of 429/.test(message.text()) && new URL(url).pathname === "/api/activity") return;
    // a visitor who is not signed in gets 401 from /api/me; blocked third parties are reported as ERR_…
    if (message.type() === "error" && !/status of 401|net::ERR_/.test(message.text()))
      errors.push(`${message.text()} ${url}`);
  });
  return errors;
}

export async function register(page: Page, phone: string, path = "/account/?lang=en#register") {
  await page.goto(path);
  await page.getByLabel("First name").fill("Lina");
  await page.getByLabel("Last name").fill("Test");
  await page.getByLabel("Mobile (WhatsApp)").fill(phone);
  await page.getByLabel("Password (min. 8 characters)").fill(PASSWORD);
  await waitForBotCheck(page);
  await page.locator("#bR").click();
}

/** Where the anti-bot check is active (staging, with Cloudflare's test keys), its answer has to arrive first. */
export async function waitForBotCheck(page: Page, box = "#ts") {
  const config = (await (await page.request.get("/api/config")).json()) as { turnstile?: string };
  if (config.turnstile?.startsWith("1x")) {
    await expect(page.locator(`${box} [name=cf-turnstile-response]`)).not.toHaveValue("", { timeout: 20_000 });
  }
}

/** Right language and direction, nothing wider than the screen, no accessibility violation. */
export async function expectSoundPage(page: Page, address: string, language: Language) {
  await page.goto(address);
  await expect(page.locator("h1").first()).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("dir", language === "ar" ? "rtl" : "ltr");
  await expect(page.locator("html")).toHaveAttribute("lang", language);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), address).toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(
    violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`),
    address,
  ).toEqual([]);
}

/** Nothing wider than the screen, no accessibility violation. */
export const expectSoundView = (page: Page) => expectSound(page, "#view");
export async function expectSound(page: Page, part: string) {
  const address = page.url();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), address).toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page })
    .include(part)
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`),
    address,
  ).toEqual([]);
}

/** Asks from within the page: outside it, Playwright does not send the secure cookies to a local address. */
export const callApi = (page: Page, path: string, data?: object) =>
  page.evaluate(
    async ([address, body]) => {
      const response = await fetch(address, body ? { method: "POST", body } : {});
      const text = await response.text();
      if (!/^[[{]/.test(text)) throw new Error(`${address}: ${response.status} ${text.slice(0, 500)}`);
      return { status: response.status, body: JSON.parse(text) };
    },
    [path, data && JSON.stringify(data)] as const,
  );
