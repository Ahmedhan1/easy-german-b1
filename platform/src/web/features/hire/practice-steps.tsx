import { Mic, Phone, Volume2 } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { useSpeechRecognition } from "../../app/speech-recognition";
import { AppButton, AppCard, appInput } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { canListen } from "../../lib/speech-recognition";
import { compareWords } from "../lessons/compare-words";
import type { LessonKeeper } from "../lessons/lessons";
import { Comparison } from "../lessons/practice-parts";
import { German } from "../student/parts";
import { type DialogueLine, linesOf, type Scores } from "./hire";
import { HEADING, MISSING, type StepProps, TWO_COLUMNS, useExplained } from "./parts";
import { HIRE_TEXTS } from "./texts";

const ITEM = "hz-it mb-2.5 rounded-xl border border-solid border-line bg-white p-3";

/** One sentence to write; the result shows word by word what was right. */
function Sentence({
  number,
  name,
  wanted,
  capitals,
  best,
  onChecked,
  children,
}: {
  number: number;
  name: string;
  wanted: string;
  /** Capital letters count. */
  capitals: boolean;
  best: number | undefined;
  onChecked: (score: number) => void;
  children: ReactNode;
}) {
  const texts = useTexts(HIRE_TEXTS);
  const task = useId();
  const field = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<ReturnType<typeof compareWords>>();
  function check() {
    const written = field.current?.value.trim();
    if (!written) return field.current?.focus();
    const compared = compareWords(wanted, written, !capitals);
    setResult(compared);
    onChecked(compared.score);
  }
  return (
    <form
      className={ITEM}
      onSubmit={(event) => {
        event.preventDefault();
        check();
      }}
    >
      <div id={task} className="mb-2 flex flex-wrap items-center gap-1.5">
        {number + 1}. {children}
      </div>
      <input
        ref={field}
        dir="ltr"
        lang="de"
        data-ti={number}
        aria-labelledby={task}
        autoComplete="off"
        spellCheck={false}
        className={`${appInput} text-left font-latin`}
      />
      <div className="mt-1.5">
        <AppButton variant="gold" type="submit" data-tc={number}>
          {texts.check}
        </AppButton>
      </div>
      <div id={`hzR${name}${number}`} role="status" className="mt-2 text-[16px] empty:hidden">
        {result ? (
          <>
            <p lang="de" dir="ltr" className="m-0 text-left font-latin">
              <Comparison {...result} />
            </p>
            {!(capitals && result.score === 100) && (
              <p className="mt-1 mb-0">
                <small className="text-[13.6px] text-muted">{texts.model}:</small> <German>{wanted}</German>
              </p>
            )}
          </>
        ) : (
          best !== undefined && `✓ ${best}%`
        )}
      </div>
    </form>
  );
}

function WritingSentences({
  step,
  about,
  sentences,
  capitals = false,
  progress,
  onKeep,
  onScore,
}: StepProps & {
  step: "translate" | "dict";
  about: string;
  sentences: { wanted: string; task: ReactNode }[];
  capitals?: boolean;
}) {
  const scores = progress?.ty?.[step] ?? {};
  const keep = (number: number, score: number) => {
    const now: Scores = { ...scores, [number]: Math.max(scores[number] ?? 0, score) };
    onKeep({ ty: { ...progress?.ty, [step]: now } });
    const all = Object.values(now);
    if (sentences.every((_, place) => now[place] !== undefined))
      onScore(Math.max(1, Math.round(all.reduce((sum, one) => sum + one, 0) / sentences.length)));
  };
  return (
    <>
      <AppCard className="mb-3">
        <p className="m-0">{about}</p>
      </AppCard>
      {sentences.map(({ wanted, task }, number) => (
        <Sentence
          key={number}
          number={number}
          name={step}
          wanted={wanted}
          capitals={capitals}
          best={scores[number]}
          onChecked={(score) => keep(number, score)}
        >
          {task}
        </Sentence>
      ))}
    </>
  );
}

