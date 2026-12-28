import { useEffect, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { useStoryText } from "../use-story-text";
import { useStage } from "./stage-text";
import { STAGE_TEXTS } from "./texts";

const CHIP_MS = 2200;

export function Intro({ onStart }: { onStart: () => void }) {
  const texts = useTexts(STAGE_TEXTS);
  const { language } = useStoryText();
  const { meta } = useStage().stage;
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => button.current?.focus(), []);
  return (
    <div className="lintro">
      <small>
        {texts.case}: <span lang="de">{meta.case}</span> · {texts.level} {meta.level} · {meta.cefr}
      </small>
      <h1 className="lglitch" data-t={meta.title} lang="de">
        {meta.title}
      </h1>
      <p>{language === "ar" ? meta.title_ar : meta.title_en}</p>
      <button ref={button} type="button" className="abtn" onClick={onStart}>
        {texts.start} ▸
      </button>
    </div>
  );
}

export function SkipButton({ onSkip }: { onSkip: () => void }) {
  const texts = useTexts(STAGE_TEXTS);
  return (
    <button type="button" className="abtn ghost sm lskip" onClick={onSkip}>
      {texts.skip} ⏭
    </button>
  );
}

export function Banner({ title, german }: { title: string; german: string }) {
  return (
    <div className="lbanner">
      <b>{title}</b>
      <span lang="de">{german}</span>
    </div>
  );
}

/** A short note next to the notebook, never over a question. */
export function Chip({ text }: { text: string }) {
  const [isShown, setShown] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShown(false), CHIP_MS);
    return () => clearTimeout(timer);
  }, []);
  return (
    isShown && (
      <div className="lchip" role="status">
        {text}
      </div>
    )
  );
}
