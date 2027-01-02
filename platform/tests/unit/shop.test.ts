import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import legacy from "../../../10_platform/public/_worker.js";
import { signLegacyValue } from "../../src/auth/legacy-cookies";
import edge from "../../src/edge/index";
import { startLocalEnvironment } from "./local-worker";

/** Prices follow the country of a request; on this address the header X-Test-Market stands in for it. */
const LOCAL = "http://localhost";
const COUNTRIES = ["EG", "SA", "AE", "QA", "KW", "BH", "OM", "JO", "IQ", "LY", "MA", "SY", "US", "DE"];
/** They pay other prices than on the old site (prices.test.ts). */
const MIDDLE_PRICE = ["JO", "IQ", "LY", "MA"];
const SARA = 1;
const PARENT = 2;
const CHILD = 3;
const OTHER = 4;
const ACCOUNT = "1234567890123";
const BANK = { bank: "Test Bank", beneficiary: "Test Person", swift: "TESTEGCX", account: ACCOUNT };

let local: Awaited<ReturnType<typeof startLocalEnvironment>>;
const sql = (query: string, ...values: unknown[]) => local.env.DB.prepare(query).bind(...values);

/** An account number with the right check digits. */
function testIban(): string {
  const digits = `${"0".repeat(27 - 2 - ACCOUNT.length)}${ACCOUNT}`;
  let rest = 0;
  for (const digit of `${digits}141600`) rest = (rest * 10 + Number(digit)) % 97;
  return `EG${String(98 - rest).padStart(2, "0")}${digits}`;
}

interface Call {
  user?: number;
  country?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

async function send(worker: "old" | "new", path: string, { user, country = "EG", body, headers = {} }: Call) {
  const cookie = user
    ? `dds=${await signLegacyValue(local.env.SECRET, { realm: "student", identity: String(user), issuedAt: new Date() })}`
    : "";
  const raw = body instanceof Uint8Array;
  const request = new Request(LOCAL + path, {
    method: body === undefined ? "GET" : "POST",
    headers: { Cookie: cookie, "X-Test-Market": country, "Content-Type": "application/json", ...headers },
    ...(body === undefined ? {} : { body: raw ? new Uint8Array(body).buffer : JSON.stringify(body) }),
  });
  const target = (worker === "old" ? legacy : edge) as { fetch: (...args: unknown[]) => Promise<Response> };
  return target.fetch(request, local.env, local.ctx);
}

/** What differs between two orders by nature: number and time. */
const neutral = (value: unknown) =>
  JSON.parse(
    JSON.stringify(value)
      .replace(/DD[A-Z2-9]{6}/g, "DD______")
      .replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "<time>"),
  ) as Record<string, unknown>;

/** Sends the request to the existing Worker and to the new code, each on the same data, and compares the answers. */
async function both(path: string, call: Call = {}) {
  await sql("DELETE FROM hits").run();
  const before = await snapshot();
  const old = await send("old", path, call);
  const oldResult = { status: old.status, body: neutral(await old.json()), data: neutral(await snapshot()) };
  await restore(before);
  const current = await send("new", path, call);
  const result = { status: current.status, body: neutral(await current.json()), data: neutral(await snapshot()) };
  expect(result, path).toEqual(oldResult);
  return result;
}

const TABLES = ["shop_orders", "family_orders", "pdf_grants"] as const;
type Rows = Record<string, unknown>[];
async function snapshot() {
  const results = await local.env.DB.batch(TABLES.map((table) => sql(`SELECT * FROM ${table} ORDER BY rowid`)));
  return Object.fromEntries(TABLES.map((table, index) => [table, results[index]?.results as Rows]));
}
async function restore(data: Record<string, Rows>) {
  const inserts = Object.entries(data).flatMap(([table, rows]) =>
    rows.map((row) => {
      const names = Object.keys(row);
      return sql(`INSERT INTO ${table} (${names}) VALUES (${names.map(() => "?")})`, ...Object.values(row));
    }),
  );
  await local.env.DB.batch([...TABLES.map((table) => sql(`DELETE FROM ${table}`)), ...inserts]);
}

