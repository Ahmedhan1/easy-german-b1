import type { Book, Bundle, Catalog } from "../../../shop/types";

/** As the student app and the order API know it: a bundle ("k") or a single book ("b"). */
export type CartItem = { t: "k"; id: string } | { t: "b"; id: number };

const GUEST_KEY = "dd_cart";
const cartKey = (catalog: Catalog) => (catalog.user ? `${GUEST_KEY}_u${catalog.user.id}` : GUEST_KEY);

const cents = (amount: number) => Math.round(amount * 100);
export const sum = (amounts: number[]): number => amounts.reduce((total, amount) => total + cents(amount), 0) / 100;

export const findBook = (catalog: Catalog, band: number): Book | undefined =>
  catalog.books.find((book) => book.band === band);
export const findBundle = (catalog: Catalog, id: string): Bundle | undefined =>
  catalog.bundles.find((bundle) => bundle.id === id);

const same = (a: CartItem, b: CartItem) => a.t === b.t && a.id === b.id;
export const inCart = (cart: CartItem[], item: CartItem): boolean => cart.some((other) => same(other, item));

export const inCartBundle = (catalog: Catalog, cart: CartItem[], band: number): boolean =>
  cart.some((item) => item.t === "k" && findBundle(catalog, item.id)?.bands.includes(band));

/** What is ordered: a single book that is part of a bundle in the cart is not bought twice. */
export const orderLines = (catalog: Catalog, cart: CartItem[]): CartItem[] =>
  cart.filter((item) => item.t === "k" || !inCartBundle(catalog, cart, item.id));

export const priceOf = (catalog: Catalog, item: CartItem): number =>
  (item.t === "k" ? findBundle(catalog, item.id) : findBook(catalog, item.id))?.price ?? 0;

/** The price of the same books bought one by one. */
export function priceOneByOne(catalog: Catalog, item: CartItem): number {
  if (item.t === "b") return priceOf(catalog, item);
  const missing = findBundle(catalog, item.id)?.bands.filter((band) => !catalog.owned.includes(band)) ?? [];
  return sum(missing.map((band) => findBook(catalog, band)?.price ?? 0));
}

export const cartTotal = (catalog: Catalog, cart: CartItem[]): number =>
  sum(orderLines(catalog, cart).map((item) => priceOf(catalog, item)));

export const without = (cart: CartItem[], item: CartItem): CartItem[] => cart.filter((other) => !same(other, item));

/** Adds or removes; a new bundle takes the place of its single books. */
export function toggle(catalog: Catalog, cart: CartItem[], item: CartItem): CartItem[] {
  if (inCart(cart, item)) return without(cart, item);
  const bands = item.t === "k" ? (findBundle(catalog, item.id)?.bands ?? []) : [];
  return [...cart.filter((other) => other.t === "k" || !bands.includes(other.id)), item];
}

/** A bundle that is cheaper than the single books of its level in the cart plus the ones still missing. */
export function betterBundle(catalog: Catalog, cart: CartItem[]) {
  for (const bundle of catalog.bundles) {
    const singles = cart.filter((item) => item.t === "b" && bundle.bands.includes(item.id));
    if (singles.length < 2 || bundle.bands.length > 7 || inCart(cart, { t: "k", id: bundle.id })) continue;
    const all = priceOneByOne(catalog, { t: "k", id: bundle.id });
    if (bundle.price < all) return { bundle, count: singles.length, saving: sum([all, -bundle.price]) };
  }
  return null;
}

function readCart(key: string): CartItem[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown;
    return Array.isArray(value) ? (value as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCart(catalog: Catalog, cart: CartItem[]) {
  try {
    localStorage.setItem(cartKey(catalog), JSON.stringify(cart));
  } catch {
    // blocked storage: the cart lasts for this page
  }
}

/** The stored cart without what is no longer sold or already bought. A cart filled before the sign-in moves to the account. */
export function loadCart(catalog: Catalog): CartItem[] {
  let cart = readCart(cartKey(catalog));
  if (catalog.user) {
    const guestCart = readCart(GUEST_KEY);
    if (!cart.length && guestCart.length) {
      cart = guestCart;
      saveCart(catalog, cart);
    }
    try {
      localStorage.removeItem(GUEST_KEY);
    } catch {
      // blocked storage: there was nothing to move
    }
  }
  return cart.filter((item) =>
    item.t === "k"
      ? findBundle(catalog, item.id)?.available
      : findBook(catalog, item.id)?.available && !catalog.owned.includes(item.id),
  );
}
