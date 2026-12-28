import { useEffect, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton } from "../../app/ui";
import { Figure, Figures, type Note, Notice, noteOf, SaveBar, Switch, useLoaded } from "./kit";
import { OrderCard } from "./order-card";
import { type OrderStatus, type Orders, salesText } from "./orders";
import { ShopPayment } from "./shop-payment";
import { ShopPrices } from "./shop-prices";
import { draftOf, type ShopSettings, shopProblems, shopToSave } from "./shop-settings";

type Tab = "orders" | "prices" | "pay";
const TABS: [Tab, string][] = [
  ["orders", "الطلبات"],
  ["prices", "الأسعار والباقات"],
  ["pay", "الدفع والتواصل"],
];
const FILTERS: [OrderStatus | "", string][] = [
  ["", "الكل"],
  ["review", "مستني المراجعة"],
  ["info", "مستني إيصال تاني"],
  ["awaiting_payment", "مستني الدفع"],
  ["approved", "متفعّل"],
  ["rejected", "مرفوض"],
];

/** `only`: one order, from the link in a message. */
export const ordersPath = (only?: string) => `shop/orders${only ? `?id=${encodeURIComponent(only)}` : ""}`;

function OrderList({
  host,
  data,
  codes,
  only,
  onLoad,
}: {
  host: AdminHost;
  data: Orders;
  codes: Map<number, string>;
  only: string | undefined;
  onLoad: (path: string) => Promise<void>;
}) {
  const [filter, setFilter] = useState<OrderStatus | "">();
  const path = filter === undefined ? ordersPath(only) : `shop/orders?status=${filter}`;
  function show(status: OrderStatus | "") {
    setFilter(status);
    if (only) history.replaceState(null, "", "#");
    void onLoad(`shop/orders?status=${status}`);
  }
  return (
    <div id="st_orders">
      <div className="mb-2.5 flex flex-wrap gap-1.5">
        {FILTERS.map(([status, name]) => {
          const chosen = status === (filter ?? (only ? undefined : ""));
          return (
            <AppButton
              key={status}
              variant={chosen ? "navy" : "soft"}
              aria-pressed={chosen}
              data-sf={status}
              onClick={() => show(status)}
            >
              {name}
            </AppButton>
          );
        })}
      </div>
      <div id="olist">
        {data.orders.length ? (
          data.orders.map((order) => (
            <OrderCard
              key={`${order.id}/${order.status}`}
              host={host}
              order={order}
              codes={codes}
              onChanged={() => onLoad(path)}
            />
          ))
        ) : (
          <p className="text-muted">مفيش طلبات {filter ? "هنا" : "لسه"}.</p>
        )}
      </div>
    </div>
  );
}

export function ShopPage({
  host,
  start,
  settings,
  only,
}: {
  host: AdminHost;
  start: Orders;
  settings: ShopSettings;
  only: string | undefined;
}) {
  const [data, load] = useLoaded(host, ordersPath(only), start);
  const [tab, setTab] = useState<Tab>("orders");
  const [draft, setDraft] = useState(() => draftOf(settings));
  const [note, setNote] = useState<Note>();
  const { notify } = host;
  useEffect(() => {
    if (!only) return;
    const card = document.getElementById(`o_${only}`);
    if (card) card.scrollIntoView({ block: "center" });
    else notify(`الطلب ${only} مش موجود.`, false);
  }, [only, notify]);
  const change = (part: Partial<typeof draft>) => {
    setDraft((old) => ({ ...old, ...part }));
    setNote(undefined);
  };
  const save = async () => {
    const result = await host.send("shop/settings", { shop: shopToSave(draft) }, "PUT");
    setNote(noteOf(result, "اتحفظ ✓ (بيظهر على الموقع خلال دقيقة)"));
  };
  const count = (wanted: OrderStatus) => data.summary.find(({ status }) => status === wanted)?.n ?? 0;
  return (
    <>
      <h2>🛒 المدفوعات: الاشتراكات وكتب الـ PDF</h2>
      <p className="text-muted">
        العميل بيختار كتب أو باقات ← يسجّل دخول ← يعمل الطلب ← يدفع InstaPay ويرفع الإيصال (أو يبعته واتساب ومعاه لينك
        الطلب) ← إنت تراجع هنا وتدوس «تأكيد الدفع وتفعيل الكتب» ← الكتب تظهر له في{" "}
        <a href="/shop/#mine" target="_blank" rel="noopener">
          /shop
        </a>{" "}
        للتحميل. الـ PDF بس، مش الكتاب التفاعلي.
      </p>
      {shopProblems(settings).map((problem) => (
        <div key={problem} className="mb-2 rounded-xl border border-solid border-[#f2d98a] bg-[#fff9e6] px-3.5 py-2.5">
          {problem}
        </div>
      ))}
      <Figures>
        <Figure value={count("review")}>مستني المراجعة</Figure>
        <Figure value={count("awaiting_payment")}>مستني الدفع</Figure>
        <Figure value={count("approved")}>متفعّل</Figure>
        <Figure value={salesText(data)}>إجمالي المبيعات المؤكدة</Figure>
      </Figures>
      <div className="mt-4">
        <Switch choices={TABS} value={tab} onChange={setTab} data="stab" />
      </div>
      {tab === "orders" && (
        <OrderList
          host={host}
          data={data}
          codes={new Map(settings.books.map(({ band, code }) => [band, code]))}
          only={only}
          onLoad={load}
        />
      )}
      {tab === "prices" && <ShopPrices host={host} books={settings.books} draft={draft} onChange={change} />}
      {tab === "pay" && <ShopPayment draft={draft} usdReady={settings.usdReady} onChange={change} />}
      {tab !== "orders" && host.isAdmin && (
        <SaveBar>
          <AppButton variant="gold" id="ssv" onClick={save}>
            حفظ الأسعار والإعدادات
          </AppButton>
          <Notice id="ssm" note={note} />
        </SaveBar>
      )}
    </>
  );
}
