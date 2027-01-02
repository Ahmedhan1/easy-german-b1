/**
 * Takes the pictures of the home page from the platform itself, in every language, into shots/ (scripts/build-site.ts
 * copies them to /assets/views/). Needs a started local copy and its admin password; the student is made up.
 *
 *   BASE_URL=http://127.0.0.1:8819 E2E_ADMIN_PASSWORD=… bun scripts/take-shots.ts [view …]
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { env } from "node:process";
import { type Browser, chromium, type Page } from "@playwright/test";
import { LANGUAGES, type Language } from "../src/shared/languages";

const { BASE_URL = "http://127.0.0.1:8790", E2E_ADMIN_PASSWORD: password } = env;
const FOLDER = join(import.meta.dirname, "../shots");
const PASSWORD = "shots-secret-1";
const SCREEN = { width: 1000, height: 625 };
const PICTURE_WIDTH = 800;

/** Whose view it is, its address, and what has to be there before the picture is taken. */
const VIEWS: Record<string, { plan: keyof typeof PLANS; address: string; sign: string }> = {
  day: { plan: "pro", address: "/app/#home", sign: "#tdSteps" },
  reading: { plan: "pro", address: "/app/#read/A2", sign: ".tcard" },
  listening: { plan: "pro", address: "/app/#hear/A2", sign: ".pc" },
  book: { plan: "komplett", address: "/app/#book/1/text", sign: "[data-cbp=text]" },
  homework: { plan: "pro", address: "/app/#hw", sign: ".hwr" },
  live: { plan: "pro", address: "/app/#sess", sign: "#sessInfo, [data-book]" },
  games: { plan: "komplett", address: "/arcade/", sign: "#lsw" },
  exam: { plan: "pro", address: "/app/#prep/A2", sign: "#mockCard" },
  interview: { plan: "job", address: "/app/#interview", sign: "img[src*=avatar]" },
};
const PLANS = {
  pro: { package: "pro", levels: ["A2"], months: 3, sessions: 12 },
  job: { package: "pro", levels: ["B1"], months: 3, sessions: 12 },
  komplett: { package: "komplett", levels: ["A1", "A2", "B1", "B2", "C1"], months: 12, sessions: 48 },
};

interface Answer {
  ok?: boolean;
  error?: string;
  user?: { id: number };
}
const call = <T = Answer>(page: Page, path: string, data?: object): Promise<T> =>
  page.evaluate(
    async ([address, body]) => (await fetch(address, body ? { method: "POST", body } : {})).json() as Promise<T>,
    [path, data ? JSON.stringify(data) : ""] as const,
  );

async function signIn(browser: Browser): Promise<Page> {
  const admin = await browser.newPage({ baseURL: BASE_URL });
  await admin.goto("/robots.txt");
  const { ok } = await call(admin, "/api/admin/login", { password });
  if (!ok) throw new Error("admin sign-in");
  return admin;
}

/** A trainer with free hours on three days of the week. */
async function trainerWithTimes(admin: Page) {
  const email = "sara.demo@example.com";
  const known = async () =>
    (await call<{ id: number; email: string }[]>(admin, "/api/admin/trainers")).find((one) => one.email === email)?.id;
  if (!(await known())) {
    await call(admin, "/api/admin/trainers", { name: "Sara", phone: "01200000077", email, password: PASSWORD });
    const add = { dows: [0, 2, 4], hm: "18:00", minutes: 45, capacity: 1, level: "" };
    await call(admin, "/api/admin/times", { host: await known(), add });
  }
  return known();
}

async function newStudent(
  browser: Browser,
  admin: Page,
  trainer: number | undefined,
  name: keyof typeof PLANS,
): Promise<Page> {
  const context = await browser.newContext({ baseURL: BASE_URL, viewport: SCREEN, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto("/robots.txt");
  const phone = `011${String(Date.now()).slice(-8)}`;
  const form = { first_name: "Lina", last_name: "Demo", phone, email: `lina${phone}@example.com`, password: PASSWORD };
  const made = await call(page, "/api/auth/register", form);
  if (!made.ok) throw new Error(`account: ${made.error}`);
  const { user } = await call(page, "/api/me");
  const plan = { id: user?.id, action: "enroll", trainer_id: trainer, ...PLANS[name] };
  const enrolled = await call(admin, "/api/admin/students", plan);
  if (!enrolled.ok) throw new Error(`enrolment: ${enrolled.error}`);
  return page;
}

/** WebP through the browser itself: no further tool is needed. */
async function asWebp(page: Page, png: Buffer): Promise<Buffer> {
  const data = await page.evaluate(
    async ([source, width]) => {
      const picture = new Image();
      picture.src = `data:image/png;base64,${source}`;
      await picture.decode();
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = Math.round((picture.height / picture.width) * width);
      const pen = canvas.getContext("2d");
      if (pen) pen.imageSmoothingQuality = "high";
      pen?.drawImage(picture, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/webp", 0.72).split(",")[1] ?? "";
    },
    [png.toString("base64"), PICTURE_WIDTH] as const,
  );
  return Buffer.from(data, "base64");
}

async function take(page: Page, name: string, language: Language) {
  const view = VIEWS[name];
  if (!view) throw new Error(`no view ${name}`);
  const [path = "", hash = ""] = view.address.split("#");
  await page.goto(`${path}?lang=${language}&n=${name}${hash && `#${hash}`}`);
  await page.locator(view.sign).first().waitFor({ state: "attached" });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(700);
  // without the menu beside it, so that the page itself can be read in a small picture
  const box = await page
    .locator("#view")
    .boundingBox({ timeout: 1000 })
    .catch(() => null);
  if (!box) return page.screenshot();
  const width = Math.min(SCREEN.width, box.width);
  const x = Math.max(0, Math.min(SCREEN.width - width, box.x));
  return page.screenshot({ clip: { x, y: 0, width, height: (width * SCREEN.height) / SCREEN.width } });
}

const wanted = process.argv.slice(2);
const names = wanted.length ? wanted : Object.keys(VIEWS);
const browser = await chromium.launch();
const admin = await signIn(browser);
const trainer = await trainerWithTimes(admin);
const students = {
  pro: await newStudent(browser, admin, trainer, "pro"),
  job: await newStudent(browser, admin, trainer, "job"),
  komplett: await newStudent(browser, admin, trainer, "komplett"),
};
const empty = await browser.newPage();
mkdirSync(FOLDER, { recursive: true });
for (const language of LANGUAGES) {
  for (const name of names) {
    const file = await asWebp(empty, await take(students[VIEWS[name]?.plan ?? "pro"], name, language));
    writeFileSync(join(FOLDER, `${name}.${language}.webp`), file);
    console.log(`${name}.${language} ${(file.length / 1024).toFixed(0)} KB`);
  }
}
await browser.close();
