import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LANGUAGES } from "../../shared/languages";
import { readReportLink } from "../features/family/family-api";
import { FamilyPage } from "../features/family/family-page";
import { PrivateReport } from "../features/family/private-report";
import { useLanguage } from "../lib/language";
import { usePageReady } from "../lib/page-ready";

const NAMES = { ar: "ع", en: "EN", de: "DE" };

function LanguageButtons() {
  const { language, setLanguage } = useLanguage();
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would announce a form
    <div role="group" aria-label="Language" className="mb-2.5 flex justify-end gap-1.5 print:hidden">
      {LANGUAGES.map((name) => (
        <button
          key={name}
          type="button"
          data-l={name}
          aria-pressed={name === language}
          onClick={() => setLanguage(name)}
          className="min-h-11 min-w-11 cursor-pointer rounded-xl border border-[#cbd5e3] bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold aria-pressed:bg-navy aria-pressed:text-white"
        >
          {NAMES[name]}
        </button>
      ))}
    </div>
  );
}

/** With a private link the report of one child, otherwise the parent's own page. */
function ParentPage() {
  usePageReady();
  const [link] = useState(() => readReportLink(location.hash));
  return (
    <main className="mx-auto max-w-[820px] px-4 pt-[18px] pb-[50px] text-navy">
      <LanguageButtons />
      <div id="v">{link ? <PrivateReport link={link} /> : <FamilyPage />}</div>
    </main>
  );
}

export const Route = createFileRoute("/parent")({ component: ParentPage, staticData: { standalone: true } });
