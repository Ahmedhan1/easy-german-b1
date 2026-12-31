import { Volume2 } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { AppButton, appButton } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import type { FilmQuestions } from "./film-player";
import type { FilmOption } from "./film-questions";
import { Explanation } from "./parts";
import { FILM_TEXTS } from "./texts-films";

/** Right (with its reason), wrong, or "unmarked" when it could not be asked. */
export type Verdict = { right: boolean; why?: string | undefined } | "unmarked";

/** Under a film that the player cannot show. */
export function FilmMissing() {
  const texts = useTexts(FILM_TEXTS);
  return (
    <p role="status" className="film-missing m-0 bg-[#fff8e1] p-3.5 text-ink">
      {texts.missing}
    </p>
  );
}

/** For a question about what is said in the film: nobody compared all of them with it, so who hears it can say that one is wrong. */
export function DoubtQuestion({ film, second, note }: { film: string; second: number; note: string }) {
  const texts = useTexts(FILM_TEXTS);
  const { language } = useLanguage();
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  async function report() {
    setBusy(true);
    const { ok, error } = await post("/api/me/film-report", { film, second: Math.round(second), note }, language);
    setBusy(false);
    setAnswer(ok ? texts.doubted : error || "✗");
  }
  return (
    <p className="mt-2 mb-0 text-[13px] text-[#5b4a12]">
      {texts.practice} <span role="status">{answer}</span>
      {answer !== texts.doubted && (
        <button
          type="button"
          data-lvd=""
          disabled={busy}
          onClick={report}
          className="min-h-[32px] cursor-pointer border-0 bg-transparent p-1 text-[13px] text-[#5b4a12] underline"
        >
          {texts.doubt}
        </button>
      )}
    </p>
  );
}

/** The question under a film that has stopped. */
export function FilmQuestion({
  film,
  count,
  options,
  onAnswer,
  children,
  below,
}: {
  film: FilmQuestions;
  count: number;
  /** Without options: something to say aloud, which nobody marks. */
  options?: FilmOption[];
  onAnswer: (option: FilmOption) => Promise<Verdict> | Verdict;
  children: ReactNode;
  below?: ReactNode;
}) {
  const texts = useTexts(FILM_TEXTS);
  const box = useRef<HTMLDivElement>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const [right, setRight] = useState<{ text: string; why?: string | undefined }>();
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    // a film that filled the screen has just been told to leave it: the page has its places only after that
    const showAll = () => void box.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    showAll();
    document.addEventListener("fullscreenchange", showAll);
    return () => document.removeEventListener("fullscreenchange", showAll);
  }, []);
  const goOn = useRef(film.goOn);
  goOn.current = film.goOn;
  useEffect(() => {
    if (!right || right.why) return;
    const soon = setTimeout(() => goOn.current(), 900);
    return () => clearTimeout(soon);
  }, [right]);

  async function choose(option: FilmOption) {
    if (busy || right) return;
    setBusy(true);
    const verdict = await onAnswer(option);
    setBusy(false);
    if (verdict === "unmarked") film.goOn();
    else if (verdict.right) setRight({ text: option.text, why: verdict.why });
    else setWrong([...wrong, option.text]);
  }

  const look = (text: string) => {
    if (right?.text === text) return "good border-0 bg-[#1e7a4f] text-white";
    return wrong.includes(text) ? "bad line-through" : "";
  };
  return (
    <div ref={box} className="lv-a scroll-mb-24 bg-[#fff8e1] px-4 py-3.5 text-center">
      <p className="mt-0 mb-1.5 text-[0.85em] text-[#5b4a12]">{texts.question(film.answered + 1, count)}</p>
      {children}
      {options ? (
        <div className="lv-o flex flex-wrap justify-center gap-2">
          {options.map((option) => (
            <button
              key={option.text}
              type="button"
              lang={option.german ? "de" : undefined}
              dir={option.german ? "ltr" : undefined}
              data-lva={option.right === undefined ? "" : Number(option.right)}
              disabled={wrong.includes(option.text) || (!!right && right.text !== option.text)}
              onClick={() => choose(option)}
              className={`btn ${appButton("soft")} min-h-[46px] max-w-full whitespace-normal wrap-anywhere ${option.german ? "font-latin" : ""} ${look(option.text)}`}
            >
              {option.text}
            </button>
          ))}
        </div>
      ) : (
        <AppButton variant="gold" data-lva="1" onClick={film.goOn}>
          {texts.said}
        </AppButton>
      )}
      <p data-m="" role="status" className="my-2.5 text-[14px] empty:mt-0">
        {right && (
          <>
            ✓ {texts.right} {right.why && <Explanation text={right.why} />}
          </>
        )}
        {!right && wrong.length > 0 && texts.wrong}
      </p>
      {right?.why && (
        <AppButton variant="gold" data-lvg="" onClick={film.goOn}>
          {texts.goOn}
        </AppButton>
      )}
      {!right && film.hearAgain && (
        <AppButton variant="soft" data-lvr="" onClick={film.hearAgain}>
          <Volume2 aria-hidden className="size-4" /> {texts.hearAgain}
        </AppButton>
      )}
      {below}
    </div>
  );
}

export const FilmDone = ({ children }: { children: ReactNode }) => (
  <div className="lv-ok bg-[#e8f7ee] px-4 py-3 text-center font-bold text-[#14532d]">✓ {children}</div>
);
