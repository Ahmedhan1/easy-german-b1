import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appButton, appInput } from "../../app/ui";
import { German } from "../student/parts";
import { AGAIN_QUESTION, AgainChoice } from "./again";
import { LEVELS } from "./content";
import { Check, cairoTime, SMALL, TWO } from "./kit";
import { currencyOf, type Order, POSSIBLE, paidBy, STATUSES, subscriptionOf } from "./orders";

type Action = keyof typeof POSSIBLE | "revoke";
interface Decided {
  /** Only for a package with a trainer; null when there is none to give. */
  trainer?: { name: string; auto: boolean } | null;
  books_ok?: boolean;
  wa_customer?: string;
}

function Facts({ order }: { order: Order }) {
  const { name, uname, phone, uphone, email, uemail, payer_ref, paid_at } = order;
  const address = email || uemail;
  return (
    <div>
      👤 <b>{name || uname}</b>
      <br />📱 <German>{phone || uphone}</German>
      {address && (
        <>
          <br />
          ✉️ <German>{address}</German>
        </>
      )}
      <br />💳 {paidBy(order)}
      {payer_ref && (
        <>
          {" "}
          · مرجع:{" "}
          <b>
            <German>{payer_ref}</German>
          </b>
        </>
      )}
      {paid_at && (
        <>
          <br />🧾 الإيصال اترفع {cairoTime(paid_at)}
        </>
      )}
    </div>
  );
}

function Ordered({ order, codes }: { order: Order; codes: Map<number, string> }) {
  const { items, bands, note, admin_note } = order;
  const plan = subscriptionOf(order);
  const levels = plan?.manual ? "المستوى بتحدده إنت" : `المستويات: ${(plan?.levels ?? []).join(" + ")}`;
  return (
    <div>
      {items.map(({ title, price }) => (
        <div key={title}>
          • <bdi>{title}</bdi> – {price} {currencyOf(order)}
        </div>
      ))}
      <div className="text-muted">
        {plan
          ? `🎓 اشتراك: ${levels} · ${plan.months} شهر · ${plan.sessions} سيشن${plan.trainer ? " · ترينر" : ""}`
          : `الكتب اللي هتتفتح: ${bands.map((band) => codes.get(band) ?? band).join("، ")}`}
      </div>
      {note && <div>📝 {note}</div>}
      {admin_note && <div className="text-muted">ملاحظة الإدارة: {admin_note}</div>}
    </div>
  );
}

