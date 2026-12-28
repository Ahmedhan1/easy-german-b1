import { Award, Printer } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { fullDateAndTime } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import { German, Pill } from "../student/parts";
import {
  assess,
  type Bank,
  clock,
  type FeedbackResult,
  feedbackOf,
  type GivenAnswer,
  type Interview,
  keepScore,
  type Measured,
  measure,
  roundedMean,
  type SkillResult,
  type Track,
} from "./interview";
import { BackToList, SayButton, SMALL, TWO_COLUMNS, useTranslated, Way } from "./parts";
import { Practice } from "./practice";
import { INTERVIEW_TEXTS } from "./texts";

/** On paper the report stands alone, without the app around it. */
const PRINT_ALONE = "print:[&_*:not(#ivReport,#ivReport_*)]:invisible";
const CARD = "mb-3.5 print:break-inside-avoid print:border-line print:shadow-none";

/** An answer with its feedback; the words come from the browser, or else from the feedback. */
interface AssessedAnswer {
  answer: GivenAnswer;
  result: FeedbackResult;
  text: string;
  found: Measured;
}

/** Undefined until every answer has its feedback. */
function useAssessed(answers: GivenAnswer[]) {
  const [assessed, setAssessed] = useState<AssessedAnswer[]>();
  useEffect(() => {
    let left = false;
    void Promise.all(
      answers.map(async (answer) => {
        const result = await answer.feedback.catch((): FeedbackResult => "failed");
        const text = answer.text || feedbackOf(result).transcript || "";
        return { answer, result, text, found: measure(text, answer.question, answer) };
      }),
    ).then((all) => {
      if (!left) setAssessed(all);
    });
    return () => {
      left = true;
    };
  }, [answers]);
  return assessed;
}

const GRADES = [
  "ivK0 bg-[#fee2e2] text-[#991b1b]",
  "ivK1 bg-[#fef3c7] text-[#7a3a0c]",
  "ivK2 bg-[#dcfce7] text-[#14532d]",
];

function Assessment({ rows, skipped, written }: { rows: SkillResult[]; skipped: number; written: boolean }) {
  const { report: texts, measures } = useTexts(INTERVIEW_TEXTS);
  const strengths = rows.filter(({ grade }) => grade === 2).slice(0, 3);
  const work = [0, 1].flatMap((grade) => rows.filter((row) => row.grade === grade)).slice(0, 3);
  const LIST = "my-2 list-disc ps-6";
  return (
    <AppCard id="ivComp" className={CARD}>
      <CardTitle>{texts.assessment}</CardTitle>
      <ul aria-label={texts.assessment} className="ivT m-0 list-none p-0 text-[14px]">
        {rows.map(({ skill, value, grade }) => (
          <li
            key={skill}
            className="r grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-2.5 gap-y-0.5 border-0 border-b border-solid border-[#eef2f7] py-[9px]"
          >
            <b>{measures[skill][0]}</b>
            <span dir="ltr" className="font-bold whitespace-nowrap">
              {value}
            </span>
            <span className={`rounded-md px-2 py-0.5 text-[13px] font-semibold ${GRADES[grade]}`}>
              {texts.grades[grade]}
            </span>
            <small className="col-span-full text-[13px] text-muted">{measures[skill][1]}</small>
          </li>
        ))}
      </ul>
      {!written && <p className={SMALL}>{texts.noWords}</p>}
      <div className={`mt-3 ${TWO_COLUMNS}`}>
        <div>
          <b>{texts.strengths}</b>
          <ul className={LIST}>
            {strengths.length ? (
              strengths.map(({ skill }) => <li key={skill}>{measures[skill][0]}</li>)
            ) : (
              <li>{texts.none}</li>
            )}
          </ul>
        </div>
        <div>
          <b>{texts.work}</b>
          <ul className={LIST}>
            {work.length ? (
              work.map(({ skill }) => (
                <li key={skill}>
                  {measures[skill][0]}: {measures[skill][1]}
                </li>
              ))
            ) : (
              <li>{texts.none}</li>
            )}
          </ul>
        </div>
      </div>
      {skipped > 0 && <p className={`mb-0 ${SMALL}`}>{texts.adapted(skipped)}</p>}
    </AppCard>
  );
}

