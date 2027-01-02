import type { shopOrders } from "../db/schema";
import type { Language } from "../shared/languages";
import { currencyLabels, rateOf } from "./money";
import { daysOf } from "./packages";
import { type SiteSettings, whatsappNumber } from "./settings";
import type { Order, OrderStatus } from "./types";

type OrderRow = typeof shopOrders.$inferSelect;

/** An ordered line as it is stored: a bundle ("k"), a book ("b") or a subscription ("p"). */
export type StoredItem =
  | { t: "k"; id: string; title: string; price: number; bands: number[] }
  | { t: "b"; id: number; title: string; price: number; bands: number[] }
  | {
      t: "p";
      id: string;
      label: string;
      title: string;
      price: number;
      levels: string[];
      months: number;
      sessions: number;
      trainer: boolean;
      manual: boolean;
      /** Percent off for a renewal. */
      off?: number;
    };

const MESSAGE = {
  ar: {
    title: "طلب جديد – متجر كتب PDF من dabei Deutsch",
    order: "رقم الطلب",
    name: "الاسم",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    items: "الطلب",
    total: "الإجمالي",
    method: "طريقة الدفع",
    reference: "مرجع التحويل",
    receipt: "الإيصال",
    uploaded: "اترفع على الموقع ✓",
    inChat: "هبعته هنا في الشات",
  },
  en: {
    title: "New order – dabei Deutsch PDF book shop",
    order: "Order",
    name: "Name",
    phone: "Phone",
    email: "Email",
    items: "Items",
    total: "Total",
    method: "Payment",
    reference: "Transfer reference",
    receipt: "Receipt",
    uploaded: "uploaded on the website ✓",
    inChat: "I will send it here",
  },
  de: {
    title: "Neue Bestellung – PDF-Buchshop von dabei Deutsch",
    order: "Bestellung",
    name: "Name",
    phone: "Telefon",
    email: "E-Mail",
    items: "Artikel",
    total: "Summe",
    method: "Zahlung",
    reference: "Überweisungsreferenz",
    receipt: "Beleg",
    uploaded: "auf der Website hochgeladen ✓",
    inChat: "schicke ich hier",
  },
};
const ABROAD = {
  ar: {
    amount: "المبلغ",
    paid: "تأكيد دفع من خارج مصر: تم التحويل، ومرفق الإيصال للمراجعة والتفعيل.",
    ask: "طلب بيانات التحويل من خارج مصر.",
    askForApp: "أريد الدفع بتطبيق تحويل أموال (مثل Taptap Send). أرجو إرسال بيانات المستلم.",
  },
  en: {
    amount: "Amount",
    paid: "Payment confirmation from abroad: the transfer is done; the receipt is attached for review and activation.",
    ask: "Request for the transfer details from abroad.",
    askForApp:
      "I would like to pay with a money transfer app (such as Taptap Send). Please send me the receiver's details.",
  },
  de: {
    amount: "Betrag",
    paid: "Zahlungsbestätigung aus dem Ausland: Die Überweisung ist erledigt, der Beleg liegt zur Prüfung und Freischaltung bei.",
    ask: "Anfrage der Zahlungsdaten für eine Überweisung aus dem Ausland.",
    askForApp:
      "Ich möchte mit einer Geldtransfer-App (z. B. Taptap Send) bezahlen. Bitte schickt mir die Empfängerdaten.",
  },
};
const METHODS: Record<string, string> = { instapay: "InstaPay", wallet: "Wallet" };

export function daysText(months: number, language: Language): string {
  const days = daysOf(months);
  if (language !== "ar") return `${days} ${language === "de" ? "Tage" : "days"}`;
  const rest = days % 100;
  if (days === 1) return "يوم واحد";
  if (days === 2) return "يومان";
  return `${days} ${rest > 2 && rest < 11 ? "أيام" : "يومًا"}`;
}

