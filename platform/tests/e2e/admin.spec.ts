import type { Page } from "@playwright/test";
import { callApi, collectErrors, expect, expectSoundView, test } from "./helpers";

/** The views written anew, each with something only it shows. */
const VIEWS = {
  overview: "#capBox, .kpi",
  questions: "table.t",
  slots: "#times",
  packages: "#saveP",
  builder: "#saveB",
  settings: "#paGrid input:checked",
  placements: "#plList",
  ai: "#aOrd",
  videos: "[data-add]",
  signature: "#sgPrev",
  inbox: ".card",
  assign: "#nadd",
  files: "#ff",
  keys: "#kKeys",
  trainers: "#tadd",
  account: "#cp",
};

const password = process.env.E2E_ADMIN_PASSWORD;
test.beforeEach(async ({ page }) => {
  test.skip(!password, "the admin area: set E2E_ADMIN_PASSWORD");
  await page.goto("/robots.txt");
  expect((await callApi(page, "/api/admin/login", { password })).body).toMatchObject({ ok: true });
  await page.route("https://i.ytimg.com/**", (route) =>
    route.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg"/>' }),
  );
});

async function open(page: Page, view: string) {
  await expect(page.locator("#ui")).toBeVisible();
  // on a phone the menu is folded away
  await page.locator(`.side button[data-v="${view}"]`).dispatchEvent("click");
}

test("admin area: every view, without an error, too wide a line or an accessibility violation", async ({ page }) => {
  test.slow();
  const errors = collectErrors(page);
  await page.goto("/admin/");
  for (const [view, sign] of Object.entries(VIEWS)) {
    await open(page, view);
    await expect(page.locator("#view > div").locator(sign).first(), view).toBeAttached();
    await expectSoundView(page);
  }
  expect(errors).toEqual([]);
});

test("admin area: the old view stands in when the new one cannot be loaded", async ({ page }) => {
  await page.route("**/build/admin-views*", (route) => route.abort());
  await page.goto("/admin/");
  await expect(page.locator("#view > h2")).toHaveText("نظرة عامة");
});

test("admin area: a time for calls is a time in Cairo, also in summer", async ({ page }) => {
  await page.goto("/admin/");
  await open(page, "slots");
  // both devices are tested at the same time
  const minute = test.info().project.name === "phone" ? "10" : "20";
  const day = `${new Date().getFullYear() + 1}-07-15`;
  await page.locator("#day").fill(day);
  await page.locator("#times").fill(`6:${minute}, 25:00`);
  await page.locator("#add").click();
  await expect(page.locator("#am")).toContainText("25:00");
  await page.locator("#times").fill(`6:${minute}`);
  await page.locator("#add").click();
  await expect(page.locator("#am")).toContainText("✓");
  const slot = page
    .locator("tr", { hasText: "يوليو" })
    .filter({ hasText: `6:${minute}` })
    .filter({ hasText: "متاح" });
  await expect(slot.first()).toBeVisible();
  const { body } = await callApi(page, "/api/admin/slots");
  expect(body.slots.map(({ starts_at }: { starts_at: string }) => starts_at)).toContain(`${day}T03:${minute}:00.000Z`);
  await slot.first().getByRole("button").click();
  await expect(slot).toHaveCount(0);
});

test("admin area: settings send only what was changed", async ({ page }) => {
  const sent: Record<string, unknown>[] = [];
  await page.route("**/api/admin/settings", (route) => {
    if (route.request().method() !== "PUT") return route.continue();
    sent.push(route.request().postDataJSON());
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto("/admin/");
  await open(page, "settings");
  await page.locator('[data-cl="de"]').click();
  await page.locator("#fL").fill("Sommeraktion");
  await page.locator("#fE").fill("2027-07-15T23:59");
  await page.locator("#sc_tiktok").fill("https://example.com/");
  await page.locator("#saveS").click();
  await expect(page.locator("#sm")).toContainText("تيك توك");
  await page.locator("#saveS").click();
  await expect(page.locator("#sm")).toHaveText("تم حفظ الإعدادات ✓");
  expect(sent).toHaveLength(1);
  expect(Object.keys(sent[0] ?? {})).toEqual(["flash"]);
  expect(sent[0]?.flash).toMatchObject({ ends_at: "2027-07-15T20:59:00.000Z", label: { de: "Sommeraktion" } });
});
