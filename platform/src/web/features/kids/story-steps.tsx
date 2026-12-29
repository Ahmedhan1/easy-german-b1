import { Languages, Play, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper, Question } from "../lessons/lessons";
import { StopMark, useReading } from "../lessons/practice-parts";
import { Quiz } from "../lessons/quiz";
import { faceOf, meaningOf, type Unit, VOICES } from "./kids";
import { HEADING, KidButton, ScenePicture, SIDE_BY_SIDE, type StepProps, Tip } from "./parts";
import { KIDS_TEXTS } from "./texts";

/** The line each spoken sentence belongs to. */
const lineOfSentence = (keeper: LessonKeeper, lines: string[]) =>
  lines.flatMap((line, number) => keeper.sentencesOf(line).map(() => number));

function StoryButtons({
  onPlay,
  onStop,
  size,
  translated,
  onTranslate,
}: {
  onPlay: (slowly: boolean) => void;
  onStop: () => void;
  size: "big" | "small";
  translated: boolean;
  onTranslate: () => void;
}) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  return (
    <div className="mb-4.5 flex flex-wrap justify-center gap-2.5">
      <KidButton id={size === "big" ? "kdP" : undefined} size={size} onClick={() => onPlay(false)}>
        <Play aria-hidden className="size-5 fill-current" /> {texts.playStory}
      </KidButton>
      <KidButton look="light" size="small" onClick={() => onPlay(true)}>
        🐢 {texts.slowly}
      </KidButton>
      <KidButton look="light" size="small" onClick={onStop}>
        <StopMark /> {texts.stop}
      </KidButton>
      {language !== "de" && (
        <KidButton look="light" size="small" data-t="" aria-pressed={translated} onClick={onTranslate}>
          <Languages aria-hidden className="size-5" /> {texts.translation}
        </KidButton>
      )}
    </div>
  );
}

function Line({
  unit,
  line,
  current,
  translated,
}: {
  unit: Unit;
  line: Unit["d"][number];
  current: boolean;
  translated: boolean;
}) {
  const { language } = useLanguage();
  const [speaker, german, arabic, english] = line;
  const answers = speaker === "B" || speaker === "D";
  const meaning = meaningOf([german, arabic, english], language);
  const look = answers ? "rounded-[18px_4px_18px_18px] bg-[#fff6d6]" : "rounded-[4px_18px_18px_18px] bg-white";
  const edge = current ? "border-kid-sun shadow-[0_0_0_3px_#ffc62955]" : answers ? "border-[#fff6d6]" : "border-white";
  return (
    <div
      className={`kd-l mx-3 mt-3 flex items-start gap-2 [direction:ltr] ${answers ? "flex-row-reverse" : ""} ${current ? "on" : ""}`}
    >
      <img
        src={faceOf(speaker, unit.id)}
        alt=""
        width={44}
        height={44}
        loading="lazy"
        className="size-11 flex-none rounded-full border-3 border-solid border-white object-cover"
      />
      <div
        className={`border-3 border-solid px-[13px] py-[7px] text-left text-[18px] leading-[1.3] font-semibold ${look} ${edge}`}
      >
        <span lang="de">{german}</span>
        {meaning && translated && (
          <small
            lang={language}
            dir={language === "ar" ? "rtl" : "ltr"}
            className="block text-start text-[16px] font-normal text-kid-slate"
          >
            {meaning}
          </small>
        )}
      </div>
    </div>
  );
}

