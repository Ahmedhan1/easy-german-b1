import { describe, expect, test } from "vitest";
import {
  currencyOf,
  type Order,
  type Orders,
  POSSIBLE,
  paidBy,
  salesText,
  subscriptionOf,
} from "../../src/web/features/admin/orders";
import {
  draftOf,
  newBundle,
  type ShopSettings,
  shopProblems,
  shopToSave,
} from "../../src/web/features/admin/shop-settings";

const SETTINGS: ShopSettings = {
  shop: {
    price_book: 85,
    dl_per_day: 8,
    books: { 1: { price: 90, active: true } },
    bundles: [{ id: "ALL", price: 500, old: null, bands: [1, 2] }],
    instapay: { handle: "", phone: "", link: "", name: "" },
    whatsapp: "",
  },
  books: [
    { band: 1, code: "A1.1", title: "Band 1", ch: 12, pdf: { pages: 200, bytes: 4e6 } },
    { band: 2, code: "A1.2", title: "Band 2", ch: 12, pdf: null },
  ],
  usdReady: true,
  fx: { egp: 54.3, pct: 15, renewal: 10, rates: { USD: 1, BHD: 0.376 }, plan: { SAR: [99, 260, 830] } },
};

describe("what the shop saves", () => {
  test("nothing changes by opening and saving", () => {
    const { shop, fx } = SETTINGS;
    expect(shopToSave(draftOf(SETTINGS))).toEqual({ ...shop, fx });
  });

  test("an emptied price is no price of its own, and texts lose the spaces around them", () => {
    const draft = draftOf(SETTINGS);
    const saved = shopToSave({
      ...draft,
      books: { 1: { price: 0, active: false } },
      bundles: [{ ...newBundle(1_700_000_000_000), old: 0 }],
      instapay: { ...draft.instapay, handle: " dabei@instapay " },
    });
    expect(saved.books).toEqual({ 1: { price: null, active: false } });
    expect(saved.bundles).toEqual([
      { id: expect.stringMatching(/^K\w{4}$/), bands: [], price: 100, active: true, name: {}, old: null },
    ]);
    expect(saved.instapay.handle).toBe("dabei@instapay");
  });
});

test("the page says what keeps customers from paying", () => {
  expect(shopProblems(SETTINGS)).toHaveLength(2);
  const instapay = { ...SETTINGS.shop.instapay, phone: "0100" };
  const books = SETTINGS.books.slice(0, 1);
  expect(shopProblems({ ...SETTINGS, books, shop: { ...SETTINGS.shop, instapay } })).toEqual([]);
  expect(shopProblems({ ...SETTINGS, books, usdReady: false })).toHaveLength(2);
});

describe("orders", () => {
  const order = {
    currency: null,
    method: "instapay",
    items: [{ title: "Pro", price: 2999, t: "p" }],
  } as Partial<Order> as Order;

  test("money from abroad is checked by hand first", () => {
    expect([currencyOf(order), paidBy(order)]).toEqual(["ج.م", "InstaPay"]);
    const abroad = { ...order, currency: "SAR" };
    expect(currencyOf(abroad)).toBe("SAR");
    expect(paidBy(abroad)).toContain("تأكد من وصول المبلغ");
    expect(subscriptionOf(order)?.title).toBe("Pro");
  });

  test("an approved or cancelled order can no longer be decided", () => {
    for (const statuses of Object.values(POSSIBLE)) {
      expect(statuses).not.toContain("approved");
      expect(statuses).not.toContain("cancelled");
    }
  });

  test("the sales of every currency", () => {
    const all: Orders = {
      orders: [],
      summary: [{ status: "approved", n: 3, t: 12500, usd: 75 }],
      other: [{ currency: "SAR", t: 260 }],
    };
    expect(salesText(all)).toBe("12,500 ج.م • 75 USD • 260 SAR");
    expect(salesText({ ...all, summary: [], other: [] })).toBe("0 ج.م • 0 USD");
  });
});
