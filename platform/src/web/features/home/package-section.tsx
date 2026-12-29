import { Flame, GraduationCap, type LucideIcon, Rocket, SlidersHorizontal, Star, Zap } from "lucide-react";
import { useState } from "react";
import { Countdown } from "../../components/offer-bar";
import { Eyebrow } from "../../components/section-head";
import { useLanguage, useTexts } from "../../lib/language";
import { type CoursePackage, type SiteConfig, useSiteConfig } from "../../lib/site-config";
import { Builder } from "./builder";
import { PackageCard } from "./package-card";
import { PackageFinder } from "./package-finder";
import { type Category, categoriesOf, inCategory } from "./packages";
import { PACKAGE_TEXTS } from "./texts-packages";
import { tabClass, tabsClass } from "./tour";

const ICONS: Record<Category, LucideIcon> = {
  level: GraduationCap,
  bundle: Rocket,
  kids: Star,
  special: Zap,
  builder: SlidersHorizontal,
};

function Offers({ config }: { config: SiteConfig }) {
  const texts = useTexts(PACKAGE_TEXTS);
  const offers = config.packages ?? [];
  const categories = categoriesOf(offers);
  const [chosen, setChosen] = useState<Category>();
  const [found, setFound] = useState<{ level: string; offers: CoursePackage[] } | null>(null);
  const category = found ? undefined : (chosen ?? categories[0]);
  const shown = found?.offers ?? (category ? inCategory(offers, category) : []);
  return (
    <>
      <PackageFinder offers={offers} count={found?.offers.length} onFind={setFound} />
      <div id="cats" className={tabsClass}>
        {categories.map((name) => {
          const Icon = ICONS[name];
          return (
            <button
              key={name}
              type="button"
              data-c={name}
              aria-pressed={name === category}
              onClick={() => {
                setFound(null);
                setChosen(name);
              }}
              className={tabClass}
            >
              <Icon aria-hidden className="size-[22px]" /> {texts.categories[name]}
            </button>
          );
        })}
      </div>
      {category !== "builder" && (
        <div id="pkGrid" className="grid grid-cols-3 gap-5 max-[1021px]:grid-cols-2 max-[641px]:grid-cols-1">
          {shown.map((offer) => (
            <PackageCard key={offer.id} config={config} offer={offer} foundFor={found?.level} />
          ))}
        </div>
      )}
      {/* stays, so that a selection is not lost while somebody compares */}
      <div id="builder" hidden={category !== "builder"}>
        <Builder config={config} />
      </div>
    </>
  );
}

export function PackageSection() {
  const texts = useTexts(PACKAGE_TEXTS);
  const { localize } = useLanguage();
  const { config } = useSiteConfig();
  const offer = config?.flash?.active ? config.flash : null;
  return (
    <section id="packages" className="py-24">
      <div className="mx-auto max-w-[1200px] px-[22px]">
        <div className="mb-10 text-center">
          {offer ? (
            <p className="mb-2.5 text-[13.5px] font-bold text-[#8a5e00]">
              <Flame aria-hidden className="inline size-[22px]" /> {localize(offer.label)}
            </p>
          ) : (
            <Eyebrow>{texts.eyebrow}</Eyebrow>
          )}
          <h2 className="mb-[0.5em] text-[clamp(28px,3.4vw,42px)]/[1.25] font-bold text-balance">{texts.title}</h2>
          <p className="mb-3.5 text-[18.5px] text-muted">
            <a href="/test/" className="underline">
              {texts.lead}
            </a>
          </p>
          {offer?.ends_at && (
            <p className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-muted">{texts.endsIn}</span>
              <Countdown until={Date.parse(offer.ends_at)} className="bg-deep" />
            </p>
          )}
        </div>
        {config && <Offers config={config} />}
      </div>
    </section>
  );
}