export function TranslateStep(props: StepProps) {
  const texts = useTexts(HIRE_TEXTS);
  return (
    <WritingSentences
      {...props}
      step="translate"
      about={texts.aboutTranslation}
      sentences={props.unit.tr.map(({ de, ar }) => ({
        wanted: de,
        task: (
          <bdi dir="rtl" lang="ar">
            {ar}
          </bdi>
        ),
      }))}
    />
  );
}

function Listen({ keeper, line: [speaker, german] }: { keeper: LessonKeeper; line: DialogueLine }) {
  const texts = useTexts(HIRE_TEXTS);
  const say = (rate: number) => keeper.sayParts([[speaker, german]], rate);
  return (
    <>
      <AppButton variant="navy" data-dsay="" onClick={() => say(1)}>
        <Volume2 aria-hidden className="size-4" /> {texts.listen}
      </AppButton>
      <AppButton variant="soft" data-dsay="" data-slow="" onClick={() => say(0.75)}>
        {texts.slowly}
      </AppButton>
    </>
  );
}

export function DictationStep(props: StepProps) {
  const texts = useTexts(HIRE_TEXTS);
  return (
    <WritingSentences
      {...props}
      step="dict"
      about={texts.aboutDictation}
      capitals
      sentences={linesOf(props.unit, props.unit.dict).map((line) => ({
        wanted: line[1],
        task: <Listen keeper={props.keeper} line={line} />,
      }))}
    />
  );
}

