import type { Page } from "@playwright/test";
import { collectErrors, expect, expectSoundPage, LANGUAGES, newPhone, PASSWORD, register, test } from "./helpers";

const PAGES = ["/account/", "/account/#register", `/account/reset/?t=${"a".repeat(64)}`, "/verify/"];
const TITLES = { ar: "منطقة الطلاب", en: "Student area", de: "Lernbereich" };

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
      const address = path.includes("?") ? `${path}&lang=${language}` : path.replace(/\/(?=#|$)/, `/?lang=${language}`);
      await expectSoundPage(page, address, language);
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
  // it waits one second before the first new try and two before the second
  await expect(page.locator("h1")).toHaveText(TITLES.de, { timeout: 15_000 });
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

test("a missing file is not remembered: a script asked for during a release is there a moment later", async ({
  request,
}) => {
  for (const address of ["/build/not-there.js", "/nothing-here/"]) {
    const answer = await request.get(address);
    expect(answer.status()).toBe(404);
    expect(answer.headers()["cache-control"]).toBe("no-store");
    expect(await answer.text()).toContain("404");
  }
});

for (const view of ["login", "register"]) {
  test(`the button of the ${view} form stays where it is while Google and the bot check arrive`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 860 });
    const late = (ms: number) => new Promise((done) => setTimeout(done, ms));
    const real = await (await page.request.get("/api/config")).json();
    const flash = { active: true, label: { en: "Offer" }, note: { en: "today" }, ends_at: "2099-01-01T00:00:00Z" };
    await page.route("**/api/config*", async (route) => {
      await late(400);
      await route.fulfill({ json: { ...real, flash, google: "test.apps.googleusercontent.com", turnstile: "1x0" } });
    });
    const adds = (height: number) => `(box) => {
      const drawn = document.createElement("div");
      drawn.style.height = "${height}px";
      box.append(drawn);
      return "id";
    }`;
    await page.route("https://challenges.cloudflare.com/**", async (route) => {
      await late(500);
      const body = `window.turnstile = { render: ${adds(65)}, getResponse: () => "", reset() {}, remove() {} }`;
      await route.fulfill({ contentType: "text/javascript", body });
    });
    await page.route("https://accounts.google.com/**", async (route) => {
      await late(500);
      const body = `window.google = { accounts: { id: { initialize() {}, prompt() {}, renderButton: ${adds(44)} } } }`;
      await route.fulfill({ contentType: "text/javascript", body });
    });

    await page.goto(`/account/?lang=en#${view}`, { waitUntil: "commit" });
    const button = page.locator(view === "login" ? "#fL button[type=submit]" : "#bR");
    await button.waitFor();
    const places = new Set<number>();
    const look = async () => places.add(Math.round((await button.boundingBox())?.y ?? -1));
    await look();
    await expect
      .poll(async () => {
        await look();
        return page.locator("#gbox").evaluate((box) => getComputedStyle(box).visibility);
      })
      .toBe("visible");
    await late(300);
    await look();
    expect(Math.max(...places) - Math.min(...places), [...places].join(" ")).toBeLessThanOrEqual(8);
  });
}
