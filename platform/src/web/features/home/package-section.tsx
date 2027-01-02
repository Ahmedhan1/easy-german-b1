import { Check, Flame } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Countdown } from "../../components/offer-bar";
import { Question } from "../../components/question";
import { Eyebrow } from "../../components/section-head";
import { useLanguage, useTexts } from "../../lib/language";
import { type CoursePackage, type SiteConfig, useSiteConfig } from "../../lib/site-config";
import { Builder } from "./builder";
import { CompareTable } from "./compare-table";
import { PackageCard } from "./package-card";
import { PackageFinder } from "./package-finder";
import { type Category, categoriesOf, inCategory, sharedFeatures } from "./packages";
import { PACKAGE_TEXTS } from "./texts-packages";

const grid = "grid gap-5 max-[641px]:grid-cols-1";
/** How many cards stand side by side in a group. */
const COLUMNS: Record<Category, string> = {
  bundle: "grid-cols-2",
  level: "grid-cols-5 max-[1101px]:grid-cols-2",
  kids: "grid-cols-2",
  special: "grid-cols-3 max-[1021px]:grid-cols-2",
  builder: "",
};

function Group({ category, children }: { category: Category; children: ReactNode }) {
  const { groups } = useTexts(PACKAGE_TEXTS);
  const { title, lead } = groups[category];
  return (
    <section id={`${category}-packages`} className="scroll-mt-24 pt-14">
      <h3 className="text-[clamp(23px,2.6vw,30px)]/[1.3] font-bold">{title}</h3>
      <p className="mb-7 text-muted">{lead}</p>
      {children}
    </section>
  );
}

/** What all level packages have in common stands once under them, so that the cards show the difference. */
function Shared({ lines }: { lines: string[] }) {
  const { inEvery, certificate } = useTexts(PACKAGE_TEXTS);
  return (
    <div className="mt-5 rounded-[20px] border border-line bg-soft px-7 py-5 max-[401px]:px-5">
      <h4 className="mb-1.5 font-bold">{inEvery}</h4>
      <ul className="min-[901px]:columns-2 min-[901px]:gap-x-10">
        {[...lines, certificate].map((line) => (
          <li key={line} className="flex break-inside-avoid gap-2.5 py-1.5 text-[15px]/[1.5]">
            <Check aria-hidden className="mt-0.5 size-[18px] flex-none text-success" /> {line}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Offers({ config }: { config: SiteConfig }) {
  const texts = useTexts(PACKAGE_TEXTS);
  const { language } = useLanguage();
  const offers = config.packages ?? [];
  const categories = categoriesOf(offers);
  const basics = sharedFeatures(inCategory(offers, "level"), language);
  const [found, setFound] = useState<{ level: string; offers: CoursePackage[] } | null>(null);
  return (
    <>
      <PackageFinder offers={offers} count={found?.offers.length} onFind={setFound} />
      {found && (
        <div id="pkGrid" className={`${grid} mt-7 grid-cols-3 max-[1021px]:grid-cols-2`}>
          {found.offers.map((offer) => (
            <PackageCard key={offer.id} config={config} offer={offer} foundFor={found.level} basics={basics} />
          ))}
        </div>
      )}
      <nav aria-label={texts.jump} className="flex flex-wrap justify-center gap-2">
        {categories.map((name) => (
          <a
            key={name}
            href={`#${name}-packages`}
            className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-[14.5px] font-semibold text-ink no-underline hover:border-navy"
          >
            {texts.groups[name].title}
          </a>
        ))}
      </nav>
      {categories.map((category) => {
        if (category === "builder")
          return (
            <Group key={category} category={category}>
              <div id="builder">
                <Builder config={config} />
              </div>
            </Group>
          );
        const group = inCategory(offers, category);
        return (
          <Group key={category} category={category}>
            <div className={`${grid} ${COLUMNS[category]}`}>
              {group.map((offer, index) => (
                <PackageCard
                  key={offer.id}
                  config={config}
                  offer={offer}
                  basics={basics}
                  hasBasicsBeside={category === "level" && basics.length > 0}
                  isWide={category === "bundle" && index === 0 && Boolean(offer.highlight)}
                />
              ))}
            </div>
            {category === "level" && basics.length > 0 && <Shared lines={basics} />}
            {category === "bundle" && <CompareTable config={config} />}
          </Group>
        );
      })}
      <div className="mx-auto max-w-[860px] pt-14">
        {texts.questions.map(({ q, a }) => (
          <Question key={q} question={q} answer={a} />
        ))}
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
    // the height stays free until the prices arrive, so that nothing jumps
    <section
      id="packages"
      className={`py-20 max-[701px]:py-14 ${config ? "" : "min-h-[5000px] max-[701px]:min-h-[9000px]"}`}
    >
      <div className="mx-auto max-w-[1200px] px-[22px]">
        <div className="mb-7 text-center">
          {offer ? (
            <p className="mb-2.5 text-[13.5px] font-bold text-[#8a5e00]">
              <Flame aria-hidden className="inline size-[22px]" /> {localize(offer.label)}
            </p>
          ) : (
            <Eyebrow>{texts.eyebrow}</Eyebrow>
          )}
          <h2 className="mb-[0.5em] text-[clamp(28px,3.4vw,42px)]/[1.25] font-bold text-balance">{texts.title}</h2>
          <p className="text-[18.5px] text-muted">
            <a href="/test/" className="underline">
              {texts.lead}
            </a>
          </p>
          {offer?.ends_at && (
            <p className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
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
