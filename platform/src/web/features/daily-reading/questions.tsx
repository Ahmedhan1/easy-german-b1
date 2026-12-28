import { useState } from "react";
import { AppButton, AppCard } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import type { FullArticle } from "./articles";
import { READING_TEXTS } from "./texts";

interface Graded {
  score: number;
  pass: boolean;
  need: number;
  xp?: number;
  streak?: number;
  right: boolean[];
  /** The answers and why; only when the article is finished. */
  keys: { a: string; x: string }[] | null;
}

const ANSWER =
  "o de my-1.5 block min-h-11 w-full cursor-pointer rounded-[10px] border border-solid border-[#c6cfdd] px-3.5 py-[9px] text-start font-latin text-[14px] font-semibold text-navy aria-pressed:outline-2 aria-pressed:outline-solid aria-pressed:outline-navy disabled:cursor-default";

/** The questions about the text, or only the button that finishes an article without questions. The server marks them. */
export function Questions({ article }: { article: FullArticle }) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [graded, setGraded] = useState<Graded>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { quiz } = article;
  const before = article.st === "done" ? quiz.map(({ a = "", x = "" }) => ({ a, x })) : null;
  const keys = graded?.keys ?? before;
  const done = article.st === "done" || graded?.pass;

  const check = async () => {
    setBusy(true);
    const ans = quiz.map((_, index) => answers[index] ?? "");
    const result = await post<Graded>("/api/me/reading/done", { id: article.id, ans }, language);
    setBusy(false);
    setError(result.ok ? "" : result.error === "tries" ? texts.tooManyTries : result.error || "✗");
    if (result.ok) setGraded(result);
  };
  const colour = (index: number, option: string) => {
    if (keys?.[index]?.a === option) return "ok bg-[#dcfce7]";
    if (!graded || answers[index] !== option) return "bg-white";
    return graded.right[index] ? "ok bg-[#dcfce7]" : "no bg-[#fee2e2]";
  };
  const message =
    graded &&
    (graded.pass
      ? [texts.passed(graded.score), graded.xp && texts.earned(graded.xp), graded.streak && texts.streak(graded.streak)]
          .filter(Boolean)
          .join(" · ")
      : texts.needed(graded.need));

  return (
    <>
      {quiz.length > 0 && (
        <div id="rdQuiz" className="grid gap-3.5">
          {quiz.map((question, index) => (
            <AppCard key={question.q} className="rdq" data-qi={index}>
              <p lang="de" dir="ltr" className="de mt-0 font-latin">
                <b>
                  {index + 1}. {question.q}
                </b>
              </p>
              {question.o.map((option) => (
                <button
                  key={option}
                  type="button"
                  lang="de"
                  dir="ltr"
                  data-o={option}
                  aria-pressed={answers[index] === option}
                  disabled={Boolean(keys)}
                  onClick={() => setAnswers({ ...answers, [index]: option })}
                  className={`${ANSWER} ${colour(index, option)}`}
                >
                  {option}
                </button>
              ))}
              {keys?.[index]?.x && (
                <p lang="de" dir="ltr" className="mb-0 text-[13.6px]">
                  {keys[index].x}
                </p>
              )}
            </AppCard>
          ))}
        </div>
      )}
      <p>
        <AppButton id="rdCheck" variant="navy" disabled={done || busy} onClick={check}>
          {done || !quiz.length ? texts.done : texts.check}
        </AppButton>{" "}
        <span
          id="rdRes"
          role="status"
          className={`text-[14.5px] font-semibold ${graded?.pass && !error ? "text-[#166534]" : "text-danger"}`}
        >
          {error || message}
        </span>
      </p>
    </>
  );
}
