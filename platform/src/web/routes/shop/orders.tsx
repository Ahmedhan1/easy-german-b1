import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import type { MyOrders } from "../../../shop/types";
import { useToast } from "../../components/toast";
import { OrderDetail } from "../../features/shop/order-detail";
import { OrderList } from "../../features/shop/order-list";
import { EmptyCard, PageLoading } from "../../features/shop/parts";
import { cancelOrder, getOrders, signInPath } from "../../features/shop/shop-api";
import { ORDER_TEXTS } from "../../features/shop/texts-orders";
import { useCatalog } from "../../features/shop/use-catalog";
import { useLanguage, useTexts } from "../../lib/language";
import { usePageReady } from "../../lib/page-ready";

function OrdersPage() {
  usePageReady();
  const texts = useTexts(ORDER_TEXTS);
  const { language } = useLanguage();
  const catalog = useCatalog();
  const [mine, setMine] = useState<MyOrders | null>();
  const [toast, showToast] = useToast();

  const reload = useCallback(async () => {
    const result = await getOrders(language);
    // a failed check in the background keeps what is on the screen
    setMine((known) => (result.ok ? result : (known ?? null)));
  }, [language]);
  useEffect(() => void reload(), [reload]);

  const onCancel = async (id: string) => {
    if (!confirm(texts.cancelQuestion)) return;
    await cancelOrder(language, id);
    await reload();
  };

  const content = () => {
    if (catalog === undefined || mine === undefined) {
      return (
        <>
          <h1 className="sr-only">{texts.orders}</h1>
          <PageLoading />
        </>
      );
    }
    if (!catalog || !mine) {
      const here = location.pathname + location.search;
      return (
        <>
          <h1 className="sr-only">{texts.orders}</h1>
          <EmptyCard title={texts.signInToSee} href={signInPath(here)} action={texts.signIn} />
        </>
      );
    }
    const id = new URLSearchParams(location.search).get("id");
    if (!id) return <OrderList orders={mine.orders} />;
    const order = mine.orders.find((candidate) => candidate.id === id);
    if (!order) return <EmptyCard title={texts.notFound} href="/shop/orders/" action={texts.all} />;
    return (
      <OrderDetail
        order={order}
        mine={mine}
        instapay={catalog.instapay}
        showToast={showToast}
        reload={reload}
        onCancel={(orderId) => void onCancel(orderId)}
      />
    );
  };
  return (
    <div aria-live="polite" className="mx-auto min-h-screen max-w-[1200px] px-[22px] pt-[22px] pb-[60px]">
      {content()}
      {toast}
    </div>
  );
}

export const Route = createFileRoute("/shop/orders")({ component: OrdersPage });
