import { beforeEach, describe, expect, it } from "vitest";
import type { Catalog } from "../../src/shop/types";
import {
  betterBundle,
  type CartItem,
  cartTotal,
  loadCart,
  orderLines,
  priceOneByOne,
  toggle,
} from "../../src/web/features/shop/cart";

const book = (band: number, price = 85, available = true) => ({
  band,
  price,
  available,
  level: "A1",
  code: `A1.${band}`,
  title: `Band ${band}`,
  ch: 5,
  pages: 100,
  mb: 5,
});
const catalog = (change: Partial<Catalog> = {}): Catalog => ({
  ok: true,
  books: [book(1), book(2), book(3), book(4), book(5), book(21), book(30, 85, false)],
  bundles: [{ id: "A1", name: "A1", bands: [1, 2, 3, 4, 5], price: 299, old: 425, best: false, available: true }],
  owned: [],
  instapay: {},
  user: null,
  ...change,
});
const single = (id: number): CartItem => ({ t: "b", id });
const bundle: CartItem = { t: "k", id: "A1" };
const user = { id: 7, name: "Sara", phone: "", email: "" };

let stored: Map<string, string>;
beforeEach(() => {
  stored = new Map();
  Object.assign(globalThis, {
    localStorage: {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => stored.set(key, value),
      removeItem: (key: string) => stored.delete(key),
    },
  });
});

describe("cart", () => {
  it("lets a bundle replace its single books and counts every book once", () => {
    let cart = toggle(catalog(), [], single(2));
    cart = toggle(catalog(), cart, single(21));
    cart = toggle(catalog(), cart, bundle);
    expect(cart).toEqual([single(21), bundle]);
    expect(cartTotal(catalog(), cart)).toBe(384);
    expect(orderLines(catalog(), [...cart, single(3)])).toEqual(cart);
    expect(toggle(catalog(), cart, bundle)).toEqual([single(21)]);
  });

  it("adds prices with cents without rounding errors", () => {
    const abroad = catalog({ books: [book(1, 0.1), book(2, 0.2)] });
    expect(cartTotal(abroad, [single(1), single(2)])).toBe(0.3);
  });

  it("offers the bundle for two books of a level, with the real saving", () => {
    expect(betterBundle(catalog(), [single(1)])).toBeNull();
    expect(betterBundle(catalog(), [single(1), single(2)])).toMatchObject({ count: 2, saving: 126 });
    expect(betterBundle(catalog({ owned: [3, 4, 5] }), [single(1), single(2)])).toBeNull();
    expect(priceOneByOne(catalog({ owned: [3, 4, 5] }), bundle)).toBe(170);
  });

  it("drops what is not sold any more or already bought", () => {
    stored.set("dd_cart_u7", JSON.stringify([single(1), single(2), single(30), single(99), { t: "k", id: "gone" }]));
    expect(loadCart(catalog({ user, owned: [1] }))).toEqual([single(2)]);
  });

  it("moves a cart filled before the sign-in to the account, also when the account had ordered before", () => {
    stored.set("dd_cart", JSON.stringify([single(2)]));
    stored.set("dd_cart_u7", "[]");
    expect(loadCart(catalog({ user }))).toEqual([single(2)]);
    expect([...stored]).toEqual([["dd_cart_u7", JSON.stringify([single(2)])]]);
  });

  it("keeps the cart of the account when both have books, and survives damaged data", () => {
    stored.set("dd_cart", JSON.stringify([single(2)]));
    stored.set("dd_cart_u7", JSON.stringify([single(3)]));
    expect(loadCart(catalog({ user }))).toEqual([single(3)]);
    stored.set("dd_cart_u7", "{broken");
    expect(loadCart(catalog({ user }))).toEqual([]);
  });
});
