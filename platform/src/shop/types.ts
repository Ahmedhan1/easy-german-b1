import type { Localized } from "../shared/languages";

export interface Book {
  band: number;
  level: string;
  code: string;
  title: string;
  publisher?: string;
  price: number;
  available: boolean;
  /** chapters */
  ch: number;
  pages: number | null;
  mb: number | null;
}

export interface Bundle {
  id: string;
  name: Localized;
  bands: number[];
  price: number;
  old: number;
  best: boolean;
  available: boolean;
}

export interface Catalog {
  ok: true;
  books: Book[];
  bundles: Bundle[];
  currency?: Localized;
  note?: Localized;
  /** The books this account has bought. */
  owned: number[];
  instapay: { handle?: string; phone?: string; link?: string; name?: string };
  user: { id: number; name: string; phone: string; email: string } | null;
}

export type OrderStatus = "awaiting_payment" | "review" | "info" | "approved" | "rejected" | "cancelled";

interface OrderItem {
  title?: string;
  price?: number | null;
  band?: number;
  bands?: number[];
}

export interface Order {
  id: string;
  created: string;
  paid_at: string | null;
  decided_at: string | null;
  status: OrderStatus;
  kind: "package" | "books";
  method: string;
  items: OrderItem[];
  bands: number[];
  total: number;
  currency: string | null;
  /** The currency as the customer reads it. */
  unit: string;
  /** Set when a parent ordered for a child. */
  child?: string;
  admin_note: string;
  /** A receipt was uploaded. */
  receipt: boolean;
  payer_ref: string;
  wa: string;
  support: string;
  /** Paid from outside Egypt: by bank transfer or a money transfer app. */
  abroad: boolean;
  usd: number | null;
  bank: { bank: string; beneficiary: string; iban: string; account: string; swift: string } | null;
  apps: { name: string; phone: string; how: string } | null;
  wa_ask: string;
}

interface OwnedBook {
  band: number;
  code: string;
  title: string;
  ready: boolean;
}

export interface MyOrders {
  ok: true;
  orders: Order[];
  books: OwnedBook[];
}
