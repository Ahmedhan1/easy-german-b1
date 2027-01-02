import { Volume2 } from "lucide-react";
import { useRef, useState } from "react";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { LessonVideo } from "./lesson-video";
import type { Dialogue, LessonKeeper } from "./lessons";
import { BackTo, type Place } from "./parts";
import { SaveWords, SPEAKERS, StopMark, useReading, WordGrid } from "./practice-parts";
import { Quiz } from "./quiz";
import { PRACTICE_TEXTS } from "./texts-practice";

const SPEEDS = [0.7, 0.85, 1, 1.15];

interface DialogueLessonProps {
  keeper: LessonKeeper;
  kind: "hear" | "beruf";
  dialogue: Dialogue;
  back: Place;
}

/** Listening to a dialogue: the player, the text, the key words and the questions. */
export function DialogueLesson({ keeper, kind, dialogue, back }: DialogueLessonProps) {
  const { language } = useLanguage();
  const texts = useTexts(PRACTICE_TEXTS);
  const { current, read, stop } = useReading(keeper);
  const speed = useRef<HTMLSelectElement>(null);
  const started = useRef(false);
  // in the listening section the text is shown after the first listening, or once the questions are marked
  const [heard, setHeard] = useState(() => kind === "beruf" || keeper.best(kind, dialogue.id) !== undefined);
  const [shown, setShown] = useState(false);
  const [content] = useState(() => ({
    lineOf: dialogue.lines.flatMap(([, text], line) => keeper.sentencesOf(text).map(() => line)),
    questions: dialogue.q.map(([q, o, a, x]) => ({ t: "mc" as const, q, o, a, x })),
    place: { k: kind, lv: dialogue.lv, id: dialogue.id, version: dialogue.quiz_version },
  }));
  const play = (rate: number) => {
    started.current = true;
    read(keeper.voicesOf(dialogue), rate, () => setHeard(true));
  };
  return (
    <>
      <ViewTitle action={<BackTo to={back} />}>
        <span lang="de" className="de">
          {dialogue.t}
        </span>
      </ViewTitle>
      <LessonVideo keeper={keeper} lesson={dialogue} words={dialogue.words} />
      <div className="grid items-start gap-3.5 min-[901px]:grid-cols-2">
        <div className="grid gap-3.5">
          <AppCard>
            <p className="mt-0">
              {(kind === "beruf" || dialogue.kind) && (
                <>
                  <Pill>
                    {dialogue.kind ? (
                      (texts.hear.kinds[dialogue.kind] ?? dialogue.kind)
                    ) : (
                      <German>{dialogue.lv}</German>
                    )}
                  </Pill>{" "}
                </>
              )}
              <b>{texts.hear.situation}:</b> {dialogue.sit[language] ?? dialogue.sit.en}
            </p>
            {dialogue.pre && (
              <p className="mb-2 rounded-[10px] bg-[#fff8e1] px-3 py-2">
                <b>{texts.hear.before}:</b> {dialogue.pre[language] ?? dialogue.pre.en}
              </p>
            )}
            <p className="mt-0 text-[14px] text-muted">{texts.hear.tip}</p>
            <div className="flex flex-wrap items-center gap-1.5">
              <AppButton variant="navy" id="hP" onClick={() => play(Number(speed.current?.value) || 1)}>
                <Volume2 aria-hidden className="size-4" /> {texts.listen}
              </AppButton>
              <AppButton variant="soft" id="hS" onClick={() => play(0.75)}>
                {texts.slower}
              </AppButton>
              <AppButton
                variant="soft"
                id="hX"
                onClick={() => {
                  stop();
                  if (started.current) setHeard(true);
                }}
              >
                <StopMark /> {texts.stop}
              </AppButton>
              <label className="inline-flex items-center gap-1 text-[14px]">
                {texts.hear.speed}
                <select
                  ref={speed}
                  id="hR"
                  defaultValue={1}
                  dir="ltr"
                  className="min-h-11 rounded-[10px] border border-solid border-[#c6cfdd] bg-white px-1.5 text-[14px]"
                >
                  {SPEEDS.map((rate) => (
                    <option key={rate} value={rate}>
                      {rate}×
                    </option>
                  ))}
                </select>
              </label>
              <AppButton
                variant="soft"
                id="hT"
                disabled={!heard}
                aria-expanded={shown}
                aria-controls="hTx"
                onClick={() => setShown(!shown)}
              >
                {shown ? texts.hear.hide : texts.hear.show}
              </AppButton>
            </div>
            {!heard && (
              <p id="hLk" className="mb-0 text-[14px] text-muted">
                {texts.hear.afterListening}
              </p>
            )}
            <div
              id="hTx"
              lang="de"
              dir="ltr"
              hidden={!shown}
              className="rd mt-3 text-left font-latin text-[17px] leading-[1.95]"
            >
              {dialogue.lines.map(([who, text], line) => (
                <p
                  key={line}
                  data-l={line}
                  className={`sn mt-0 mb-2 rounded-md px-1.5 py-0.5 transition-colors ${content.lineOf[current] === line ? "cur bg-[#e3ecff] shadow-[0_0_0_3px_#e3ecff]" : ""}`}
                >
                  <b className={SPEAKERS[who] ?? "text-navy"}>{dialogue.who[who]}:</b> {text}
                </p>
              ))}
            </div>
          </AppCard>
          <AppCard>
            <CardTitle>{texts.keyWords}</CardTitle>
            <SaveWords keeper={keeper} words={dialogue.words} />
            <WordGrid keeper={keeper} words={dialogue.words} />
          </AppCard>
        </div>
        <div>
          <h3 className="mt-0 mb-2 text-[17px] font-bold">{texts.questions}</h3>
          <Quiz
            name={dialogue.id}
            questions={content.questions}
            place={content.place}
            byServer={!!dialogue.kx}
            keeper={keeper}
            onScore={(score) => {
              setHeard(true);
              const words = dialogue.lines.reduce((sum, [, line]) => sum + line.split(/\s+/).length, 0);
              keeper.mark(kind, dialogue.id, Math.max(score, keeper.best(kind, dialogue.id) ?? 0), words);
            }}
          />
        </div>
      </div>
    </>
  );
}