export function ShadowingStep({ unit, keeper, progress, onKeep, onScore }: StepProps) {
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const lines = linesOf(unit, unit.shadow);
  const scores = progress?.sh ?? {};
  const [active, setActive] = useState(-1);
  const [results, setResults] = useState<Record<number, { said: string } & ReturnType<typeof compareWords>>>({});
  const keep = (number: number, score: number) => {
    const now: Scores = { ...scores, [number]: Math.max(scores[number] ?? 0, score) };
    onKeep({ sh: now });
    if (lines.every((_, place) => now[place] !== undefined)) onScore(1);
  };
  const { listening, failed, start, stop } = useSpeechRecognition("sentence", (said) => {
    const line = lines[active];
    if (said === undefined || !line) return;
    const compared = compareWords(line[1], said, true);
    setResults((before) => ({ ...before, [active]: { ...compared, said } }));
    keep(active, compared.score);
  });
  return (
    <>
      <AppCard className="mb-3">
        <p className="m-0">{texts.aboutShadowing}</p>
        {!canListen() && <p className={`mt-3 mb-0 text-[14px] ${MISSING}`}>{texts.notHeard}</p>}
      </AppCard>
      {lines.map(([speaker, german, arabic], number) => {
        const result = results[number];
        const best = scores[number];
        const recording = listening && active === number;
        return (
          <div key={number} data-si={number} className={ITEM}>
            <p lang="de" dir="ltr" className="de mt-0 mb-1.5 text-left font-latin text-[18px]">
              {german}
            </p>
            {language === "ar" && <small className="text-[13.6px] text-muted">{arabic}</small>}
            <div className="mt-2 flex flex-wrap gap-1.5">
              <AppButton variant="navy" data-sp={number} onClick={() => keeper.sayParts([[speaker, german]], 1)}>
                <Volume2 aria-hidden className="size-4" /> {texts.listen}
              </AppButton>
              {canListen() && (
                <AppButton
                  variant="gold"
                  data-sr={number}
                  disabled={listening && !recording}
                  onClick={() => {
                    if (recording) return stop();
                    keeper.stopSpeaking();
                    setActive(number);
                    start();
                  }}
                >
                  <Mic aria-hidden className="size-4" /> {recording ? `… ${texts.stopRecording}` : texts.record}
                </AppButton>
              )}
              <AppButton variant="soft" data-self={number} onClick={() => keep(number, 0)}>
                {texts.saidIt} ✓
              </AppButton>
            </div>
            <div id={`hzSr${number}`} role="status" className="mt-2 text-[16px] empty:hidden">
              {result ? (
                <>
                  <p lang="de" dir="ltr" className="m-0 text-left font-latin">
                    <Comparison words={result.words} score={result.score} />
                  </p>
                  <small className="text-[13.6px] text-muted">
                    {texts.heard}: <German>„{result.said}“</German>
                  </small>
                </>
              ) : failed && active === number && !listening ? (
                texts.noMicrophone
              ) : (
                best !== undefined && (best > 0 ? `✓ ${best}%` : "✓")
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}

/** The student's part in the call. */
const STUDENT = "B";
/** The button below them stays above the menu of a phone. */
const BUBBLE = "my-2 scroll-mb-36 rounded-xl px-3 py-2.5";

export function CallStep({ unit, keeper, onScore }: StepProps) {
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const explained = useExplained();
  /** How many lines of the call are there. */
  const [said, setSaid] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [original, setOriginal] = useState<number[]>([]);
  const reached = useRef(0);
  const log = useRef<HTMLDivElement>(null);
  const { lines } = unit;
  const ended = said > lines.length;

  function next() {
    reached.current += 1;
    const at = reached.current;
    setSaid(at);
    const line = lines[at - 1];
    if (!line) return onScore(1);
    if (line[0] === STUDENT) return setSpeaking(false);
    setSpeaking(true);
    keeper.sayParts([[line[0], line[1]]], 1, {
      onPart: () => undefined,
      // the student may have gone on before the end
      onEnd: () => reached.current === at && next(),
    });
  }
  useEffect(() => {
    if (said) log.current?.lastElementChild?.scrollIntoView({ block: "nearest" });
  }, [said]);

  return (
    <>
      <div id="hzSim" className="min-h-[220px] rounded-2xl bg-navy p-4 text-white">
        <p className="mt-0 mb-3">
          <b>
            {texts.call.you}: <German>{unit.who[STUDENT]?.de ?? STUDENT}</German>
          </b>
        </p>
        <p className="mt-0 mb-3 text-[14px] text-[#b8c4da]">{explained(unit.sit)}</p>
        <div id="hzSb" ref={log} aria-live="polite">
          {lines.slice(0, said).map(([speaker, german, arabic], number) =>
            speaker === STUDENT ? (
              <div key={number} className={`bg-[#f5b700]/18 ${BUBBLE}`}>
                <b>{texts.call.yourTurn}</b>
                <br />
                {language === "ar" && (
                  <small className="text-[13.6px] text-[#b8c4da]">
                    {texts.call.meaning}: {arabic}{" "}
                  </small>
                )}
                {original.includes(number) ? (
                  <p lang="de" dir="ltr" className="de mt-1 mb-0 text-left font-latin">
                    {german}
                  </p>
                ) : (
                  <AppButton variant="soft" data-show={number} onClick={() => setOriginal([...original, number])}>
                    {texts.call.show}
                  </AppButton>
                )}
              </div>
            ) : (
              <div key={number} lang="de" dir="ltr" className={`bg-white/10 text-left font-latin ${BUBBLE}`}>
                <b>{unit.who[speaker]?.de.split(",")[0] ?? speaker}:</b> {german}
              </div>
            ),
          )}
          {ended && <div className={`bg-white/10 ${BUBBLE}`}>✅ {texts.call.end}</div>}
        </div>
        {!ended && (
          <AppButton variant="gold" id="hzSg" onClick={next}>
            {said === 0 && <Phone aria-hidden className="size-4" />}
            {said === 0 ? texts.call.start : speaking ? "…" : texts.call.next}
          </AppButton>
        )}
      </div>
      <h3 className={HEADING}>{texts.call.roles}</h3>
      <div className={TWO_COLUMNS}>
        {unit.role.map(({ r, t, de, ar }) => (
          <AppCard key={r + t}>
            <h4 className="mt-0 mb-2 text-[16px] font-bold">
              <German>
                {r} · {t}
              </German>
            </h4>
            <p lang="de" dir="ltr" className="de m-0 text-left font-latin">
              {de}
            </p>
            {language === "ar" && <p className="mt-3 mb-0 text-[14px] text-muted">{ar}</p>}
          </AppCard>
        ))}
      </div>
    </>
  );
}
