import type { AppHost } from "../../app/host";
import { AppCard, ViewTitle } from "../../app/ui";
import { useTexts } from "../../lib/language";
import type { Word } from "./articles";
import { READING_TEXTS } from "./texts";

const ARTICLE_COLORS: Record<string, string> = { der: "text-[#2563eb]", die: "text-[#dc2626]", das: "text-[#15803d]" };

/** "der Ablauf": the article in the colour of its gender. */
export const BaseForm = ({ word }: { word: Pick<Word, "g" | "l"> }) => (
  <>
    {word.g && <span className={ARTICLE_COLORS[word.g]}>{word.g} </span>}
    {word.l}
  </>
);

export function ReadingClosed() {
  const texts = useTexts(READING_TEXTS);
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <AppCard>{texts.off}</AppCard>
    </>
  );
}

/** The choice of a level. `mark` gives a button the attribute the browser tests look for, and the place it opens. */
export function Levels({
  legend,
  levels,
  current,
  mark,
  onChoose,
}: {
  legend: string;
  levels: string[];
  current: string;
  mark: (level: string) => Record<`data-${string}`, string>;
  onChoose: (level: string) => void;
}) {
  return (
    <fieldset aria-label={legend} className="mglv m-0 mb-3.5 flex flex-wrap items-center gap-1.5 border-0 p-0">
      <span className="me-1 text-[14.7px] text-[#475569]">{useTexts(READING_TEXTS).level}</span>
      {levels.map((level) => (
        <button
          key={level}
          type="button"
          {...mark(level)}
          aria-pressed={level === current}
          onClick={() => onChoose(level)}
          className="min-h-11 min-w-[52px] cursor-pointer rounded-xl border-[1.5px] border-solid border-[#cbd5e1] bg-white text-[13.3px] text-[#0b1222] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold aria-pressed:border-[#0b1222] aria-pressed:bg-[#0b1222] aria-pressed:text-[#ffd54a]"
        >
          {level}
        </button>
      ))}
    </fieldset>
  );
}

let playing: HTMLAudioElement | undefined;

/** Ends the recording of a word or a text; there is never more than one. */
export function stopRecording() {
  playing?.pause();
  playing = undefined;
}

/** Plays a recording of the magazine, or the platform's own recording of the word. */
export function sayWord(host: AppHost, word: string, file: string | undefined) {
  stopRecording();
  if (file) {
    playing = new Audio(`/api/mag/${file}`);
    playing.play().catch(() => undefined);
  } else if (host.isRecorded(word)) {
    host.speak([["N", word]], 0.9, () => undefined);
  }
}
