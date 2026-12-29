import { ArrowRight, Play, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import { playFirst, recordingAddresses } from "../../lib/recording-player";

const TEXTS = {
  ar: { play: "اسمع الجملة", stop: "وقف الصوت", next: "الجملة التالية", failed: "الصوت غير متاح الآن" },
  en: { play: "Listen to the sentence", stop: "Stop audio", next: "Next sentence", failed: "Audio unavailable" },
  de: { play: "Satz anhören", stop: "Audio stoppen", next: "Nächster Satz", failed: "Audio nicht verfügbar" },
};
const SENTENCES = [
  { voice: "hbd748f92", german: "Ich bin nach Berlin gefahren.", ar: "سافرت لبرلين.", en: "I travelled to Berlin." },
  {
    voice: "h4f0a69db",
    german: "Wir sind mit dem Zug von Berlin gekommen.",
    ar: "جينا بالقطر من برلين.",
    en: "We came from Berlin by train.",
  },
  {
    voice: "h04eff7b8",
    german: "Am Abend fahren wir zurück nach Berlin.",
    ar: "هنرجع برلين بالليل.",
    en: "In the evening we’re going back to Berlin.",
  },
];
const ROUND = "grid flex-none cursor-pointer place-items-center rounded-full border-0";

/** Three sentences to listen to. A recording is loaded only when somebody wants to hear it. */
export function Sample() {
  const { language } = useLanguage();
  const texts = useTexts(TEXTS);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [started, setStarted] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const sentence = SENTENCES[index] ?? SENTENCES[0];
  const isPlaying = progress !== null;

  function stop() {
    audio.current?.pause();
    audio.current = null;
    setProgress(null);
  }
  useEffect(() => {
    const quiet = () => audio.current?.pause();
    addEventListener("pagehide", quiet);
    return () => {
      removeEventListener("pagehide", quiet);
      quiet();
    };
  }, []);

  function play() {
    if (isPlaying) return stop();
    setFailed(false);
    setProgress(0);
    const sound = new Audio();
    const isCurrent = () => audio.current === sound;
    const fail = () => {
      if (!isCurrent()) return;
      stop();
      setFailed(true);
    };
    audio.current = sound;
    sound.ontimeupdate = () => isCurrent() && sound.duration && setProgress(sound.currentTime / sound.duration);
    sound.onended = () => isCurrent() && stop();
    playFirst(sound, recordingAddresses(sentence?.voice ?? "")).catch(fail);
  }
  const start = () => setStarted(true);
  const meaning = failed ? texts.failed : language !== "de" && sentence?.[language];

  return (
    <figure
      data-started={started || undefined}
      onFocus={start}
      onPointerDown={start}
      className="sample relative isolate min-w-0 pb-[54px] max-[701px]:pb-[78px]"
    >
      <img
        src="/assets/photo/home.webp"
        width="840"
        height="610"
        fetchPriority="high"
        alt="Berlin · Spree"
        className="block h-auto w-full rounded-[28px]"
      />
      <span
        dir="ltr"
        lang="de"
        className="absolute top-5 left-5 rounded-[10px] bg-[#0b1222df] px-4 py-2.5 font-latin text-[13px] font-bold tracking-[0.14em] text-white max-[701px]:top-3 max-[701px]:left-3 max-[701px]:text-xs"
      >
        HÖREN · A1
      </span>
      <figcaption className="absolute inset-x-[5%] bottom-0 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 rounded-[20px] bg-white px-[19px] py-4 leading-[1.4] shadow-[0_18px_38px_#1e2a441c,0_2px_3px_#1e2a4412] max-[701px]:inset-x-[3%] max-[701px]:gap-2.5 max-[701px]:p-3 max-[701px]:pe-7">
        <button
          type="button"
          id="samplePlay"
          aria-label={isPlaying ? texts.stop : texts.play}
          aria-pressed={isPlaying}
          onClick={play}
          className={`${ROUND} size-[54px] bg-navy text-white aria-pressed:bg-[#2c3b60] max-[701px]:size-11`}
        >
          {isPlaying ? (
            <Square aria-hidden className="size-[22px] fill-current" />
          ) : (
            <Play aria-hidden className="size-[22px] fill-current" />
          )}
        </button>
        <div aria-live="polite">
          <small dir="ltr" className="block font-latin text-xs font-bold tracking-widest text-[#8a5e00]">
            BERLIN / 0{index + 1} — 03
          </small>
          <b id="sampleText" lang="de" dir="ltr" className="my-1 block text-lg max-[701px]:text-[15px]">
            {sentence?.german}
          </b>
          <span className="text-sm text-[#56607a]">{meaning}</span>
          <div dir="ltr" className="mt-2 h-[3px] rounded-[5px] bg-[#e1e6ef]">
            <i
              id="sampleProgress"
              className="block h-full rounded-[inherit] bg-gold"
              style={{ width: `${100 * (progress ?? 0)}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          id="sampleNext"
          aria-label={texts.next}
          onClick={() => {
            stop();
            setFailed(false);
            setIndex((index + 1) % SENTENCES.length);
          }}
          className={`${ROUND} size-11 bg-[#eceff5] text-navy`}
        >
          <ArrowRight aria-hidden className="size-[22px] rtl:-scale-x-100" />
        </button>
      </figcaption>
    </figure>
  );
}
