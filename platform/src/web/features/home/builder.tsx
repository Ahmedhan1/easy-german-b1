import { useState } from "react";
import { buttonClass } from "../../components/button";
import { Card } from "../../components/card";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { salesPhone } from "../../lib/config";
import { useLanguage, useTexts } from "../../lib/language";
import type { SiteConfig } from "../../lib/site-config";
import { readText } from "../../lib/storage";
import { whatsappLink } from "../../lib/whatsapp";
import { useAmount } from "./package-card";
import { builderLevels, builderTotal } from "./packages";
import { PACKAGE_TEXTS } from "./texts-packages";

const toggled = (list: string[], item: string) =>
  list.includes(item) ? list.filter((other) => other !== item) : [...list, item];

const chip =
  "flex min-w-[120px] cursor-pointer flex-col rounded-[14px] border-2 border-line bg-white px-4 py-3 transition peer-checked:border-gold peer-checked:bg-gold-soft peer-focus-visible:outline-2 peer-focus-visible:outline-navy peer-disabled:cursor-default peer-disabled:opacity-55";

/** A package of one's own: levels and extras with the price at once; the order goes through WhatsApp. */
export function Builder({ config }: { config: SiteConfig }) {
  const { builder: texts, subscribe, soon } = useTexts(PACKAGE_TEXTS);
  const { localize } = useLanguage();
  const amount = useAmount();
  const [levels, setLevels] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const prices = config.builder ?? {};
  const levelPrices = builderLevels(prices, config.packages ?? []);
  const chosen = Object.keys(levelPrices).filter((level) => levels.includes(level));
  const { extras: bought, list, discount, total } = builderTotal(prices, levelPrices, { levels: chosen, extras });
  const currency = localize(config.currency);
  const price = (value: number) => `${amount(value)} ${currency}`;

  const orderText = () => {
    const names = bought.map(({ name }) => localize(name));
    const values: Record<string, string> = {
      package: `${texts.name}: ${[chosen.join(" + "), ...names].join(" + ")}`,
      price: price(total),
      name: "",
      level: readText(() => localStorage, "dd_level") ?? "—",
    };
    return localize(config.wa_buy).replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
  };
  const row = "flex justify-between gap-3 py-1.5 text-[15px] text-muted";
  return (
    <div className="grid grid-cols-[1.3fr_0.9fr] items-start gap-[22px] max-[901px]:grid-cols-1">
      <Card className="min-w-0">
        <h3 className="mb-[0.5em] text-[19px]/[1.25] font-bold">{texts.title}</h3>
        <p className="mb-[1em] text-muted">{texts.lead}</p>
        <fieldset>
          <legend className="mb-2 font-bold">{texts.levels}</legend>
          <div className="flex flex-wrap gap-2.5">
            {Object.entries(levelPrices).map(([level, value]) => (
              <label key={level} className="relative">
                <input
                  type="checkbox"
                  name="lv"
                  value={level}
                  checked={levels.includes(level)}
                  onChange={() => setLevels(toggled(levels, level))}
                  className="peer absolute opacity-0"
                />
                <span className={chip}>
                  <b className="font-latin text-xl font-extrabold">{level}</b>
                  <small className="text-[14.45px] text-muted">{price(value)}</small>
                </span>
              </label>
            ))}
            {!levelPrices.C1 && (
              <label className="relative">
                <input type="checkbox" disabled className="peer absolute opacity-0" />
                <span className={chip}>
                  <b className="font-latin text-xl font-extrabold">C1</b>
                  <small className="text-[14.45px] text-muted">{soon}</small>
                </span>
              </label>
            )}
          </div>
        </fieldset>
        <fieldset className="mt-[22px]">
          <legend className="mb-2 font-bold">{texts.extras}</legend>
          {prices.addons?.map((extra) => (
            <label
              key={extra.id}
              className="mb-2.5 flex cursor-pointer items-center gap-3 rounded-[14px] border-[1.5px] border-line bg-white px-3.5 py-3 has-checked:border-navy has-checked:bg-[#f6f8fc]"
            >
              <input
                type="checkbox"
                name="ad"
                value={extra.id}
                checked={extras.includes(extra.id)}
                onChange={() => setExtras(toggled(extras, extra.id))}
                className="size-6 flex-none accent-navy"
              />
              <span className="min-w-0">{localize(extra.name)}</span>
              <span className="ms-auto font-latin text-[15px] font-bold whitespace-nowrap">
                {price(extra.price)}
                {extra.per_level && <small className="text-muted"> / {texts.perLevel}</small>}
              </span>
            </label>
          ))}
        </fieldset>
      </Card>
      <Card id="sum" aria-live="polite" className="sticky top-[90px] max-[901px]:static">
        <h3 className="mb-[0.5em] text-[19px]/[1.25] font-bold">{texts.total}</h3>
        <p className={row}>
          <span>{texts.levels}</span>
          <span className="font-latin">{chosen.join(" · ") || "—"}</span>
        </p>
        {bought.map((extra) => (
          <p key={extra.id} className={row}>
            <span>{localize(extra.name)}</span>
            <span>{amount(extra.sum)}</span>
          </p>
        ))}
        {discount > 0 && (
          <p className={`${row} text-success!`}>
            <span>
              {texts.discount} ({discount}%)
            </span>
            <span dir="ltr">−{amount(list - total)}</span>
          </p>
        )}
        <p className="mt-2 flex justify-between gap-3 border-t border-line pt-3 pb-1.5 text-lg font-bold">
          <span>{texts.total}</span>
          <span>{price(total)}</span>
        </p>
        {discount > 0 && (
          <p className="text-sm text-muted">
            {texts.insteadOf} <s>{amount(list)}</s>
          </p>
        )}
        {chosen.length ? (
          <a
            href={whatsappLink(salesPhone(config)?.number ?? "", orderText())}
            target="_blank"
            rel="noopener"
            className={buttonClass({ variant: "gold", className: "mt-4 w-full" })}
          >
            <WhatsAppMark className="size-[19px]" /> {subscribe}
          </a>
        ) : (
          <p className="my-[1em] text-muted">{texts.pick}</p>
        )}
      </Card>
    </div>
  );
}
