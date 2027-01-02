import { Download, GraduationCap } from "lucide-react";
import { useEffect } from "react";
import type { Catalog, MyOrders, Order, OrderStatus } from "../../../shop/types";
import { Button, buttonClass } from "../../components/button";
import { CopyButton } from "../../components/copy-button";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { dateAndTime, longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { Cover } from "./cover";
import { ITEM_COVER, ItemRow, Section, Stepper, SummaryRow, TwoColumns } from "./parts";
import { Payment } from "./payment";
import { priceText } from "./price-text";
import { pdfPath, wasReturned } from "./shop-api";
import { ABROAD_TEXTS, ORDER_TEXTS } from "./texts-orders";

const REVIEW_CHECK_MS = 30_000;

/** The step of the timeline an order is at; 4 = everything is done. */
const REACHED: Record<OrderStatus, number> = {
  awaiting_payment: 1,
  info: 1,
  rejected: 1,
  review: 2,
  approved: 4,
  cancelled: 0,
};
const HERO: Record<OrderStatus, string> = {
  approved: "g from-[#e9f8f0] to-[#d4f1e2]",
  review: "b from-[#eaf1ff] to-[#dbe6ff]",
  awaiting_payment: "a from-[#fff7dd] to-[#ffedb3]",
  info: "r from-[#ffedef] to-[#ffd9de]",
  rejected: "r from-[#ffedef] to-[#ffd9de]",
  cancelled: "x from-[#f3f5fb] to-[#f3f5fb]",
};
const FILLED = ["w-0", "w-1/3", "w-2/3", "w-full"];

function Timeline({ order }: { order: Order }) {
  const texts = useTexts(ORDER_TEXTS);
  const abroad = useTexts(ABROAD_TEXTS);
  const { language } = useLanguage();
  const reached = REACHED[order.status];
  const cancelled = order.status === "cancelled";
  const dates = [
    order.created,
    order.paid_at,
    order.status === "review" ? null : order.decided_at,
    order.status === "approved" ? order.decided_at : null,
  ];
  return (
    <div
      className={`tl relative mb-3.5 rounded-[18px] border border-line bg-white px-[18px] pt-[18px] pb-3 ${cancelled ? "opacity-55" : ""}`}
    >
      <div className="absolute inset-x-[calc(12.5%+4px)] top-[33px] h-1 rounded bg-[#eef1f7]">
        <i className={`block h-full rounded bg-[#16a34a] ${FILLED[Math.min(reached, 3)]}`} />
      </div>
      <ol className="relative m-0 grid list-none grid-cols-4 p-0">
        {texts.timeline.map((step, index) => {
          const done = index < reached;
          const active = index === reached && !cancelled;
          const dot = done
            ? "bg-[#15803d] text-white"
            : active
              ? wasReturned(order)
                ? "bg-[#dc2626] text-white shadow-[0_0_0_4px_rgb(220_38_38/.2)]"
                : "bg-deep text-white shadow-[0_0_0_4px_rgb(245_183_0/.45)]"
              : "bg-[#eef1f7] shadow-[0_0_0_1px_#e3e7ef]";
          return (
            <li
              key={step}
              aria-current={active ? "step" : undefined}
              className={`flex flex-col items-center gap-1 text-center text-[13.5px] max-[901px]:text-xs ${done ? "done text-[#0a7a45]" : active ? "text-deep" : "text-[#5d6678]"}`}
            >
              <span
                className={`grid size-[34px] place-items-center rounded-full border-3 border-white font-extrabold ${dot}`}
              >
                {done ? "✓" : index + 1}
              </span>
              <b>{index === 1 && order.abroad && order.status === "review" ? abroad.timeline : step}</b>
              <small className="min-h-[1.2em] text-[#5d6678] max-[901px]:text-[11px]">
                {dateAndTime(dates[index] ?? null, language)}
              </small>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** What an approved order opens: the platform for a subscription, the files for books. */
function Unlocked({ order, mine }: { order: Order; mine: MyOrders }) {
  const texts = useTexts(ORDER_TEXTS);
  const { language } = useLanguage();
  if (order.status !== "approved") return null;
  return (
    <section className="rounded-[20px] border border-line bg-white p-[26px] shadow-card">
      {order.kind === "package" ? (
        <a href={order.child ? "/parent/" : "/app/"} className={buttonClass({ variant: "gold" })}>
          {texts.openApp}
        </a>
      ) : (
        <div className="dls grid gap-2.5">
          {mine.books
            .filter((book) => order.bands.includes(book.band))
            .map((book) => (
              <div key={book.band} className="flex items-center gap-2.5">
                <Cover band={book.band} className="h-15 w-11 rounded-[5px]" />
                <div className="min-w-0 flex-1">
                  <bdi dir="ltr" className="font-bold">
                    {book.code}
                  </bdi>
                  <div lang="de" className="text-[14px] text-muted">
                    {book.title}
                  </div>
                </div>
                {book.ready ? (
                  <a
                    href={pdfPath(book.band, language)}
                    download
                    className={buttonClass({ variant: "gold", size: "small" })}
                  >
                    <Download aria-hidden className="size-[19px]" /> {texts.download}
                  </a>
                ) : (
                  <span className="rounded-full bg-[#f3f5fb] px-2.5 py-1 text-[13px]">…</span>
                )}
              </div>
            ))}
        </div>
      )}
    </section>
  );
}

interface OrderDetailProps {
  order: Order;
  mine: MyOrders;
  instapay: Catalog["instapay"];
  showToast: (tone: "error" | "success", text: string) => void;
  reload: () => Promise<void>;
  onCancel: (id: string) => void;
}

export function OrderDetail({ order, mine, instapay, showToast, reload, onCancel }: OrderDetailProps) {
  const texts = useTexts(ORDER_TEXTS);
  const abroad = useTexts(ABROAD_TEXTS);
  const { language } = useLanguage();
  const inReview = order.status === "review";
  useEffect(() => {
    if (!inReview) return;
    const timer = setInterval(() => void reload(), REVIEW_CHECK_MS);
    return () => clearInterval(timer);
  }, [inReview, reload]);

  const amount = priceText(order.total, order.unit);
  const method = order.abroad ? abroad.title : order.method === "whatsapp" ? texts.whatsapp : texts.instapay;
  const id = (
    <bdi dir="ltr" className="font-bold">
      {order.id}
    </bdi>
  );
  const aside = (
    <>
      <h2 className="m-0 text-[19px] font-bold">{texts.summary}</h2>
      <SummaryRow label={texts.number}>
        <bdi dir="ltr">{order.id}</bdi> <CopyButton value={order.id} label={texts.number} />
      </SummaryRow>
      <SummaryRow label={texts.method}>{method}</SummaryRow>
      <SummaryRow tone="total" label={texts.total}>
        {amount}
      </SummaryRow>
      {order.status === "awaiting_payment" && (
        <Button variant="soft" className="w-full" data-cancel={order.id} onClick={() => onCancel(order.id)}>
          {texts.cancel}
        </Button>
      )}
      <div className="grid justify-items-start gap-1.5 border-t border-line pt-2.5">
        <b>{texts.help}</b>
        <p className="m-0 text-[14px] text-muted">{texts.helpHint}</p>
        <a
          href={order.support || order.wa}
          target="_blank"
          rel="noopener"
          className={buttonClass({ variant: "whatsapp", size: "small" })}
        >
          <WhatsAppMark className="size-[19px]" /> WhatsApp
        </a>
      </div>
      <a href="/shop/orders/" className="text-[14px] underline max-[901px]:min-h-11 max-[901px]:content-center">
        {texts.all}
      </a>
    </>
  );
  return (
    <>
      {new URLSearchParams(location.search).has("new") && <Stepper current={2} />}
      <nav aria-label={texts.orders} className="mb-2.5 text-[14px]">
        <a href="/shop/orders/" className="text-[#2a4bd7] underline">
          {texts.orders}
        </a>{" "}
        › <bdi dir="ltr">{order.id}</bdi>
      </nav>
      <div
        className={`hero mb-3.5 flex flex-wrap items-start justify-between gap-4 rounded-[20px] bg-linear-135 px-[22px] py-5 text-deep ${HERO[order.status]}`}
      >
        <div className="min-w-0 flex-[1_1_260px]">
          <div className="text-[14px]">
            {texts.number} {id} · {texts.placed} {longDate(order.created, language)}
          </div>
          <h1 className="mt-1.5 mb-1 text-[clamp(22px,3.2vw,30px)]/tight font-bold">{texts.status[order.status]}</h1>
          <p className="m-0 max-w-[640px]">
            {order.abroad && inReview ? abroad.reported : texts.statusHint[order.status]}
          </p>
        </div>
        <div className="flex flex-col items-center rounded-[14px] bg-white px-4 py-2.5">
          <small>{texts.total}</small>
          <b className="text-[24px]">{amount}</b>
        </div>
      </div>
      <Timeline order={order} />
      {wasReturned(order) && order.admin_note && (
        <div className="mb-3.5 rounded-[20px] border-2 border-[#f5c2c9] bg-[#fff5f6] p-[26px]">
          <b>{texts.ourNote}:</b> {order.admin_note}
        </div>
      )}
      <TwoColumns aside={aside}>
        <Payment order={order} instapay={instapay} showToast={showToast} onChange={reload} />
        <Unlocked order={order} mine={mine} />
        <Section title={texts.content}>
          {order.items.map((item) => {
            const band = item.band ?? item.bands?.[0];
            return (
              <ItemRow
                key={item.title}
                image={
                  band ? (
                    <Cover band={band} className={ITEM_COVER} />
                  ) : (
                    <div className="grid h-[66px] w-12 flex-none place-items-center rounded-md bg-[#f3f5fb]">
                      <GraduationCap aria-hidden className="size-[22px]" />
                    </div>
                  )
                }
                title={item.title}
                kind={
                  <span className="text-[14px] text-muted">
                    {order.kind === "package" ? texts.subscription : "PDF"}
                  </span>
                }
                price={typeof item.price === "number" && <b>{priceText(item.price, order.unit)}</b>}
              />
            );
          })}
        </Section>
      </TwoColumns>
    </>
  );
}
