import { beforeEach, describe, expect, it } from "vitest";
import {
  addRecording,
  ask as askBoth,
  both,
  type Call,
  CHILD,
  change,
  compareWorkers,
  current,
  type Json,
  NEWCOMER,
  old,
  onBoth,
  PAYING,
  saveSetting,
  TRAINER,
} from "./two-workers";

/** Orders of books and subscriptions in the admin area, and the platform as the team looks at it. */
compareWorkers({
  tables: [
    ...["shop_orders", "pdf_grants", "messages", "notices", "settings", "audit", "certificates", "course_cycles"],
    ...["course_progress", "course_override", "packages2", "book_sync_fail", "bookings", "slots", "session_log"],
  ],
  beforeEachTest: () =>
    onBoth(async (side) => {
      side.bindings = { PUBLIC_ORIGIN: "https://dabeideutsch.com" };
    }),
});

const ADMIN = { staff: "admin" };
const AS_TRAINER = { staff: String(TRAINER) };
const OTHER_TRAINER = 60;
const DAY_MS = 86_400_000;
const at = (days: number) => new Date(Date.now() + days * DAY_MS).toISOString();
const get = (address: string, call: Call = ADMIN) => askBoth(`/api/admin/${address}`, call);
const decide = async (body: Json, call: Call = ADMIN) => {
  const result = await both("/api/admin/shop/order", { ...call, body });
  await samePlans();
  return result;
};

/** The subscriptions with their exact days; the two servers answer within the same minute. */
async function samePlans() {
  const [before, now] = await onBoth(async (side) => {
    const plans = (
      await side.sql("SELECT * FROM enrollments WHERE user_id IN (1,3,4) ORDER BY user_id, id").all<Json>()
    ).results;
    const minute = (value: unknown) => String(value).slice(0, 15);
    const accounts = await side.sql("SELECT id, status, trainer_id, lic_key IS NULL k FROM users ORDER BY id").all();
    return {
      accounts: accounts.results,
      plans: plans.map(({ id: _, created, start, end, ...plan }) => ({
        ...plan,
        ...{ created: minute(created), start: minute(start), end: minute(end) },
      })),
    };
  });
  expect(now).toEqual(before);
}

const order = (id: string, item: Json | null, more: Json = {}) => {
  const row = {
    ...{ id, created: at(-1), user_id: PAYING, name: "Mona", phone: "01012345678", total: 999, currency: "EGP" },
    items: JSON.stringify(item ? [{ t: "p", ...item }] : [{ t: "b", id: 2, title: "A1.2", price: 85, bands: [2] }]),
    ...{ bands: item ? "[]" : "[2,3]", method: "instapay", status: "review" },
    ...more,
  };
  const names = Object.keys(row);
  return change(
    `INSERT INTO shop_orders (${names.join()}) VALUES (${names.map(() => "?").join()})`,
    ...(Object.values(row) as string[]),
  );
};
const PRO = { id: "pro", title: "Pro · B1 · 3 أشهر", levels: ["B1"], months: 3, sessions: 12, price: 2999 };
const A2 = { id: "a2", title: "A2", levels: ["A2"], months: 3, sessions: 0, price: 999 };
const plan = (user: number, values: Json) =>
  change(
    `UPDATE enrollments SET ${Object.keys(values)
      .map((name) => `"${name}" = ?`)
      .join()} WHERE user_id = ? AND status = 'active'`,
    ...(Object.values(values) as string[]),
    user,
  );

beforeEach(async () => {
  await change("DELETE FROM enrollments WHERE user_id IN (1, 3, 4)");
  const start = (user: number, name: string, levels: string) =>
    change(
      `INSERT INTO enrollments (user_id, created, package, levels, current_level, start, "end", status, sessions_total)
        VALUES (?,?,?,?,'A1',?,?,'active',4)`,
      ...[user, at(-20), name, levels, at(-20), at(30)],
    );
  await start(PAYING, "a1", '["A1"]');
  await start(CHILD, "kids", '["A1"]');
  await change("UPDATE users SET trainer_id = NULL, lic_key = NULL, status = 'active' WHERE id IN (1, 3, 4)");
  await change(
    `INSERT OR IGNORE INTO users (id, created, name, email, role, status)
      VALUES (${OTHER_TRAINER}, ?, 'Berta', 'berta@example.com', 'trainer', 'active')`,
    at(0),
  );
});

