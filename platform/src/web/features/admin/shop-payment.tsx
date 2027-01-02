import { MOST_RENEWAL_PERCENT, RENEWAL_DAYS } from "../../../shared/renewal";
import { AppCard } from "../../app/ui";
import { Field, NumberField, SMALL, THREE, TWO } from "./kit";
import type { Exchange, ShopDraft } from "./shop-settings";

/** The three Egyptian prices a price abroad is given for (src/shop/money.ts). */
const PLANS = ["999 ج.م", "2,999 ج.م", "9,999 ج.م"];
const HEADING = "mt-4 mb-1 text-[17px] font-bold";

function PricesAbroad({ fx, onChange }: { fx: Exchange; onChange: (part: Partial<Exchange>) => void }) {
  return (
    <>
      <h3 className="mt-0">الأسعار برة مصر</h3>
      <p className={`${SMALL} text-muted`}>
        السعر = سعر مصر ÷ سعر الدولار × (1 + النسبة)، وبعدين بعملة البلد. حدّث سعر الدولار كل فترة.
      </p>
      <div className={TWO}>
        <NumberField
          label="سعر الدولار بالجنيه"
          step="0.01"
          min="10"
          id="fxe"
          value={fx.egp}
          onNumber={(egp) => onChange({ egp })}
        />
        <NumberField
          label="الزيادة عن سعر مصر (%)"
          min="0"
          max="100"
          id="fxp"
          value={fx.pct}
          onNumber={(pct) => onChange({ pct })}
        />
      </div>
      <h4 className="mt-3 mb-1">أسعار الباقات برة مصر</h4>
      <p className={`${SMALL} text-muted`}>
        باقاتنا ليها أسعار ثابتة بالدولار والريال من صفحة «الباقات والأسعار»، وباقي العملات بتتحسب من الدولار. الأرقام
        دي بس للباقة اللي ماكتبتش لها سعر برة: كام سعرها لو سعرها في مصر 999 أو 2,999 أو 9,999 ج.م، واللي بينهم على
        الخط.
      </p>
      {Object.entries(fx.plan).map(([currency, prices]) => (
        <div key={currency} className={THREE}>
          {PLANS.map((plan, place) => (
            <NumberField
              key={plan}
              label={`${currency === "SAR" ? "السعودية والإمارات" : "الدولار"} · ${plan}`}
              step="any"
              data-fxp={currency}
              value={prices[place]}
              onNumber={(price) =>
                onChange({ plan: { ...fx.plan, [currency]: prices.map((old, at) => (at === place ? price : old)) } })
              }
            />
          ))}
        </div>
      ))}
      <details className="mt-3">
        <summary className="cursor-pointer py-1.5">سعر كل عملة (كام وحدة في الدولار)</summary>
        <div className={THREE}>
          {Object.entries(fx.rates)
            .filter(([currency]) => currency !== "USD")
            .map(([currency, rate]) => (
              <NumberField
                key={currency}
                label={currency}
                step="any"
                data-fx={currency}
                value={rate}
                onNumber={(value) => onChange({ rates: { ...fx.rates, [currency]: value } })}
              />
            ))}
        </div>
      </details>
    </>
  );
}

const NO_APPS = { name: "", phone: "", how: "" };

