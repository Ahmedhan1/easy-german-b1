import { useState } from "react";
import { AppButton, AppCard, CardTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import type { Question } from "../lessons/lessons";
import { WordGrid } from "../lessons/practice-parts";
import { Quiz } from "../lessons/quiz";
import { German } from "../student/parts";
import { choice, phraseTest, weekTest, wordTest } from "./hire";
import { GOOD, HEADING, MISSING, SayIt, type StepProps, Translated } from "./parts";
import { HIRE_TEXTS } from "./texts";

/** The questions at the end of a step; its answers go into the student's file. */
function StepQuiz({
  unit,
  keeper,
  onScore,
  letter,
  questions,
}: StepProps & {
  /** Part of the name, which the places of the answers depend on. */
  letter: string;
  questions: Question[];
}) {
  return (
    <Quiz
      name={`hz${letter}-${unit.id}`}
      questions={questions}
      place={{ k: "hire", lv: "", id: unit.id }}
      byServer={false}
      keeper={keeper}
      onScore={onScore}
    />
  );
}

export function QuizPart({ title, note, ...quiz }: Parameters<typeof StepQuiz>[0] & { title: string; note?: string }) {
  return (
    <>
      <h3 className={HEADING}>{title}</h3>
      {note && <p className="mt-0 mb-3 text-[14px] text-muted">{note}</p>}
      <StepQuiz {...quiz} />
    </>
  );
}

const LINE = "de my-1 text-left font-latin";

export function WordsStep(props: StepProps) {
  const { unit, keeper } = props;
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const [questions] = useState(() => wordTest(keeper, unit, language, new Date().toDateString()));
  const [saved, setSaved] = useState<number>();
  return (
    <>
      <AppCard>
        <p className="mt-0 mb-3 flex flex-wrap items-center gap-2">
          <AppButton
            variant="gold"
            id="hzSA"
            onClick={() =>
              setSaved(keeper.saveWords(unit.w.map(([german, arabic, english]) => [german, arabic, english])))
            }
          >
            {texts.saveAll}
          </AppButton>
          <span id="hzSAr" role="status" className="text-[14px] text-muted">
            {saved !== undefined && texts.saved(saved)}
          </span>
        </p>
        <WordGrid keeper={keeper} words={unit.w.map(([german, arabic, english]) => [german, arabic, english])} />
      </AppCard>
      <AppCard className="mt-3">
        <CardTitle>{texts.examples}</CardTitle>
        {unit.w.map(([german, , , example]) => (
          <p key={german} lang="de" dir="ltr" className={LINE}>
            <SayIt keeper={keeper} text={example} /> <b>{german}</b> – {example}
          </p>
        ))}
      </AppCard>
      <QuizPart {...props} title={texts.wordTest} note={texts.need} letter="w" questions={questions} />
    </>
  );
}

export function PhrasesStep(props: StepProps) {
  const { unit, keeper } = props;
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const [questions] = useState(() => phraseTest(keeper, unit, language));
  const uses = [...new Set(unit.r.map(([use]) => use))];
  return (
    <>
      <AppCard>
        {uses.map((use) => (
          <div key={use} className="mb-3">
            <h4 className="mt-0 mb-1.5 text-[16px] font-bold text-navy">
              <German>{use}</German>
            </h4>
            {unit.r
              .filter((phrase) => phrase[0] === use)
              .map(([, german, arabic]) => (
                <div key={german} className="flex items-start gap-2 border-0 border-t border-dashed border-line py-1.5">
                  <SayIt keeper={keeper} text={german} />
                  <div>
                    <Translated de={german} ar={arabic}>
                      <b>{german}</b>
                    </Translated>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </AppCard>
      <QuizPart {...props} title={texts.choosePhrase} note={texts.need} letter="r" questions={questions} />
    </>
  );
}

const CELL = "border border-solid border-line px-2 py-1.5 text-start";
const SUBHEADING = "mt-4 mb-2 text-[16px] font-bold";

export function GrammarStep(props: StepProps) {
  const { unit, keeper } = props;
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const [questions] = useState(() => unit.gq.map(choice));
  const arabic = language === "ar";
  const [head, ...rows] = unit.gt;
  return (
    <>
      <AppCard>
        <CardTitle>
          <German>{unit.g.de}</German>
        </CardTitle>
        <p className="mt-0 text-muted">{arabic ? unit.g.ar : unit.g.en}</p>
        <h4 className={SUBHEADING}>{texts.rule}</h4>
        <ul className="my-2 list-disc ps-6">
          {unit.gr.map((rule) => (
            <li key={rule.en}>{arabic ? rule.ar : rule.en}</li>
          ))}
        </ul>
        {head && (
          <section
            aria-label={texts.examples}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: on a phone it is wider than the page and has to scroll
            tabIndex={0}
            dir="ltr"
            lang="de"
            className="overflow-x-auto"
          >
            <table className="w-full border-collapse font-latin text-[15px]">
              <thead>
                <tr>
                  {head.map((cell, column) => (
                    <th key={column} className={`bg-[#eef2fa] ${CELL}`}>
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, number) => (
                  <tr key={number}>
                    {row.map((cell, column) => (
                      <td key={column} className={CELL}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        <h4 className={SUBHEADING}>{texts.examples}</h4>
        {unit.gx.map(([german, meaning]) => (
          <p key={german} lang="de" dir="ltr" className={LINE}>
            <SayIt keeper={keeper} text={german} /> {german}
            {arabic && (
              <small lang="ar" className="text-[13.6px] text-muted">
                {" "}
                – <bdi>{meaning}</bdi>
              </small>
            )}
          </p>
        ))}
        <h4 className={SUBHEADING}>{texts.mistakes}</h4>
        {unit.mist.map(([wrong, right, why]) => (
          <div key={wrong} className="mb-2 grid grid-cols-2 gap-1.5">
            <s lang="de" dir="ltr" className="de rounded-lg bg-[#fdecec] px-2 py-1.5 font-latin decoration-[#c0392b]">
              {wrong}
            </s>
            <span lang="de" dir="ltr" className="de rounded-lg bg-[#e8f3ee] px-2 py-1.5 font-latin">
              ✓ {right}
            </span>
            {arabic && <small className="col-span-full text-[13.6px] text-muted">{why}</small>}
          </div>
        ))}
      </AppCard>
      <QuizPart {...props} title={texts.exercises} note={texts.need} letter="g" questions={questions} />
    </>
  );
}

export function TestStep(props: StepProps) {
  const { unit, keeper, progress, open } = props;
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const [questions] = useState(() => weekTest(keeper, unit, language, new Date().toDateString()));
  const [finished, setFinished] = useState(false);
  const best = progress?.st?.test;
  return (
    <>
      <AppCard className="mb-3">
        <p className="m-0">{texts.aboutTest}</p>
        {best !== undefined && (
          <p className="mt-3 mb-0">
            <b>{best}%</b>
          </p>
        )}
      </AppCard>
      <StepQuiz
        {...props}
        letter="t"
        questions={questions}
        onScore={(score) => {
          props.onScore(score);
          setFinished(true);
        }}
      />
      <div id="hzTd" role="status" className="mt-3">
        {finished &&
          (open.length ? (
            <div className={MISSING}>
              {texts.toDo}{" "}
              {open.map((step, place) => (
                <span key={step}>
                  {place > 0 && " · "}
                  <button
                    type="button"
                    data-lgo={JSON.stringify(["hire", unit.id, step])}
                    className="cursor-pointer border-0 bg-transparent p-0 text-navy underline max-[900px]:min-h-11"
                  >
                    {texts.steps[step]}
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <div className={GOOD}>
              <b>✓ {texts.unitDone}</b>
            </div>
          ))}
      </div>
    </>
  );
}