describe("the orders", () => {
  it("lists them with their buyers and sums", async () => {
    await order("DD1", null);
    await order("DD2", PRO, { status: "approved", currency: "SAR", total: 260, phone: "0512345678" });
    await order("DD3", A2, { status: "approved", currency: "AED", total: 99.5, phone: "0512345678" });
    await order("DD4", A2, { status: "awaiting_payment", currency: "USD", total: 45, phone: "+4915112345678" });
    await order("DD5", A2, { status: "approved", currency: null, phone: "", user_id: 999 });
    const { body } = await get("shop/orders");
    expect(body.orders).toHaveLength(5);
    expect(body.other).toHaveLength(2);
    for (const query of ["status=approved", "id=DD2", "status=x", "status=review&id=DD1"])
      await get(`shop/orders?${query}`);
    expect((await get("shop/orders", AS_TRAINER)).status).toBe(403);
    await saveSetting("trainer_perms", { [TRAINER]: ["shop"] });
    expect((await get("shop/orders", AS_TRAINER)).status).toBe(200);
  });

  it("shows the receipt", async () => {
    await addRecording("receipts/DD1/1.png", PAYING);
    await order("DD1", null, { receipt_key: "receipts/DD1/1.png" });
    await order("DD2", null);
    await order("DD3", null, { receipt_key: "receipts/DD3/gone.png" });
    expect((await get("shop/receipt?id=DD1")).status).toBe(200);
    for (const id of ["DD2", "DD3", "DD9"]) expect((await get(`shop/receipt?id=${id}`)).status).toBe(404);
  });

  it("gives, refuses and takes back books", async () => {
    await order("DD1", null);
    await order("DD2", null, { status: "cancelled" });
    await order("DD3", null, { status: "awaiting_payment", phone: null });
    await saveSetting("trainer_perms", { [TRAINER]: ["shop"] });
    await decide({ id: "DD1", action: "info" }, AS_TRAINER);
    await decide({ id: "DD1", action: "info" }, AS_TRAINER);
    await decide({ id: "DD1", action: "approve", note: "ok" }, AS_TRAINER);
    expect((await decide({ id: "DD1", action: "approve" })).body.already).toBe(true);
    await decide({ id: "DD1", action: "reject" });
    await decide({ id: "DD1", action: "revoke" }, AS_TRAINER);
    await decide({ id: "DD1", action: "revoke" });
    await decide({ id: "DD1", action: "note", note: "Anruf" });
    await decide({ id: "DD2", action: "approve" });
    await decide({ id: "DD3", action: "info", note: "Bitte noch einmal" });
    await decide({ id: "DD3", action: "reject", note: "falsch" });
    await decide({ id: "DD3", action: "approve" });
    await decide({ id: "DD3", action: "x" });
    await decide({ id: "DD9", action: "approve" });
  });
});