function Transcript({
  interview,
  assessed,
  track,
}: {
  interview: Interview;
  assessed: AssessedAnswer[];
  track: Track;
}) {
  const { report: texts, room } = useTexts(INTERVIEW_TEXTS);
  /** What was said in an answer that the browser did not write down is in its feedback. */
  const later = (number: number) => assessed.find(({ answer }) => answer.number === number)?.text;
  return (
    <AppCard id="ivLog" className={CARD}>
      <details open>
        <summary className="cursor-pointer font-bold">{texts.transcript}</summary>
        <ol className="ivLog mt-2.5 mb-0 grid list-none gap-2 p-0">
          {interview.log.map(({ who, german, at, answer }, place) => {
            const own = who === "student";
            const text = german || (answer?.part === 1 ? later(answer.number) : undefined);
            return (
              <li
                key={place}
                className={`${own ? "me bg-[#ecfdf5]" : "iv bg-[#f8fafc]"} flex gap-3 rounded-[10px] px-2.5 py-2`}
              >
                <span dir="ltr" className="w-9 flex-none pt-0.5 text-[12px] text-[#56607a]">
                  {clock(at)}
                </span>
                <div className="min-w-0 flex-1">
                  <b className="block text-[13px]">{own ? room.you : track.iv.name}</b>
                  {text ? (
                    <span dir="ltr" lang="de" className="de block font-latin">
                      {text}
                    </span>
                  ) : (
                    <i className="text-muted">{answer && answer.part > 1 ? texts.continued : texts.notWritten}</i>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </details>
    </AppCard>
  );
}

function AnswerCard({ place, assessed, keeper }: { place: number; assessed: AssessedAnswer; keeper: LessonKeeper }) {
  const inLanguage = useTranslated();
  const { report: texts, scores, measures, listen, words } = useTexts(INTERVIEW_TEXTS);
  const { answer, result, found } = assessed;
  const { question } = answer;
  const { score, cefr, summary, transcript, corrections = [], better, tips = [], ...parts } = feedbackOf(result);
  return (
    <AppCard className={CARD}>
      <h3 dir="ltr" lang="de" className="de mt-0 mb-2 font-latin text-[17px] font-bold">
        {place}. {question.de}
      </h3>
      <p className="mt-0 text-muted">
        {inLanguage(question.t)} · <b>{texts.why}:</b> {inLanguage(question.why)}
      </p>
      {/* biome-ignore lint/a11y/useMediaCaption: the student's own words stand below it */}
      <audio controls preload="none" src={answer.recording} className="w-full max-w-[420px] print:hidden" />
      <p className={SMALL}>
        {found.latencyMs !== undefined && (
          <>
            {measures.latency[0]}: <bdi dir="ltr">{(found.latencyMs / 1000).toFixed(1)} s</bdi> ·{" "}
          </>
        )}
        {measures.talking[0]}: <bdi dir="ltr">{found.seconds} s</bdi>
        {found.words > 0 && ` · ${words(found.words)}`}
        {answer.followedUp && ` · ${texts.followedUp}`}
      </p>
      {result === "failed" && <p role="status">{texts.failed}</p>}
      {result === "nothing recorded" && <p className="text-muted">{texts.notRecorded}</p>}
      {transcript && (
        <p>
          <b>{texts.heard}:</b> <German>{transcript}</German>
        </p>
      )}
      {score !== undefined && (
        <>
          <p>
            <b dir="ltr">{score}/100</b> {cefr && <Pill>{cefr}</Pill>}
          </p>
          <div className="grid gap-1.5">
            {(["content", "german", "politeness"] as const).map((part) => {
              const value = parts[part];
              return (
                value !== undefined && (
                  <div key={part} className="grid grid-cols-[90px_1fr_34px] items-center gap-2 text-[13px]">
                    <span>{scores[part]}</span>
                    <svg
                      viewBox="0 0 100 8"
                      preserveAspectRatio="none"
                      aria-hidden
                      className="h-2 w-full rounded-sm bg-line rtl:-scale-x-100"
                    >
                      <rect width={Math.max(0, Math.min(100, value))} height="8" className="fill-gold" />
                    </svg>
                    <b>{value}</b>
                  </div>
                )
              );
            })}
          </div>
          {summary && <p>{summary}</p>}
        </>
      )}
      {corrections.length > 0 && (
        <>
          <p className="mb-0">
            <b>{texts.corrections}</b>
          </p>
          <ul className="my-2 list-disc ps-6">
            {corrections.slice(0, 4).map(({ original, corrected, explanation }) => (
              <li key={original}>
                <German>
                  <s>{original}</s> → <b>{corrected}</b>
                </German>
                <br />
                <small className="text-[13.6px] text-muted">{explanation}</small>
              </li>
            ))}
          </ul>
        </>
      )}
      {better && (
        <p>
          <b>{texts.better}:</b>
          <br />
          <German>{better}</German>
        </p>
      )}
      {tips.length ? (
        <>
          <b>{texts.tips}:</b>
          <ul className="my-2 list-disc ps-6">
            {tips.slice(0, 3).map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </>
      ) : (
        <p>
          <b>{texts.tips}:</b> {inLanguage(question.tip)}
        </p>
      )}
      <p className="flex flex-wrap items-center gap-2">
        <b>{texts.model}</b>
        <SayButton keeper={keeper} text={question.model} className="print:hidden">
          {listen}
        </SayButton>
      </p>
      <p dir="ltr" lang="de" className="de m-0 rounded-lg bg-[#f8fafc] p-2.5 font-latin">
        {question.model}
      </p>
    </AppCard>
  );
}

/**
 * Like the written assessment of a recruiter: the result, a table of skills, strengths and weaknesses, the whole
 * conversation, then every answer with corrections and a model answer.
 */
export function Report({
  track,
  bank,
  keeper,
  account,
  interview,
  feedback,
}: {
  track: Track;
  bank: Bank;
  keeper: LessonKeeper;
  account: number;
  interview: Interview;
  /** The student asked for feedback. */
  feedback: boolean;
}) {
  const { language } = useLanguage();
  const inLanguage = useTranslated();
  const { report: texts } = useTexts(INTERVIEW_TEXTS);
  const { answers, startedAt, seconds, followUps, skipped } = interview;
  const assessed = useAssessed(answers);
  const count = track.q.length;
  const results = useMemo(() => assessed?.map(({ result }) => feedbackOf(result)) ?? [], [assessed]);
  const scored = results.filter(({ score }) => score !== undefined);
  const score = roundedMean(scored.map((one) => one.score));
  const complete = scored.length === count;

  // the report begins at its top, not where the page was scrolled to; again when it fills in
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [assessed]);
  useEffect(() => {
    if (complete && score !== undefined) keepScore(account, track.id, score);
  }, [complete, score, account, track]);
  useEffect(() => {
    document.body.classList.add(PRINT_ALONE);
    return () => document.body.classList.remove(PRINT_ALONE);
  }, []);

  const lowest = Math.min(...scored.map((one) => one.score ?? 0));
  const weakest =
    answers[
      Math.max(
        0,
        results.findIndex((one) => one.score === lowest),
      )
    ];
  const verdict = score === undefined ? "weak" : score >= 75 ? "strong" : score >= 55 ? "ok" : "weak";
  return (
    <>
      <ViewTitle action={<BackToList />}>
        <Award aria-hidden className="inline size-6 align-[-4px]" /> {texts.title}
      </ViewTitle>
      <div id="ivReport" className="print:visible print:absolute print:inset-x-0 print:top-0">
        <AppCard id="ivSum" aria-busy={assessed ? undefined : true} className={CARD}>
          {assessed ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 border-0 border-b border-solid border-line pb-2.5">
                <div>
                  <b>
                    <German>{track.de}</German>
                  </b>
                  <br />
                  <span className={SMALL}>
                    <German>{track.iv.name}</German> · {inLanguage(track.iv.role)}
                  </span>
                </div>
                <div className={SMALL}>
                  {fullDateAndTime(new Date(startedAt).toISOString(), language)} · <bdi dir="ltr">{clock(seconds)}</bdi>{" "}
                  ·{" "}
                  <bdi dir="ltr">
                    {answers.length}/{count}
                  </bdi>{" "}
                  {texts.questions}
                  {followUps > 0 && ` · ${texts.followUps(followUps)}`}
                </div>
              </div>
              <p id="ivCoverage" className="text-[14px]">
                {texts.scored}{" "}
                <bdi dir="ltr">
                  {scored.length} / {count}
                </bdi>
                {!complete && feedback && ` · ${texts.incomplete}`}
              </p>
              {score === undefined ? (
                <p>{feedback ? texts.noFeedback : texts.practiceOnly}</p>
              ) : (
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <div dir="ltr" className="ivScore text-[42px] leading-none font-extrabold">
                    {score}
                    <small className="text-[16px]">/100</small>
                  </div>
                  <div>
                    <b>{texts.overall}</b>
                    <br />
                    {complete && texts.verdicts[verdict]}
                  </div>
                </div>
              )}
              <div className="mt-3 flex flex-wrap gap-2 print:hidden">
                <Way to={track.id} look="gold">
                  {texts.again}
                </Way>
                <Way look="soft">{texts.other}</Way>
                <AppButton id="ivPrint" variant="soft" onClick={() => window.print()}>
                  <Printer aria-hidden className="size-4" /> {texts.print}
                </AppButton>
              </div>
            </>
          ) : (
            <p className="m-0 text-muted">{texts.waiting}</p>
          )}
        </AppCard>
        {assessed && (
          <>
            <Practice track={track} bank={bank} keeper={keeper} start={weakest?.number ?? 0} recommended />
            <Assessment
              rows={assess(
                assessed.map(({ found }) => found),
                results,
              )}
              skipped={skipped}
              written={assessed.some(({ found }) => found.words > 0)}
            />
            <Transcript interview={interview} assessed={assessed} track={track} />
            <div id="ivList">
              {assessed.map((one, place) => (
                <AnswerCard key={one.answer.question.id} place={place + 1} assessed={one} keeper={keeper} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
