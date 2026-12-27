import { useEffect, useRef, useState } from "react";
import { AppButton, AppCard, appButton, appInput, CardTitle } from "../../app/ui";
import { get, post } from "../../lib/api";
import { longDate } from "../../lib/dates";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Row, Rows } from "./parts";
import { OFFICIAL_TEXTS } from "./texts";

interface OfficialResult {
  level: string;
  inst: string;
  day: string;
  score: number | null;
  passed: boolean;
}

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const PROVIDERS = { goethe: "Goethe", telc: "telc", oesd: "ÖSD", testdaf: "TestDaF" };
const LABEL = "block text-[14.5px] font-semibold";
const CHOICE = "flex min-h-11 items-center gap-2";

const loadResults = async () => {
  const answer = await get<{ ok: boolean; items: OfficialResult[] }>("/api/me/official");
  return answer?.ok ? answer.items : null;
};

/** Results of exams at Goethe, telc … as the student tells them: only the student and the trainers see them. */
export function OfficialResults({ level }: { level: string }) {
  const { language } = useLanguage();
  const texts = useTexts(OFFICIAL_TEXTS);
  const [results, setResults] = useState<OfficialResult[] | null>(null);
  const [message, setMessage] = useState<string>();
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => void loadResults().then(setResults), []);
  if (!results) return null;

  const providers: Record<string, string> = { ...PROVIDERS, other: texts.other };
  const send = async (change: object, done: string) => {
    const answer = await post("/api/me/official", change, language);
    if (!answer.ok) return setMessage(texts.invalid);
    form.current?.reset();
    setResults(await loadResults());
    setMessage(done);
  };

  return (
    <div id="offC">
      <AppCard className="mt-[18px]">
        <CardTitle>{texts.title}</CardTitle>
        <p className="text-muted">{texts.intro}</p>
        <Rows>
          {results.map((result) => (
            <Row
              key={`${result.level} ${result.day}`}
              title={
                <>
                  <b>
                    <German>
                      {result.level} · {providers[result.inst]}
                    </German>
                  </b>
                  <span>· {result.passed ? `✓ ${texts.passed}` : texts.failed}</span>
                  {result.score != null && (
                    <span>
                      · <bdi dir="ltr">{result.score}/100</bdi>
                    </span>
                  )}
                </>
              }
              details={longDate(result.day, language)}
            >
              <AppButton
                variant="soft"
                data-offdel={`${result.level}|${result.day}`}
                aria-label={`${texts.remove} ${result.level}`}
                onClick={() => void send({ level: result.level, day: result.day, del: true }, "")}
              >
                {texts.remove}
              </AppButton>
            </Row>
          ))}
        </Rows>
        <form
          ref={form}
          id="offF"
          noValidate
          className="mt-3 grid grid-cols-2 gap-4 max-[700px]:grid-cols-1"
          onSubmit={onSubmit(async (fields) => {
            if (!fields.passed) return setMessage(texts.choose);
            await send({ ...fields, passed: fields.passed === "1" }, texts.saved);
          })}
        >
          <label className={LABEL}>
            {texts.level}
            <select name="level" defaultValue={LEVELS.includes(level) ? level : "A1"} className={appInput}>
              {LEVELS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className={LABEL}>
            {texts.provider}
            <select name="inst" className={appInput}>
              {Object.entries(providers).map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className={LABEL}>
            {texts.day}
            <input type="date" name="day" max={new Date().toISOString().slice(0, 10)} required className={appInput} />
          </label>
          <label className={LABEL}>
            {texts.score}
            <input type="number" name="score" min={0} max={100} inputMode="numeric" className={appInput} />
          </label>
          <fieldset aria-label={texts.title} className="m-0 flex flex-wrap items-center gap-[18px] border-0 p-0">
            <label className={CHOICE}>
              <input type="radio" name="passed" value="1" /> {texts.passed}
            </label>
            <label className={CHOICE}>
              <input type="radio" name="passed" value="0" /> {texts.failed}
            </label>
          </fieldset>
          <div>
            <button type="submit" className={appButton("navy")}>
              {texts.save}
            </button>
            <p id="offM" role="status" className="mt-2 mb-0 text-muted">
              {message}
            </p>
          </div>
        </form>
      </AppCard>
    </div>
  );
}
