import type { Browser, Page } from "@playwright/test";
import {
  callApi,
  collectErrors,
  expect,
  expectSound,
  expectSoundView,
  LANGUAGES,
  newPhone,
  PASSWORD,
  register,
  test,
} from "./helpers";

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

test("student app: it says its language before the account has arrived", async ({ page }) => {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  await page.route(/\/api\/me(\?|$)/, () => undefined); // never answered
  for (const [language, direction] of [
    ["en", "ltr"],
    ["ar", "rtl"],
    ["de", "ltr"],
  ] as const) {
    await page.goto(`/app/?lang=${language}&n=${language}`);
    const html = page.locator("html");
    expect([await html.getAttribute("lang"), await html.getAttribute("dir")]).toEqual([language, direction]);
  }
});

test("a reader of the books who is signed out gets the page to sign in, and then the books", async ({ page }) => {
  const answer = await page.request.get("/api/me/books", { maxRedirects: 0 });
  expect([answer.status(), answer.headers().location]).toEqual([302, "/account/?next=/api/me/books"]);
  await page.route("https://books.dabeideutsch.com/**", (route) => route.abort()); // that far, and no further
  const leaves = page.waitForRequest(/\/api\/me\/books$/);
  await register(page, newPhone(), "/account/?lang=en&next=/api/me/books#register");
  await leaves;
});

