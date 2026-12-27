import type { Catalog, MyOrders, Order } from "../../../shop/types";
import { signOut } from "../../lib/api";
import type { Language, Localized } from "../../lib/language";

interface Failure {
  ok: false;
  error?: string;
}
type Result<T> = T | Failure;

async function call<T>(path: string, language: Language, init?: RequestInit): Promise<Result<T>> {
  try {
    const response = await fetch(`/api/shop/${path}${path.includes("?") ? "&" : "?"}lang=${language}`, init);
    return (await response.json()) as Result<T>;
  } catch {
    return { ok: false };
  }
}

const send = <T>(path: string, language: Language, body: object) =>
  call<T>(path, language, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

type Placed = { ok: true; order: Order };

export const getCatalog = (language: Language) => call<Catalog>("catalog", language);
export const getOrders = (language: Language) => call<MyOrders>("orders", language);
export const placeOrder = (language: Language, order: object) => send<Placed>("order", language, order);
export const requestPackage = (language: Language, request: object) => send<Placed>("package", language, request);
export const cancelOrder = (language: Language, id: string) => send<{ ok: true }>("cancel", language, { id });
export const reportTransfer = (language: Language, id: string) =>
  send<{ ok: true }>("transfer", language, { id, confirm: true });
export const uploadReceipt = (language: Language, id: string, file: File, reference: string) =>
  call<Placed>(`receipt?id=${encodeURIComponent(id)}&ref=${encodeURIComponent(reference)}`, language, {
    method: "POST",
    headers: { "Content-Type": file.type || "application/octet-stream" },
    body: file,
  });

/** Leaves the account and comes back to `path` after the next sign-in. */
export async function signOutFor(path: string) {
  await signOut();
  location.href = signInPath(path);
}
export const signInPath = (path: string) => `/account/?next=${encodeURIComponent(path)}`;

export const orderPath = (id: string) => `/shop/orders/?id=${encodeURIComponent(id)}`;
export const pdfPath = (band: number, language: Language) => `/api/shop/pdf?band=${band}&lang=${language}`;

export const codeOf = (currency: Localized | undefined) =>
  (typeof currency === "object" ? currency.en : currency) || "EGP";
/** Customers outside Egypt pay in their currency by bank transfer or transfer app. */
export const currencyCode = (catalog: Catalog) => codeOf(catalog.currency);
export const paysAbroad = (catalog: Catalog) => currencyCode(catalog) !== "EGP";

export const needsPayment = (order: Order) => ["awaiting_payment", "info", "rejected"].includes(order.status);
export const wasReturned = (order: Order) => ["info", "rejected"].includes(order.status);
export const orderTitle = (order: Order) => order.items.map((item) => item.title).join(" · ");
