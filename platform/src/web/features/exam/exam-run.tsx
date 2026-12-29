import { Clock, Mic, Play, Square } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import type { AppHost } from "../../app/host";
import { canRecord, useKeptRecorder } from "../../app/kept-recorder";
import { AppButton, AppCard, appInput, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { hourAndMinute } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { forget, read, write } from "../../lib/storage";
import { German } from "../student/parts";
import {
  type Attempt,
  clock,
  type Exam,
  type ExamResult,
  emptyParts,
  openSheet,
  PLAYS,
  type Question,
  questionNames,
  RETRY,
  type Sheet,
} from "./attempt";
import { EXAM_TEXTS } from "./texts";

const local = () => localStorage;
export const sheetKey = (host: AppHost) => `dd_lexam_u${host.user.id}_${host.fullLevel}`;
const SPEED: Record<string, number> = { A1: 0.85, A2: 0.92 };
/** Handed in from another tab, or the attempt is gone: the current state is shown instead of sending again. */
const CLOSED = ["duplicate", "no_attempt", "not eligible"];

const Part = ({ number, name, children }: { number: number; name: string; children: ReactNode }) => (
  <AppCard
    id={`teil${number}`}
    tabIndex={-1}
    className="mt-3 scroll-mt-[72px] focus:outline-none max-[901px]:scroll-mt-[174px]"
  >
    <h3 className="mt-0 mb-2 text-[13.6px] font-bold text-muted">
      <German>
        Teil {number} · {name}
      </German>
    </h3>
    {children}
  </AppCard>
);

const Text = ({ children }: { children: string }) => (
  <div dir="ltr" lang="de" className="my-2 rounded-xl bg-soft p-4 text-left font-latin whitespace-pre-line">
    {children}
  </div>
);

interface QuestionProps {
  question: Question;
  name: string;
  number: number;
  chosen: number | undefined;
  onChoose: (name: string, answer: number) => void;
}

function MultipleChoice({ question, name, number, chosen, onChoose }: QuestionProps) {
  const [before = "", ...after] = question.q.split("___");
  return (
    <fieldset dir="ltr" lang="de" className="m-0 mt-4 min-w-0 border-0 p-0 text-left font-latin">
      <legend className="mb-2 p-0 font-semibold">
        {number}. {before}
        {after.length > 0 && (
          <>
            <u aria-hidden>{"\u00a0".repeat(4)}</u>
            {after.join("___")}
          </>
        )}
      </legend>
      <div className="grid gap-2">
        {(question.s ?? question.o.map((_, index) => index)).map((index) => (
          <label
            key={index}
            className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-solid border-line px-3.5 py-2 has-checked:border-navy has-checked:bg-soft"
          >
            <input
              type="radio"
              name={name}
              value={index}
              checked={chosen === index}
              onChange={() => onChoose(name, index)}
            />
            <span>{question.o[index]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface ExamRunProps {
  host: AppHost;
  exam: Exam;
  attempt: Attempt | null;
  onResult: (result: ExamResult) => void;
  /** The attempt is over without a result here. */
  onClosed: () => void;
}

export function ExamRun({ host, exam, attempt, onResult, onClosed }: ExamRunProps) {
  const { language } = useLanguage();
  const texts = useTexts(EXAM_TEXTS);
  const key = sheetKey(host);
  const [sheet, setSheet] = useState(() => openSheet(read<Sheet>(local, key), attempt));
  const [now, setNow] = useState(Date.now);
  const [playing, setPlaying] = useState(false);
  const [asking, setAsking] = useState(false);
  const [message, setMessage] = useState<{ text: string; error?: boolean }>();
  /** While something is sent, and when it may be sent again by itself. */
  const sending = useRef(false);
  const [retryAt, setRetryAt] = useState(0);
  const sendButton = useRef<HTMLButtonElement>(null);
  const askButton = useRef<HTMLButtonElement>(null);
  const gone = useRef(false);
  const [storedHere, setStoredHere] = useState(true);

  useEffect(() => write(local, key, sheet), [key, sheet]);
  useEffect(() => {
    gone.current = false;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      gone.current = true;
      clearInterval(timer);
    };
  }, []);
  const change = useCallback((part: Partial<Sheet>) => setSheet((current) => ({ ...current, ...part })), []);

  const recorder = useKeptRecorder(`${key}_${attempt?.id ?? "p"}`, async () => {
    // no room on the device: the recording goes to the server at once
    const kept = (await recorder.storedOnDevice()) || (await recorder.upload().catch(() => null));
    if (typeof kept === "string") change({ ak: kept });
    setStoredHere(Boolean(kept));
  });
  const { recording } = recorder;
  const hasRecording = Boolean(recording.address || sheet.ak);

  const { end } = sheet;
  const graceEnd = end + (attempt?.grace_ms ?? 0);
  const names = questionNames(exam);
  const answered = names.filter((name) => name in sheet.ans).length;

  const fail = useCallback(
    (reason: string | undefined) => {
      sending.current = false;
      if (gone.current) return;
      const time = Date.now();
      const text =
        time < end
          ? texts.notArrived
          : time < graceEnd
            ? `${texts.timeOver} \u2066${hourAndMinute(new Date(graceEnd).toISOString(), language)}\u2069.`
            : texts.tooLate;
      setMessage({ text: reason ? `${text} (${texts.reason}: ${reason})` : text, error: true });
      setRetryAt(time + RETRY);
      setAsking(true);
      if (time < end) requestAnimationFrame(() => sendButton.current?.focus());
    },
    [end, graceEnd, language, texts],
  );

  async function send() {
    if (sending.current) return;
    sending.current = true;
    setMessage({ text: texts.grading });
    let audio: string | null = null;
    try {
      if (recording.state === "recording") await recorder.stop();
      audio = (await recorder.upload()) ?? sheet.ak ?? null;
    } catch {
      return fail(texts.uploadFailed);
    }
    const answer = { answers: sheet.ans, writing: sheet.w, audio_key: audio };
    const result = await post<ExamResult>("/api/me/exam", answer, language);
    const closed = !result.ok && CLOSED.includes(result.error ?? "");
    if (!result.ok && !closed) return fail(result.error);
    forget(local, key);
    if (result.ok) recorder.forget();
    await host.refresh().catch(() => undefined);
    if (gone.current) return;
    if (closed) onClosed();
    else onResult(result);
  }

  // when the time is over the exam is handed in by itself, and again while the server still takes it
  const isDue = now >= end && now >= retryAt && (!retryAt || now < graceEnd);
  // `send` is new in every render; only the time decides
  useEffect(() => {
    if (!isDue) return;
    setAsking(true);
    void send();
  }, [isDue]);

  function play(dialogue: number) {
    const plays = (sheet.plays[dialogue] ?? 0) + 1;
    change({ plays: { ...sheet.plays, [dialogue]: plays } });
    setPlaying(true);
    host.speak(exam.listening[dialogue]?.lines ?? [], SPEED[exam.level] ?? 1, () => setPlaying(false));
  }
  function goTo(number: number) {
    const part = document.getElementById(`teil${number}`);
    part?.scrollIntoView({ behavior: "smooth" });
    part?.focus({ preventScroll: true });
  }
  const question = (item: Question, name: string, index: number) => (
    <MultipleChoice
      key={name}
      question={item}
      name={name}
      number={index + 1}
      chosen={sheet.ans[name]}
      onChoose={(id, answer) => change({ ans: { ...sheet.ans, [id]: answer } })}
    />
  );
  const empty = emptyParts(sheet, hasRecording);
  const left = names.length - answered;

  return (
    <>
      <ViewTitle>
        {texts.title} · <German>{exam.level}</German>
      </ViewTitle>
      <section
        aria-label={texts.parts}
        className="exbar sticky top-0 z-20 mb-3 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 rounded-xl border border-solid border-line bg-white px-3 py-2 shadow-[0_4px_14px_rgb(11_18_34/.08)] max-[901px]:top-[58px]"
      >
        <span className="inline-flex items-center gap-1.5 font-latin text-[18px] font-bold">
          <Clock aria-hidden className="size-5" /> <b id="clk">{clock(end - now)}</b>
        </span>
        <span id="exCnt" className="text-[13.6px] font-bold">
          {`\u2066${answered} / ${names.length}\u2069`} {texts.answered}
        </span>
        <span className="text-[13.6px] text-muted" title={texts.savedHere}>
          ✓ {texts.saved}
        </span>
        <nav aria-label={texts.parts} className="ms-auto flex gap-1">
          {[1, 2, 3, 4, 5].map((number) => (
            <AppButton
              key={number}
              variant="soft"
              data-teil={number}
              aria-label={`Teil ${number}`}
              onClick={() => goTo(number)}
            >
              {number}
            </AppButton>
          ))}
        </nav>
      </section>

      <Part number={1} name="Sprachbausteine">
        {exam.grammar.map((item, index) => question(item, `g${index}`, index))}
      </Part>
      <Part number={2} name="Lesen">
        <Text>{exam.reading.text}</Text>
        {exam.reading.items.map((item, index) => question(item, `r${index}`, index))}
      </Part>
      <Part number={3} name="Hören">
        {exam.listening.map((dialogue, number) => {
          const plays = sheet.plays[number] ?? 0;
          return (
            <div key={number} className="mt-3">
              <div className="flex items-center gap-2">
                <AppButton
                  variant="gold"
                  data-play={number}
                  disabled={playing || plays >= PLAYS}
                  onClick={() => play(number)}
                >
                  <Play aria-hidden className="size-4" /> {texts.listen}
                </AppButton>
                <span data-pl={number} className="text-muted">
                  {[texts.twice, texts.once][plays] ?? texts.noneLeft}
                </span>
              </div>
              {dialogue.items.map((item, index) => question(item, `h${number}_${index}`, index))}
            </div>
          );
        })}
      </Part>
      <Part number={4} name="Schreiben">
        <Text>{exam.writing}</Text>
        <textarea
          id="exW"
          rows={8}
          dir="ltr"
          lang="de"
          aria-label="Schreiben"
          value={sheet.w}
          onChange={(event) => change({ w: event.target.value })}
          className={`${appInput} text-left font-latin`}
        />
      </Part>
      <Part number={5} name="Sprechen">
        <Text>{exam.speaking}</Text>
        {canRecord() && (
          <div className="flex flex-wrap items-center gap-2">
            <AppButton
              id="exRec"
              variant="soft"
              onClick={() => {
                change({ ak: null });
                void recorder.toggle();
              }}
            >
              {recording.state === "recording" ? (
                <Square aria-hidden className="size-4" />
              ) : (
                <Mic aria-hidden className="size-4" />
              )}
              {recording.state === "recording" ? texts.stop : hasRecording ? texts.recordAgain : texts.record}
            </AppButton>
            <span id="exRs" role="status" className="text-muted">
              {recording.state === "recording"
                ? `${recording.seconds}s…`
                : recording.state === "refused"
                  ? texts.noMicrophone
                  : hasRecording && (storedHere ? `✓ ${texts.recordingSaved}` : texts.recordingUnsaved)}
            </span>
            {recording.address && (
              // biome-ignore lint/a11y/useMediaCaption: the student's own voice
              <audio id="exPb" controls src={recording.address} className="mt-1 w-full" />
            )}
          </div>
        )}
      </Part>

      <div className="mt-3.5 grid">
        <AppButton
          ref={askButton}
          id="exAsk"
          variant="navy"
          onClick={() => {
            setAsking(true);
            requestAnimationFrame(() => {
              sendButton.current?.scrollIntoView({ block: "center" });
              sendButton.current?.focus({ preventScroll: true });
            });
          }}
        >
          {texts.submit}
        </AppButton>
      </div>
      <div
        id="exConf"
        role="alertdialog"
        aria-labelledby="exConfT"
        hidden={!asking}
        className="mt-2.5 rounded-[14px] border-2 border-solid border-gold bg-white p-5"
      >
        <p id="exConfT" className="mt-0">
          {left ? texts.unanswered(left) : texts.submitNow} {empty && texts.empty[empty]} {texts.final}
        </p>
        <div className="flex flex-wrap gap-2">
          <AppButton
            ref={sendButton}
            id="exSend"
            variant="gold"
            disabled={message?.text === texts.grading}
            onClick={() => void send()}
          >
            {texts.submit}
          </AppButton>
          <AppButton
            id="exBack"
            variant="soft"
            onClick={() => {
              setAsking(false);
              askButton.current?.focus();
            }}
          >
            {texts.back}
          </AppButton>
        </div>
      </div>
      <p
        id="exM"
        role={message?.error ? "alert" : "status"}
        className={`mt-2.5 font-semibold ${message?.error ? "text-danger" : ""}`}
      >
        {message?.text}
      </p>
    </>
  );
}