test("student app: a page whose script does not arrive says so, and opens at the second try", async ({ page }) => {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  await page.route("**/build/subscribe-page*", (route) => route.abort());
  await page.goto("/app/?lang=en&n=1#shop");
  const problem = page.locator("#view [data-crash]");
  await expect(problem).toContainText("Your progress is saved");
  await expect(page.locator("#nav")).toBeVisible();
  await page.unroute("**/build/subscribe-page*");
  await problem.getByRole("button", { name: "Open it again" }).click();
  await expect(page.locator("#view [data-pk=pro] [data-pkbuy]")).toBeVisible();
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
const LESSONS = {
  "learn/A1": "#cPro [data-lgo], #cPro [data-go]",
  "gram/A1": "[data-lgo*=gram]",
  "read/A1": ".tcard",
  "hear/A1": ".pc",
  "speak/A1": ".pc",
  "write/A1": ".pc",
  "words/A1": "[data-starter=A1]",
  "fun/A1": ".tcard",
  "fun/A1/nico-a1-1": "#vsNow",
  "fun/A1/pl-a1-1": "[data-plpart]",
  "prep/A1": "#mockCard",
  "prep/A1/a1-t1": ".qz",
};

/** The interactive C1 book, and the kids' course, of which everyone may try the first unit. */
const BOOK_AND_KIDS = {
  book: ".cb-l [data-lgo]",
  "book/1/text": "[data-cbp=text][aria-current]",
  "book/1/words": "[data-cbp=words][aria-current]",
  "book/1/gram": "[data-cbp=gram][aria-current]",
  "book/1/ex": "[data-cbp=ex][aria-current]",
  "book/1/speak": "#cbM",
  kids: ".kd-hero",
  "kids/k1-familie": ".kq-top",
  "kids/k1-hallo/words": "[data-kst=listen]",
  "kids/k1-hallo/story": "[data-kst=read] .qz",
  "kids/k1-hallo/play": "[data-kst=riddle]",
  "kids/k1-hallo/write": "#kdI",
  "kids/k1-hallo/talk": "#kdOk",
  "kids/k1-hallo/video": "[data-vn]",
};

/** German for work, which opens with A2. */
const WORK = {
  beruf: ".pc",
  "beruf/pflege": "table.tb",
  "beruf/pflege/b-pf-aufnahme": "#hP",
  "beruf/pflege/b-pf-bericht": "#btA",
};

/** Train to Hire: the map and the thirteen steps of a unit. */
const HIRE = {
  hire: ".hz-hero",
  "hire/b1-01": "[data-hst=start][aria-current]",
  "hire/b1-01/video": "#hzTx [data-li]",
  "hire/b1-01/words": "#hzSA",
  "hire/b1-01/dialog": "#hzP",
  "hire/b1-01/phrases": "[data-hsay]",
  "hire/b1-01/grammar": "table",
  "hire/b1-01/translate": "[data-ti]",
  "hire/b1-01/dict": "[data-dsay]",
  "hire/b1-01/shadow": "[data-self]",
  "hire/b1-01/role": "#hzSg",
  "hire/b1-01/write": "#hzWt",
  "hire/b1-01/speak": "#hzRc",
  "hire/b1-01/test": ".qz",
};

const INTERVIEW = {
  interview: "img[src*=avatar]",
  "interview/g:callcenter": "[data-ivck]",
  "interview/visum": "#ivGo[disabled]",
};

/** A new student with a subscription for one level, signed in on `page`. */
async function enrol(
  page: Page,
  browser: Browser,
  baseURL: string | undefined,
  password: string,
  level = "A1",
  plan = level,
) {
  await register(page, newPhone());
  await page.waitForURL(/\/app\//);
  const { body: me } = await callApi(page, "/api/me");
  const admin = await browser.newPage({ baseURL });
  await admin.goto("/robots.txt");
  expect((await callApi(admin, "/api/admin/login", { password })).body).toMatchObject({ ok: true });
  const enrolment = { id: me.user.id, action: "enroll", levels: [level], package: plan.toLowerCase(), months: 1 };
  expect((await callApi(admin, "/api/admin/students", enrolment)).body).toMatchObject({ ok: true });
  await admin.close();
}

/** Stands in for YouTube: a player that runs nine seconds at a time and obeys the same messages. */
/** `isRemoved`: a film that is not there any more. As in the real player, only who asks for it is told. */
async function fakePlayer(page: Page, isRemoved = false) {
  await page.route("https://i.ytimg.com/**", (route) =>
    route.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg"/>' }),
  );
  const player = `<title>Film</title><script>
    let time = 0, playing = false, heard = false;
    var at, over = false; // a test sends the film to a second, or to its end
    const removed = ${isRemoved};
    addEventListener("message", ({ data }) => {
      const { event, func, args } = JSON.parse(data);
      if (event === "listening") { heard = true; document.body.dataset.heard = ""; }
      if (func === "pauseVideo") playing = false;
      if (func === "playVideo") playing = true;
      if (func === "seekTo") time = args[0];
      if (removed && func === "addEventListener" && args[0] === "onError") parent.postMessage('{"event":"onError","info":150}', "*");
    });
    addEventListener("click", () => { playing = true; });
    setInterval(() => {
      if (at !== undefined) { time = at; at = undefined; }
      else if (playing) time += 9;
      if (over) playing = false;
      document.body.textContent = playing ? "plays" : "stands still";
      if (heard) parent.postMessage(JSON.stringify({ info: { currentTime: time, playerState: over ? 0 : playing ? 1 : 2 } }), "*");
    }, 100);
  </script><body>`;
  await page.route("https://www.youtube-nocookie.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: player }),
  );
}

async function expectViews(page: Page, language: string, views: Record<string, string>) {
  // a dozen pages in one test, each with a full accessibility check
  test.slow();
  for (const [name, sign] of Object.entries(views)) {
    await page.goto(`/app/?lang=${language}&n=${encodeURIComponent(name)}#${name}`);
    await expect(page.locator(`#view ${sign}`).first(), name).toBeAttached();
    await expectSoundView(page);
  }
}

for (const language of LANGUAGES) {
  test(`student app in ${language}: the views of a new student`, async ({ page }) => {
    await register(page, newPhone());
    await page.waitForURL(/\/app\//);
    const errors = collectErrors(page);
    const missing: string[] = [];
    page.on("response", (response) => response.status() === 404 && missing.push(response.url()));
    await expectViews(page, language, FIRST_LOOK);
    expect(missing).toEqual([]);
    await page.locator('#view [data-go="profile"]').click();
    await expect(page.locator("#view #cpf")).toBeVisible();
    await expectSoundView(page);
    await page.goto(`/arcade/?lang=${language}`);
    await expect(page.locator("#lsw")).toBeVisible();
    await expectSound(page, "header");
    expect(errors).toEqual([]);
  });

  test(`student app in ${language}: the welcome of a new account and the tour of the menu`, async ({ page }) => {
    await register(page, newPhone());
    await page.waitForURL(/\/app\//);
    const errors = collectErrors(page);
    await page.goto(`/app/?lang=${language}&welcome=1&n=1#home`);
    const welcome = page.locator("#welc");
    const note = page.locator("#wtip");
    await expect(welcome.locator("[data-wg]")).toHaveCount(6);
    await expect(welcome.locator("[data-wn]")).toBeDisabled();
    await welcome.locator("[data-wg=care]").click();
    await expectSound(page, "#welc");
    await welcome.locator("[data-wn]").click();
    await welcome.locator("[data-wl=know]").click();
    await expectSound(page, "#welc");
    await welcome.locator("[data-wn]").click();
    await expect(page.locator("button.wspot")).toHaveCount(1);
    await expectSound(page, "#wtip");
    await note.locator("[data-tn]").click();
    await note.locator("[data-tb]").click();
    await note.locator("[data-ts]").click();
    await expect(page.locator("#welc, #wtip, .wspot")).toHaveCount(0);
    await page.goto(`/app/?lang=${language}&welcome=1&n=2#acct`);
    await expect(page.locator("#famA")).toBeVisible();
    await expect(welcome).toHaveCount(0);
    await page.locator("#tourAgain").click();
    await expect(welcome.locator("[data-wg=care]")).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Escape");
    await expect(welcome).toHaveCount(0);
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

  test(`student app in ${language}: the daily reading and the saved words`, async ({ page, browser, baseURL }) => {
    const password = process.env.E2E_ADMIN_PASSWORD;
    test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
    await enrol(page, browser, baseURL, String(password));
    const errors = collectErrors(page);
    const view = page.locator("#view");
    await page.goto(`/app/?lang=${language}&n=1#mag`);
    await expect(view.locator("#mgHero")).toBeVisible();
    await expectSoundView(page);
    await view.locator("[data-rid]").first().click();
    await expect(view.locator("#rdText")).toBeVisible();
    await expect(view.locator("#rdQuiz .rdq").first()).toBeVisible();
    await expectSoundView(page);
    await view.locator("#mgSave").click();
    await expect(view.locator("#mgSave")).toBeDisabled();
    await view.locator(`[data-go="mag"], [data-lgo='["mag"]']`).first().click();
    // the list of older articles stays away on the first day of a new database
    await expect(view.locator("#mgHero")).toBeVisible();
    await page.goto(`/app/?lang=${language}&n=2#vocab`);
    await expect(view.locator("#vcList [data-vid]").first()).toBeVisible();
    await expectSoundView(page);
    // a word that is saved while reading stands below the reading lessons, with a way to repeat it
    await page.goto(`/app/?lang=${language}&n=3#read/A1`);
    await view.locator(".tcard").first().click();
    await view.locator("w").first().click();
    await page.locator("#wsV").click();
    await page.keyboard.press("Escape");
    await page.goto(`/app/?lang=${language}&n=4#read/A1`);
    const words = view.locator("details", { has: page.locator("table") }).last();
    await words.locator("summary").click();
    await expect(words.locator("tr").first()).toBeVisible();
    await expectSoundView(page);
    await view.locator(`[data-lgo='["words"]']`).last().click();
    await expect(page).toHaveURL(/#words/);
    expect(errors).toEqual([]);
  });

  test(`student app in ${language}: the lessons`, async ({ page, browser, baseURL }) => {
    const password = process.env.E2E_ADMIN_PASSWORD;
    test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
    await fakePlayer(page);
    await enrol(page, browser, baseURL, String(password));
    const errors = collectErrors(page);
    await expectViews(page, language, LESSONS);
    expect(errors).toEqual([]);
  });

  test(`student app in ${language}: the C1 book and the kids' course`, async ({ page, browser, baseURL }) => {
    const password = process.env.E2E_ADMIN_PASSWORD;
    test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
    test.slow();
    await fakePlayer(page);
    await enrol(page, browser, baseURL, String(password), "C1");
    const errors = collectErrors(page);
    await expectViews(page, language, BOOK_AND_KIDS);
    expect(errors).toEqual([]);
  });

  test(`student app in ${language}: Train to Hire`, async ({ page, browser, baseURL }) => {
    const password = process.env.E2E_ADMIN_PASSWORD;
    test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
    await fakePlayer(page);
    await page.route("https://www.youtube.com/iframe_api", (route) => route.abort());
    await enrol(page, browser, baseURL, String(password), "B1", "hire");
    const errors = collectErrors(page);
    await expectViews(page, language, HIRE);
    expect(errors.filter((error) => !error.includes("net::ERR_FAILED"))).toEqual([]);
  });
}

test("the exam training of the C1 book is solved, checked and explained", async ({ page, browser, baseURL }) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  test.slow();
  await enrol(page, browser, baseURL, String(password), "C1");
  const errors = collectErrors(page);
  for (const chapter of [5, 6, 9, 11]) {
    await page.goto(`/app/?lang=ar#book/${chapter}/ex`);
    const exam = page.locator("#cbExam");
    const questions = exam.locator("[data-e]");
    await expect(questions.first()).toBeVisible();
    await exam.locator("[data-ec]").click();
    await expect(exam.getByRole("status")).not.toBeEmpty();
    const count = await questions.count();
    for (let index = 0; index < count; index++) await questions.nth(index).locator("[data-eo]").first().click();
    await exam.locator("[data-ec]").click();
    await expect(exam.getByRole("status")).toContainText(`/ ${count}`);
    await expect(questions.last().locator("p")).toContainText(/[\u0600-\u06ff]/);
    await expectSound(page, "#cbExam");
  }
  expect(errors).toEqual([]);
});

test("interview simulator: the pages, a whole interview with its report, and leaving in the middle", async ({
  page,
  browser,
  baseURL,
}) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await enrol(page, browser, baseURL, String(password), "B1", "pro");
  const errors = collectErrors(page);
  for (const language of LANGUAGES) await expectViews(page, language, INTERVIEW);
  expect(errors).toEqual([]);

  // one question, and an assessment without the outside service
  await page.route("**/learn/lv/paid/interview.json*", async (route) => {
    const response = await route.fetch();
    const bank = await response.json();
    for (const track of bank.tracks) track.q = track.q.slice(0, 1);
    await route.fulfill({ response, json: bank });
  });
  const asked: Record<string, unknown>[] = [];
  await page.route("**/api/upload*", (route) => route.fulfill({ json: { ok: true, key: "hw/1/answer.webm" } }));
  await page.route("**/api/me/interview?*", (route) => {
    asked.push(route.request().postDataJSON());
    return route.fulfill({
      json: { ok: true, ai: { score: 82, transcript: "Ich möchte arbeiten, weil es mir gefällt.", content: 80 } },
    });
  });
  await page.goto("/app/?lang=en&n=interview#interview/visum");
  const enter = async () => {
    await page.locator("#ivDress").check();
    await page.locator("#ivCam").click();
    await page.locator("#ivGo").click();
    await expect(page.locator("#ivRoom")).toBeVisible();
  };
  await page.locator("#ivSendAudio").check();
  await enter();
  await expectSoundView(page);
  await expect(async () => {
    for (const button of ["#ivSkip", "#ivHear"])
      if (await page.locator(button).isVisible()) await page.locator(button).click({ timeout: 500 });
    // an answer of a moment counts as none
    if (/ [2-9]s /.test((await page.locator("#ivSt").allInnerTexts()).join()))
      await page.locator("#ivDone").click({ timeout: 500 });
    await expect(page.locator("#ivSum")).toBeVisible({ timeout: 300 });
  }).toPass({ intervals: [100], timeout: 45_000 });
  await expect(page.locator(".ivScore")).toHaveText("82/100");
  await expect(page.locator("#ivCoverage")).toContainText("1 / 1");
  await expect(page.locator("#ivLog")).toContainText("Ich möchte arbeiten, weil es mir gefällt.");
  await expect(page.locator("#ivRoom")).toHaveCount(0);
  await expectSoundView(page);
  expect(asked[0]).toMatchObject({ track: "visum", consent: "interview-audio-v1" });
  // on paper only the report is left
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("#ivComp")).toBeVisible();
  await expect(page.locator("#ivPrint")).toBeHidden();
  await expect(page.locator("#view h1, #view h2").first()).toBeHidden();
  await page.emulateMedia({ media: "screen" });
  await page.locator("[data-ivgo]", { hasText: "Another interview" }).click();
  await expect(page.locator("#view .card", { has: page.locator("[src*=visum]") })).toContainText("82/100");

  // "back" in the middle closes the room, and the page can be scrolled again
  await page.locator(`[data-ivgo='["interview","visum"]']`).click();
  await enter();
  await page.goBack();
  await expect(page.locator("#ivRoom")).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  // the questions may be on their way once more: their answer belongs to nobody then
  await page.unrouteAll({ behavior: "ignoreErrors" });
});

test("Train to Hire: the call, the text for the trainer, and the same text again when it comes back", async ({
  page,
  browser,
  baseURL,
}) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await enrol(page, browser, baseURL, String(password), "B1", "hire");
  await page.goto("/app/?lang=en&n=1#hire/b1-01/role");
  const next = page.locator("#hzSg");
  await next.click();
  // the student's own lines can be uncovered
  await page.locator("[data-show]").click();
  await expect(page.locator("#hzSb")).toContainText("Hier ist Yasmin Adel.");
  // on to the end; the other lines go on by themselves when they have been said
  await expect(async () => {
    if (await next.isVisible()) await next.click({ timeout: 500 });
    await expect(next).toBeHidden({ timeout: 100 });
  }).toPass({ intervals: [50], timeout: 20_000 });
  await expect(page.locator("#hzSb")).toContainText("The call is over");
  await expect(page.locator("[data-hst=role]")).toHaveClass(/ ok/);

  await page.locator("[data-hst=write]").click();
  const text = page.locator("#hzWt");
  await text.fill("Sehr geehrte Frau Krüger, vielen Dank.");
  await page.locator("#hzWs").click();
  await expect(page.locator("#hzS")).toContainText("Write at least 48 words");
  // what was written is still there after a reload
  const letter = "Sehr geehrte Frau Krüger, vielen Dank für Ihren Anruf. ".repeat(6);
  await text.fill(letter);
  await page.reload();
  await expect(text).toHaveValue(letter);
  await page.locator("#hzWs").click();
  await expect(page.locator("#hzS")).toContainText("Sent to the trainer");
  await expect(page.locator("#hzS")).toContainText("Model");
  await expect(text).toHaveCount(0);

  await page.route("**/api/me/hire", (route) =>
    route.fulfill({
      json: {
        ok: true,
        next: null,
        items: [{ unit: "b1-01", part: "w", status: "redo", feedback: "Bitte den Termin nennen." }],
      },
    }),
  );
  await page.reload();
  await expect(page.locator("#hzS")).toContainText("Bitte den Termin nennen.");
  await expect(text).toBeVisible();
});

test("German for work: the pages, a dialogue with its questions, and a text with the wanted words", async ({
  page,
  browser,
  baseURL,
}) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await enrol(page, browser, baseURL, String(password), "B1");
  const errors = collectErrors(page);
  for (const language of ["ar", "de"]) await expectViews(page, language, WORK);
  await page.goto("/app/?lang=en#beruf");
  await page.locator(".pc", { hasText: "Nursing" }).locator("[data-lgo]").click();
  await expect(page.locator(".qz")).toHaveCount(10);
  await page.locator("[data-saveall]").click();
  await expect(page.locator("#saR")).toContainText("words saved");
  await page.locator("[data-lgo*=b-pf-aufnahme]").click();
  // between two pages there is a moment without questions, and the page before has ten of its own
  await expect(page.locator(".qz")).toHaveCount(3);
  for (const question of await page.locator(".qz").all())
    await question.locator(`.o[data-k="${await question.getAttribute("data-a")}"]`).click();
  await page.locator("[data-qcheck]").click();
  await expect(page.locator(".qres")).toContainText("✓");
  await page.goBack();
  await expect(page.locator(".card", { hasText: "Die Aufnahme auf Station" }).first()).toContainText("✓ 100%");
  await page.locator("[data-lgo*=b-pf-bericht]").click();
  const wanted = ["Uhr", "Sturz", "Hüfte", "Blutdruck", "Puls", "Ärztin", "informiert"];
  await page.locator("#btA").fill(`${wanted.join(" ")}. ${"Herr Schmidt ist gefallen. ".repeat(9)}`);
  await expect(page.locator("#btN")).toContainText("✓ informiert");
  await page.locator("#btM").click();
  await expect(page.locator("#btMod")).toBeVisible();
  await page.locator("#btTr").click();
  await expect(page.locator("#btR")).toContainText("Sent");
  await expectSoundView(page);
  expect(errors).toEqual([]);
});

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

test("a film asks about a scene only once it has been seen", async ({ page, browser, baseURL }) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await enrol(page, browser, baseURL, String(password));
  await fakePlayer(page);
  // the player of the test goes where it is told: a jump of the viewer, a slow network, the end
  const STOPS = [40, 80, 120];
  await page.route(/\/app\/vq\/[\w-]{11}\.json/, (route) =>
    route.fulfill({ json: STOPS.map((second, n) => [second, "w", [`Wort${n}`, `Falsch${n}`, `Anders${n}`]]) }),
  );
  await page.goto("/app/?lang=en#hear/A1/h-a1-cafe");
  const box = page.locator("#lvid");
  await box.scrollIntoViewIfNeeded();
  const film = page.frameLocator("#lvid iframe").locator("body");
  await expect(film).toHaveText("stands still");
  await expect(box.locator("[data-lvw]")).toContainText("3 times");
  const goTo = (second: number) => film.evaluate((_, to) => Object.assign(globalThis, { at: to }), second);
  const question = box.locator(".lv-o");
  const answer = (n: number) => question.getByText(`Wort${n}`, { exact: true }).click();

  // two scenes are jumped over: no question about them in the middle of the film
  await expect(film).toHaveAttribute("data-heard");
  await film.click();
  await goTo(85);
  await expect(question).toContainText("Wort2");
  await expect(film).toHaveText("stands still");
  // back to the part: the question comes again only after the scene, and not twice
  await box.locator("[data-lvr]").click();
  await expect(question).toHaveCount(0);
  await expect(question).toContainText("Wort2");
  await answer(2);
  await expect(film).toHaveText("plays");
  // at the end the two others, one after the other, and the film does not begin again
  await film.evaluate(() => Object.assign(globalThis, { over: true }));
  await expect(question).toContainText("Wort0");
  await answer(0);
  await expect(question).toContainText("Wort1");
  await answer(1);
  await expect(box.locator(".lv-ok")).toBeVisible();
  await expect(film).toHaveText("stands still");
});

test("a film that YouTube no longer shows says so, and asks nothing", async ({ page, browser, baseURL }) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await enrol(page, browser, baseURL, String(password));
  await fakePlayer(page, true);
  await page.goto("/app/?lang=en#hear/A1/h-a1-cafe");
  await page.locator("#lvid").scrollIntoViewIfNeeded();
  await expect(page.locator("#lvid .film-missing")).toContainText("Carry on with the lesson");
  await expect(page.locator("#lvid [data-now]")).toHaveCount(0);
  await expectSound(page, "#lvid");
});

test("the question of a film on a small phone: whole on the screen, out of full screen, answered once", async ({
  page,
  browser,
  baseURL,
}) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await enrol(page, browser, baseURL, String(password));
  await fakePlayer(page);
  const long = "Wir bedauern sehr, dass Sie wegen der Verspätung so lange auf uns warten mussten";
  await page.route(/\/app\/vq\/[\w-]{11}\.json/, (route) =>
    route.fulfill({ json: [40, 80].map((at, n) => [at, "s", [0, 1, 2].map((one) => `${long} ${n}${one}.`)]) }),
  );
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/app/?lang=ar#hear/A1/h-a1-cafe");
  const box = page.locator("#lvid");
  await box.locator("iframe").scrollIntoViewIfNeeded();
  const film = page.frameLocator("#lvid iframe").locator("body");
  await expect(film).toHaveAttribute("data-heard");
  // the viewer has made the film as large as the screen
  await film.evaluate((body) =>
    body.addEventListener("click", () => void document.documentElement.requestFullscreen(), { once: true }),
  );
  await film.click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await film.evaluate(() => Object.assign(globalThis, { at: 31 }));
  const question = box.locator(".lv-a");
  await expect(question).toBeVisible();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  for (const part of await question.locator("button").all()) {
    await expect(part).toBeInViewport({ ratio: 1 });
    // nothing lies over it, not the menu at the bottom either
    const isOnTop = (button: Element) => {
      const { x, y, width, height } = button.getBoundingClientRect();
      return button.contains(document.elementFromPoint(x + width / 2, y + height - 2));
    };
    await expect.poll(() => part.evaluate(isOnTop)).toBe(true);
  }
  // two quick taps on the answer are one answer: the second question has not been skipped
  await question.getByText(`${long} 00.`).dblclick();
  await expect(film).toHaveText("plays");
  await expect(question).toContainText(`${long} 10.`, { timeout: 15_000 });
  await expect(film).toHaveText("stands still");
  // whoever hears something else in the film can say so, once for each question
  await question.locator("[data-lvd]").click();
  await expect(question.getByRole("status").filter({ hasText: "شكرًا" })).toBeVisible();
  await expect(question.locator("[data-lvd]")).toHaveCount(0);
});

