import { useLanguage, useTexts } from "../../lib/language";
import type { CoursePackage, SiteConfig } from "../../lib/site-config";
import { monthlyPrice, partsPrice, percentBelow } from "./packages";
import { PACKAGE_TEXTS } from "./texts-packages";

/** Latin digits in every language; German groups them with a point. */
export function useAmount() {
  const { language } = useLanguage();
  return (value: number) => Number(value).toLocaleString(language === "de" ? "de-DE" : "en-US");
}

/** What a month costs, and what the same levels would cost one by one. */
export function PriceNotes({ config, offer }: { config: SiteConfig; offer: CoursePackage }) {
  const texts = useTexts(PACKAGE_TEXTS);
  const { localize } = useLanguage();
  const amount = useAmount();
  const withCurrency = (value: number) => `${amount(value)} ${localize(config.currency)}`;
  const month = monthlyPrice(offer);
  const parts = partsPrice(config.packages ?? [], offer);
  return (
    <>
      {month > 0 && <p className="text-sm text-muted">{texts.perMonth(withCurrency(month))}</p>}
      {parts > 0 && (
        <p className="mt-1.5 w-fit rounded-lg bg-[#e9f6ec] px-2.5 py-1 text-sm font-semibold text-[#17602b]">
          {texts.parts(withCurrency(parts), percentBelow(offer.price_new, parts))}
        </p>
      )}
    </>
  );
}
