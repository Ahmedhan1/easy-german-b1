export type OrderStatus = "review" | "awaiting_payment" | "approved" | "rejected" | "info" | "cancelled";

/** A book, a set of books, or (t: "p") a subscription. */
interface Item {
  t?: string;
  title: string;
  price: number;
  id?: string;
  levels?: string[];
  months?: number;
  sessions?: number;
  trainer?: unknown;
  /** The team chooses the level. */
  manual?: unknown;
}
export interface Order {
  id: string;
  status: OrderStatus;
  created: string;
  total: number;
  currency: string | null;
  name: string | null;
  phone: string | null;
  email: string | null;
  /** The same from the account. */
  uname: string | null;
  uphone: string | null;
  uemail: string | null;
  method: string;
  payer_ref: string | null;
  paid_at: string | null;
  receipt_key: string | null;
  items: Item[];
  bands: number[];
  note: string | null;
  admin_note: string | null;
  /** The levels of the last subscription before this order. */
  had: string | null;
  wa_customer: string;
}
export interface Orders {
  orders: Order[];
  summary: { status: OrderStatus; n: number; t: number; usd: number }[];
  /** Sales in other currencies. */
  other: { currency: string; t: number }[];
}

export const STATUSES: Record<OrderStatus, { name: string; look: string }> = {
  review: { name: "🧾 مستني المراجعة", look: "border-[#f2d98a] bg-[#fff9e6]" },
  awaiting_payment: { name: "⏳ مستني الدفع", look: "border-[#dce1ee] bg-[#f3f5fb]" },
  approved: { name: "✅ متفعّل", look: "border-[#9ed9b8] bg-[#f1fbf5]" },
  rejected: { name: "⛔ مرفوض", look: "border-[#f5c2c9] bg-[#fff5f6]" },
  info: { name: "🧾 مستني إيصال أو بيانات تانية", look: "border-[#c9d3f0] bg-[#f3f5fb]" },
  cancelled: { name: "اتلغى", look: "border-[#ddd] bg-[#f6f6f6]" },
};
/** What the team can still do with an order. */
export const POSSIBLE: Record<"approve" | "info" | "reject", OrderStatus[]> = {
  approve: ["review", "awaiting_payment", "rejected", "info"],
  info: ["review", "awaiting_payment", "rejected"],
  reject: ["review", "awaiting_payment", "info"],
};

export const subscriptionOf = ({ items }: Order) => items.find(({ t }) => t === "p");
export const isAbroad = ({ currency }: Order) => !!currency && currency !== "EGP";
export const currencyOf = (order: Order) => (isAbroad(order) ? order.currency : "ج.م");

const METHODS: Record<string, string> = { instapay: "InstaPay", wallet: "محفظة" };
export const paidBy = (order: Order) =>
  isAbroad(order)
    ? "من خارج مصر: تحويل بنكي أو تطبيق تحويل · تأكد من وصول المبلغ قبل التفعيل"
    : (METHODS[order.method] ?? "واتساب");

export function salesText({ summary, other }: Orders): string {
  const { t = 0, usd = 0 } = summary.find(({ status }) => status === "approved") ?? {};
  return [
    `${t.toLocaleString("ar-EG-u-nu-latn")} ج.م`,
    `${usd} USD`,
    ...other.map((sum) => `${sum.t} ${sum.currency}`),
  ].join(" • ");
}
