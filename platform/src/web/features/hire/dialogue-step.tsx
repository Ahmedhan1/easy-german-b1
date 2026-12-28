import { Lock, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { AppButton, AppCard } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import { StopMark, useReading } from "../lessons/practice-parts";
import { German } from "../student/parts";
import { dialogueTest, sentencesOf, type Unit, wordAt } from "./hire";
import { LABEL, SayIt, SpokenLine, type StepProps, Translated } from "./parts";
import { QuizPart } from "./study-steps";
import { HIRE_TEXTS } from "./texts";

const SPEAKERS: Record<string, string> = {
  A: "text-[#c2410c]",
  B: "text-[#1d4ed8]",
  C: "text-[#7c3aed]",
  D: "text-[#047857]",
};

/** The word of these that the recording has reached; -1 while none plays. */
function useSpokenWord(keeper: LessonKeeper, words: string[] | undefined): number {
  const [word, setWord] = useState(-1);
  useEffect(() => {
    setWord(-1);
    if (!words) return;
    let next = 0;
    const look = () => {
      next = requestAnimationFrame(look);
      const part = keeper.playedPart();
      if (part !== undefined) setWord(wordAt(words, part));
    };
    next = requestAnimationFrame(look);
    return () => cancelAnimationFrame(next);
  }, [keeper, words]);
  return word;
}

function Lines({
  keeper,
  unit,
  sentence,
  translated,
}: {
  keeper: LessonKeeper;
  unit: Unit;
  sentence: ReturnType<typeof sentencesOf>[number] | undefined;
  translated: boolean;
}) {
  const word = useSpokenWord(keeper, sentence?.words);
  return unit.lines.map(([speaker, german, arabic], number) => {
    const current = sentence?.line === number;
    return (
      <div
        key={number}
        data-l={number}
        className={`hz-dl mb-1.5 rounded-lg border-0 border-l-4 border-solid px-2.5 py-1.5 ${current ? "cur border-gold bg-[#fff6d6]" : "border-transparent"}`}
      >
        <span className={`me-1.5 font-bold ${SPEAKERS[speaker] ?? ""}`}>
          {unit.who[speaker]?.de.split(",")[0] ?? speaker}:
        </span>
        <SayIt keeper={keeper} text={german} speaker={speaker} />{" "}
        <SpokenLine text={german} at={current && word >= 0 ? sentence.before + word : -1} />
        {translated && (
          <span dir="rtl" lang="ar" className="ar mt-0.5 block text-[15px] text-muted">
            {arabic}
          </span>
        )}
      </div>
    );
  });
}

export function DialogueStep(props: StepProps) {
  const { unit, keeper, progress, onScore, onKeep } = props;
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const [shown, setShown] = useState(() => !!progress?.heard || (progress?.st?.dialog ?? 0) > 0);
  const [translated, setTranslated] = useState(language === "ar");
  const [questions] = useState(() => dialogueTest(unit));
  const [sentences] = useState(() => sentencesOf(unit.lines, keeper.sentencesOf));
  const { current, stop, read } = useReading(keeper);
  const show = () => {
    setShown(true);
    onKeep({ heard: 1 });
  };
  const play = (rate: number) =>
    read(
      unit.lines.map(([speaker, german]) => [speaker, german]),
      rate,
      show,
    );
  return (
    <>
      <AppCard>
        <p className="mt-0 mb-3">
          <Translated {...unit.sit}>
            <b>{unit.sit.de}</b>
          </Translated>
        </p>
        <p className="mb-3">
          {Object.entries(unit.who).map(([speaker, who]) => (
            <German key={speaker} className={LABEL}>
              <b>{speaker}</b> {who?.de}
            </German>
          ))}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <AppButton variant="navy" id="hzP" onClick={() => play(1)}>
            <Volume2 aria-hidden className="size-4" /> {texts.play}
          </AppButton>
          <AppButton variant="soft" id="hzPs" onClick={() => play(0.8)}>
            {texts.slowly}
          </AppButton>
          <AppButton variant="soft" id="hzX" onClick={stop}>
            <StopMark /> {texts.stop}
          </AppButton>
          {(!shown || language === "ar") && (
            <AppButton
              variant="soft"
              id="hzT"
              aria-expanded={shown && translated}
              onClick={() => (shown ? setTranslated(!translated) : show())}
            >
              {shown ? (translated ? texts.hideTranslation : texts.translation) : texts.showText}
            </AppButton>
          )}
        </div>
        {!shown && (
          <p id="hzLk" className="mt-3 mb-0 flex items-start gap-1.5 text-[14px] text-muted">
            <Lock aria-hidden className="mt-0.5 size-4 flex-none" /> {texts.listenFirst}
          </p>
        )}
        <div id="hzD" lang="de" dir="ltr" hidden={!shown} className="mt-3 text-left font-latin text-[17px]">
          <Lines keeper={keeper} unit={unit} sentence={sentences[current]} translated={translated} />
        </div>
      </AppCard>
      <QuizPart
        {...props}
        title={texts.aboutDialogue}
        letter="d"
        questions={questions}
        onScore={(score) => {
          show();
          onScore(score);
        }}
      />
    </>
  );
}
