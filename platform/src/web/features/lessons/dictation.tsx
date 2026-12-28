import { Eye, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppButton, AppCard, ViewTitle } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { compareWords } from "./compare-words";
import type { LessonKeeper, ListedText, ReadingText } from "./lessons";
import { BackTo, GoTo } from "./parts";
import { Bar, Comparison, Finished, LISTS, ListIntro, PlainLessonCard, useSentences } from "./practice-parts";
import { LESSON_TEXTS } from "./texts";
import { PRACTICE_TEXTS } from "./texts-practice";

interface LoadedDictation {
  level: string;
  texts: ListedText[];
  text?: ReadingText;
}

export async function loadDictation(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedDictation> {
  await keeper.ready();
  const level = keeper.levelOf(wantedLevel);
  const { texts } = await keeper.contents<{ texts: ListedText[] }>("reading");
  const text = texts.find((one) => one.id === id);
  if (text?.lock) setTimeout(() => keeper.explainLock(level, text.id));
  return { level, texts, ...(text && !text.lock ? { text } : {}) };
}

export function DictationPage({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedDictation }) {
  const texts = useTexts(PRACTICE_TEXTS);
  if (loaded.text) return <Lesson keeper={keeper} level={loaded.level} text={loaded.text} />;
  return (
    <>
      <ViewTitle>{texts.dict.title}</ViewTitle>
      <ListIntro keeper={keeper} level={loaded.level} view="dict" about={texts.dict.about} />
      <div className={LISTS}>
        {loaded.texts
          .filter((text) => text.lv === loaded.level)
          .map((text) => (
            <PlainLessonCard
              key={text.id}
              title={text.title}
              details={text.lock ? "" : texts.sentences(keeper.practiceSentences(text).length)}
              score={keeper.best("dict", text.id)}
              locked={!!text.lock}
              to={[text.lock ? "read" : "dict", loaded.level, text.id]}
            />
          ))}
      </div>
    </>
  );
}

function Lesson({ keeper, level, text }: { keeper: LessonKeeper; level: string; text: ReadingText }) {
  const lessons = useTexts(LESSON_TEXTS);
  const texts = useTexts(PRACTICE_TEXTS);
  const [round, setRound] = useState(0);
  const [sentences] = useState(() => keeper.practiceSentences(text));
  const back = <BackTo to={["dict", level]} />;
  return (
    <Round
      key={round}
      keeper={keeper}
      level={level}
      text={text}
      sentences={sentences}
      again={
        <AppButton variant="soft" onClick={() => setRound(round + 1)}>
          {lessons.quiz.again}
        </AppButton>
      }
      back={back}
      title={texts.dict.title}
    />
  );
}

function Round({
  keeper,
  level,
  text,
  sentences,
  again,
  back,
  title,
}: {
  keeper: LessonKeeper;
  level: string;
  text: ReadingText;
  sentences: string[];
  again: React.ReactNode;
  back: React.ReactNode;
  title: string;
}) {
  const texts = useTexts(PRACTICE_TEXTS);
  const { at, total, heading, keep, next } = useSentences(keeper, "dict", level, text.id, sentences.length);
  const german = (
    <span lang="de" className="de">
      {text.title}
    </span>
  );
  if (total !== undefined)
    return (
      <>
        <ViewTitle action={back}>{german}</ViewTitle>
        <Finished
          heading={heading}
          actions={
            <>
              {again}
              <GoTo to={["read", level, text.id]} variant="navy">
                {texts.read.title}
              </GoTo>
            </>
          }
        >
          {texts.dict.finished(total)}
        </Finished>
      </>
    );
  return (
    <>
      <ViewTitle action={back}>
        {title} · {german}
      </ViewTitle>
      <AppCard className="max-w-[760px]">
        <p className="mt-0 text-muted">{texts.sentence(at + 1, sentences.length)}</p>
        <Bar percent={Math.round((at / sentences.length) * 100)} label={title} />
        <Step
          key={at}
          keeper={keeper}
          sentence={sentences[at] ?? ""}
          last={at + 1 >= sentences.length}
          onChecked={keep}
          onNext={next}
        />
      </AppCard>
    </>
  );
}

function Step({
  keeper,
  sentence,
  last,
  onChecked,
  onNext,
}: {
  keeper: LessonKeeper;
  sentence: string;
  last: boolean;
  onChecked: (sentence: string, given: string, score: number, right: boolean) => void;
  onNext: () => void;
}) {
  const lessons = useTexts(LESSON_TEXTS);
  const texts = useTexts(PRACTICE_TEXTS);
  const [shown, setShown] = useState(false);
  const [silent, setSilent] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof compareWords>>();
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const start = setTimeout(() => keeper.say(sentence, 0.85), 250);
    // the voices of the browser are known only a moment later
    const look = setTimeout(() => setSilent(!keeper.canSay(sentence)), 1200);
    return () => {
      clearTimeout(start);
      clearTimeout(look);
    };
  }, [keeper, sentence]);
  function check() {
    if (result) return onNext();
    const given = field.current?.value ?? "";
    const compared = compareWords(sentence, given);
    setResult(compared);
    onChecked(sentence, given, compared.score, compared.score === 100);
  }
  return (
    <>
      <div className="my-3.5 flex flex-wrap gap-1.5">
        <AppButton variant="navy" id="dP" onClick={() => keeper.say(sentence, 0.85)}>
          <Volume2 aria-hidden className="size-4" /> {texts.listen}
        </AppButton>
        <AppButton variant="soft" id="dS" onClick={() => keeper.say(sentence, 0.6)}>
          {texts.slower}
        </AppButton>
        <AppButton variant="soft" id="dV" onClick={() => setShown(true)}>
          <Eye aria-hidden className="size-4" /> {texts.dict.show}
        </AppButton>
      </div>
      {silent && (
        <p id="dNv" className="text-[14px] text-muted">
          {texts.dict.noVoice}
        </p>
      )}
      <p
        id="dT"
        lang="de"
        dir="ltr"
        hidden={!shown}
        className="de rounded-[10px] bg-[#f6f8fc] px-3 py-2 text-left font-latin"
      >
        {sentence}
      </p>
      <textarea
        ref={field}
        id="dIn"
        rows={2}
        lang="de"
        dir="ltr"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder={texts.dict.yours}
        aria-label={texts.dict.yours}
        className="w-full rounded-xl border-[1.5px] border-solid border-line bg-white p-3 text-left font-latin text-[19px] leading-[1.6] text-ink focus:border-navy focus:shadow-field focus:outline-none"
      />
      <div
        id="dR"
        role="status"
        dir="ltr"
        lang="de"
        className="my-3 text-left font-latin text-[19px] leading-[1.9] font-medium"
      >
        {result && <Comparison {...result} />}
      </div>
      <AppButton variant="gold" id="dC" onClick={check}>
        {result ? (last ? `${texts.done} ✓` : texts.nextSentence) : lessons.quiz.check}
      </AppButton>
    </>
  );
}
