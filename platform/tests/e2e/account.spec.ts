import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const LANGUAGES = ["ar", "en", "de"] as const;
const PAGES = ["/account/", "/account/#register", `/account/reset/?t=${"a".repeat(64)}`, "/verify/"];
const TITLES = { ar: "منطقة الطلاب", en: "Student area", de: "Lernbereich" };
const PASSWORD = "e2e-secret-1";

const newPhone = () => `011${String(Date.now()).slice(-4)}${String(Math.floor(Math.random() * 1e4)).padStart(4, "0")}`;

let calls: string[] = [];

/** Google and Cloudflare are not part of what is tested here. */
test.beforeEach(async ({ context }) => {
  await context.route(/accounts\.google\.com|static\.cloudflareinsights\.com/, (route) => route.abort());
  calls = [];
  const start = Date.now();
  const note = (text: string) => calls.push(`${String(Date.now() - start).padStart(6)} ms  ${text}`);
  const isApi = (url: string) => new URL(url).pathname.startsWith("/api/");
  context.on("request", (request) => isApi(request.url()) && note(`-> ${request.method()} ${request.url()}`));
  context.on("response", (response) => isApi(response.url()) && note(`<- ${response.status()} ${response.url()}`));
  context.on("page", (page) => page.on("framenavigated", (frame) => note(`   at ${frame.url()}`)));
});

/** What the browser asked and got, for a failure that only happens on another machine. */
test.afterEach(async ({ page }, { status, expectedStatus }) => {
  if (status === expectedStatus) return;
  const message = page.isClosed()
    ? ""
    : await page
        .locator("#m")
        .textContent({ timeout: 1000 })
        .catch(() => "");
  console.log([...calls.slice(-40), `message on the page: ${message}`].join("\n"));
});

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    // a visitor who is not signed in gets 401 from /api/me; blocked third parties are reported as ERR_…
    if (message.type() === "error" && !/status of 401|net::ERR_/.test(message.text())) errors.push(message.text());
  });
  return errors;
}

async function register(page: Page, phone: string, path = "/account/?lang=en#register") {
  await page.goto(path);
  await page.getByLabel("First name").fill("Lina");
  await page.getByLabel("Last name").fill("Test");
  await page.getByLabel("Mobile (WhatsApp)").fill(phone);
  await page.getByLabel("Password (min. 8 characters)").fill(PASSWORD);
  await waitForBotCheck(page);
  await page.locator("#bR").click();
}

/** Where the anti-bot check is active (staging, with Cloudflare's test keys), its answer has to arrive first. */
async function waitForBotCheck(page: Page) {
  const config = (await (await page.request.get("/api/config")).json()) as { turnstile?: string };
  if (config.turnstile?.startsWith("1x")) {
    await expect(page.locator("#ts [name=cf-turnstile-response]")).not.toHaveValue("", { timeout: 20_000 });
  }
}

/** Calls the site from inside the page, with the browser's own cookies; gives the status. */
const callApi = (page: Page, method: string, path: string) =>
  page.evaluate(async ([method, path]) => (await fetch(path, { method })).status, [method, path] as const);

async function signIn(page: Page, login: string, password: string, path = "/account/?lang=en") {
  await page.goto(path);
  await page.locator("#lLoginI").fill(login);
  await page.locator("#lPwI").fill(password);
  await page.locator("#bL").click();
}