describe("a paid subscription", () => {
  const approve = (body: Json = {}, call: Call = ADMIN) => decide({ id: "DD1", action: "approve", ...body }, call);

  it("starts the first one of an account", async () => {
    await order("DD1", PRO, { user_id: NEWCOMER });
    const { body } = await approve();
    expect(body).toMatchObject({ ok: true, enrolled: ["B1"], books_ok: true });
    expect((await approve()).body.already).toBe(true);
    await order("DD2", PRO);
    await decide({ id: "DD2", action: "revoke" });
  });

  it("adds a smaller or other package to what runs", async () => {
    await plan(PAYING, {
      package: "komplett",
      levels: '["A1","A2","B1","B2"]',
      sessions_total: 24,
      current_level: "A2",
    });
    await order("DD1", { id: "club", title: "Club", levels: ["B2"], months: 1, sessions: 4 });
    expect((await approve({ levels: ["B2"] })).body.enrolled).toEqual(["A1", "A2", "B1", "B2"]);
    await order("DD2", A2);
    await decide({ id: "DD2", action: "approve" });
  });

  it("starts a bigger one and moves the sessions along", async () => {
    await change(
      `INSERT INTO slots (id, starts_at, minutes, kind, capacity, booked) VALUES
        (1, '${at(-5)}', 45, 'session', 1, 1), (2, '${at(5)}', 45, 'session', 1, 1)`,
    );
    for (const slot of [1, 2])
      await change(
        "INSERT INTO bookings (slot_id, created, user_id, status) VALUES (?,?,?,'booked')",
        slot,
        at(-6),
        PAYING,
      );
    await change("INSERT INTO session_log (user_id, at, n) VALUES (?,?,2)", PAYING, at(-3));
    await order("DD1", PRO);
    await approve({ sessions: 8 });
    const { results } = await current().sql("SELECT sessions_total n FROM enrollments WHERE user_id = 1").all();
    expect(results).toEqual([{ n: 4 }, { n: 10 }]);
  });

  it("goes on with the next level after a passed exam", async () => {
    await change(
      "INSERT INTO certificates (id, user_id, name, level, type, issued) VALUES ('c1',?,'Mona','A1','exam',?)",
      ...[PAYING, at(-2)],
    );
    await order("DD1", A2);
    await approve();
    const { results } = await current()
      .sql("SELECT current_level l FROM enrollments WHERE user_id = 1 AND status = 'active'")
      .all();
    expect(results).toEqual([{ l: "A2" }]);
  });

  it("makes the same package longer", async () => {
    await plan(PAYING, { package: "pro", levels: '["B1"]', created: at(-40) });
    await order("DD1", PRO);
    await approve();
    await order("DD2", { ...PRO, levels: ["B2"] });
    await decide({ id: "DD2", action: "approve", levels: ["B2"] });
  });

  it("does not count a purchase twice that was switched on by hand", async () => {
    await plan(PAYING, { package: "pro", levels: '["B1"]', created: at(-2), sessions_total: 12 });
    await order("DD1", PRO);
    await approve();
    await order("DD2", PRO);
    await decide({ id: "DD2", action: "approve" });
    const { results } = await current().sql("SELECT sessions_total n FROM enrollments WHERE user_id = 1").all();
    expect(results).toEqual([{ n: 24 }]);
  });

  it("starts a level anew", async () => {
    await change(
      "INSERT INTO course_progress (user_id, level, k, item, best, tries, passed, last) VALUES (?,'A1','gram','a1-sein',90,1,?,?)",
      ...[PAYING, at(-3), at(-3)],
    );
    await order("DD1", { id: "a1", title: "A1", levels: ["A1"], months: 3, sessions: 0 });
    await approve({ fresh: true });
    await order("DD2", { id: "komplett", title: "Komplett", levels: ["A1"], months: 12, sessions: 24 });
    await decide({ id: "DD2", action: "approve", fresh: true, months: 6 });
  });

  it("chooses the trainer of a package that has one", async () => {
    await order("DD1", PRO, { user_id: NEWCOMER });
    await saveSetting("trainer_perms", { [TRAINER]: ["shop", "manage_students", "staff_only"] });
    expect((await approve({}, AS_TRAINER)).body.trainer).toMatchObject({ id: OTHER_TRAINER, auto: true });
    await order("DD2", PRO);
    await decide({ id: "DD2", action: "approve", trainer_id: TRAINER });
    await order("DD3", A2);
    await decide({ id: "DD3", action: "approve", trainer_id: OTHER_TRAINER });
  });

  it("keeps children and adults apart, and asks for what is missing", async () => {
    await order("DD1", PRO, { user_id: CHILD });
    expect((await approve()).status).toBe(409);
    await order("DD2", { ...PRO, levels: [] });
    expect((await decide({ id: "DD2", action: "approve" })).status).toBe(400);
    await order("DD3", PRO, { user_id: TRAINER });
    expect((await decide({ id: "DD3", action: "approve" })).status).toBe(404);
    await saveSetting("trainer_perms", { [TRAINER]: ["shop"] });
    await order("DD4", PRO);
    expect((await decide({ id: "DD4", action: "approve" }, AS_TRAINER)).status).toBe(403);
    await decide({ id: "DD4", action: "reject" }, AS_TRAINER);
    await decide({ id: "DD4", action: "approve" });
    await decide({ id: "DD4", action: "reject" });
    await order("DD5", { id: "kids", title: "Kinder", levels: ["A1"], months: 3, sessions: 0 }, { user_id: CHILD });
    await decide({ id: "DD5", action: "approve" });
  });

  it("stays open when the trainer is no longer there", async () => {
    await order("DD1", PRO);
    expect(
      (
        await current().send("/api/admin/shop/order", {
          ...ADMIN,
          body: { id: "DD1", action: "approve", trainer_id: 999 },
        })
      ).status,
    ).toBe(400);
    const { results } = await current().sql("SELECT status FROM shop_orders").all();
    expect(results).toEqual([{ status: "review" }]);
  });

  it("opens once when two people click at the same moment", async () => {
    await order("DD1", PRO, { user_id: NEWCOMER });
    const body = { id: "DD1", action: "approve" };
    const answers = await Promise.all(
      [1, 2, 3].map(async () => (await current().send("/api/admin/shop/order", { ...ADMIN, body })).json()),
    );
    expect(answers.filter((answer) => (answer as Json).already)).toHaveLength(2);
    const { results } = await current().sql("SELECT id FROM enrollments WHERE user_id = 3").all();
    expect(results).toHaveLength(1);
  });
});

