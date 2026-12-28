import type { Page } from "@playwright/test";
import {
  callApi,
  collectErrors,
  expect,
  expectSoundPage,
  expectSoundView,
  newPhone,
  test,
  waitForBotCheck,
} from "./helpers";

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
  students: "#stT",
  shop: "#olist",
  times: "#tmH",
  queue: ".pkE, #view p",
  desk: ".dkG",
  follow: "#fwT",
  books: "[data-mbf]",
  tbook: "[data-tp], .card",
  groups: "#roomC",
  reading: "#mgNow",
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

/** The trainer's book is not in the repository: where it was not uploaded, 404 is the right answer, and the views have to live with it. */
const withoutMissingBook = (errors: string[]) =>
  errors.filter((error) => !/status of 404 .*\/api\/admin\/trainer-book$/.test(error));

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
  expect(withoutMissingBook(errors)).toEqual([]);
});

test("admin area: sign in, and out again; the page stays Arabic", async ({ page, context }) => {
  const errors = collectErrors(page);
  await context.clearCookies();
  await page.evaluate(() => localStorage.setItem("dd_lang", "en"));
  await page.goto("/admin/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("#ui")).toHaveCount(0);
  await expectSoundPage(page, "/admin/", "ar");
  await page.locator("#pw").fill("wrong");
  await page.locator("#lf [type=submit]").click();
  await expect(page.locator("#lm")).toHaveText("كلمة المرور خطأ.");
  await waitForBotCheck(page, "#lts");
  await page.locator("#pw").fill(password ?? "");
  await page.locator("#lf [type=submit]").click();
  await expect(page.locator(".kpi").first()).toBeVisible();
  await open(page, "account");
  await page.locator("#lo").click();
  await expect(page.locator("#lf")).toBeVisible();
  // the wrong password was refused with 403
  expect(errors.filter((error) => !error.includes("status of 403"))).toEqual([]);
});

test("admin area: a session that ends brings back the sign-in", async ({ page, context }) => {
  await page.goto("/admin/");
  await expect(page.locator(".kpi").first()).toBeVisible();
  await context.clearCookies();
  await open(page, "questions");
  await expect(page.locator("#lf")).toBeVisible();
});

test("admin area: a view that cannot be loaded says so, and the others go on", async ({ page }) => {
  await page.route("**/build/questions-*", (route) => route.abort());
  await page.goto("/admin/");
  await expect(page.locator(".kpi").first()).toBeVisible();
  await open(page, "questions");
  await expect(page.locator("#view")).toContainText("الصفحة دي محمّلتش");
  await open(page, "slots");
  await expect(page.locator("#times")).toBeVisible();
});

test("admin area: only the view asked for last is shown", async ({ page }) => {
  await page.route("**/api/admin/questions", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });
  await page.goto("/admin/");
  await open(page, "questions");
  const slow = page.waitForResponse("**/api/admin/questions");
  await open(page, "slots");
  await expect(page.locator("#times")).toBeVisible();
  await slow;
  await page.waitForTimeout(300);
  await expect(page.locator("#times")).toBeVisible();
});

