import { ArrowRight } from "lucide-react";
import { buttonClass } from "../../components/button";
import { SectionHead } from "../../components/section-head";
import { useLanguage, useTexts } from "../../lib/language";
import { TOUR_TEXTS, VIEWS, WEEK_MINUTES, WEEK_TEXTS } from "./texts-tour";

const wrap = "mx-auto max-w-[1200px] px-[22px]";

/** What the platform holds, each part with a picture of its page. */
export function Tour() {
  const texts = useTexts(TOUR_TEXTS);
  const { language } = useLanguage();
  return (
    <section id="tour" className="bg-soft py-20 max-[701px]:py-14">
      <div className={wrap}>
        <SectionHead {...texts} />
        <ul className="grid grid-cols-3 gap-5 max-[1021px]:grid-cols-2 max-[561px]:grid-cols-1">
          {VIEWS.map((view, index) => {
            const [title = "", text = ""] = texts.views[index] ?? [];
            return (
              <li
                key={view}
                className="min-w-0 overflow-hidden rounded-[18px] border border-line bg-white shadow-card max-[561px]:grid max-[561px]:grid-cols-[42%_1fr] max-[561px]:items-center"
              >
                <img
                  src={`/assets/views/${view}.${language}.webp`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="500"
                  className="block aspect-[8/5] h-auto w-full border-b border-line object-cover object-top max-[561px]:aspect-auto max-[561px]:h-full max-[561px]:min-h-[132px] max-[561px]:border-0 max-[561px]:object-right-top max-[561px]:ltr:object-left-top"
                />
                <div className="p-5 max-[561px]:p-4">
                  <h3 className="mb-1 text-[18px]/[1.3] font-bold max-[561px]:text-base">{title}</h3>
                  <p className="text-[15px]/[1.6] text-muted max-[561px]:text-sm/[1.55]">{text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-9 text-center">
          <a href="/trial/" className={buttonClass({ variant: "navy" })}>
            {texts.tryIt} <ArrowRight aria-hidden className="size-[19px] rtl:-scale-x-100" />
          </a>
        </p>
      </div>
    </section>
  );
}

/** A week as the plan really gives it, so that nobody has to guess what a package means every day. */
export function Week() {
  const texts = useTexts(WEEK_TEXTS);
  return (
    <section id="week" className="pt-20 max-[701px]:pt-14">
      <div className={wrap}>
        <SectionHead {...texts} />
        <ol className="grid grid-cols-7 gap-3 max-[1101px]:grid-cols-2 max-[561px]:grid-cols-1">
          {texts.days.map((text, index) => (
            <li
              key={text}
              className="flex flex-col rounded-[16px] border border-line bg-white p-4 last:border-gold last:bg-gold-soft max-[561px]:grid max-[561px]:grid-cols-[92px_1fr] max-[561px]:items-baseline max-[561px]:py-3"
            >
              <b className="whitespace-nowrap">
                {texts.day} <span className="font-latin">{index + 1}</span>
              </b>
              <p className="mt-1.5 mb-3 flex-1 text-[14.5px]/[1.55] text-muted max-[561px]:m-0">{text}</p>
              <small className="text-[13.5px] font-semibold text-[#8a5e00] max-[561px]:col-start-2">
                <span className="font-latin">{WEEK_MINUTES[index]}</span> {texts.minutes}
              </small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
