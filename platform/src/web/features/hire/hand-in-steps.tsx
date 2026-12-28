import { Mic, Square } from "lucide-react";
import { type ReactNode, useState } from "react";
import { canRecord, useKeptRecorder } from "../../app/kept-recorder";
import { AppButton, AppCard, appInput, CardTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { forget, readText, writeText } from "../../lib/storage";
import { PRACTICE_TEXTS } from "../lessons/texts-practice";
import { clock, type HandIn, handedIn, leastWords, wordsOf } from "./hire";
import { GOOD, MISSING, type StepProps } from "./parts";
import { HIRE_TEXTS } from "./texts";

/** What the trainer said to it. */
function Answer({ item }: { item: HandIn }) {
  const texts = useTexts(HIRE_TEXTS);
  const { status, grade, feedback } = item;
  return (
    <div className={`mb-2 ${status === "redo" ? MISSING : GOOD}`}>
      <b>
        {status === "redo" && texts.redo}
        {status === "submitted" && `${texts.sent} ✓`}
        {status === "reviewed" && texts.answered + (typeof grade === "number" ? ` · ${grade}/100` : "")}
      </b>
      {feedback && (
        <p dir="auto" className="mt-1.5 mb-0 whitespace-pre-line">
          {feedback}
        </p>
      )}
    </div>
  );
}

/** Sends the text or the recording; the message says why it did not work. */
function useSending({ unit, onHandedIn }: StepProps, part: HandIn["part"]) {
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string>();
  const send = async (answer: () => Promise<{ text: string; audio_key?: string }>): Promise<boolean> => {
    setBusy(true);
    setProblem(undefined);
    try {
      const result = await post("/api/me/hire", { unit: unit.id, part, ...(await answer()) }, language);
      // some refusals of the server have a name instead of a text
      if (!result.ok) setProblem(/\s/.test(result.error ?? "") ? result.error : texts.error);
      else await onHandedIn();
      return result.ok;
    } catch {
      setProblem(texts.error);
      return false;
    } finally {
      setBusy(false);
    }
  };
  return { busy, problem, setProblem, send };
}

const Problem = ({ children }: { children: ReactNode }) => (
  <span role="alert" className="text-[14px] font-semibold text-danger empty:hidden">
    {children}
  </span>
);

const TASK = "de mt-0 mb-3 text-left font-latin font-bold";

export function WriteStep(props: StepProps) {
  const { unit, keeper, items, onScore } = props;
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const { words } = useTexts(PRACTICE_TEXTS);
  const item = handedIn(items, unit.id, "w");
  const [draft] = useState(() => keeper.draftKey(`dd_hire_w_${unit.id}`));
  const [text, setText] = useState(() => readText(() => localStorage, draft) ?? "");
  const { busy, problem, setProblem, send } = useSending(props, "w");
  const count = wordsOf(text).length;

  async function handIn() {
    const least = leastWords(unit);
    if (count < least) return setProblem(texts.tooShort(least));
    if (!(await send(async () => ({ text })))) return;
    forget(() => localStorage, draft);
    onScore(1);
  }

  return (
    <>
      <AppCard>
        <p lang="de" dir="ltr" className={TASK}>
          {unit.write.de}
        </p>
        {language === "ar" && <p className="mt-0 text-[14px] text-muted">{unit.write.ar}</p>}
        <p className="text-[14px] text-muted">
          {unit.write.min}–{words(unit.write.max)} · {texts.write}
        </p>
        {item && <Answer item={item} />}
        {(!item || item.status === "redo") && (
          <>
            <textarea
              id="hzWt"
              rows={9}
              dir="ltr"
              lang="de"
              aria-label={texts.steps.write}
              value={text}
              onChange={({ target }) => {
                setText(target.value);
                writeText(() => localStorage, draft, target.value);
              }}
              className={`${appInput} text-left font-latin`}
            />
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span id="hzWc" className="text-[14px] text-muted">
                {language === "ar" ? words(count) : `${count} ${texts.words}`}
              </span>
              <AppButton variant="gold" id="hzWs" disabled={busy} onClick={handIn}>
                {texts.send}
              </AppButton>
              <Problem>{problem}</Problem>
            </div>
          </>
        )}
      </AppCard>
      {item && (
        <AppCard className="mt-3">
          <CardTitle>{texts.model}</CardTitle>
          <p lang="de" dir="ltr" className="de m-0 text-left font-latin whitespace-pre-line">
            {unit.model.join("\n")}
          </p>
        </AppCard>
      )}
    </>
  );
}

function VoiceMessage(props: StepProps) {
  const { unit, keeper, onScore } = props;
  const texts = useTexts(HIRE_TEXTS);
  const [key] = useState(() => keeper.draftKey(`dd_hire_s_${unit.id}`));
  const { recording, toggle, upload, forget: forgetRecording } = useKeptRecorder(key);
  const { busy, problem, send } = useSending(props, "s");
  const running = recording.state === "recording";

  async function handIn() {
    const sent = await send(async () => {
      const uploaded = await upload();
      if (!uploaded) throw new Error("there is no recording");
      return { text: unit.speak.de.slice(0, 200), audio_key: uploaded };
    });
    if (!sent) return;
    forgetRecording();
    onScore(1);
  }

  return (
    <div className="grid justify-items-start gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <AppButton
          variant="gold"
          id="hzRc"
          disabled={busy}
          onClick={() => {
            keeper.stopSpeaking();
            void toggle();
          }}
        >
          {running ? <Square aria-hidden className="size-4" /> : <Mic aria-hidden className="size-4" />}
          {running ? texts.stopRecording : texts.record}
        </AppButton>
        <span id="hzRt" role="status" className="text-[14px] text-muted">
          {running && clock(recording.seconds)}
        </span>
      </div>
      {!running && recording.address && (
        <>
          {/* biome-ignore lint/a11y/useMediaCaption: the student's own voice */}
          <audio id="hzAu" controls src={recording.address} className="w-full" />
          <AppButton variant="navy" id="hzRs" disabled={busy} onClick={handIn}>
            {texts.sendRecording}
          </AppButton>
        </>
      )}
      <Problem>{recording.state === "refused" ? texts.noMicrophone : problem}</Problem>
    </div>
  );
}

export function SpeakStep(props: StepProps) {
  const { unit, items } = props;
  const { language } = useLanguage();
  const texts = useTexts(HIRE_TEXTS);
  const item = handedIn(items, unit.id, "s");
  return (
    <AppCard>
      <CardTitle>
        <Mic aria-hidden className="size-5" /> {texts.voiceMemo}
      </CardTitle>
      <p lang="de" dir="ltr" className={TASK}>
        {unit.speak.de}
      </p>
      {language === "ar" && <p className="mt-0 text-[14px] text-muted">{unit.speak.ar}</p>}
      <p className="text-[14px] text-muted">
        ≈ {unit.speak.sec} {texts.seconds}
      </p>
      {item && <Answer item={item} />}
      {(!item || item.status === "redo") &&
        (canRecord() ? <VoiceMessage {...props} /> : <p className={MISSING}>{texts.noMicrophone}</p>)}
    </AppCard>
  );
}
