import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import type { NextStep } from "./lessons";

const TEXTS = {
  ar: { day: "ارجع إلى يومي", next: "الخطوة التالية", last: "أنهيت الخطوات" },
  en: { day: "Back to my day", next: "Next step", last: "Finish the steps" },
  de: { day: "Zurück zu meinem Tag", next: "Nächster Schritt", last: "Schritte beenden" },
};

/** The way on in the plan of the day. */
export function NextStepButton({ step }: { step: NextStep }) {
  const [busy, setBusy] = useState(false);
  const texts = useTexts(TEXTS);
  const Arrow = useLanguage().language === "ar" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      disabled={busy}
      className={`btn gold ${appButton("gold")}`}
      onClick={() => {
        setBusy(true);
        void step.go().finally(() => setBusy(false));
      }}
    >
      {texts[step.label]} <Arrow aria-hidden className="size-4 flex-none" />
    </button>
  );
}