/** Prices abroad, and where the money goes: what a customer sees after an order. */
export function ShopPayment({
  draft,
  usdReady,
  onChange,
}: {
  draft: ShopDraft;
  usdReady: boolean;
  onChange: (part: Partial<ShopDraft>) => void;
}) {
  const { instapay, apps = NO_APPS, note = {}, fx } = draft;
  const changeApps = (part: Partial<typeof apps>) => onChange({ apps: { ...apps, ...part } });
  const changeInstapay = (part: Partial<typeof instapay>) => onChange({ instapay: { ...instapay, ...part } });
  return (
    <div id="st_pay">
      <AppCard className="mb-3.5">
        <PricesAbroad fx={fx} onChange={(part) => onChange({ fx: { ...fx, ...part } })} />
        <h3 className={HEADING}>خصم التجديد</h3>
        <p className={`${SMALL} text-muted`}>
          بيتحسب لوحده من السعر الحالي لما الطالب يجدد نفس الباقة، أو ينقل من مستوى لمستوى في الدراسة الذاتية، لحد{" "}
          {RENEWAL_DAYS} يوم بعد نهاية اشتراكه. أقصى نسبة {MOST_RENEWAL_PERCENT}% عشان الباقة تفضل مغطية أجر المدرب.
        </p>
        <NumberField
          label="الخصم (%)"
          min="0"
          max={String(MOST_RENEWAL_PERCENT)}
          id="fxr"
          value={fx.renewal}
          onNumber={(renewal) => onChange({ fx: { ...fx, renewal } })}
        />
        <h3 className={HEADING}>المستلم في Taptap Send وتطبيقات التحويل</h3>
        <p className={`${SMALL} text-muted`}>
          فاضي = العميل بيطلب البيانات منك على واتساب. البيانات دي بتظهر للعميل المسجّل بعد ما يعمل طلب بس.
        </p>
        <div className={TWO}>
          <Field
            label="اسم المستلم (بالإنجليزي زي البطاقة)"
            german
            id="apn"
            value={apps.name}
            onChange={({ target }) => changeApps({ name: target.value })}
          />
          <Field
            label="رقم المحفظة أو الحساب"
            german
            id="app"
            value={apps.phone}
            onChange={({ target }) => changeApps({ phone: target.value })}
          />
        </div>
        <Field
          label="ملاحظة للعميل (اختياري)"
          id="aph"
          value={apps.how}
          onChange={({ target }) => changeApps({ how: target.value })}
        />
        <h3 className={HEADING}>التحويل البنكي بالدولار</h3>
        <p>
          {usdReady
            ? "✓ تم التحقق من صيغة بيانات التحويل"
            : "بيانات التحويل غير متاحة. راجع إعداد USD_BANK_JSON في الخادم."}
        </p>
        <p>
          الإيصال يُرسل على واتساب المتجر أو رقم المبيعات. ظهور «مستني المراجعة» يعني إن العميل بلّغ عن التحويل. راجع حساب
          البنك وطابق المبلغ ورقم الطلب قبل التفعيل.
        </p>
      </AppCard>
      <AppCard>
        <h3 className="mt-0">InstaPay</h3>
        <div className={TWO}>
          <Field
            label="عنوان InstaPay (IPA)"
            german
            id="ih"
            placeholder="name@instapay"
            value={instapay.handle}
            onChange={({ target }) => changeInstapay({ handle: target.value })}
          />
          <Field
            label="رقم الموبايل/المحفظة المرتبط"
            german
            id="ip"
            placeholder="01xxxxxxxxx"
            value={instapay.phone}
            onChange={({ target }) => changeInstapay({ phone: target.value })}
          />
          <Field
            label="لينك الدفع (اختياري، يبدأ بـ https://)"
            german
            id="il"
            placeholder="https://ipn.eg/S/..."
            value={instapay.link}
            onChange={({ target }) => changeInstapay({ link: target.value })}
          />
          <Field
            label="اسم صاحب الحساب (بيظهر للعميل عشان يتأكد)"
            id="in"
            value={instapay.name}
            onChange={({ target }) => changeInstapay({ name: target.value })}
          />
        </div>
        <h3 className={HEADING}>واتساب الطلبات</h3>
        <Field
          label="الرقم اللي بتوصله رسايل الطلبات (فاضي = أول رقم مبيعات عليه واتساب)"
          german
          id="sw"
          placeholder="01xxxxxxxxx"
          value={draft.whatsapp}
          onChange={({ target }) => onChange({ whatsapp: target.value })}
        />
        <h3 className={HEADING}>ملاحظة تظهر في صفحة المتجر (اختياري)</h3>
        <div className={THREE}>
          {(
            [
              ["ar", "na", "عربي"],
              ["en", "ne", "English"],
              ["de", "nd", "Deutsch"],
            ] as const
          ).map(([language, id, name]) => (
            <Field
              key={language}
              label={name}
              german={language !== "ar"}
              id={id}
              value={note[language] ?? ""}
              onChange={({ target }) => onChange({ note: { ...note, [language]: target.value } })}
            />
          ))}
        </div>
      </AppCard>
    </div>
  );
}