describe("the settings of the shop", () => {
  it("are complete before anything was saved", async () => {
    const { body } = await get("shop/settings");
    expect(body.books).toHaveLength(23);
    expect(body.usdReady).toBe(false);
  });

  it("keeps only what makes sense", async () => {
    const shop = {
      ...{ active: false, price_book: 0, dl_per_day: 900, whatsapp: "+20 10 (12)", note: { ar: "مرحبا" } },
      books: { 1: { price: 95.4, active: false }, 2: { price: "x" }, 99: { price: 5 } },
      bundles: [
        { id: "A 1!", bands: [1, "2", 2, 99], price: "299", old: 0, best: 1, name: { de: "Paket" } },
        { id: "", bands: [3], price: -4 },
        { id: "leer", bands: [] },
      ],
      instapay: { handle: "x@instapay", link: "http://unsafe.example", phone: "010", name: " Mona " },
      fx: { egp: 60, pct: 500, rates: { SAR: 4, AED: 900 }, plan: { SAR: [100, 200, 300], USD: [9, 8, 7] } },
    };
    const save = (value: Json) => both("/api/admin/shop/settings", { ...ADMIN, method: "PUT", body: { shop: value } });
    await save(shop);
    await get("shop/settings");
    await save({ instapay: { link: "https://ipn.eg/S/x" }, apps: { name: "Mona", phone: "0100", how: "Taptap" } });
    await get("shop/settings");
  });
});

describe("the platform as the team looks at it", () => {
  // the new server adds its own session to the old cookie: the tests of the sign-in cover that
  const cookiesOf = (response: Response) =>
    response.headers
      .getSetCookie()
      .filter((cookie) => !cookie.startsWith("__Secure-dabei-"))
      .map((cookie) => cookie.replace(/=[^;]+/, "=<value>").replace(/Max-Age=\d{7,}/, ""));
  const sameCookies = async (path: string, call: Call) => {
    const [before, now] = await onBoth(async (side) => {
      const response = await side.send(path, call);
      return { status: response.status, body: await response.json(), cookies: cookiesOf(response) };
    });
    expect(now).toEqual(before);
    return now;
  };

  it("opens as a student, for the team only", async () => {
    await change("UPDATE users SET trainer_id = ? WHERE id = ?", OTHER_TRAINER, CHILD);
    for (const body of [
      ...[{ user: PAYING }, { user: PAYING, go: "#gram/A1/a1-sein" }, { user: PAYING, go: "/band2/#k3" }],
      ...[{ user: PAYING, go: "https://example.com" }, { user: CHILD }, { user: 999 }, { off: 1 }],
    ])
      await sameCookies("/api/admin/viewas", { ...AS_TRAINER, body });
    await sameCookies("/api/admin/viewas", { user: PAYING, body: { user: PAYING } });
  });

  it("gives a cookie that the view of a student accepts", async () => {
    const response = await current().send("/api/admin/viewas", { ...AS_TRAINER, body: { user: PAYING } });
    const [cookie = ""] = (response.headers.get("Set-Cookie") ?? "").split(";");
    const me = await old().send("/api/me", { ...AS_TRAINER, headers: { Cookie: cookie } });
    expect(((await me.json()) as { user: Json }).user.id).toBe(PAYING);
  });

  it("has an account of its own for everyone in the team", async () => {
    for (const call of [ADMIN, AS_TRAINER, ADMIN]) await sameCookies("/api/admin/preview", { ...call, body: {} });
    const [before, now] = await onBoth(async (side) => {
      const accounts = (
        await side.sql("SELECT * FROM users WHERE role = 'preview' AND id > 60 ORDER BY id").all<Json>()
      ).results;
      const plans = await side
        .sql("SELECT package, levels, current_level, sessions_total FROM enrollments WHERE user_id > 60 ORDER BY id")
        .all();
      const licences = await Promise.all(
        accounts.map(async ({ lic_key }) => JSON.parse((await side.licences.get(`lic:${lic_key}`)) ?? "null") as Json),
      );
      return {
        accounts: accounts.map(({ created: _, lic_key, ...account }) => ({ ...account, lic_key: Boolean(lic_key) })),
        plans: plans.results,
        licences: licences.map(({ key: _, created: __, expires, ...rest }) => ({
          ...rest,
          expires: String(expires).slice(0, 13),
        })),
      };
    });
    expect(now).toEqual(before);
    expect(now?.accounts).toHaveLength(2);
  });
});
