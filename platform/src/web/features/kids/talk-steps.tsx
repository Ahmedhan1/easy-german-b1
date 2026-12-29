import { Check, Mic } from "lucide-react";
import { useRef, useState } from "react";
import { useSpeechRecognition } from "../../app/speech-recognition";
import { useLanguage, useTexts } from "../../lib/language";
import { canListen } from "../../lib/speech-recognition";
import { compareWords } from "../lessons/compare-words";
import { type KidsSentence, meaningOf } from "./kids";
import { KidButton, ListenButton, Right, ScenePicture, type StepProps, TWO } from "./parts";
import { KIDS_TEXTS } from "./texts";

const WORD_LOOKS = { right: "text-kid-leaf", case: "text-kid-red", missing: "text-kid-red" };

/** One sentence to say after the voice. Without speech recognition the child says when it is done. */
function Sentence({
  sentence,
  keeper,
  busy,
  onBusy,
  onSaid,
}: {
  sentence: KidsSentence;
  /** Another sentence is being listened to. */
  busy: boolean;
  onBusy: (busy: boolean) => void;
  onSaid: (score: number) => void;
} & Pick<StepProps, "keeper">) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  const [german, , , picture] = sentence;
  const [result, setResult] = useState<ReturnType<typeof compareWords> | "said" | "again">();
  const { listening, failed, start } = useSpeechRecognition("sentence", (_, heard) => {
    onBusy(false);
    // the browser is not always sure what it heard: the best of its guesses counts
    const [best] = heard.map((said) => compareWords(german, said, true)).sort((one, other) => other.score - one.score);
    setResult(best ?? "again");
    if (best) onSaid(Math.max(40, best.score));
  });
  const recognised = canListen() && !failed;
  function tap() {
    if (!recognised) {
      setResult("said");
      return onSaid(80);
    }
    keeper.stopSpeaking();
    setResult(undefined);
    onBusy(true);
    start();
  }
  return (
    <div className="grid grid-cols-[150px_minmax(0,1fr)] items-center gap-4.5 border-0 border-t-2 border-solid border-kid-line py-3.5 first-of-type:border-t-0 max-[761px]:grid-cols-[96px_minmax(0,1fr)] max-[761px]:gap-3">
      <ScenePicture src={picture} />
      <div>
        <p lang="de" dir="ltr" className="m-0 text-left text-[21px] font-extrabold">
          {german}
        </p>
        <p className="mt-0 mb-2 text-kid-slate">{meaningOf(sentence, language)}</p>
        <span className="flex flex-wrap gap-2">
          <ListenButton look="light" onClick={() => keeper.sayParts([["G", german]], 0.8)} />
          <KidButton size="small" data-m="" disabled={busy || listening} onClick={tap}>
            {recognised && <Mic aria-hidden className="size-5" />} {recognised ? texts.steps.speak : texts.said}
          </KidButton>
        </span>
        <p role="status" className="mt-1 mb-0 min-h-7 font-bold">
          {listening && texts.listening}
          {!listening && result === "again" && (failed ? texts.noMicrophone : texts.again)}
          {result === "said" && (
            <Right>
              <Check aria-hidden className="size-5" strokeWidth={3} />
            </Right>
          )}
          {typeof result === "object" && (
            <span lang="de" dir="ltr">
              {result.words.map(({ word, is }, place) => (
                <span key={place} className={WORD_LOOKS[is]}>
                  {word}{" "}
                </span>
              ))}
              {result.score >= 60 && "⭐"}
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

export function SpeakStep({ unit, keeper, onScore }: StepProps) {
  const texts = useTexts(KIDS_TEXTS);
  const [listensTo, setListensTo] = useState<number>();
  const best = useRef<Record<number, number>>({});
  function keep(number: number, score: number) {
    best.current[number] = Math.max(best.current[number] ?? 0, score);
    const scores = Object.values(best.current);
    if (scores.length === unit.s.length)
      onScore(Math.max(50, scores.reduce((sum, one) => sum + one, 0) / scores.length));
  }
  return (
    <>
      {!canListen() && <p className="mt-0 text-kid-slate">{texts.noMicrophone}</p>}
      {unit.s.map((sentence, number) => (
        <Sentence
          key={sentence[0]}
          sentence={sentence}
          keeper={keeper}
          busy={listensTo !== undefined && listensTo !== number}
          onBusy={(busy) => setListensTo(busy ? number : undefined)}
          onSaid={(score) => keep(number, score)}
        />
      ))}
    </>
  );
}

/** Something to do at home with the family. */
export function MissionStep({ unit, onScore }: StepProps) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  return (
    <div className={TWO}>
      <ScenePicture src={unit.img} height={600} />
      <div>
        <p className="mt-0 mb-4 text-[21px] font-semibold">{unit.m[language]}</p>
        <KidButton id="kdOk" onClick={() => onScore(100)}>
          {texts.missionDone}
        </KidButton>
      </div>
    </div>
  );
}
