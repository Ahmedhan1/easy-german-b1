import { Star, Volume2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AppButton, appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import type { Dictionary, LessonKeeper } from "./lessons";

const TEXTS = {
  ar: { say: "انطق", save: "احفظ الكلمة", saved: "محفوظة", own: "كلماتي من القراءة", review: "راجِع", close: "إغلاق" },
  en: {
    say: "Say it",
    save: "Save word",
    saved: "Saved",
    own: "My words from reading",
    review: "Review",
    close: "Close",
  },
  de: {
    say: "Aussprechen",
    save: "Wort merken",
    saved: "Gemerkt",
    own: "Meine Wörter aus den Texten",
    review: "Wiederholen",
    close: "Schließen",
  },
};

/** A word somebody tapped in a text: its entry and how it stands there. */
export interface TappedWord {
  entry: Dictionary["lex"][number];
  text: string;
}

/** The entry of a tapped word: at the bottom of a phone, in the corner of a wider screen. */
export function WordSheet({
  keeper,
  tapped: { entry, text },
  onSaved,
  onClose,
}: {
  keeper: LessonKeeper;
  tapped: TappedWord;
  onSaved: () => void;
  onClose: () => void;
}) {
  const { language } = useLanguage();
  const texts = useTexts(TEXTS);
  const [word, grammar, arabic, english] = entry;
  const [isSaved, setSaved] = useState(() => keeper.isSaved(word));
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const picture = keeper.wordPicture(word, english);
  const article = /^(der|die|das) /.exec(grammar)?.[0] ?? "";
  function say() {
    const basic = article + word;
    const said = text === word || text === basic ? [basic] : [text, basic];
    keeper.sayParts(
      said.map((part) => ["N", part]),
      0.9,
    );
  }
  function toggle() {
    setSaved(keeper.toggleWord([word, arabic, english], grammar));
    onSaved();
  }
  const german = "m-0 text-left font-latin";
  return createPortal(
    <div
      ref={box}
      id="wsheet"
      role="dialog"
      aria-label={word}
      className="fixed inset-x-0 bottom-0 z-200 max-h-[60vh] overflow-auto border-0 border-t-3 border-solid border-gold bg-white px-[18px] pt-4 pb-5 text-ink shadow-[0_-10px_30px_#0002] min-[901px]:inset-x-auto min-[901px]:end-6 min-[901px]:bottom-6 min-[901px]:w-[380px] min-[901px]:rounded-2xl"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div lang="de" dir="ltr">
          <div className={`lm text-[24px] font-extrabold ${german}`}>{word}</div>
          <div className={`text-[14px] text-muted ${german}`}>{grammar}</div>
        </div>
        <AppButton variant="soft" id="wsX" aria-label={texts.close} onClick={onClose}>
          <X aria-hidden className="size-4" />
        </AppButton>
      </div>
      {picture && (
        <img src={picture} alt="" className="wpic mt-2.5 block aspect-4/3 w-[180px] rounded-[14px] object-cover" />
      )}
      {language !== "en" && (
        <p lang="ar" dir="rtl" className="mt-2.5 mb-1 text-[19px]">
          {arabic}
        </p>
      )}
      <p lang="en" dir="ltr" className="mt-1 mb-2.5 text-left text-navy">
        {english}
      </p>
      <p lang="de" dir="ltr" className="mt-0 mb-2.5 text-left text-[14px] text-muted">
        „{text}“
      </p>
      <div className="flex flex-wrap gap-1.5">
        <AppButton variant="navy" id="wsS" onClick={say}>
          <Volume2 aria-hidden className="size-4" /> {texts.say}
        </AppButton>
        <AppButton variant={isSaved ? "soft" : "gold"} id="wsV" onClick={toggle}>
          {isSaved ? "★" : "☆"} {isSaved ? texts.saved : texts.save}
        </AppButton>
      </div>
    </div>,
    document.body,
  );
}

/** All words the student has saved, to look through and to repeat. */
export function SavedWords({ keeper }: { keeper: LessonKeeper }) {
  const { language } = useLanguage();
  const texts = useTexts(TEXTS);
  const words = keeper.deck();
  if (!words.length) return null;
  return (
    <div className="card relative mt-3.5 rounded-[14px] bg-white p-5 shadow-[0_1px_2px_rgb(16_24_40/.05)] max-[901px]:p-4">
      <details>
        <summary className="flex min-h-11 cursor-pointer items-center pe-36 before:me-1.5 before:text-muted before:content-['＋'] in-open:before:content-['－']">
          <b className="inline-flex items-center gap-1.5">
            <Star aria-hidden className="size-4 flex-none" /> {texts.own} ({words.length})
          </b>
        </summary>
        <table className="mt-2 w-full border-collapse">
          <tbody>
            {words.map(({ de, g, ar, en }) => (
              <tr key={de}>
                <td lang="de" dir="ltr" className="border-0 border-b border-solid border-line p-2 text-left font-latin">
                  <b>{de}</b>
                  <small className="block text-muted">{g}</small>
                </td>
                <td className="border-0 border-b border-solid border-line p-2">{language === "ar" ? ar : en}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <button
        type="button"
        data-lgo='["words"]'
        className={`absolute end-5 top-5 max-[901px]:end-4 max-[901px]:top-4 ${appButton("gold")}`}
      >
        {texts.review}
      </button>
    </div>
  );
}