const saveSetting = (key: string, value: unknown) =>
  sql("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", key, JSON.stringify(value)).run();
const lastOrder = async () =>
  (await sql("SELECT * FROM shop_orders ORDER BY created DESC, rowid DESC LIMIT 1").first()) as {
    id: string;
    status: string;
    total: number;
    user_id: number;
    items: string;
  };

beforeAll(async () => {
  local = await startLocalEnvironment();
  Object.assign(local.env, { AI_MOCK: "1", USD_BANK_JSON: JSON.stringify({ ...BANK, iban: testIban() }) });
  await local.migrate();
  const created = "2026-12-01T10:00:00.000Z";
  const account =
    "INSERT INTO users (id, created, role, name, phone, email, status) VALUES (?, ?, ?, ?, ?, ?, 'active')";
  await local.env.DB.batch([
    sql(account, SARA, created, "student", "Sara", "01012345678", "sara@example.com"),
    sql(account, PARENT, created, "student", "Mona", "01112345678", "mona@example.com"),
    sql(account, CHILD, created, "student", "Adam", null, null),
    sql(account, OTHER, created, "student", "Omar", "123", "omar@example.com"),
    sql("INSERT INTO family_links (parent_id, child_id, created) VALUES (?, ?, ?)", PARENT, CHILD, created),
    sql("INSERT INTO pdf_grants (user_id, band, order_id, created) VALUES (?, 3, 'DDAAAAAA', ?)", SARA, created),
  ]);
  const bands = [1, 2, 3, 4, 5, 12, 21].map((band) => ({ band, pages: 120, bytes: 5_250_000 }));
  await local.env.UPLOADS.put("pdf/manifest.json", JSON.stringify({ bands }));
  await local.env.UPLOADS.put("pdf/band3.pdf", "%PDF-1.7 test");
});
afterAll(() => local.stop());
beforeEach(async () => {
  await local.env.DB.batch([
    sql("DELETE FROM hits"),
    sql("DELETE FROM settings"),
    sql("DELETE FROM packages2"),
    sql("DELETE FROM shop_orders"),
    sql("DELETE FROM family_orders"),
    sql("DELETE FROM enrollments"),
  ]);
});