for (const language of LANGUAGES) {
  test(`pages in ${language}: direction, no overflow, no script errors, accessible`, async ({ page }) => {
    const errors = collectErrors(page);
    for (const path of PAGES) {
      await page.goto(
        path.includes("?") ? `${path}&lang=${language}` : path.replace(/\/(?=#|$)/, `/?lang=${language}`),
      );
      await expect(page.locator("footer")).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute("dir", language === "ar" ? "rtl" : "ltr");
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      expect(
        violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`),
        path,
      ).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test("the language menu changes text and direction at once and is remembered", async ({ page }) => {
  await page.goto("/account/?lang=ar");
  await expect(page.locator("h1")).toHaveText(TITLES.ar);
  await page.getByRole("button", { name: /Language/ }).click();
  await page.getByRole("button", { name: "Deutsch", exact: true }).click();
  await expect(page.locator("h1")).toHaveText(TITLES.de);
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await page.goto("/account/");
  await expect(page.locator("h1")).toHaveText(TITLES.de);
});

test("what was typed stays when switching between the forms", async ({ page }) => {
  await page.goto("/account/?lang=en");
  await page.locator("#lLoginI").fill("someone@example.com");
  await page.locator("#tR").click();
  await expect(page.locator("#fR")).toBeVisible();
  await page.locator("#tL").click();
  await expect(page.locator("#lLoginI")).toHaveValue("someone@example.com");
});

test("text typed before the script has arrived stays, and the form is sent as soon as it can be", async ({ page }) => {
  let deliver = () => {};
  const arrived = new Promise<void>((resolve) => {
    deliver = resolve;
  });
  await page.route(/\/build\/main.*\.js/, async (route) => {
    await arrived;
    await route.continue();
  });
  await page.goto("/account/?lang=ar", { waitUntil: "commit" });
  await page.locator("#lLoginI").fill("nobody@example.com");
  await page.locator("#lPwI").fill("not-a-password");
  await page.locator("#lPwI").press("Enter");
  const sent = page.waitForRequest("**/api/auth/login*");
  deliver();
  expect((await sent).postDataJSON()).toMatchObject({ login: "nobody@example.com", password: "not-a-password" });
  await expect(page.locator("#lLoginI")).toHaveValue("nobody@example.com");
  await expect(page.locator("#m")).not.toBeEmpty();
  expect(new URL(page.url()).search).not.toContain("password");
});

test("the page written into the HTML is the one the script expects, also on a later visit and next year", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date(Date.UTC(new Date().getUTCFullYear() + 1, 0, 2)));
  const errors: string[] = [];
  // Cloudflare's anti-bot check refuses a clock that is a year ahead; that is not what is tested here
  await page.route("https://challenges.cloudflare.com/**", (route) => route.abort());
  page.on("pageerror", (error) => errors.push(`${page.url()}: ${error.message}`));
  const variants = [
    "",
    "",
    "?trial=1",
    "?as=parent",
    "?as=parent#login",
    "?verify=failed",
    "?next=/shop/",
    "#register",
  ];
  const paths = [
    ...variants.map((variant) => `/account/${variant}`),
    "/account/reset/",
    "/verify/?id=DD-1",
    "/verify/",
  ];
  for (const path of paths) {
    await page.goto("about:blank");
    await page.goto(path);
    await expect(page.locator("#root")).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("a page whose script is missing for a moment recovers by itself", async ({ page }) => {
  let refused = 0;
  await page.route(/\/build\/main.*\.js/, (route) =>
    refused++ < 2 ? route.fulfill({ status: 404, body: "" }) : route.continue(),
  );
  await page.goto("/account/?lang=de");
  await expect(page.locator("h1")).toHaveText(TITLES.de);
});

test("a student registers, signs out, and signs in again with another spelling of the number", async ({
  page,
  context,
}) => {
  const phone = newPhone();
  await register(page, phone);
  await page.waitForURL((url) => url.pathname === "/app/");
  expect((await context.cookies()).map(({ name }) => name)).toContain("__Secure-dabei-student.session_token");

  await page.goto("/account/");
  await page.waitForURL((url) => url.pathname === "/app/");

  expect(await callApi(page, "POST", "/api/auth/logout")).toBe(200);
  expect(await callApi(page, "GET", "/api/me")).toBe(401);
  expect((await context.cookies()).map(({ name }) => name).filter((name) => /dds|dabei/.test(name))).toEqual([]);

  await signIn(page, `+20 ${phone.slice(1, 4)} ${phone.slice(4)}`, "wrong-password");
  await expect(page.locator("#m")).toHaveText(/.+/);
  await page.locator("#lPwI").fill(PASSWORD);
  await page.locator("#bL").click();
  await page.waitForURL((url) => url.pathname === "/app/");
  expect(await callApi(page, "GET", "/api/me")).toBe(200);
});

test("many requests at the same moment are all answered", async ({ page }) => {
  await register(page, newPhone());
  await page.waitForURL((url) => url.pathname === "/app/");
  const statuses = await page.evaluate(() =>
    Promise.all(
      Array.from({ length: 40 }, async (_, n) => {
        const path = ["/api/me", "/api/me?pre=1&l=en", "/api/me/day", "/api/config"][n % 4] ?? "";
        return (await fetch(path, { signal: AbortSignal.timeout(20_000) })).status;
      }),
    ),
  );
  expect(statuses).toEqual(Array.from({ length: 40 }, () => 200));
});

test("a parent account opens the family area", async ({ page }) => {
  await register(page, newPhone(), "/account/?lang=en&as=parent");
  await page.waitForURL((url) => url.pathname === "/parent/");
});

test("after signing in the visitor reaches the page they came for, never another site", async ({ page, context }) => {
  const phone = newPhone();
  await register(page, phone, "/account/?lang=en&next=/shop/#register");
  await page.waitForURL((url) => url.pathname === "/shop/");
  await page.close();
  for (const next of ["//evil.example/", "https://evil.example/", "/\\evil.example", "javascript:alert(1)"]) {
    // a tab of its own: the student area in the first one reacts to the sign-out by itself
    const tab = await context.newPage();
    await tab.goto("/verify/");
    await callApi(tab, "POST", "/api/auth/logout");
    await signIn(tab, phone, PASSWORD, `/account/?lang=en&next=${encodeURIComponent(next)}`);
    await tab.waitForURL((url) => url.pathname === "/app/");
    await tab.close();
  }
});

test("a reset link disappears from the address, and an unknown one is refused", async ({ page }) => {
  await page.goto(`/account/reset/?lang=en&t=${"a".repeat(64)}`);
  await expect(page).not.toHaveURL(/aaaa/);
  await page.getByLabel("New password").fill("one-password");
  await page.getByLabel("Repeat it").fill("another-password");
  await page.getByRole("button", { name: "Save password" }).click();
  await expect(page.locator("#m")).toHaveText("The passwords don't match.");
  await page.getByLabel("Repeat it").fill("one-password");
  await page.getByRole("button", { name: "Save password" }).click();
  await expect(page.locator("#m")).toContainText("expired");
  await expect(page.getByLabel("New password")).toHaveCount(0);
});

test("an unknown certificate number is reported", async ({ page }) => {
  await page.goto("/verify/?lang=en&id=DD-B1-XXXX-XX");
  await expect(page.locator("#out")).toHaveText("No certificate with this ID.");
});

test("a recorded voice plays and can be sought", async ({ page }) => {
  const file = "/voice/f00318dec.mp3";
  await page.goto("/account/");
  const duration = await page.evaluate(
    (src) =>
      new Promise<number>((resolve, reject) => {
        const audio = new Audio(src);
        audio.onerror = () => reject(new Error("the recording did not load"));
        audio.onloadedmetadata = () => {
          audio.onseeked = () => resolve(audio.currentTime);
          audio.currentTime = audio.duration / 2;
        };
      }),
    file,
  );
  expect(duration).toBeGreaterThan(0);
});
