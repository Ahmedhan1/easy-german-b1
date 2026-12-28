import { ArrowDown, Mic, Square, Volume2 } from "lucide-react";
import { useRef, useState } from "react";
import { canRecord, usePageRecorder } from "../../app/kept-recorder";
import { canListen, useSpeechRecognition } from "../../app/speech-recognition";
import { AppButton, AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { compareWords } from "./compare-words";
import { useHandIn } from "./hand-in";
import type { LessonKeeper, ListedText, ReadingText, SpeakingTask } from "./lessons";
import { BackTo, Drawn, GoTo, Picture } from "./parts";
import { Credit, loadCredit, type PhotoCredit } from "./photo-credit";
import {
  CARD_PICTURE,
  Comparison,
  LISTS,
  ListIntro,
  PlainLessonCard,
  SPEAKERS,
  StopMark,
  useReading,
} from "./practice-parts";
import { SentenceLesson, type StepProps } from "./sentence-lesson";
import { HAND_IN_TEXTS } from "./texts-hand-in";
import { PRACTICE_TEXTS } from "./texts-practice";
import { SPEAKING_TEXTS } from "./texts-speaking";

interface LoadedSpeaking {
  level: string;
  texts: ListedText[];
  tasks: SpeakingTask[];
  text?: ReadingText;
  task?: SpeakingTask;
  credit: PhotoCredit | undefined;
}

export async function loadSpeaking(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedSpeaking> {
  await keeper.ready();
  const level = keeper.levelOf(wantedLevel);
  const [{ texts }, { units }] = await Promise.all([
    keeper.contents<{ texts: ListedText[] }>("reading"),
    keeper.contents<{ units: SpeakingTask[] }>("speaking").catch(() => ({ units: [] })),
    keeper.courseReady(level),
  ]);
  const text = texts.find((one) => one.id === id);
  if (text?.lock) setTimeout(() => keeper.explainLock(level, text.id));
  const task = units.find((one) => one.id === id);
  return {
    level,
    texts,
    tasks: units,
    ...(text && !text.lock ? { text } : {}),
    ...(task ? { task } : {}),
    credit: await loadCredit(task?.img),
  };
}

export function SpeakingPage({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedSpeaking }) {
  const texts = useTexts(SPEAKING_TEXTS);
  const { title } = useTexts(PRACTICE_TEXTS).speak;
  if (loaded.task) return <Task keeper={keeper} level={loaded.level} task={loaded.task} credit={loaded.credit} />;
  if (loaded.text)
    return (
      <SentenceLesson
        keeper={keeper}
        kind="speak"
        level={loaded.level}
        text={loaded.text}
        title={title}
        Step={Step}
        finished={(score) => texts.finished(score, !canListen())}
        note={texts.aboutRepeating}
      />
    );
  return <SpeakingList keeper={keeper} loaded={loaded} />;
}

const HEADING = "mt-0 mb-2 text-[17px] font-bold";

function SpeakingList({
  keeper,
  loaded: { level, tasks, texts: listed },
}: {
  keeper: LessonKeeper;
  loaded: LoadedSpeaking;
}) {
  const practice = useTexts(PRACTICE_TEXTS);
  const texts = useTexts(SPEAKING_TEXTS);
  return (
    <>
      <ViewTitle>{practice.speak.title}</ViewTitle>
      <ListIntro keeper={keeper} level={level} view="speak" about={texts.about} />
      <h3 className={HEADING}>{texts.tasks}</h3>
      <div className={`${LISTS} mb-4.5`}>
        {tasks
          .filter((task) => task.lv === level)
          .map((task) => (
            <AppCard key={task.id} className="pc *:flex-none [&:not([hidden])]:flex flex-col flex-nowrap items-start">
              <Picture src={task.img ? `/learn/img/${task.img}` : keeper.picture(task.id)} className={CARD_PICTURE} />
              <span className="flex flex-wrap items-center gap-1.5">
                <Pill>{texts.kinds[task.kind] ?? task.kind}</Pill>
                {keeper.isDone({ k: "speak", lv: level, id: task.id }) && (
                  <span className="rounded-md bg-[#e8f7ee] px-2 py-0.5 text-[13px]/[1.6] font-semibold text-navy">
                    ✓<span className="sr-only">{practice.done}</span>
                  </span>
                )}
              </span>
              <h3 lang="de" dir="ltr" className="de mt-2 mb-1 font-latin text-[17px] font-bold">
                {task.title}
              </h3>
              <p className="mt-0 mb-2 text-[14px] text-muted">
                <German>{task.exam}</German>
              </p>
              <span className="mt-auto">
                <GoTo to={["speak", level, task.id]} variant="soft">
                  {texts.open}
                </GoTo>
              </span>
            </AppCard>
          ))}
      </div>
      <h3 className={HEADING}>{texts.repeat}</h3>
      <p className="mt-0 mb-3 max-w-[68ch] text-muted">{texts.aboutRepeating}</p>
      <div className={LISTS}>
        {listed
          .filter((text) => text.lv === level)
          .map((text) => (
            <PlainLessonCard
              key={text.id}
              title={text.title}
              details={text.lock ? "" : practice.sentences(keeper.practiceSentences(text).length)}
              score={keeper.best("speak", text.id)}
              locked={!!text.lock}
              to={[text.lock ? "read" : "speak", level, text.id]}
            />
          ))}
      </div>
    </>
  );
}

const RATINGS = [100, 60, 30];

/** One sentence: read it aloud, and see which words were understood. */
function Step({ keeper, sentence, last, onChecked, onNext }: StepProps) {
  const practice = useTexts(PRACTICE_TEXTS);
  const texts = useTexts(SPEAKING_TEXTS);
  const [result, setResult] = useState<ReturnType<typeof compareWords> & { said?: string }>();
  const finish = (compared: ReturnType<typeof compareWords>, said?: string) => {
    setResult({ ...compared, ...(said !== undefined && { said }) });
    onChecked(sentence, said ?? "", compared.score, compared.score >= 80);
  };
  const { listening, start } = useSpeechRecognition("sentence", (said) => {
    if (said !== undefined) finish(compareWords(sentence, said, true), said);
  });
  return (
    <>
      <p className="mt-3.5 mb-1 text-[14px]">{texts.readAloud}</p>
      <p
        id="spS"
        lang="de"
        dir="ltr"
        className="m-0 rounded-[10px] bg-[#f6f8fc] px-3.5 py-2.5 text-left font-latin text-[19px] leading-[1.6] font-medium"
      >
        {sentence}
      </p>
      <div className="my-3.5 flex flex-wrap gap-1.5">
        <AppButton variant="soft" id="spP" onClick={() => keeper.say(sentence, 0.85)}>
          <Volume2 aria-hidden className="size-4" /> {practice.listen}
        </AppButton>
        <AppButton variant="soft" id="spSl" onClick={() => keeper.say(sentence, 0.6)}>
          {practice.slower}
        </AppButton>
        {canListen() && (
          <AppButton
            variant="gold"
            id="spT"
            disabled={listening}
            onClick={() => {
              keeper.stopSpeaking();
              start();
            }}
          >
            <Mic aria-hidden className="size-4" /> {listening ? texts.listening : texts.speakNow}
          </AppButton>
        )}
      </div>
      {!canListen() && (
        <>
          <p className="text-[14px] text-muted">{texts.notHeard}</p>
          <div className="flex flex-wrap gap-1.5">
            {RATINGS.map((score, place) => (
              <AppButton key={score} variant="soft" data-self={score} onClick={() => finish({ score, words: [] })}>
                {texts.ratings[place]}
              </AppButton>
            ))}
          </div>
        </>
      )}
      <div id="spR" role="status" className="my-3 text-[19px] leading-[1.9] font-medium">
        {result && (
          <>
            {result.said !== undefined && (
              <p className="m-0 text-[14px] font-normal text-muted">
                {texts.heard}: <German>„{result.said}“</German>
              </p>
            )}
            <p lang="de" dir="ltr" className="m-0 text-left font-latin">
              <Comparison words={result.words} score={result.score} />
            </p>
          </>
        )}
      </div>
      {result && (
        <AppButton variant="navy" id="spN" onClick={onNext}>
          {last ? `${practice.done} ✓` : practice.nextSentence}
        </AppButton>
      )}
    </>
  );
}

/** A task in the format of an exam: prepare it, hear a model, speak, and hand it in when it is the homework. */
function Task({
  keeper,
  level,
  task,
  credit,
}: {
  keeper: LessonKeeper;
  level: string;
  task: SpeakingTask;
  credit: PhotoCredit | undefined;
}) {
  const { language } = useLanguage();
  const texts = useTexts(SPEAKING_TEXTS);
  const { jump } = useTexts(HAND_IN_TEXTS);
  const place = { k: "speak" as const, lv: level, id: task.id };
  const handIn = useHandIn(keeper, place);
  return (
    <>
      <ViewTitle action={<BackTo to={["speak", level]} />}>
        <span lang="de" className="de">
          {task.title}
        </span>
      </ViewTitle>
      <Drawn html={keeper.videoBox(task, [], task.phr)} />
      <div className="wt grid items-start gap-3.5 min-[901px]:grid-cols-2">
        <div className="grid min-w-0 gap-3">
          <AppCard>
            <p className="mt-0 flex flex-wrap gap-1.5">
              <Pill>{texts.kinds[task.kind] ?? task.kind}</Pill>
              <Pill>
                <German>{task.exam}</German>
              </Pill>
            </p>
            <CardTitle>{texts.task}</CardTitle>
            <p
              lang="de"
              dir="ltr"
              className="task de my-2.5 rounded-xl bg-[#f3f5fa] px-3.5 py-3 text-left font-latin leading-[1.6]"
            >
              {task.t.de}
            </p>
            {language !== "de" && <p className="mt-0 text-muted">{task.t[language] ?? task.t.en}</p>}
            {task.img && (
              <img
                src={`/learn/img/${task.img}`}
                alt={task.title}
                width={768}
                height={512}
                decoding="async"
                className="mt-2.5 mb-3 block aspect-3/2 h-auto w-full rounded-xl bg-[#eef2f8] object-cover"
              />
            )}
            {credit && <Credit credit={credit} />}
            {handIn.open && (
              <AppButton
                variant="gold"
                id="spJ"
                onClick={() => document.getElementById("spHw")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              >
                <Mic aria-hidden className="size-4" /> {jump} <ArrowDown aria-hidden className="size-4" />
              </AppButton>
            )}
          </AppCard>
          <AppCard>
            <CardTitle>{texts.prepare}</CardTitle>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {task.prep.map((point) => (
                <li key={point} className={CHIP}>
                  <German>{point}</German>
                </li>
              ))}
            </ul>
          </AppCard>
          <Phrases keeper={keeper} task={task} />
        </div>
        <div className="grid min-w-0 gap-3">
          <Model keeper={keeper} task={task} />
          <YourTurn keeper={keeper} place={place} task={task} handIn={handIn} />
          <SelfCheck keeper={keeper} task={task} isHomework={handIn.homework !== undefined} />
        </div>
      </div>
    </>
  );
}

const CHIP = "chip m-0 rounded-full border border-solid border-line bg-[#f6f8fc] px-2.5 py-[5px] text-[14px]";
const CELL = "border-0 border-b border-solid border-line px-1.5 py-1.5 align-middle";

function Phrases({ keeper, task }: { keeper: LessonKeeper; task: SpeakingTask }) {
  const { language } = useLanguage();
  const practice = useTexts(PRACTICE_TEXTS);
  return (
    <AppCard>
      <CardTitle>{useTexts(SPEAKING_TEXTS).phrases}</CardTitle>
      <table className="vtab w-full border-collapse text-[15px]">
        <tbody>
          {task.phr.map(([german, arabic, english], number) => (
            <tr key={german}>
              <td className={`${CELL} w-12`}>
                <button
                  type="button"
                  data-ph={number}
                  aria-label={`${practice.listen}: ${german}`}
                  onClick={() => keeper.say(german, 0.9)}
                  className="grid size-10 cursor-pointer place-items-center rounded-[10px] border-0 bg-[#eef2fa] text-navy hover:bg-[#dfe6f4]"
                >
                  <Volume2 aria-hidden className="size-4.5" />
                </button>
              </td>
              <td lang="de" dir="ltr" className={`${CELL} text-left font-latin wrap-break-word`}>
                {german}
              </td>
              <td className={CELL}>{language === "ar" ? arabic : english}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AppCard>
  );
}

function Model({ keeper, task }: { keeper: LessonKeeper; task: SpeakingTask }) {
  const practice = useTexts(PRACTICE_TEXTS);
  const texts = useTexts(SPEAKING_TEXTS);
  const { read, stop } = useReading(keeper);
  const [shown, setShown] = useState(false);
  return (
    <AppCard>
      <CardTitle>{texts.model}</CardTitle>
      <div className="flex flex-wrap gap-1.5">
        <AppButton
          variant="gold"
          id="spMp"
          onClick={() => {
            read(keeper.voicesOf(task), 1);
            setShown(true);
          }}
        >
          <Volume2 aria-hidden className="size-4" /> {practice.listen}
        </AppButton>
        <AppButton variant="soft" id="spMs" onClick={() => read(keeper.voicesOf(task), 0.75)}>
          {practice.slower}
        </AppButton>
        <AppButton variant="soft" id="spMx" onClick={stop}>
          <StopMark /> {practice.stop}
        </AppButton>
        <AppButton variant="soft" id="spMt" aria-expanded={shown} aria-controls="spMl" onClick={() => setShown(!shown)}>
          {shown ? practice.hear.hide : texts.showModel}
        </AppButton>
      </div>
      <div
        id="spMl"
        lang="de"
        dir="ltr"
        hidden={!shown}
        className="mt-2.5 text-left font-latin text-[17px] leading-[1.7]"
      >
        {task.lines.map(([who, line], number) => (
          <p key={number} className="my-1.5">
            <b className={SPEAKERS[who] ?? "text-navy"}>{task.who[who] ?? who}:</b> {line}
          </p>
        ))}
      </div>
    </AppCard>
  );
}

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
/** Some phones name an audio file so that the server would not know it. */
const typeOf = ({ type, name }: File) => (/mp4a|m4a/.test(type) || /\.m4a$/i.test(name) ? "audio/mp4" : type);

function YourTurn({
  keeper,
  place,
  task,
  handIn,
}: {
  keeper: LessonKeeper;
  place: { k: "speak"; lv: string; id: string };
  task: SpeakingTask;
  handIn: ReturnType<typeof useHandIn>;
}) {
  const texts = useTexts(SPEAKING_TEXTS);
  const homework = useTexts(HAND_IN_TEXTS);
  // the page keeps its shape after the homework was handed in
  const [isTask] = useState(handIn.open);
  const [said, setSaid] = useState<string>();
  const practised = () => {
    if (!handIn.homework && keeper.best("speak", task.id) === undefined) keeper.mark("speak", task.id, 1);
  };
  const { recording, toggle } = usePageRecorder((blob, seconds) => {
    if (!handIn.open) return practised();
    if (seconds < 4 || blob.size < 1000) return handIn.setProblem(homework.tooShort);
    handIn.send({ blob });
  });
  const { listening, start, stop } = useSpeechRecognition("speech", (heard = "") => {
    setSaid(heard);
    if (wordsOf(heard) <= 5) return;
    keeper.keepText(place, task.t.de, heard);
    practised();
  });
  const hint = () => {
    if (handIn.open) return homework.recordHint;
    if (handIn.homework) return homework.practiceOnly;
    return canRecord() ? texts.recordHint : texts.cannotRecord;
  };
  const isRecording = recording.state === "recording";
  return (
    <AppCard id="spHw" className={handIn.homework ? "hwin border-2 border-gold" : ""}>
      <CardTitle>
        {texts.yourTurn} {handIn.homework && <Pill>{homework.homework}</Pill>}
      </CardTitle>
      <p id="spHint" className={handIn.open ? "mt-0" : "mt-0 text-[14px] text-muted"}>
        {hint()}
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        {canRecord() && (
          <>
            <AppButton
              variant="gold"
              id="spRc"
              disabled={handIn.busy}
              onClick={() => {
                keeper.stopSpeaking();
                void toggle();
              }}
            >
              {isRecording ? <Square aria-hidden className="size-4" /> : <Mic aria-hidden className="size-4" />}
              {isRecording ? texts.stopRecording : texts.record}
            </AppButton>
            <span id="spRt" role={recording.state === "refused" ? "alert" : undefined} className="text-muted">
              {recording.state === "refused" && (isTask ? homework.noMicrophone : texts.cannotRecord)}
              {(isRecording || recording.state === "done") && minutes(recording.seconds)}
            </span>
          </>
        )}
        {canListen() && !isTask && (
          <AppButton
            variant="navy"
            id="spSr"
            onClick={() => {
              if (listening) return stop();
              keeper.stopSpeaking();
              start();
            }}
          >
            {listening ? <Square aria-hidden className="size-4" /> : <Mic aria-hidden className="size-4" />}
            {listening ? texts.listening : texts.dictate}
          </AppButton>
        )}
        {isTask && (
          <label
            id="spFl"
            htmlFor="spFi"
            hidden={canRecord() && recording.state !== "refused"}
            className={`${appButton("soft")} [&[hidden]]:hidden focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-[#2f6feb]`}
          >
            <Mic aria-hidden className="size-4" /> {homework.sendFile}
            <input
              type="file"
              id="spFi"
              accept="audio/*"
              capture
              className="sr-only"
              onChange={({ target }) => {
                const chosen = target.files?.[0];
                target.value = "";
                if (chosen) handIn.send({ blob: chosen, type: typeOf(chosen) });
              }}
            />
          </label>
        )}
      </div>
      {recording.address && !isRecording && (
        // biome-ignore lint/a11y/useMediaCaption: the student's own voice
        <audio id="spAu" controls src={recording.address} className="mt-2.5 w-full" />
      )}
      <div id="spSo" role="status" className="mt-2.5">
        {said !== undefined && <Heard said={said} needed={task.need} />}
      </div>
      <div id="spRs">{handIn.result}</div>
    </AppCard>
  );
}

const wordsOf = (text: string) => text.match(/[A-Za-zÄÖÜäöüß]+/g)?.length ?? 0;

/** What the browser understood, and which key words were in it. */
function Heard({ said, needed }: { said: string; needed: string[] }) {
  const texts = useTexts(SPEAKING_TEXTS);
  const used = said.toLowerCase();
  return (
    <>
      <p className="m-0">
        <span className="text-[14px] text-muted">{texts.heard}:</span> <German>„{said}“</German>
      </p>
      <p className="my-1.5">
        <b>{texts.wordCount}:</b> {wordsOf(said)}
      </p>
      {needed.length > 0 && (
        <p className="m-0 flex flex-wrap items-center gap-1.5">
          <b>{texts.usedWords}:</b>
          {needed.map((word) => (
            <span key={word} className={CHIP}>
              {used.includes(word) ? "✓" : "○"} <German>{word}</German>
            </span>
          ))}
        </p>
      )}
    </>
  );
}

/** The student goes through the points alone. A homework is marked by the trainer, so there is no button for it. */
function SelfCheck({ keeper, task, isHomework }: { keeper: LessonKeeper; task: SpeakingTask; isHomework: boolean }) {
  const { language } = useLanguage();
  const { done } = useTexts(PRACTICE_TEXTS);
  const texts = useTexts(SPEAKING_TEXTS);
  const [marked, setMarked] = useState(() => keeper.best("speak", task.id) !== undefined);
  const list = useRef<HTMLDivElement>(null);
  function mark() {
    const met = list.current?.querySelectorAll("input:checked").length ?? 0;
    keeper.mark("speak", task.id, Math.max(1, Math.round((100 * met) / task.check.length)));
    setMarked(true);
  }
  return (
    <AppCard>
      <CardTitle>{texts.check}</CardTitle>
      <div ref={list}>
        {task.check.map((point, number) => (
          <label key={point} className="my-1 flex items-center gap-2 max-[900px]:min-h-9">
            <input type="checkbox" className="spCk size-4.5 flex-none accent-navy" />
            <span dir="auto">{task.ck?.[language]?.[number] ?? point}</span>
          </label>
        ))}
      </div>
      {!isHomework && (
        <div className="mt-2.5">
          <AppButton variant="navy" id="spDn" onClick={mark}>
            {marked ? `✓ ${done}` : texts.mark}
          </AppButton>
        </div>
      )}
    </AppCard>
  );
}