const RENEWAL: Record<Language, string> = { ar: "خصم التجديد", en: "renewal discount", de: "Verlängerungsrabatt" };
interface PlanTitle {
  label: string;
  levels: string[];
  months: number;
  /** Percent off for a renewal. */
  off?: number | undefined;
}
export const planTitle = ({ label, levels, months, off }: PlanTitle, language: Language): string =>
  [label, levels.join(" + "), daysText(months, language), off ? `${RENEWAL[language]} ${off}%` : ""]
    .filter(Boolean)
    .join(" · ");

/** The order as a WhatsApp message to the team. */
function orderMessage(order: OrderRow, items: StoredItem[], unit: string, language: Language): string {
  const text = MESSAGE[language];
  return [
    text.title,
    `${text.order}: ${order.id}`,
    `${text.name}: ${order.name ?? ""}`,
    `${text.phone}: ${order.phone ?? ""}`,
    order.email && `${text.email}: ${order.email}`,
    `${text.items}:\n${items.map((item) => `• ${item.title} – ${item.price} ${unit}`).join("\n")}`,
    `${text.total}: ${order.total} ${unit}`,
    `${text.method}: ${METHODS[order.method ?? ""] ?? "WhatsApp"}`,
    order.payerRef && `${text.reference}: ${order.payerRef}`,
    `${text.receipt}: ${order.receiptKey ? text.uploaded : text.inChat}`,
  ]
    .filter(Boolean)
    .join("\n");
}

interface ViewOptions {
  site: SiteSettings;
  account: Order["bank"];
  language: Language;
  /** Name of the child a parent ordered for. */
  child?: string | null;
}

/** What the buyer sees of an order. Bank and receiver details only as long as the order is open. */
export function orderView(order: OrderRow, { site, account, language, child }: ViewOptions): Order {
  const currency = order.currency ?? "EGP";
  const abroad = currency !== "EGP";
  const status = order.status as OrderStatus;
  const open = ["awaiting_payment", "info", "rejected"].includes(status);
  const returned = status === "info" || status === "rejected";
  const unit = currencyLabels(currency)[language];
  const bank = abroad && open ? account : null;
  const items = JSON.parse(order.items || "[]") as StoredItem[];
  // the title of a subscription follows the reader's language, not the buyer's at the time of the order
  const shown = items.map((item) =>
    item.t === "p" && item.label
      ? {
          ...item,
          title: planTitle({ ...item, label: item.label }, language),
        }
      : item,
  );

  const text = ABROAD[language];
  const number = whatsappNumber(site);
  const whatsapp = (message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  const reference = `${MESSAGE[language].order}: ${order.id}`;
  const amount = `${text.amount}: ${order.total} ${unit}`;
  const message = abroad
    ? [bank || status === "review" ? text.paid : text.ask, reference, ...shown.map((item) => item.title), amount]
    : [orderMessage(order, items, unit, language)];
  const { apps } = site.shop;
  return {
    ...(child ? { child } : {}),
    id: order.id,
    created: order.created,
    status,
    kind: order.bands === "[]" ? "package" : "books",
    method: order.method ?? "",
    items: shown,
    bands: JSON.parse(order.bands || "[]") as number[],
    total: order.total,
    currency: order.currency,
    unit,
    paid_at: order.paidAt || null,
    decided_at: status === "approved" || returned ? order.decidedAt || null : null,
    receipt: Boolean(order.receiptKey),
    payer_ref: order.payerRef ?? "",
    admin_note: returned ? (order.adminNote ?? "") : "",
    abroad,
    usd: abroad ? (currency === "USD" ? order.total : Math.ceil(order.total / rateOf(site.shop.fx, currency))) : null,
    bank,
    apps: abroad && open && apps?.phone ? { name: apps.name ?? "", phone: apps.phone, how: apps.how ?? "" } : null,
    wa_ask: abroad ? whatsapp([text.askForApp, reference, amount].join("\n")) : "",
    support: whatsapp(order.id),
    wa: whatsapp(message.join("\n")),
  };
}