/** The story as a comic in three pictures, the rule, the rhyme and something about Germany. */
export function StoryStep({ unit, keeper, onScore }: StepProps) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  const [translated, setTranslated] = useState(true);
  const { current, read, stop } = useReading(keeper);
  const lines = unit.d.map(([, german]) => german);
  const currentLine = lineOfSentence(keeper, lines)[current];
  const play = (slowly: boolean) =>
    read(
      unit.d.map(([speaker, german]) => [VOICES[speaker] ?? speaker, german]),
      slowly ? 0.75 : 0.95,
      () => onScore(100),
    );
  const panels = [unit.d.slice(0, 2), unit.d.slice(2, 4), unit.d.slice(4)];
  return (
    <>
      <StoryButtons
        size="big"
        onPlay={play}
        onStop={stop}
        translated={translated}
        onTranslate={() => setTranslated(!translated)}
      />
      <div dir="ltr" className="grid grid-cols-3 gap-4.5 max-[761px]:grid-cols-1">
        {panels.map((panel, number) => (
          <div key={number} className="overflow-hidden rounded-3xl bg-kid-sky pb-3">
            <ScenePicture src={unit.c[number] ?? ""} height={600} className="rounded-none!" />
            {panel.map((line, place) => (
              <Line
                key={line[1]}
                unit={unit}
                line={line}
                translated={translated}
                current={number * 2 + place === currentLine}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4.5">
        <Tip title={`💡 ${texts.rule}`} tone="sun">
          <p className="mt-1 mb-0">{unit.g[language]}</p>
        </Tip>
      </div>
      <div className={`mt-4.5 ${SIDE_BY_SIDE}`}>
        <Tip title={`🎵 ${texts.rhyme}`}>
          <p lang="de" dir="ltr" className="mt-1 mb-2.5 text-left font-semibold">
            {unit.rh.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <KidButton look="light" size="small" onClick={() => keeper.sayParts([["G", unit.rh.join(" ")]], 0.85)}>
            <Volume2 aria-hidden className="size-5" /> {texts.listen}
          </KidButton>
        </Tip>
        <Tip title={`🌍 ${texts.facts}`}>
          <p lang="de" dir="ltr" className="mt-1 mb-0 text-left font-semibold">
            {unit.fx.de}
          </p>
          {language !== "de" && <p className="mt-1 mb-0">{unit.fx[language]}</p>}
        </Tip>
      </div>
    </>
  );
}

/** The first answer of the file is the right one; the page mixes them. */
const toQuestions = (questions: Unit["q"]): Question[] => questions.map(([q, ...o]) => ({ q, o, a: 0 }));

/** The questions of the lessons in the look of the kids' course. */
function KidsQuiz({ name, questions, keeper, onScore }: { name: string; questions: Unit["q"] } & QuizProps) {
  const asked = useMemo(() => toQuestions(questions), [questions]);
  return (
    <div className="[&_.o]:rounded-[14px] [&_.o]:font-kid [&_.o]:text-[18px] [&_.qn]:font-kid [&_.qn]:text-[20px] [&_.qn]:font-bold [&_.qz]:mb-3.5 [&_.qz]:rounded-[22px] [&_.qz]:border-0 [&_.qz]:bg-kid-sky [&_.qz]:p-4.5 [&_[data-qcheck]]:min-h-[46px] [&_[data-qcheck]]:rounded-[18px] [&_[data-qcheck]]:font-kid [&_[data-qcheck]]:text-[16px] [&_[data-qcheck]]:font-bold">
      <Quiz
        name={`kd-${name}`}
        questions={asked}
        place={{ k: "kids", lv: "", id: name }}
        byServer={false}
        keeper={keeper}
        onScore={(score) => onScore(Math.max(1, score))}
      />
    </div>
  );
}
type QuizProps = Pick<StepProps, "keeper" | "onScore">;

export const QuizStep = ({ unit, ...props }: StepProps) => <KidsQuiz name={unit.id} questions={unit.q} {...props} />;

/** A second story to read, with its own questions. */
export function SecondStoryStep({ unit, keeper, onScore }: StepProps) {
  const { language } = useLanguage();
  const [translated, setTranslated] = useState(false);
  const { current, read, stop } = useReading(keeper);
  const { t: title, e: sentences, q: questions } = unit.more;
  const currentLine = lineOfSentence(
    keeper,
    sentences.map(([german]) => german),
  )[current];
  const play = (slowly: boolean) =>
    read(
      sentences.map(([german]) => ["W", german]),
      slowly ? 0.75 : 0.9,
    );
  return (
    <>
      <div className="rounded-[22px] bg-kid-sky px-5 py-4">
        <ScenePicture
          src={`/learn/img/kids/${unit.id}-m.webp`}
          height={600}
          className="mx-auto mb-3 max-w-[560px] rounded-[16px]!"
        />
        <h4 lang="de" dir="ltr" className={`text-[21px] rtl:text-right ${HEADING}`}>
          {title[0]}
        </h4>
        {language !== "de" && <p className="mt-0 mb-2 text-kid-slate">{meaningOf(title, language)}</p>}
        <StoryButtons
          size="small"
          onPlay={play}
          onStop={stop}
          translated={translated}
          onTranslate={() => setTranslated(!translated)}
        />
        {sentences.map((sentence, number) => (
          <div
            key={sentence[0]}
            className={`kd-rs rounded-xl px-2.5 py-[7px] ${number === currentLine ? "bg-[#ffe9a8]" : ""}`}
          >
            <span lang="de" dir="ltr" className="block text-left text-[20px]/[1.6] font-semibold">
              {sentence[0]}
            </span>
            {translated && language !== "de" && (
              <small className="text-[15px] text-kid-slate">{meaningOf(sentence, language)}</small>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4">
        <KidsQuiz name={`${unit.id}-read`} questions={questions} keeper={keeper} onScore={onScore} />
      </div>
    </>
  );
}
