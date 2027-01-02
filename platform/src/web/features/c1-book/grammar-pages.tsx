import { Languages, ThumbsUp } from "lucide-react";
import { useRef, useState } from "react";
import { AppButton, appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { compareWords } from "../lessons/compare-words";
import { GoTo, Say } from "../lessons/parts";
import { Comparison } from "../lessons/practice-parts";
import { German } from "../student/parts";
import { type Chapter, isRightSentence, isSameSentence, mixedParts, whyIn } from "./book";
import { ExamTraining } from "./exam-training";
import {
  ANSWER_FIELD,
  EXERCISE,
  GERMAN,
  Hint,
  type PageProps,
  Part,
  PartTitle,
  PIECE,
  PIECES,
  PLAIN_LOOK,
  RIGHT_LOOK,
  solutionLook,
  WRONG_LOOK,
} from "./parts";
import { BOOK_TEXTS } from "./texts";

/** What goes into the student's file: question, answer, right, solution. */
type Kept = [string, string, boolean, string];

function Rephrase({
  keeper,
  number,
  exercise: [sentence, cue, solution, why],
  onAnswer,
}: Pick<PageProps, "keeper"> & {
  number: number;
  exercise: Chapter["U"][number];
  onAnswer: (score: number, answer: Kept) => void;
}) {
  const { grammar: texts, check, right } = useTexts(BOOK_TEXTS);
  const { language } = useLanguage();
  const field = useRef<HTMLTextAreaElement>(null);
  const [compared, setCompared] = useState<ReturnType<typeof compareWords> & { same: boolean }>();
  function compare() {
    const given = field.current?.value.trim();
    if (!given) return field.current?.focus();
    const result = compareWords(solution, given);
    const same = isSameSentence(solution, given, result.score);
    setCompared({ ...result, same });
    onAnswer(result.score, [`${sentence} (${cue})`, given, same || result.score >= 85, solution]);
  }
  return (
    <div className={EXERCISE} data-u={number - 1}>
      <p lang="de" className={`mt-0 mb-2 ${GERMAN}`}>
        <b>{number}.</b> {sentence} <b>({cue})</b>
      </p>
      <textarea
        ref={field}
        rows={2}
        lang="de"
        spellCheck={false}
        autoCapitalize="sentences"
        aria-label={`${number}. ${texts.rephrase}`}
        className={ANSWER_FIELD}
      />
      <p className="mt-2 mb-0">
        <AppButton variant="gold" data-uc="" onClick={compare}>
          {check}
        </AppButton>
      </p>
      <div role="status">
        {compared && (
          <div className={`flex items-center gap-2 ${solutionLook(compared.same)}`}>
            <span className="flex-1">
              <b>{compared.same ? right : texts.compare}</b>{" "}
              {!compared.same && (
                <German>
                  <Comparison {...compared} />
                </German>
              )}
              <span className="mt-1 block text-muted">{whyIn(why, language)}</span>
            </span>
            <Say text={solution} keeper={keeper} />
          </div>
        )}
      </div>
    </div>
  );
}

/** The rule, examples, sentences to rephrase and common mistakes. */
export function GrammarPage({ chapter, number, keeper, onScore }: PageProps) {
  const texts = useTexts(BOOK_TEXTS).grammar;
  const { language } = useLanguage();
  const { g: topic, U: exercises } = chapter;
  const answers = useRef<{ score: number; answer: Kept }[]>([]);
  function keep(index: number, score: number, answer: Kept) {
    answers.current[index] = { score, answer };
    const all = exercises.map((_, place) => answers.current[place]).filter((entry) => entry !== undefined);
    if (all.length < exercises.length) return;
    const total = Math.max(1, Math.round(all.reduce((sum, entry) => sum + entry.score, 0) / all.length));
    keeper.keepAnswers(
      { k: "book", lv: "C1", id: `${number}-gram` },
      total,
      all.map((entry) => entry.answer),
    );
    onScore(total);
  }
  return (
    <>
      <Part>
        <PartTitle>
          <German>{topic.de}</German>
        </PartTitle>
        {language !== "de" && <Hint>{language === "ar" ? topic.ar : topic.en}</Hint>}
        <p className="mb-0 leading-[1.85]">{topic.r[language]}</p>
      </Part>
      <Part>
        <PartTitle>{texts.examples}</PartTitle>
        {topic.f.map((group, index) => (
          <div key={index} className={EXERCISE}>
            {group.map((example) => (
              <div key={example} className="flex items-center gap-2 py-0.5 [direction:ltr]">
                <span lang="de" className={`flex-1 ${GERMAN}`}>
                  {example}
                </span>
                <Say text={example} keeper={keeper} />
              </div>
            ))}
          </div>
        ))}
      </Part>
      <Part>
        <PartTitle>{texts.rephrase}</PartTitle>
        <Hint>{texts.rephraseAbout}</Hint>
        {exercises.map((exercise, index) => (
          <Rephrase
            key={exercise[0]}
            keeper={keeper}
            number={index + 1}
            exercise={exercise}
            onAnswer={(score, answer) => keep(index, score, answer)}
          />
        ))}
      </Part>
      <Part>
        <PartTitle>{texts.mistakes}</PartTitle>
        {topic.x.map(([wrong, right, ...why]) => (
          <div key={wrong} className={EXERCISE}>
            <div lang="de" className={`text-danger line-through ${GERMAN}`}>
              {wrong}
            </div>
            <div lang="de" className={`font-bold ${GERMAN}`}>
              ✓ {right}
            </div>
            <div className="text-muted">{whyIn(why, language)}</div>
          </div>
        ))}
      </Part>
      <p>
        <GoTo to={["gram", "C1", topic.id]} variant="navy">
          <Languages aria-hidden className="size-4.5 flex-none" />
          <span className="whitespace-normal">{texts.lesson}</span>
        </GoTo>
      </p>
    </>
  );
}

function BuildSentence({
  keeper,
  name,
  number,
  parts,
  onAnswer,
}: Pick<PageProps, "keeper"> & {
  name: string;
  number: number;
  parts: string[];
  onAnswer: (right: boolean, built: string) => void;
}) {
  const { exercises: texts, check, right: rightText } = useTexts(BOOK_TEXTS);
  const [pool] = useState(() => mixedParts(keeper, parts, name));
  const [built, setBuilt] = useState<number[]>([]);
  const [verdict, setVerdict] = useState<"right" | "wrong" | "unfinished">();
  const sentence = `${parts.join(" ")}.`;
  const change = (order: number[]) => {
    setBuilt(order);
    setVerdict(undefined);
  };
  function checkSentence() {
    if (!built.length) return;
    const right = isRightSentence(parts, built);
    const complete = built.length === parts.length;
    setVerdict(right ? "right" : complete ? "wrong" : "unfinished");
    if (complete) onAnswer(right, built.map((part) => parts[part]).join(" "));
  }
  const piece = (part: number, onClick: () => void) => (
    <button key={part} type="button" data-k={part} onClick={onClick} className={`${PIECE} ${PLAIN_LOOK}`}>
      {parts[part]}
    </button>
  );
  const look = verdict
    ? `border-solid ${verdict === "right" ? RIGHT_LOOK : WRONG_LOOK}`
    : "border-dashed border-[#b9c2d6]";
  return (
    <div className={EXERCISE} data-b={number - 1}>
      <b>{number}.</b>
      <div lang="de" className={`cb-a my-2 min-h-[58px] rounded-xl border p-[7px] ${PIECES} ${look}`}>
        {built.map((part) => piece(part, () => change(built.filter((other) => other !== part))))}
      </div>
      <div lang="de" className={PIECES}>
        {pool.filter((part) => !built.includes(part)).map((part) => piece(part, () => change([...built, part])))}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <AppButton variant="gold" data-bc="" onClick={checkSentence}>
          {check}
        </AppButton>
        <AppButton variant="soft" data-bx="" onClick={() => change([])}>
          {texts.clear}
        </AppButton>
        <span role="status" lang="de" className={`flex items-center gap-2 ${GERMAN}`}>
          {verdict === "unfinished" && "…"}
          {verdict === "right" && <b>{rightText}</b>}
          {verdict === "wrong" && (
            <span>
              <b>{texts.solution}:</b> {sentence}
            </span>
          )}
          {(verdict === "right" || verdict === "wrong") && <Say text={sentence} keeper={keeper} />}
        </span>
      </div>
    </div>
  );
}

function QuickQuestion({
  number,
  question,
  answer,
  onKnown,
}: {
  number: number;
  question: string;
  answer: string;
  onKnown: (known: boolean) => void;
}) {
  const texts = useTexts(BOOK_TEXTS).exercises;
  const [shown, show] = useState(false);
  const [known, setKnown] = useState<boolean>();
  const mark = (value: boolean) => {
    setKnown(value);
    onKnown(value);
  };
  return (
    <div className={EXERCISE} data-q={number - 1}>
      <p lang="de" className={`mt-0 mb-2 ${GERMAN}`}>
        <b>{number}.</b> {question}
      </p>
      {shown ? (
        <>
          <div lang="de" role="status" className={`${solutionLook(true)} ${GERMAN}`}>
            {answer}
          </div>
          <p className="mt-2 mb-0 flex flex-wrap gap-2">
            <button
              type="button"
              data-qk="1"
              aria-pressed={known === true}
              onClick={() => mark(true)}
              className={appButton(known === true ? "navy" : "soft")}
            >
              <ThumbsUp aria-hidden className="size-4" /> {texts.knew}
            </button>
            <button
              type="button"
              data-qk="0"
              aria-pressed={known === false}
              onClick={() => mark(false)}
              className={appButton(known === false ? "navy" : "soft")}
            >
              {texts.notYet}
            </button>
          </p>
        </>
      ) : (
        <AppButton variant="soft" data-qr="" onClick={() => show(true)}>
          {texts.reveal}
        </AppButton>
      )}
    </div>
  );
}

/** Sentences to build and a quick review; the page counts when all of it is done. */
export function ExercisesPage({ chapter, number, keeper, onScore }: PageProps) {
  const texts = useTexts(BOOK_TEXTS).exercises;
  const { S: sentences, Q: questions } = chapter;
  const answers = useRef<Record<string, Kept>>({});
  function keep(key: string, answer: Kept) {
    // a sentence that was right once stays right
    if (key.startsWith("s") && answers.current[key]?.[2]) return finish();
    answers.current[key] = answer;
    finish();
  }
  function finish() {
    const keys = [...sentences.map((_, index) => `s${index}`), ...questions.map((_, index) => `q${index}`)];
    const all = keys.map((key) => answers.current[key]).filter((answer) => answer !== undefined);
    if (all.length < keys.length) return;
    const score = Math.max(1, Math.round((all.filter(([, , right]) => right).length / keys.length) * 100));
    keeper.keepAnswers({ k: "book", lv: "C1", id: `${number}-ex` }, score, all);
    onScore(score);
  }
  return (
    <>
      <Part>
        <PartTitle>{texts.build}</PartTitle>
        <Hint>{texts.buildAbout}</Hint>
        {sentences.map((parts, index) => (
          <BuildSentence
            key={parts.join(" ")}
            keeper={keeper}
            name={`${number}b${index}`}
            number={index + 1}
            parts={parts}
            onAnswer={(right, built) =>
              keep(`s${index}`, [`${texts.build} ${index + 1}`, built, right, parts.join(" ")])
            }
          />
        ))}
      </Part>
      <Part>
        <PartTitle>{texts.review}</PartTitle>
        <Hint>{texts.reviewAbout}</Hint>
        {questions.map(([question, answer], index) => (
          <QuickQuestion
            key={question}
            number={index + 1}
            question={question}
            answer={answer}
            onKnown={(known) => keep(`q${index}`, [question, known ? texts.knew : texts.notYet, known, answer])}
          />
        ))}
      </Part>
      {chapter.E && <ExamTraining task={chapter.E} number={number} keeper={keeper} />}
    </>
  );
}
