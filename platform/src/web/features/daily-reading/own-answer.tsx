import { useState } from "react";
import { AppButton, AppCard } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { READING_TEXTS } from "./texts";

interface Correction {
  score?: number;
  summary?: string;
  corrections?: { original?: string; corrected?: string; explanation?: string }[];
  improved_text?: string;
}

const SHORTEST = 15;

/** The question at the end of an article: the student answers in German and gets the text corrected. */
export function OwnAnswer({ article, question }: { article: number; question: string }) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [correction, setCorrection] = useState<Correction>();

  const send = async () => {
    if (text.trim().length < SHORTEST) return setMessage(texts.tooShort);
    setBusy(true);
    setMessage(texts.correcting);
    const result = await post<{ ai?: Correction }>(
      "/api/me/reading/talk",
      { id: article, text: text.trim() },
      language,
    );
    setBusy(false);
    setMessage(result.ok ? "" : result.error === "many" ? texts.noMoreCorrections : texts.noCorrection);
    if (result.ok) setCorrection(result.ai ?? {});
  };

  return (
    <section className="mt-[30px]">
      <h2 className="mt-0 mb-2.5 text-[20px]">{texts.yourTurn}</h2>
      <p lang="de" dir="ltr" className="de font-latin text-[18.4px] font-bold">
        {question}
      </p>
      <p className="text-[13.6px] text-muted">{texts.yourTurnHint}</p>
      <textarea
        id="mgA"
        lang="de"
        dir="ltr"
        maxLength={1500}
        aria-label={texts.yourTurn}
        value={text}
        onChange={({ target }) => setText(target.value)}
        className="box-border min-h-[120px] w-full rounded-[14px] border-[1.5px] border-solid border-[#cbd5e1] p-3 font-[inherit] text-[17.6px]"
      />
      <p className="mt-2.5 mb-0">
        <AppButton id="mgSend" variant="navy" disabled={busy} onClick={send}>
          {texts.correct}
        </AppButton>{" "}
        <span id="mgMsg" role="status" className="text-[14.5px]">
          {message}
        </span>
      </p>
      <div id="mgR" className="mt-3">
        {correction && (
          <AppCard>
            <p className="mt-0">
              <b dir="ltr">{correction.score || 0}%</b> · {correction.summary}
            </p>
            {Boolean(correction.corrections?.length) && (
              <ul>
                {correction.corrections?.map(({ original, corrected, explanation }) => (
                  <li key={`${original}→${corrected}`} className="mb-2">
                    <span lang="de" dir="ltr">
                      <s>{original}</s> → <b>{corrected}</b>
                    </span>
                    <br />
                    <small>{explanation}</small>
                  </li>
                ))}
              </ul>
            )}
            {correction.improved_text && (
              <>
                <p>
                  <b>{texts.betterText}</b>
                </p>
                <p lang="de" dir="ltr" className="de mb-0 font-latin">
                  {correction.improved_text}
                </p>
              </>
            )}
          </AppCard>
        )}
      </div>
    </section>
  );
}
