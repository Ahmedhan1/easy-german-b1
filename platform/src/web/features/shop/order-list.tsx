import { FileText, GraduationCap, Package } from "lucide-react";
import type { Order, OrderStatus } from "../../../shop/types";
import { buttonClass } from "../../components/button";
import { longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { Cover } from "./cover";
import { EmptyCard } from "./parts";
import { priceText } from "./price-text";
import { needsPayment, orderPath, orderTitle } from "./shop-api";
import { ORDER_TEXTS } from "./texts-orders";

const CHIP: Record<OrderStatus, string> = {
  approved: "g bg-[#e9f8f0] text-[#0a7a45]",
  review: "b bg-[#eaf1ff] text-[#1d4ed8]",
  awaiting_payment: "a bg-[#fff3cc] text-[#7a4f00]",
  info: "r bg-[#ffedef] text-[#b42318]",
  rejected: "r bg-[#ffedef] text-[#b42318]",
  cancelled: "x bg-[#f3f5fb] text-[#5d6678]",
};
const COVERS_SHOWN = 4;

function OrderCard({ order }: { order: Order }) {
  const texts = useTexts(ORDER_TEXTS);
  const { language } = useLanguage();
  const pay = needsPayment(order);
  const Icon = order.kind === "package" ? GraduationCap : FileText;
  const facts = [
    { label: texts.placed, value: longDate(order.created, language) },
    { label: texts.total, value: priceText(order.total, order.unit) },
    { label: texts.number, value: <bdi dir="ltr">{order.id}</bdi> },
  ];
  return (
    <article className="oc mb-3.5 overflow-hidden rounded-2xl border border-[#d5dbe7] bg-white">
      <header className="flex flex-wrap gap-x-[26px] bg-[#f3f5fb] px-4 py-2.5 text-[13.5px] text-[#4b5468]">
        {facts.map(({ label, value }) => (
          <div key={label} className="flex flex-col last:ms-auto">
            <small>{label}</small>
            <b className="text-deep">{value}</b>
          </div>
        ))}
      </header>
      <div className="flex flex-wrap items-center gap-3.5 px-4 py-3.5">
        <div className="flex gap-1">
          {order.bands.slice(0, COVERS_SHOWN).map((band) => (
            <Cover key={band} band={band} className="h-15 w-11 rounded-[5px]" />
          ))}
          {!order.bands.length && (
            <div className="grid h-15 w-11 place-items-center rounded-[5px] bg-[#f3f5fb]">
              <Icon aria-hidden className="size-[22px]" />
            </div>
          )}
        </div>
        <div className="min-w-[200px] flex-1">
          <span className={`chip inline-block rounded-full px-3 py-1 text-[13px] font-bold ${CHIP[order.status]}`}>
            {texts.status[order.status]}
          </span>
          <p className="mt-1.5 mb-0 text-[14px] text-[#4b5468]">{orderTitle(order)}</p>
        </div>
        <a href={orderPath(order.id)} className={buttonClass({ variant: pay ? "gold" : "navy", size: "small" })}>
          {pay ? texts.payNow : texts.track}
        </a>
      </div>
    </article>
  );
}

export function OrderList({ orders }: { orders: Order[] }) {
  const texts = useTexts(ORDER_TEXTS);
  return (
    <>
      <h1 className="mt-1.5 mb-4 text-[clamp(24px,3.4vw,32px)]/tight font-bold">{texts.orders}</h1>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
      {!orders.length && (
        <EmptyCard
          icon={<Package aria-hidden className="size-11" />}
          title={texts.none}
          href="/shop/"
          action={texts.shop}
        />
      )}
    </>
  );
}
