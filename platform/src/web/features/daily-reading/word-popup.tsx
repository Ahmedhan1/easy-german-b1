import { Volume2, X } from "lucide-react";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { AppHost } from "../../app/host";
import { AppButton } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { meaningOf, type Word } from "./articles";
import { BaseForm, sayWord } from "./parts";
import { READING_TEXTS } from "./texts";

/** A word somebody tapped: its button and where it stands in the article. */
export interface TappedWord {
  button: HTMLElement;
  article: number;
  paragraph: number;
  piece: number;
  text: string;
  word: Word;
}

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <>
    <dt className="text-[#64748b]">{name}</dt>
    <dd className="m-0">{children}</dd>
  </>
);
const GermanFact = ({ name, children }: { name: string; children: ReactNode }) => (
  <Fact name={name}>
    <span lang="de" dir="ltr" className="de font-latin">
      {children}
    </span>
  </Fact>
);

/** What a word means: at the bottom of a phone, next to the word on a wider screen. */
export function WordPopup({
  host,
  tapped,
  onClose,
}: {
  host: AppHost;
  tapped: TappedWord;
  onClose: (backToWord: boolean) => void;
}) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  const box = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const [used, setUsed] = useState<Record<string, boolean>>({});
  const { word, button } = tapped;
  const place = { a: tapped.article, pi: tapped.paragraph, ti: tapped.piece };
  const meaning = meaningOf(word, language);

  useLayoutEffect(() => {
    const popup = box.current;
    if (!popup) return;
    if (innerWidth > 700) {
      const at = button.getBoundingClientRect();
      const left = Math.max(12, at.left + at.width / 2 - popup.offsetWidth / 2);
      const below = at.bottom + 8;
      const fits = below + popup.offsetHeight <= innerHeight - 8;
      popup.style.left = `${Math.min(innerWidth - popup.offsetWidth - 12, left)}px`;
      popup.style.top = `${fits ? below : Math.max(8, at.top - popup.offsetHeight - 8)}px`;
    }
    popup.querySelector<HTMLElement>("[data-x]")?.focus({ preventScroll: true });
  }, [button]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose(true);
    // another word opens its own popup
    const onClick = ({ target }: MouseEvent) => {
      if (target instanceof Element && !target.closest("#rdPop, .rdt .w")) onClose(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [onClose]);

  const save = async () => {
    const result = await post("/api/me/vocab", place, language);
    setMessage(result.ok ? texts.saved : result.error || "✗");
    if (result.ok) setUsed({ ...used, save: true });
  };
  const report = async () => {
    const result = await post("/api/me/reading/report", { ...place, note: tapped.text }, language);
    setMessage(result.ok ? texts.reported : "✗");
    setUsed({ ...used, report: true });
  };

  return createPortal(
    <div
      id="rdPop"
      ref={box}
      role="dialog"
      aria-label={tapped.text}
      className="fixed z-60 box-border w-[min(360px,calc(100vw-24px))] rounded-2xl border border-solid border-[#e5e7eb] bg-white px-4 py-3.5 shadow-[0_12px_40px_rgb(2_6_23/.22)] max-[700px]:inset-x-0 max-[700px]:bottom-0 max-[700px]:w-auto max-[700px]:rounded-b-none max-[700px]:pb-[calc(14px+env(safe-area-inset-bottom))]"
    >
      <div className="flex items-start justify-between gap-2">
        <h4 lang="de" dir="ltr" className="de m-0 mb-1 font-latin text-[20px]">
          {tapped.text}
        </h4>
        <AppButton variant="soft" data-x="" aria-label={texts.close} onClick={() => onClose(true)}>
          <X aria-hidden className="size-4" />
        </AppButton>
      </div>
      <dl className="my-2 grid grid-cols-[auto_1fr] gap-x-2.5 gap-y-1 text-[14.7px]">
        {(word.l && word.l !== tapped.text) || word.g ? (
          <GermanFact name={texts.baseForm}>
            <BaseForm word={word} />
            {word.p && <span className="text-muted"> · {word.p}</span>}
          </GermanFact>
        ) : (
          word.p && (
            <Fact name="">
              <span className="text-muted">{word.p}</span>
            </Fact>
          )
        )}
        {word.pl && (
          <GermanFact name={texts.plural}>
            {word.g && "die "}
            {word.pl}
          </GermanFact>
        )}
        {word.inf && word.inf !== word.l && <GermanFact name={texts.infinitive}>{word.inf}</GermanFact>}
        {word.sep && (
          <GermanFact name={texts.separable}>
            {word.sep} | {(word.inf || word.l).slice(word.sep.length)}
          </GermanFact>
        )}
        <Fact name={texts.meaningHere}>
          <b>{meaning || <span className="text-muted">{texts.noMeaning}</span>}</b>
          {language === "ar" && word.en && word.ar && (
            <span dir="ltr" className="text-muted">
              {" "}
              ({word.en})
            </span>
          )}
        </Fact>
      </dl>
      {word.src && (
        <p className={`mt-0 mb-2 text-[13.6px] ${word.src === "lex" ? "text-[#166534]" : "text-[#92400e]"}`}>
          {word.src === "lex" ? texts.checkedMeaning : texts.automaticMeaning}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {(word.au || host.isRecorded(word.l)) && (
          <AppButton variant="soft" data-say="" onClick={() => sayWord(host, word.l, word.au)}>
            <Volume2 aria-hidden className="size-4" /> {texts.listen}
          </AppButton>
        )}
        {word.src && (
          <AppButton variant="navy" data-save="" disabled={used.save} onClick={save}>
            {texts.save}
          </AppButton>
        )}
        <AppButton variant="soft" data-rep="" disabled={used.report} onClick={report}>
          {texts.report}
        </AppButton>
      </div>
      <p data-m="" role="status" className="mt-2 mb-0 text-[13.6px]">
        {message}
      </p>
    </div>,
    document.body,
  );
}
