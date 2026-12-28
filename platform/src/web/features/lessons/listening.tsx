import { Newspaper, Volume2 } from "lucide-react";
import { useRef, useState } from "react";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { Pill } from "../student/parts";
import { countOf, type Dialogue, type Explained, type LessonKeeper, type ListedDialogue } from "./lessons";
import { BackTo, Drawn, GoTo, Picture } from "./parts";
import { Done, LISTS, ListIntro, SaveWords, StopMark, useReading, WordGrid } from "./practice-parts";
import { Quiz } from "./quiz";
import { LESSON_TEXTS } from "./texts";
import { PRACTICE_TEXTS } from "./texts-practice";

interface LoadedListening {
  level: string;
  howTo: Explained;
  dialogues: ListedDialogue[];
  dialogue?: Dialogue;
}

export async function loadListening(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedListening> {
  await keeper.ready();
  const level = keeper.levelOf(wantedLevel);
  const { how, items } = await keeper.contents<{ how: Explained; items: ListedDialogue[] }>("listening");
  const dialogue = items.find((one) => one.id === id);
  return { level, howTo: how, dialogues: items, ...(dialogue && !dialogue.lock ? { dialogue } : {}) };
}

export const ListeningPage = ({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedListening }) =>
  loaded.dialogue ? (
    <Lesson keeper={keeper} level={loaded.level} dialogue={loaded.dialogue} />
  ) : (
    <DialogueList keeper={keeper} loaded={loaded} />
  );

function DialogueList({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedListening }) {
  const { language } = useLanguage();
  const lessons = useTexts(LESSON_TEXTS);
  const texts = useTexts(PRACTICE_TEXTS);
  return (
    <>
      <ViewTitle>{texts.hear.title}</ViewTitle>
      <ListIntro keeper={keeper} level={loaded.level} view="hear" about={texts.hear.about} />
      <AppCard className="mb-3.5">
        <b>{texts.howTo}:</b> {loaded.howTo[language] ?? loaded.howTo.en}
      </AppCard>
      <div className={LISTS}>
        {loaded.dialogues
          .filter((dialogue) => dialogue.lv === loaded.level)
          .map((dialogue) => (
            <AppCard
              key={dialogue.id}
              className="pc *:flex-none [&:not([hidden])]:flex flex-col flex-nowrap items-start"
            >
              <Picture
                src={keeper.picture(dialogue.id)}
                className="-mx-5 -mt-5 mb-3 aspect-video h-auto w-[calc(100%+40px)] max-w-none rounded-t-[14px] object-top max-[900px]:-mx-4 max-[900px]:-mt-4 max-[900px]:w-[calc(100%+32px)]"
              />
              <h3
                lang="de"
                dir="ltr"
                className="de mt-0 mb-1.5 flex items-center gap-1.5 font-latin text-[17px] font-bold"
              >
                {dialogue.kind === "nachrichten" && <Newspaper aria-hidden className="size-4" />} {dialogue.t}
              </h3>
              {dialogue.kind && <Pill>{texts.hear.kinds[dialogue.kind] ?? dialogue.kind}</Pill>}
              {dialogue.sit && (
                <p className="my-1.5 text-[15px] text-muted">{dialogue.sit[language] ?? dialogue.sit.en}</p>
              )}
              <p className="mt-0 mb-2 flex flex-wrap items-center gap-2 text-[14px] text-muted">
                {texts.sentences(countOf(dialogue, "lines"))} · {lessons.questions(countOf(dialogue, "q"))}
                <Done score={keeper.best("hear", dialogue.id)} />
              </p>
              <span className="mt-auto">
                <GoTo to={["hear", loaded.level, dialogue.id]} variant="soft">
                  {texts.start}
                </GoTo>
              </span>
            </AppCard>
          ))}
      </div>
    </>
  );
}

const SPEAKERS: Record<string, string> = {
  A: "text-[#b4561e]",
  C: "text-[#7a3ea8]",
  D: "text-[#1e7a4f]",
  N: "text-muted",
};
const SPEEDS = [0.7, 0.85, 1, 1.15];

function Lesson({ keeper, level, dialogue }: { keeper: LessonKeeper; level: string; dialogue: Dialogue }) {
  const { language } = useLanguage();
  const texts = useTexts(PRACTICE_TEXTS);
  const { current, read, stop } = useReading(keeper);
  const speed = useRef<HTMLSelectElement>(null);
  const started = useRef(false);
  // the text is shown after the first listening, or once the questions are marked
  const [heard, setHeard] = useState(() => keeper.best("hear", dialogue.id) !== undefined);
  const [shown, setShown] = useState(false);
  const [content] = useState(() => ({
    lineOf: dialogue.lines.flatMap(([, text], line) => keeper.sentencesOf(text).map(() => line)),
    questions: dialogue.q.map(([q, o, a, x]) => ({ t: "mc" as const, q, o, a, x })),
    place: { k: "hear" as const, lv: dialogue.lv, id: dialogue.id, version: dialogue.quiz_version },
  }));
  const play = (rate: number) => {
    started.current = true;
    read(keeper.voicesOf(dialogue), rate, () => setHeard(true));
  };
  return (
    <>
      <ViewTitle action={<BackTo to={["hear", level]} />}>
        <span lang="de" className="de">
          {dialogue.t}
        </span>
      </ViewTitle>
      <Drawn html={keeper.videoBox(dialogue, dialogue.words)} />
      <div className="grid items-start gap-3.5 min-[901px]:grid-cols-2">
        <div className="grid gap-3.5">
          <AppCard>
            <p className="mt-0">
              {dialogue.kind && (
                <>
                  <Pill>{texts.hear.kinds[dialogue.kind] ?? dialogue.kind}</Pill>{" "}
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
              keeper.mark("hear", dialogue.id, Math.max(score, keeper.best("hear", dialogue.id) ?? 0));
            }}
          />
        </div>
      </div>
    </>
  );
}
