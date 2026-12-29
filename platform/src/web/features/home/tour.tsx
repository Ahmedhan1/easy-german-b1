import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { buttonClass } from "../../components/button";
import { SectionHead } from "../../components/section-head";
import { useLanguage, useTexts } from "../../lib/language";
import { TOUR_TEXTS } from "./texts-tour";

/** The picture of each view and where it can be tried. */
const VIEWS = [
  ["video", "/test/"],
  ["shadow", "/test/"],
  ["homework", "/test/"],
  ["test", "/test/"],
  ["dashboard", "/account/#register"],
  ["cert", null],
] as const;
const DOTS = ["bg-[#ff6159]", "bg-[#ffbd2e]", "bg-[#28c840]"];

export const tabClass =
  "flex cursor-pointer items-center gap-1.5 rounded-[10px] border-0 bg-transparent px-4 py-2 text-[15px] font-semibold text-muted aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-card max-[901px]:min-h-11";
export const tabsClass = "mx-auto mb-[34px] flex w-fit flex-wrap justify-center gap-1.5 rounded-[14px] bg-soft p-1.5";

function Picture({ name, label }: { name: string; label: string }) {
  const { language } = useLanguage();
  if (name === "cert")
    return (
      <img
        src="/assets/shots/cert.webp"
        alt="Zertifikat dabei Deutsch"
        loading="lazy"
        width="794"
        height="1123"
        className="mx-auto block h-auto w-full max-w-[420px] rounded-md shadow-menu"
      />
    );
  return (
    <div className="overflow-hidden rounded-2xl border border-white/14 bg-white shadow-[0_40px_100px_rgb(0_0_0/0.5)]">
      <div dir="ltr" className="flex h-[34px] items-center gap-1.5 bg-[#eef1f7] px-3">
        {DOTS.map((colour) => (
          <i key={colour} className={`size-2.5 rounded-full ${colour}`} />
        ))}
        <span className="ms-3 rounded-md bg-white px-2.5 py-[3px] font-latin text-xs font-medium text-muted">
          dabeideutsch.com
        </span>
      </div>
      <img
        src={`/assets/shots/${name}.${language}.webp`}
        alt={label}
        loading="lazy"
        width="1300"
        height="812"
        className="block h-auto w-full"
      />
    </div>
  );
}

export function Tour() {
  const texts = useTexts(TOUR_TEXTS);
  const [current, setCurrent] = useState(0);
  const view = texts.views[current];
  const [picture, link] = VIEWS[current] ?? VIEWS[0];
  return (
    <section id="tour" className="bg-soft py-24">
      <div className="mx-auto max-w-[1200px] px-[22px]">
        <SectionHead {...texts} />
        <div id="tourTabs" className={tabsClass}>
          {texts.views.map(({ tab }, index) => (
            <button
              key={tab}
              type="button"
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
              className={tabClass}
            >
              {tab}
            </button>
          ))}
        </div>
        {view && (
          <div className="grid grid-cols-[0.9fr_1.1fr] items-center gap-12 max-[901px]:grid-cols-1">
            <div className="min-w-0">
              <h3 className="text-[26px]/[1.25] font-bold">{view.title}</h3>
              <ul className="mt-3.5 mb-[22px]">
                {view.points.map((point) => (
                  <li key={point} className="flex gap-2.5 py-[7px] text-muted">
                    <Check aria-hidden className="mt-[3px] size-[22px] flex-none text-success" /> {point}
                  </li>
                ))}
              </ul>
              {link && (
                <a href={link} className={buttonClass({ variant: "navy" })}>
                  {texts.tryIt} <ArrowRight aria-hidden className="size-[19px] rtl:-scale-x-100" />
                </a>
              )}
            </div>
            <Picture key={picture} name={picture} label={view.tab} />
          </div>
        )}
      </div>
    </section>
  );
}