describe("shop: the same answers as the existing Worker", () => {
  it("catalog for every market, visitors and buyers", async () => {
    for (const country of COUNTRIES) {
      await both("/api/shop/catalog", { country });
      await both("/api/shop/catalog", { country, user: SARA });
    }
  });

  it("catalog with everything the team can change", async () => {
    await saveSetting("shop", {
      active: false,
      price_book: 95,
      books: { 1: { price: 70 }, 21: { active: false } },
      bundles: [
        { id: "A1", bands: [1, 2, 3, 4, 5], price: 250, name: { ar: "أ", en: "a", de: "a" }, best: true },
        { id: "B1", bands: [21, 22], price: 150, name: { ar: "ب", en: "b", de: "b" } },
        { id: "off", bands: [1], price: 1, active: false, name: "x" },
      ],
      instapay: { handle: "x@instapay", link: "http://insecure.example" },
      fx: { egp: 60, pct: 20, rates: { SAR: 4, QAR: 999 }, plan: { SAR: [90, 250, 800], USD: [50, 40, 30] } },
      whatsapp: "01099999999",
      note: { ar: "ملاحظة", en: "note", de: "Hinweis" },
    });
    await saveSetting("currency", { ar: "جنيه", en: "E£", de: "E£" });
    await saveSetting("phones", { sales: [{ number: "01011111111" }, { number: "01022222222", whatsapp: true }] });
    for (const country of ["EG", "SA", "AE", "QA", "US", "SY"]) await both("/api/shop/catalog", { country });
    expect((await both("/api/shop/order", { user: SARA, body: { items: [] } })).status).toBe(403);
  });

  it("orders of books: titles, prices, duplicates, owned books, bad input", async () => {
    const items = [
      { t: "b", id: 1 },
      { t: "b", id: 1 },
      { t: "b", id: 3 },
      { t: "k", id: "A1" },
      { t: "b", id: 21 },
    ];
    for (const [language, country] of [
      ["ar", "EG"],
      ["en", "SA"],
      ["de", "DE"],
      ["ar", "KW"],
    ] as const) {
      const body = { items, name: " Sara T ", method: "wallet", note: "n" };
      const { status } = await both(`/api/shop/order?lang=${language}`, { user: SARA, country, body });
      expect(status).toBe(200);
      await both(`/api/shop/orders?lang=${language}`, { user: SARA, country });
    }
    for (const [body, status] of [
      [{ items: [{ t: "b", id: 3 }] }, 400],
      [{ items: "x" }, 400],
      [
        {
          items: [
            { t: "b", id: 22 },
            { t: "k", id: "B1" },
          ],
        },
        400,
      ],
      [{ items: [{ t: "b", id: 1 }], quote: { currency: "EGP", total: 1 } }, 409],
      [{ items: [{ t: "b", id: 1 }], quote: { currency: "EGP", total: 85 }, phone: "0123 45-678901" }, 200],
    ] as const) {
      expect((await both("/api/shop/order?lang=en", { user: SARA, body })).status).toBe(status);
    }
    expect((await both("/api/shop/order", { user: OTHER, body: { items: [{ t: "b", id: 1 }] } })).status).toBe(400);
  });

  it("subscriptions: every package, levels, children", async () => {
    const ids = [
      "a1",
      "a2",
      "b1",
      "b2",
      "c1",
      "pro",
      "ziel",
      "komplett",
      "exam",
      "club",
      "private",
      "kids",
      "kids_pro",
    ];
    for (const id of ids) {
      for (const country of ["EG", "AE", "BH", "US"]) {
        const { status } = await both("/api/shop/package?lang=en", { user: SARA, country, body: { id, level: "B1" } });
        expect(status, `${id} ${country}`).toBe(200);
        await sql("DELETE FROM shop_orders").run();
      }
    }
    for (const lang of ["ar", "de"]) {
      await both(`/api/shop/package?lang=${lang}`, { user: SARA, body: { id: "pro", level: "A2" } });
      await both(`/api/shop/orders?lang=${lang}`, { user: SARA });
    }
    expect((await both("/api/shop/package", { user: SARA, body: { id: "pro", level: "C1" } })).status).toBe(400);
    expect((await both("/api/shop/package", { user: SARA, body: { id: "gone" } })).status).toBe(400);
    expect((await both("/api/shop/package", { user: PARENT, body: { id: "kids", child: SARA } })).status).toBe(403);
    expect((await both("/api/shop/package", { user: PARENT, body: { id: "kids", child: CHILD } })).status).toBe(200);
    expect(await lastOrder()).toMatchObject({ user_id: CHILD, total: 2199 });
    await both("/api/shop/orders?lang=en", { user: PARENT });
    await both("/api/shop/orders?lang=en", { user: CHILD });
    await both("/api/shop/orders?lang=en", { user: OTHER });
  });

  it("a plan for adults and one for children do not share an account", async () => {
    await sql(
      "INSERT INTO enrollments (user_id, created, package, levels, start, end, status) VALUES (?, 'x', 'a1', '[]', 'x', '2099-01-01', 'active')",
      SARA,
    ).run();
    expect((await both("/api/shop/package", { user: SARA, body: { id: "kids" } })).status).toBe(409);
    expect((await both("/api/shop/package", { user: SARA, body: { id: "exam", level: "B1" } })).status).toBe(200);
  });

  it("who renews pays the price of today less the discount, and the order says so", async () => {
    const had = (user: number, name: string, end: string) =>
      sql(
        "INSERT INTO enrollments (user_id, created, package, levels, start, end, status) VALUES (?, 'x', ?, '[]', 'x', ?, 'active')",
        ...[user, name, end],
      ).run();
    const ask = async (user: number, body: object) => {
      const answer = await send("new", "/api/shop/package?lang=en", { user, body });
      return answer.status;
    };
    const quote = (total: number) => ({ currency: "EGP", total });
    await had(SARA, "pro", "2099-01-01");
    expect(await ask(SARA, { id: "pro", level: "A2", quote: quote(5850) })).toBe(200);
    const order = await lastOrder();
    expect(order.total).toBe(5850);
    expect(JSON.parse(order.items)[0]).toMatchObject({ off: 10, price: 5850 });
    expect(order.items).toContain("renewal discount 10%");
    // a page that showed the full price, or a price that never was one
    expect(await ask(SARA, { id: "pro", level: "A2", quote: quote(6499) })).toBe(200);
    expect((await lastOrder()).total).toBe(5850);
    expect(await ask(SARA, { id: "pro", level: "A2", quote: quote(5000) })).toBe(409);
    // another package is no renewal
    expect(await ask(SARA, { id: "komplett", quote: quote(21_600) })).toBe(409);
    expect(await ask(SARA, { id: "komplett", quote: quote(23_999) })).toBe(200);
    expect((await lastOrder()).total).toBe(23_999);
    // long over
    await sql("DELETE FROM enrollments").run();
    await had(SARA, "pro", "2020-01-01");
    expect(await ask(SARA, { id: "pro", level: "A2" })).toBe(200);
    expect((await lastOrder()).total).toBe(6499);
    // the child's subscription counts, not the parent's
    await had(CHILD, "kids", "2099-01-01");
    expect(await ask(PARENT, { id: "kids", child: CHILD, quote: quote(2199) })).toBe(200);
    expect((await lastOrder()).total).toBe(1980);
  });

  it("the team's own packages take the place of the usual ones", async () => {
    const save = (id: string, active: number, data: object) =>
      sql("INSERT INTO packages2 (id, sort, data, active) VALUES (?, 1, ?, ?)", id, JSON.stringify(data), active).run();
    await save("a1", 1, { name: { ar: "أول", en: "First" }, price_new: 500, ent: { months: 14, sessions: 3 } });
    await save("a2", 0, { name: "A2", price_new: 500 });
    await save("b1", 1, { name: "B1", price_new: 500, coming_soon: 1 });
    await save("own", 1, { name: "Own", price_new: 700, ent: { levels: ["A1", "ZZ"], trainer: 1 } });
    await save("komplett", 1, { name: "K", price_new: 700, ent: { levels: ["A1"], pick: ["A1"] } });
    for (const id of ["a1", "a2", "b1", "b2", "own", "komplett"]) {
      for (const lang of ["ar", "de"]) {
        await both(`/api/shop/package?lang=${lang}`, { user: SARA, country: "SA", body: { id, level: "A1" } });
      }
    }
  });

  it("transfer from abroad, receipt, cancellation: only the buyer or the parent", async () => {
    await both("/api/shop/package?lang=en", { user: PARENT, country: "SA", body: { id: "kids", child: CHILD } });
    const { id } = await lastOrder();
    const transfer = { id, confirm: true };
    expect((await both("/api/shop/transfer", { user: SARA, country: "SA", body: transfer })).status).toBe(409);
    expect((await both("/api/shop/transfer", { user: PARENT, country: "SA", body: { id } })).status).toBe(400);
    const form = { "Content-Type": "text/plain" };
    expect((await both("/api/shop/transfer", { user: PARENT, body: transfer, headers: form })).status).toBe(415);
    expect((await both("/api/shop/transfer", { user: PARENT, country: "SA", body: transfer })).status).toBe(200);
    expect((await both("/api/shop/package", { user: PARENT, body: { id: "kids", child: CHILD } })).status).toBe(409);
    expect((await both("/api/shop/cancel", { user: PARENT, body: { id } })).status).toBe(200);
    expect((await lastOrder()).status).toBe("review");

    await sql("UPDATE shop_orders SET status = 'info', admin_note = 'unklar'").run();
    await both("/api/shop/orders?lang=de", { user: PARENT, country: "SA" });
    const picture = { "Content-Type": "image/png" };
    const upload = (user: number, size: number, headers = picture) =>
      send("new", `/api/shop/receipt?id=${id}&ref=R1`, { user, body: new Uint8Array(size), headers });
    expect((await upload(SARA, 5000)).status).toBe(404);
    expect((await upload(PARENT, 100)).status).toBe(413);
    expect((await upload(PARENT, 5000, { "Content-Type": "text/html" })).status).toBe(415);
    expect((await upload(PARENT, 5000)).status).toBe(200);
    const saved = await sql("SELECT status, receipt_key, payer_ref FROM shop_orders WHERE id = ?", id).first();
    expect(saved).toMatchObject({ status: "review", payer_ref: "R1" });
    expect((await local.env.UPLOADS.head(String(saved?.receipt_key)))?.size).toBe(5000);
    await both("/api/shop/orders?lang=en", { user: PARENT });

    await both("/api/shop/order", { user: SARA, body: { items: [{ t: "b", id: 1 }] } });
    const own = (await lastOrder()).id;
    await both("/api/shop/cancel", { user: OTHER, body: { id: own } });
    expect((await lastOrder()).status).toBe("awaiting_payment");
    await both("/api/shop/cancel", { user: SARA, body: { id: own } });
    expect((await lastOrder()).status).toBe("cancelled");
  });

  it("downloads: only bought books, a daily limit", async () => {
    await saveSetting("shop", { dl_per_day: 2 });
    const load = (user: number, band: number) => send("new", `/api/shop/pdf?band=${band}&lang=en`, { user });
    const file = await load(SARA, 3);
    expect(file.status).toBe(200);
    expect(file.headers.get("Content-Disposition")).toBe(
      'attachment; filename="dabei-Deutsch_A1.3_Essen-Haus-Leute.pdf"',
    );
    expect((await file.text()).slice(0, 5)).toBe("%PDF-");
    expect((await load(SARA, 1)).status).toBe(403);
    expect((await load(OTHER, 3)).status).toBe(403);
    await (await load(SARA, 3)).body?.cancel();
    expect((await load(SARA, 3)).status).toBe(429);
  });

  it("closed accounts, sessions from before a password change, unknown addresses", async () => {
    expect((await both("/api/shop/orders")).status).toBe(401);
    expect((await both("/api/shop/nothing", { user: SARA })).status).toBe(404);
    for (const change of [
      "status = 'blocked'",
      "role = 'trainer'",
      "pw_changed = '2099-01-01'",
      "signed_out = '2099-01-01'",
    ]) {
      await sql(`UPDATE users SET ${change} WHERE id = ?`, OTHER).run();
      expect((await both("/api/shop/orders", { user: OTHER })).status, change).toBe(401);
      await both("/api/shop/catalog", { user: OTHER });
      await sql(
        "UPDATE users SET status = 'active', role = 'student', pw_changed = NULL, signed_out = NULL WHERE id = ?",
        OTHER,
      ).run();
    }
  });

  it("subscription prices in every other market", async () => {
    for (const country of COUNTRIES.filter((name) => !MIDDLE_PRICE.includes(name))) {
      await both("/api/shop/package", { user: SARA, country, body: { id: "a2" } });
      await sql("DELETE FROM shop_orders").run();
    }
  });

  it("answers bad input with 4xx and too many orders with 429", async () => {
    const broken = await send("new", "/api/shop/order", { user: SARA, body: "[]", headers: {} });
    expect(broken.status).toBe(400);
    const damaged = await send("new", "/api/shop/order", { user: SARA, body: { items: [null] } });
    expect(damaged.status).toBe(400);
    const long = await send("new", "/api/shop/order", { user: SARA, body: { note: "x".repeat(9000) } });
    expect(long.status).toBe(413);
    let last = 0;
    for (let i = 0; i < 13; i++) last = (await send("new", "/api/shop/order", { user: SARA, body: {} })).status;
    expect(last).toBe(429);
  });
});
