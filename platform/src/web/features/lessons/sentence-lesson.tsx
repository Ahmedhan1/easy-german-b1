import { type ReactNode, useState } from "react";
import { AppButton, AppCard, ViewTitle } from "../../app/ui";
import { useTexts } from "../../lib/language";
import type { LessonKeeper, ReadingText } from "./lessons";
import { BackTo, GoTo } from "./parts";
import { Bar, Finished, useSentences } from "./practice-parts";
import { LESSON_TEXTS } from "./texts";
import { PRACTICE_TEXTS } from "./texts-practice";

export interface StepProps {
  keeper: LessonKeeper;
  sentence: string;
  last: boolean;
  onChecked: (sentence: string, given: string, score: number, right: boolean) => void;
  onNext: () => void;
}

interface SentenceLessonProps {
  keeper: LessonKeeper;
  kind: "dict" | "speak";
  level: string;
  text: ReadingText;
  title: string;
  Step: (props: StepProps) => ReactNode;
  finished: (score: number) => string;
  note?: string;
}

/** The sentences of a reading text one after the other, to be written or said, with the result at the end. */
export function SentenceLesson(props: SentenceLessonProps) {
  const [round, setRound] = useState(0);
  return <Round key={round} {...props} onAgain={() => setRound(round + 1)} />;
}

function Round({
  keeper,
  kind,
  level,
  text,
  title,
  Step,
  finished,
  note,
  onAgain,
}: SentenceLessonProps & { onAgain: () => void }) {
  const lessons = useTexts(LESSON_TEXTS);
  const texts = useTexts(PRACTICE_TEXTS);
  const [sentences] = useState(() => keeper.practiceSentences(text));
  const { at, total, heading, keep, next } = useSentences(keeper, kind, level, text.id, sentences.length);
  const back = <BackTo to={[kind, level]} />;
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
          note={note}
          actions={
            <>
              <AppButton variant="soft" onClick={onAgain}>
                {lessons.quiz.again}
              </AppButton>
              <GoTo to={["read", level, text.id]} variant="navy">
                {texts.read.title}
              </GoTo>
            </>
          }
        >
          {finished(total)}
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