test("admin area: a question can be answered with the keyboard", async ({ page }) => {
  await page.goto("/admin/");
  await open(page, "account");
  await open(page, "students");
  const erase = page.locator("#stT [data-del]").first();
  await erase.dispatchEvent("click");
  await expect(page.locator("#dlgI")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#dlg")).toHaveCount(0);
  await expect(page.locator("#stT")).toBeVisible();
});

test("admin area: every tab of daily reading", async ({ page }) => {
  test.slow();
  const errors = collectErrors(page);
  await page.goto("/admin/");
  await open(page, "reading");
  const signs = { mag: "#mgNow", list: "#rdT", edit: "#reX", briefs: "#rbRun", reports: "table.t", set: "#rsE" };
  for (const [tab, sign] of Object.entries(signs)) {
    await page.locator(`[data-rt=${tab}]`).click();
    await expect(page.locator(sign).first(), tab).toBeVisible();
    await expect(page.locator(`[data-rt=${tab}]`)).toHaveAttribute("aria-selected", "true");
    await expectSoundView(page);
  }
  expect(withoutMissingBook(errors)).toEqual([]);
});

test("admin area: every tab of a student, reached by its address, and Back", async ({ page }) => {
  test.slow();
  const errors = collectErrors(page);
  const { body } = await callApi(page, "/api/admin/desk");
  const [student] = body.students;
  test.skip(!student, "there is no student with a subscription");
  const tabs = ["day", "prog", "hw", "rep", "ses", "msg", "file"];
  for (const tab of tabs) {
    await page.goto(`/admin/?${tab}#st/${student.id}/${tab}`);
    await expect(page.locator("#dkV .dkB:not([hidden])").first(), tab).toBeVisible();
    await expect(page.locator(`#dkH [data-t="${tab}"]`)).toHaveAttribute("aria-selected", "true");
    await expectSoundView(page);
  }
  await page.locator("#dkH [data-t=hw]").click();
  await page.locator("#dkH [data-t=day]").click();
  await expect(page).toHaveURL(/\/day$/);
  await page.goBack();
  await expect(page.locator("#dkH [data-t=hw]")).toHaveAttribute("aria-selected", "true");
  // the whole file and the follow-up
  await page.locator("#dkH [data-t=file]").click();
  await page.locator("[data-x=f]").click();
  await expect(page.locator("#fs-books")).toBeVisible();
  await expectSoundView(page);
  await page.locator("#fwO").click();
  await expect(page.locator("#fwR")).toContainText(student.name);
  await expectSoundView(page);
  expect(withoutMissingBook(errors)).toEqual([]);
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

test("admin area: students are found, given a subscription, archived and deleted", async ({ page }) => {
  const phone = newPhone();
  const name = `Mona Probe ${phone.slice(-4)}`;
  await page.goto("/admin/");
  await open(page, "students");
  await page.locator("#newStu summary").click();
  await page.locator("#nsF [name=first_name]").fill("Mona");
  await page.locator("#nsF [name=last_name]").fill(`Probe ${phone.slice(-4)}`);
  await page.locator("#nsF [name=phone]").fill(phone);
  await page.locator("#nsF [type=submit]").click();
  await expect(page.locator("#nsPw")).toHaveText(/^\w{10}$/);

  // the number as somebody would copy it from WhatsApp
  await page.locator("#flt").fill(`+20 ${phone.slice(1, 4)} ${phone.slice(4)}`);
  const row = page.locator("#stT tr:not(.hide)", { hasText: name });
  await expect(row).toHaveCount(1);
  await expect(page.locator("#stT tr:not(.hide) b", { hasText: "Mona Probe" }).first()).toBeVisible();
  await row.locator("summary.btn").click();
  await row.locator("[data-plan]").selectOption("pro");
  await expect(row.locator("[data-until]")).toContainText("90 يوم");
  await expect(row.locator('[data-lv][value="C1"]')).toBeDisabled();
  await row.locator('[data-lv][value="A2"]').check();
  await expectSoundView(page);
  await row.locator("[data-enroll]").click();
  // the search stays, the form is closed
  await expect(row).toContainText("✅ شغال");
  await expect(row.locator("[data-enroll]")).toHaveCount(0);
  await expect(row).toContainText("الحالي: A2");
  await row.locator("[data-course]").click();
  await expect(row.locator('.crsCard[data-lv="A2"] tr[data-w]').first()).toBeVisible();
  await expectSoundView(page);

  await row.locator("summary.btn").click();
  await row.locator("[data-arc]").click();
  await page.locator("#dlgY").click();
  await expect(row).toHaveCount(0);
  await page.locator('[data-arch="1"]').click();
  await expect(page.locator("#view h2")).toContainText("أرشيف الطلاب");
  await page.locator("#flt").fill(phone);
  await expect(row).toContainText("في الأرشيف");
  await row.locator("[data-del]").click();
  await page.locator("#dlgI").fill("حذف");
  await page.locator("#dlgY").click();
  await expect(page.locator("#dlg")).toContainText("اشتراك شغال");
  await page.locator("#dlgY").click();
  await expect(row).toHaveCount(0);
});

test("admin area: shop prices are saved as they were typed", async ({ page }) => {
  await page.goto("/admin/");
  await open(page, "shop");
  const showRates = async () => {
    await page.locator('[data-stab="pay"]').click();
    await page.locator("#st_pay summary").click();
  };
  await showRates();
  const rate = page.locator('[data-fx="BHD"]');
  const before = await rate.inputValue();
  await rate.fill("");
  await rate.pressSequentially("0.377");
  await expect(rate).toHaveValue("0.377");
  await page.locator('[data-stab="prices"]').click();
  await expectSoundView(page);
  await showRates();
  await expect(rate).toHaveValue("0.377");
  await expectSoundView(page);
  const sent = page.waitForRequest((request) => request.method() === "PUT");
  await page.locator("#ssv").click();
  const { shop } = (await sent).postDataJSON();
  expect(shop.fx.rates.BHD).toBe(0.377);
  await expect(page.locator("#ssm")).toContainText("اتحفظ ✓");
  await rate.fill(before);
  await page.locator("#ssv").click();
  await expect(page.locator("#ssm")).toContainText("اتحفظ ✓");
});
