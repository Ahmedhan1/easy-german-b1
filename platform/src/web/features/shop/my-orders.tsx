import type { Order, MyOrders as Orders } from "../../../shop/types";
import { Button, buttonClass } from "../../components/button";
import { useLanguage, useTexts } from "../../lib/language";
import { Cover } from "./cover";
import { priceText } from "./price-text";
import { needsPayment, orderPath, orderTitle, pdfPath, wasReturned } from "./shop-api";
import { CATALOG_TEXTS } from "./texts-catalog";

const LINKS = {
  ar: { track: "تابع الطلب", all: "كل طلباتي ←" },
  en: { track: "Track order", all: "All my orders →" },
  de: { track: "Bestellung verfolgen", all: "Alle Bestellungen →" },
};
const STEP: Record<Order["status"], number> = {
  awaiting_payment: 1,
  info: 1,
  review: 2,
  rejected: 2,
  approved: 4,
  cancelled: 0,
};

function Steps({ order }: { order: Order }) {
  const { steps } = useTexts(CATALOG_TEXTS);
  const current = STEP[order.status];
  return (
    <ol className="m-0 flex list-none flex-wrap gap-1.5 p-0">
      {steps.map((step, index) => (
        <li
          key={step}
          aria-current={index === current ? "step" : undefined}
          className={`rounded-full px-2.5 py-1 text-[13px] ${index < current ? "bg-[#e9f8f0] text-[#0a7a45]" : index === current ? "bg-deep text-white" : "bg-[#f3f5fb] text-[#5d6678]"}`}
        >
          {index < current && "✓ "}
          {step}
        </li>
      ))}
    </ol>
  );
}

function OrderCard({ order, onCancel }: { order: Order; onCancel: (id: string) => void }) {
  const texts = useTexts(CATALOG_TEXTS);
  const links = useTexts(LINKS);
  const pay = needsPayment(order);
  return (
    <div className="ord mb-3 rounded-2xl border border-line bg-white p-3.5">
      <div className="flex flex-wrap justify-between gap-2">
        <b dir="ltr">{order.id}</b>
        <span>
          {texts.status[order.status]} · <b>{priceText(order.total, order.unit)}</b>
        </span>
      </div>
      <Steps order={order} />
      <div className="mt-1.5 text-[14px] text-muted">{orderTitle(order)}</div>
      {wasReturned(order) && order.admin_note && (
        <p className="my-3 text-[14px] text-[#b42318]">
          {texts.reason}: {order.admin_note}
        </p>
      )}
      <div className="mt-2 flex flex-wrap gap-2">
        <a
          href={orderPath(order.id)}
          data-pay={pay ? order.id : undefined}
          className={buttonClass({ variant: pay ? "gold" : "navy", size: "small" })}
        >
          {pay ? texts.payNow : links.track}
        </a>
        {order.status === "awaiting_payment" && (
          <Button variant="soft" size="small" data-cancel={order.id} onClick={() => onCancel(order.id)}>
            {texts.cancel}
          </Button>
        )}
      </div>
    </div>
  );
}

/** The orders and bought books of the signed-in customer, above the shop. */
export function MyOrders({ mine, onCancel }: { mine: Orders; onCancel: (id: string) => void }) {
  const texts = useTexts(CATALOG_TEXTS);
  const links = useTexts(LINKS);
  const { language } = useLanguage();
  const orders = mine.orders.filter((order) => order.status !== "cancelled");
  if (!orders.length && !mine.books.length) return null;
  const books = [...mine.books].sort((a, b) => a.code.localeCompare(b.code));
  return (
    <section id="mine" className="scroll-mt-20 py-[30px]">
      <h2 className="mt-0 mb-1.5 text-[clamp(28px,3.4vw,42px)]/tight font-bold">{texts.mine}</h2>
      {books.length > 0 && (
        <>
          <h3 className="mb-2 text-[19px] font-bold">{texts.myBooks}</h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))] gap-2.5">
            {books.map((book) => (
              <div
                key={book.band}
                className="it flex items-center gap-2.5 rounded-[14px] border border-line bg-white p-2.5"
              >
                <Cover band={book.band} className="h-16 w-[46px] rounded" />
                <div className="flex-1">
                  <b dir="ltr">{book.code}</b>
                  <div lang="de" className="font-latin text-[14px]">
                    {book.title}
                  </div>
                </div>
                {book.ready ? (
                  <a
                    href={pdfPath(book.band, language)}
                    download
                    className={buttonClass({ variant: "gold", size: "small" })}
                  >
                    {texts.download}
                  </a>
                ) : (
                  <span className="rounded-full bg-[#f3f5fb] px-2.5 py-1 text-[13px] text-[#5d6678]">
                    {texts.preparing}
                  </span>
                )}
              </div>
            ))}
          </div>
        </>
      )}
      {orders.length > 0 && (
        <>
          <h3 className="mt-[18px] mb-2 text-[19px] font-bold">{texts.orders}</h3>
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} onCancel={onCancel} />
          ))}
          <p>
            <a href="/shop/orders/" className="underline">
              {links.all}
            </a>
          </p>
        </>
      )}
    </section>
  );
}