/** An order with what the customer sent, and what the team can do with it. */
export function OrderCard({
  host,
  order,
  codes,
  onChanged,
}: {
  host: AdminHost;
  order: Order;
  codes: Map<number, string>;
  onChanged: () => Promise<void>;
}) {
  const { id, status, created, total, receipt_key, had, wa_customer } = order;
  const plan = subscriptionOf(order);
  const [levels, setLevels] = useState(plan?.levels ?? []);
  const [months, setMonths] = useState(plan?.months ?? 0);
  const [sessions, setSessions] = useState(plan?.sessions ?? 0);
  const [fresh, setFresh] = useState(false);
  const [busy, setBusy] = useState(false);
  const { name, look } = STATUSES[status] ?? { name: status, look: "border-[#ddd] bg-white" };
  const can = (action: keyof typeof POSSIBLE) => POSSIBLE[action].includes(status);

  async function send(action: Action, more: object = {}): Promise<(Decided & { ok: boolean }) | undefined> {
    setBusy(true);
    const result = await host.send<Decided>("shop/order", { id, action, ...more });
    setBusy(false);
    if (result.ok) return result;
    host.notify(`✗ ${result.error ?? "فشل"}`, false);
  }
  async function approve() {
    if (plan && !levels.length) return host.notify("✗ اختار المستوى اللي هيتفتح للطالب", false);
    const question = plan
      ? `تأكيد إن فلوس الطلب ${id} وصلت؟\nهيتفعّل للطالب: ${levels.join(" + ")} لمدة ${months} شهر و${sessions} سيشن.${fresh ? `\n\n${AGAIN_QUESTION}` : ""}`
      : `تأكيد إن فلوس الطلب ${id} وصلت؟\nالكتب هتتفتح للعميل فورًا للتحميل.`;
    if (!(await host.ask(question))) return;
    const result = await send("approve", plan && { levels, months, sessions, fresh });
    if (!result) return;
    const { trainer, books_ok, wa_customer: message } = result;
    if (plan && trainer !== undefined)
      host.notify(
        trainer
          ? `👤 الترينر: ${trainer.name}${trainer.auto ? " (اتعيّن تلقائي – الأقل طلاب. تقدر تغيّره من «الطلاب»)" : ""}`
          : "⚠️ الباقة فيها ترينر شخصي، بس مفيش ترينر مفعّل. ضيف ترينر واختاره للطالب من «الطلاب».",
        !!trainer,
      );
    if (plan && books_ok === false)
      host.notify(
        "⚠️ الاشتراك اتفعّل، بس الكتب ما اتفتحتش على موقع الكتب. افتح «الطلاب» واضغط «🔁 إعادة فتح الكتب».",
        false,
      );
    else
      host.notify(
        plan ? "✓ الاشتراك اتفعّل والمستويات اتفتحت للطالب." : "✓ اتفعّل. الكتب ظهرت للعميل في صفحة المتجر.",
        true,
      );
    if (message && (await host.ask("تبعت للعميل رسالة واتساب إن طلبه اتفعّل؟")))
      window.open(message, "_blank", "noopener");
    await onChanged();
  }
  /** The customer reads the note. */
  async function answer(action: "reject" | "info", question: string) {
    const note = await host.askText(question);
    if (note === null || !(await send(action, { note }))) return;
    host.notify("✓ اتحفظ", true);
    await onChanged();
  }
  async function revoke() {
    if (!(await host.ask("تسحب الكتب من العميل؟ مش هيقدر يحمّلها تاني."))) return;
    if (!(await send("revoke"))) return;
    host.notify("✓ اتحفظ", true);
    await onChanged();
  }
  const button = (action: Action) => ({ "data-sa": action, "data-id": id, disabled: busy });
  return (
    <section id={`o_${id}`} className={`card mb-2.5 rounded-[14px] border border-solid p-5 max-[900px]:p-4 ${look}`}>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <b>
            <German>{id}</German>
          </b>{" "}
          · {name} · <span className={`${SMALL} text-muted`}>{cairoTime(created)}</span>
        </div>
        <b className="text-[20px]">
          {total} {currencyOf(order)}
        </b>
      </div>
      <div className={`${TWO} ${SMALL} mt-2 wrap-anywhere`}>
        <Facts order={order} />
        <Ordered order={order} codes={codes} />
      </div>
      {plan && can("approve") && (
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
          {LEVELS.map((level) => (
            <Check
              key={level}
              data-plv={id}
              value={level}
              checked={levels.includes(level)}
              onChange={({ target }) =>
                setLevels(LEVELS.filter((one) => (one === level ? target.checked : levels.includes(one))))
              }
            >
              {level}
            </Check>
          ))}
          <label className={`${SMALL} inline-flex items-center gap-1.5`}>
            شهور
            <span className="w-20">
              <input
                type="number"
                min="1"
                max="24"
                data-pmo={id}
                value={months || ""}
                onChange={({ target }) => setMonths(Number(target.value))}
                className={appInput}
              />
            </span>
          </label>
          <label className={`${SMALL} inline-flex items-center gap-1.5`}>
            سيشنز
            <span className="w-20">
              <input
                type="number"
                min="0"
                max="200"
                data-pss={id}
                value={sessions}
                onChange={({ target }) => setSessions(Number(target.value))}
                className={appInput}
              />
            </span>
          </label>
          {had && <AgainChoice name={`fro${id}`} again={fresh} onChange={setFresh} />}
        </div>
      )}
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        {receipt_key ? (
          <a href={`/api/admin/shop/receipt?id=${id}`} target="_blank" rel="noopener" className={appButton("navy")}>
            🧾 عرض الإيصال
          </a>
        ) : (
          <span className={`${SMALL} text-muted`}>مفيش إيصال مرفوع (ممكن يكون بعته على واتساب)</span>
        )}
        {can("approve") && (
          <AppButton variant="gold" {...button("approve")} onClick={approve}>
            ✓ تأكيد الدفع وتفعيل {plan ? "الاشتراك" : "الكتب"}
          </AppButton>
        )}
        {can("info") && (
          <AppButton
            variant="soft"
            {...button("info")}
            onClick={() =>
              answer(
                "info",
                "محتاج إيه من العميل؟ (بيظهر له ويتبعتله رسالة). مثال: الإيصال مش واضح، ارفع صورة أوضح فيها رقم العملية.",
              )
            }
          >
            🧾 اطلب إيصال/بيانات تانية
          </AppButton>
        )}
        {can("reject") && (
          <AppButton variant="soft" {...button("reject")} onClick={() => answer("reject", "سبب الرفض (بيظهر للعميل):")}>
            رفض
          </AppButton>
        )}
        {status === "approved" && host.isAdmin && !plan && (
          <AppButton variant="soft" {...button("revoke")} onClick={revoke}>
            سحب التفعيل
          </AppButton>
        )}
        {wa_customer && (
          <a href={wa_customer} target="_blank" rel="noopener" className={appButton("soft")}>
            💬 واتساب العميل
          </a>
        )}
      </div>
    </section>
  );
}
