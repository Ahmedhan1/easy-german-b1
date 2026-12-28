import { createContext, use } from "react";
import { useMessages } from "../messages";
import type { Preferences } from "../preferences";
import { useStore } from "../store";
import type { Line, Translated } from "../story";
import { useStoryText } from "../use-story-text";
import type { Stage } from "./stage";
import { stageSounds } from "./stage-sounds";

export type StagePreferences = Preferences<{
  vol: number;
  mus: number;
  /** Shows translations. */
  tr: boolean;
  /** Camera, weather and light. */
  fx: boolean;
  /** A time limit for the verdicts. */
  timer: boolean;
}>;
export interface OpenStage {
  stage: Stage;
  folder: string;
  glossary: ReadonlyMap<string, Translated>;
  preferences: StagePreferences;
}
export const OpenStageContext = createContext<OpenStage | null>(null);
export function useStage(): OpenStage {
  const stage = use(OpenStageContext);
  if (!stage) throw new Error("useStage needs an open stage");
  return stage;
}

/** The translation of a German text, if the player wants to see it. */
function useMeaning() {
  const { meaning } = useStoryText();
  const { tr } = useStore(useStage().preferences);
  return (text: Translated) => (tr ? meaning(text) : "");
}

/** A German text with its meaning below it, for buttons and list entries. */
export function German({ text, as: Tag = "span" }: { text: Translated; as?: "span" | "b" }) {
  const meaning = useMeaning()(text);
  return (
    <>
      <Tag lang="de">{text.de}</Tag>
      {meaning && <small>{meaning}</small>}
    </>
  );
}
/** The same as paragraphs. */
export function GermanParagraph({ text, isMarked = false }: { text: Translated; isMarked?: boolean }) {
  const meaning = useMeaning()(text);
  const { helpLanguage } = useStoryText();
  return (
    <>
      <p lang="de">{isMarked ? <MarkedText text={text.de} /> : text.de}</p>
      {meaning && (
        <p className="ltr" dir={helpLanguage === "ar" ? "rtl" : "ltr"}>
          {meaning}
        </p>
      )}
    </>
  );
}

/** Words of the debrief can be tapped wherever they are spoken. */
function MarkedText({ text }: { text: string }) {
  const { glossary } = useStage();
  const { notify } = useMessages();
  const { meaning } = useStoryText();
  return text.split(/([A-Za-zÄÖÜäöüß-]{3,})/).map((part, i) => {
    const word = glossary.get(part.toLowerCase());
    if (!word) return part;
    return (
      <button
        key={i}
        type="button"
        className="lg"
        data-g={part.toLowerCase()}
        onClick={() => notify(`${word.de} = ${meaning(word)}`)}
      >
        {part}
      </button>
    );
  });
}

const VOICE_COLOURS: Record<string, string> = {
  ME: "#E9B949",
  N: "#9AA7C7",
  NORA: "#7FD1AE",
  ELIAS: "#C9A27A",
  JANA: "#F28FB0",
  YUSUF: "#6EC3F4",
  JONAS: "#F2C46D",
  BIRGIT: "#FF8A65",
  LUKAS: "#B39DDB",
  NINA: "#80CBC4",
  SABINE: "#E6EE9C",
  DANIEL: "#90CAF9",
  TESSA: "#CE93D8",
  LEONA: "#FFAB91",
  EBER: "#EF5350",
  PHONE: "#B0BEC5",
  MURAT: "#A5D6A7",
  RICHTER: "#BCAAA4",
  MEMO: "#B39DDB",
  VORSITZ: "#FFD54F",
};
export const voiceColour = (who: string) => ({ "--c": VOICE_COLOURS[who] ?? "#ccc" });

/** Mara Seidel is played by the student, and the narrator has no name. */
const speakerName = (who: string, { cast }: Stage) =>
  who === "ME" ? "Mara" : who === "N" ? "" : (cast[who]?.name ?? who);

export function Subtitle({ line }: { line: Line }) {
  const { stage } = useStage();
  return (
    <div className="lline" style={voiceColour(line.who)}>
      <span className="lwho">{speakerName(line.who, stage)}</span>
      <GermanParagraph text={line} isMarked />
    </div>
  );
}

export const click = () => stageSounds.play("click");