test("a film stops and asks; the words are learned with cards and by typing", async ({ page, browser, baseURL }) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await fakePlayer(page);
  await enrol(page, browser, baseURL, String(password));
  const errors = collectErrors(page);
  await page.goto("/app/?lang=en#fun/A1/nico-a1-1");
  const film = page.frameLocator("#ytF").locator("body");
  await film.click();
  const question = page.locator("#vsQ");
  await expect(question).toContainText("Question 1 of 4");
  await expect(film).toHaveText("stands still");
  await question.getByRole("button", { name: "Tschüss!" }).click();
  await expect(question).toContainText("Not this one");
  await question.getByRole("button", { name: "Hear this part again" }).click();
  await expect(film).toHaveText("plays");
  for (const answer of ["Guten Morgen!", "Wie geht es Ihnen?", "Hallo! und Hi!", "die Tasche"]) {
    await question.getByRole("button", { name: answer }).click({ timeout: 10_000 });
    await question.getByRole("button", { name: "Go on with the video" }).click();
  }
  await question.getByRole("button", { name: "Hand in your answers" }).click();
  await expect(page.locator(".qres")).toContainText("4");
  await page.locator("[data-saveall]").click();
  await expect(page.locator("[data-svw]").first()).toHaveAttribute("aria-pressed", "true");

  // the five words of the film: known, except the first one, which comes again at the end
  // a key counts from the moment the card is there
  await page.addInitScript(() => {
    if (!location.search.includes("n=cards")) return;
    const seen = new MutationObserver(() => {
      if (!document.querySelector(".fc .de1")) return;
      seen.disconnect();
      document.dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
    });
    seen.observe(document, { childList: true, subtree: true });
  });
  await page.goto("/app/?lang=en&n=cards#words/A1/cards");
  const word = page.locator(".fc .de1");
  const first = await word.textContent();
  await page.locator("#wNo").click();
  for (let card = 0; card < 4; card++) {
    await expect(word).not.toHaveText(String(first));
    await page.keyboard.press("Space");
    await expect(page.locator("#wM")).toBeVisible();
    await page.keyboard.press("ArrowRight");
  }
  await expect(word).toHaveText(String(first));
  await page.locator("#wShow").click();
  await page.locator("#wOk").click();
  await expect(page.locator("#view .fc")).toContainText("5 of 6 correct");

  await page.goto("/app/?lang=en&n=words#words/A1");
  await expect(page.locator("#view table.tb tr")).toHaveCount(5);
  await page.locator("[data-starter=A1]").click();
  await expect(page.locator("#view [role=status]")).toContainText("15 words added");
  await page.locator('[data-lgo*="type"]').click();
  await page.locator("#wIn").fill("wrong");
  await page.locator("#wIn").press("Enter");
  await expect(page.locator("#wFb")).toContainText("✗");
  await page.locator("#wIn").press("Enter");
  await expect(page.locator("#view bdi").filter({ hasText: "2 / 16" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("a mock exam: answers and time stay after a reload, a module closes on time, the result", async ({
  page,
  browser,
  baseURL,
}) => {
  const password = process.env.E2E_ADMIN_PASSWORD;
  test.skip(!password, "only an administrator can enrol a student: set E2E_ADMIN_PASSWORD");
  await enrol(page, browser, baseURL, String(password));
  const errors = collectErrors(page);
  await page.clock.install();
  await page.goto("/app/?lang=en#prep/A1");
  await page.locator("[data-mock='2']").click();
  const questions = page.locator(".qz");
  const chosen = page.locator(".qz [aria-pressed=true]");
  for (const question of await questions.all()) await question.locator("[data-mo]").first().click();
  const answers = await questions.count();
  await expectSoundView(page);
  await page.reload();
  await expect(chosen).toHaveCount(answers);
  // 15 minutes for reading, then the exam goes on by itself; the reading module can still be read
  await page.clock.fastForward("16:00");
  await expect(page.locator("[data-mplay]")).toHaveCount(2);
  await page.locator("[data-mmod=Lesen]").first().click();
  await expect(chosen).toHaveCount(answers);
  await expect(questions.locator("[data-mo]").first()).toBeDisabled();
  await expect(page.locator("#view")).toContainText("Time is up for this module");

  await page.locator("[data-mmod=Schreiben]").first().click();
  await page.locator("#mkW").fill("Hallo Lina, ich komme am Samstag.");
  await expect(page.locator("#mkWc")).toContainText("6 words");
  await expectSoundView(page);
  await page.locator("[data-mmod=Sprechen]").first().click();
  await page.locator("[data-chk=s0]").check();
  await expectSoundView(page);
  await page.locator("#mkDone").click();
  await expect(page.locator("#mkYes")).toBeFocused();
  await page.locator("#mkYes").click();
  const result = page.locator("#view .center");
  await expect(result).toContainText("audio played: 0 of 2");
  await expect(result).toContainText("no recording");
  await expect(page.locator("[data-review]").first()).toBeVisible();
  await expectSoundView(page);
  await page.locator("#mkNext").click();
  await expect(page.locator("#view h2")).toContainText("Mock exam 3");
  await expect(chosen).toHaveCount(0);
  await page.reload();
  await expect(page.locator("#view h2")).toContainText("Mock exam 3");
  await page.goto("/app/?lang=en&n=list#prep/A1");
  await expect(page.locator("[data-mock='2']")).toContainText("Best result");
  await expect(page.locator("[data-mock='3']")).toContainText("Continue the exam");
  expect(errors).toEqual([]);
});

test("the way to an Ausbildung: from the page about work to a ticked list, the tools and the final check", async ({
  page,
}) => {
  const password = process.env.E2E_ADMIN_PASSWORD ?? "";
  test.skip(!password, "needs E2E_ADMIN_PASSWORD");
  await page.goto("/robots.txt");
  await callApi(page, "/api/admin/login", { password });
  expect((await callApi(page, "/api/admin/preview", {})).body).toMatchObject({ ok: true });
  const errors = collectErrors(page);
  const view = page.locator("#view");

  await page.goto("/app/?lang=en&n=1#beruf");
  await view.locator("#wayCard button").click();
  await expect(view.locator("[data-stage]")).toHaveCount(5);
  await expect(view.locator("#wayReady [data-milestone]")).toHaveCount(3);
  await expectSoundView(page);

  await page.goto("/app/?lang=ar&n=2#beruf/weg/az-suche");
  const fraud = view.locator("[data-case=bad]").first();
  await fraud.getByRole("button", { name: "سليم" }).click();
  await expect(fraud).toContainText("ليس كذلك");
  const tick = view.locator('[data-tick="weg/az-suche/0"]');
  await tick.setChecked(true);
  await expect(view.locator("#wayFacts [data-state] a").first()).toHaveAttribute("href", /^https:/);
  await expectSoundView(page);
  await page.goto("/app/?lang=ar&n=3#beruf/weg/az-suche");
  await expect(tick).toBeChecked();
  await tick.setChecked(false);

  await page.goto("/app/?lang=de&n=4#beruf/weg/az-beruf");
  await view.locator("[data-tag=tech]").click();
  await view.locator("[data-tag=logic]").click();
  await expect(view.locator("[data-job=it]")).toBeVisible();

  await page.goto("/app/?lang=en&n=5#beruf/weg/az-weg");
  await expect(view.locator("#wayPlan [data-fit]")).toBeVisible();
  await view.locator("#wayPlan select").first().selectOption("3");
  await expect(view.locator("#wayPlan ol li")).toHaveCount(6);
  await expectSoundView(page);

  await page.goto("/app/?lang=en&n=6#beruf/weg/az-lebenslauf");
  await view.locator("#cv-name").fill("Karim Adel");
  await view.locator("[data-cv=work-time]").fill("06/2024 – heute");
  await view.locator("[data-cv=school-time]").fill("09/2019 – 07/2022");
  await expect(view.locator("#cvSheet")).toContainText("Karim Adel");
  await expect(view.locator("#cvGaps")).toContainText("07/2022 – 06/2024");
  await expectSoundView(page);

  await page.goto("/app/?lang=en&n=8#beruf/weg/az-probe-d");
  await expect(view.locator("#hP")).toBeVisible();
  await page.goto("/app/?lang=en&n=9#beruf/weg/az-probe-w");
  await expect(view.locator("#btA")).toBeVisible();
  await page.goto("/app/?lang=en&n=10#beruf/weg/az-lebenslauf-s");
  await expect(view.locator("#spMp")).toBeVisible();
  await expectSoundView(page);

  await page.goto("/app/?lang=en&n=11#prep/B1");
  await expect(view.locator("#examFormats")).toContainText("Deutsch-Test für Zuwanderer");
  await expectSoundView(page);
  expect(errors).toEqual([]);
});
