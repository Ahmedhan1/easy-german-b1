import { createContext, use, useState } from "react";
import type { Language } from "../../../shared/languages";
import type { Preferences } from "../preferences";
import { useStore } from "../store";
import type { Translated } from "../story";
import { useStoryText } from "../use-story-text";
import { type Episode, hidesText, type StoryGame, type StoryLine, showsTranslation } from "./episode";
import type { EpisodeStory } from "./episode-story";
import { storyTexts } from "./texts";

/** What is set for this device; level, translation and speed belong to the life on the server. */
export type LifePreferences = Preferences<{
  size: number;
  motion: boolean;
  vol: number;
  caps: "auto" | "show" | "hide";
  timer: boolean;
}>;

export function useStoryTexts(game: StoryGame) {
  const { language } = useStoryText();
  return storyTexts(game, language);
}

export interface OpenEpisode {
  game: StoryGame;
  episode: Episode;
  preferences: LifePreferences;
  /** The address of a picture, smaller on phones. */
  picture: (name: string) => string;
}
export const EpisodeContext = createContext<(OpenEpisode & { story: EpisodeStory }) | null>(null);

export function useEpisode() {
  const open = use(EpisodeContext);
  if (!open) throw new Error("useEpisode needs an open episode");
  const { life } = useStore(open.story.status);
  return { ...open, life, texts: useStoryTexts(open.game) };
}

const LOCALES: Record<Language, string> = { ar: "ar-EG-u-nu-latn", en: "en-GB", de: "de-DE" };
/** Play money: "12.50 T". */
export const formatMoney = (cents: number, language: Language) =>
  `${(cents / 100).toLocaleString(LOCALES[language], { minimumFractionDigits: 2, maximumFractionDigits: 2 })} T`;
export function useMoney() {
  const { language } = useStoryText();
  return (cents: number) => formatMoney(cents, language);
}

/** The meaning of a German text as a second line, if the player wants to see it. */
export function useShownMeaning() {
  const { life } = useEpisode();
  const { meaning } = useStoryText();
  return (text: Translated) => (showsTranslation(life) ? meaning(text) : "");
}
export function Meaning({ text }: { text: Translated }) {
  const meaning = useShownMeaning()(text);
  return meaning && <small>{meaning}</small>;
}
/** A German text whose meaning is always shown: for the lists of what was learned. */
export function Entry({ text }: { text: Translated }) {
  const { meaning } = useStoryText();
  return (
    <>
      <b lang="de">{text.de}</b> <small>{meaning(text)}</small>
    </>
  );
}

const VOICE_COLOURS: Record<string, string> = {
  N: "#A9B4CF",
  LINA: "#E8B64A",
  LINA_SLOW: "#E8B64A",
  NEUMANN: "#D98C9A",
  NEUMANN_TEL: "#D98C9A",
  JONAS: "#8FD18A",
  VERK: "#9EC5F0",
  DU: "#F2E6C9",
  SOFIA: "#E59A6B",
  AMIRA: "#C98BD9",
  BECKER: "#7FB3C9",
  HARTMANN: "#B8C98A",
  DANIEL: "#D9C27A",
  MIRA: "#5CC8C0",
  NIKA: "#F0B44A",
  PA: "#C9D3E6",
  EVA: "#B9C4E8",
  EVAL: "#B9C4E8",
  EVAT: "#B9C4E8",
  ELIAS: "#A8C07A",
  LENA: "#D98C9A",
  ARMIN: "#E0C9A0",
  TEL: "#9EC5F0",
  ADRIAN: "#8FA8C9",
  WACHE: "#C9B48F",
  VORS: "#D9A0C0",
  GUT: "#A0C9B8",
  BRENNER: "#C9A88F",
};

/** A spoken line. Text and translation can be hidden first: whoever needs them asks for them. */
function LineText({ line }: { line: StoryLine }) {
  const { episode, preferences, life, texts } = useEpisode();
  const { meaning } = useStoryText();
  const { caps } = useStore(preferences);
  const [asked, setAsked] = useState({ text: false, meaning: false });
  const isHidden = hidesText(life, caps) && !asked.text;
  const isNarrator = line.who === "N";
  return (
    <div className={`gline${isNarrator ? " nar" : ""}`} style={{ "--c": VOICE_COLOURS[line.who] ?? "#ddd" }}>
      {!isNarrator && <b className="gwho">{episode.cast[line.who]?.name}</b>}
      <p className={`gde${isHidden ? " hid" : ""}`} lang="de" dir="ltr">
        {line.de}
      </p>
      {isHidden && (
        <button type="button" className="glink" data-show onClick={() => setAsked({ ...asked, text: true })}>
          {texts.showText}
        </button>
      )}
      {showsTranslation(life) || asked.meaning ? (
        <p className="gtr">{meaning(line)}</p>
      ) : (
        <button type="button" className="glink" data-tr onClick={() => setAsked({ ...asked, meaning: true })}>
          {texts.translation}
        </button>
      )}
    </div>
  );
}

/** A line with its buttons. Without `onNext` something else goes on below it. */
export function SpokenLine({ line, onNext }: { line: StoryLine; onNext?: () => void }) {
  const { story, texts } = useEpisode();
  return (
    <>
      <LineText line={line} />
      <div className="gctl">
        <button type="button" className="ib" data-rep aria-label={texts.replay} onClick={() => story.speak(line.audio)}>
          🔊
        </button>
        <span className="sp" />
        {onNext && <NextButton label={texts.next} onNext={onNext} />}
      </div>
    </>
  );
}

export function NextButton({
  label,
  isReady = true,
  hasFocus = true,
  onNext,
}: {
  label: string;
  isReady?: boolean;
  hasFocus?: boolean;
  onNext: () => void;
}) {
  return (
    <button
      ref={(button) => {
        if (hasFocus) button?.focus({ preventScroll: true });
      }}
      type="button"
      className="abtn"
      data-go
      disabled={!isReady}
      onClick={onNext}
    >
      {label} ▸
    </button>
  );
}
