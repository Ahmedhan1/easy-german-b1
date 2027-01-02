import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard } from "../../app/ui";
import { type Texts, textIn, withText } from "./content";
import { Check, Field, type Note, Notice, noteOf, SaveBar, THREE, useContentLanguage } from "./kit";

interface Addon {
  id: string;
  name: Texts<string>;
  price: number;
  per_level: boolean;
}
export interface Builder {
  levels: Record<string, number>;
  addons: Addon[];
  /** Per cent, by the number of levels. */
  discounts?: Record<string, number>;
  /** Fixed prices abroad, by level or extra. */
  abroad?: Record<string, Record<string, number>>;
}

const CURRENCIES = [
  ["USD", "بالدولار"],
  ["SAR", "بالريال (السعودية والإمارات)"],
] as const;
/** The same levels and extras in dollars and riyals; an empty one is worked out from the pounds. */
function PricesAbroad({ prices, change }: { prices: Builder; change: (part: Partial<Builder>) => void }) {
  const names: [string, string][] = [
    ...Object.keys(prices.levels).map((level): [string, string] => [level, level]),
    ...prices.addons.map(({ id, name }): [string, string] => [id, textIn(name, "ar") ?? id]),
  ];
  return CURRENCIES.map(([currency, title]) => (
    <AppCard key={currency} className="mt-3">
      <b>الأسعار {title}</b>
      <div className="grid grid-cols-4 items-end gap-3 max-[861px]:grid-cols-2">
        {names.map(([id, label]) => (
          <Field
            key={id}
            label={label}
            type="number"
            data-abroad={`${currency}-${id}`}
            value={prices.abroad?.[currency]?.[id] ?? ""}
            placeholder="محسوب"
            onChange={({ target }) => {
              const { [id]: _, ...others } = prices.abroad?.[currency] ?? {};
              const price = Number(target.value);
              const now = price > 0 ? { ...others, [id]: price } : others;
              change({ abroad: { ...prices.abroad, [currency]: now } });
            }}
          />
        ))}
      </div>
    </AppCard>
  ));
}

/** The prices of the packages that visitors put together themselves. */
export function BuilderPage({ host, start }: { host: AdminHost; start: Builder }) {
  const [prices, setPrices] = useState(start);
  const [language, languageBar] = useContentLanguage();
  const [note, setNote] = useState<Note>();
  const { levels, addons, discounts } = prices;
  const change = (part: Partial<Builder>) => {
    setPrices({ ...prices, ...part });
    setNote(undefined);
  };
  const changeAddon = (addon: Addon, part: Partial<Addon>) =>
    change({ addons: addons.map((other) => (other === addon ? { ...addon, ...part } : other)) });
  return (
    <>
      <h2>صمّم باقتك – الأسعار</h2>
      <p className="text-muted">
        الزائر بيختار المستويات والإضافات، والسعر بيتحسب من هنا. الإضافة "لكل مستوى" بتتضرب في عدد المستويات.
      </p>
      {languageBar}
      <AppCard>
        <b>سعر كل مستوى</b>
        <div className="grid grid-cols-4 gap-3 max-[861px]:grid-cols-2">
          {Object.entries(levels).map(([level, price]) => (
            <Field
              key={level}
              label={level}
              type="number"
              data-lv={level}
              value={price}
              onChange={({ target }) => change({ levels: { ...levels, [level]: Number(target.value) } })}
            />
          ))}
        </div>
      </AppCard>
      <AppCard className="mt-3">
        <b>الإضافات</b>
        {addons.map((addon) => (
          <div key={addon.id} className="grid grid-cols-[2fr_1fr_1fr_auto] items-end gap-3 max-[861px]:grid-cols-1">
            <Field
              label="الاسم"
              german={language !== "ar"}
              data-k="name"
              value={textIn(addon.name, language) ?? ""}
              onChange={({ target }) => changeAddon(addon, { name: withText(addon.name, language, target.value) })}
            />
            <Field
              label="السعر"
              type="number"
              data-k="price"
              value={addon.price}
              onChange={({ target }) => changeAddon(addon, { price: Number(target.value) })}
            />
            <div className="pb-3">
              <Check
                data-k="per_level"
                checked={addon.per_level}
                onChange={({ target }) => changeAddon(addon, { per_level: target.checked })}
              >
                لكل مستوى
              </Check>
            </div>
            <div className="mb-2">
              <AppButton
                variant="soft"
                data-rma={addon.id}
                onClick={() => change({ addons: addons.filter((other) => other !== addon) })}
              >
                حذف
              </AppButton>
            </div>
          </div>
        ))}
        <div className="mt-2.5">
          <AppButton
            variant="soft"
            id="adda"
            onClick={() =>
              change({
                addons: [
                  ...addons,
                  { id: `x${Date.now().toString(36)}`, name: { ar: "إضافة جديدة" }, price: 0, per_level: false },
                ],
              })
            }
          >
            + إضافة
          </AppButton>
        </div>
      </AppCard>
      <AppCard className="mt-3">
        <b>خصم حسب عدد المستويات (%)</b>
        <div className={THREE}>
          {[2, 3, 4].map((count) => (
            <Field
              key={count}
              label={`${count} مستويات`}
              type="number"
              data-disc={count}
              value={discounts?.[count] || 0}
              onChange={({ target }) => change({ discounts: { ...discounts, [count]: Number(target.value) } })}
            />
          ))}
        </div>
      </AppCard>
      <PricesAbroad prices={prices} change={change} />
      <SaveBar>
        <AppButton
          variant="gold"
          id="saveB"
          onClick={async () => setNote(noteOf(await host.send("settings", { builder: prices }, "PUT"), "اتحفظ ✓"))}
        >
          حفظ
        </AppButton>
        <Notice id="bm" note={note} />
      </SaveBar>
    </>
  );
}
