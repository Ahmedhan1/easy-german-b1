import { Mic, Square } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";
import { type Recording, useKeptRecorder } from "../../app/kept-recorder";
import { AppButton, appButton, appInput } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { forget, read, readText, write, writeText } from "../../lib/storage";
import type { Homework } from "./plan";
import { HOMEWORK_TEXTS } from "./texts";

/** What is sent, with a number: when the answer of the server is lost, the same hand-in goes again and counts once. */
interface Receipt {
  id: string;
  text: string;
  audio: string | null;
}
const session = () => sessionStorage;

function recordingText({ state, seconds }: Recording, texts: { recordingKept: string; noMicrophone: string }) {
  if (state === "recording") return `${seconds}s…`;
  if (state === "done") return "✓";
  if (state === "restored") return `✓ ${texts.recordingKept}`;
  return state === "refused" ? texts.noMicrophone : "";
}

interface HandInProps {
  item: Homework;
  userId: number;
  receipts: boolean;
  onSent: () => void;
}

export function HandIn({ item, userId, receipts, onSent }: HandInProps) {
  const { language } = useLanguage();
  const texts = useTexts(HOMEWORK_TEXTS);
  const draftKey = `dd_hw_draft:${userId}:${item.id}`;
  const receiptKey = `${draftKey}:request`;
  const [text, setText] = useState(() => readText(session, draftKey) ?? "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; error?: boolean }>();
  const box = useRef<HTMLDetailsElement>(null);

  const change = (value: string) => {
    setText(value);
    writeText(session, draftKey, value);
  };
  const fail = (error: string) => {
    setMessage({ text: error, error: true });
    setBusy(false);
  };

  async function send() {
    setBusy(true);
    setMessage({ text: texts.sending });
    let audio: string | null;
    try {
      audio = await recorder.upload();
    } catch {
      return fail(texts.uploadFailed);
    }
    let receipt = receipts ? read<Receipt>(session, receiptKey) : null;
    if (receipts && (receipt?.text !== text || receipt.audio !== audio)) {
      receipt = { id: crypto.randomUUID(), text, audio };
      write(session, receiptKey, receipt);
    }
    const result = await post<{ points?: number }>(
      "/api/me/submit",
      { assignment_id: item.id, text, audio_key: audio, ...(receipt && { request_id: receipt.id }) },
      language,
    );
    if (!result.ok) return fail(result.code === "network" ? texts.cut : result.error || "✗");
    recorder.forget();
    forget(session, receiptKey);
    if (readText(session, draftKey) === text) forget(session, draftKey);
    setMessage({ text: result.points ? texts.points(result.points) : "" });
    setTimeout(onSent, 600);
  }

  // a spoken homework is handed in as soon as the recording stops, unless one already counts
  const recorder = useKeptRecorder(`hw_u${userId}_${item.id}`, (seconds) => {
    if (seconds >= 4 && item.kind === "audio" && item.mark?.st !== "pass" && !busy) void send();
  });
  const { recording } = recorder;
  useOpenAround(box, recording.state === "restored");

  const { submission } = item;
  const first = !submission || submission.status === "redo";
  return (
    <details ref={box} open={first} className="hwsend mt-2">
      <summary className="min-h-9 cursor-pointer text-muted">
        {first ? texts.send : submission.status === "submitted" ? texts.replace : texts.improve}
      </summary>
      {item.kind !== "audio" && (
        <textarea
          rows={6}
          dir="ltr"
          lang="de"
          data-t={item.id}
          aria-label={texts.write}
          placeholder={texts.write}
          value={text}
          onChange={(event) => change(event.target.value)}
          className={`${appInput} mt-2 text-left font-latin placeholder:text-start`}
        />
      )}
      {item.kind !== "text" && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <AppButton variant="soft" data-rec={item.id} onClick={() => void recorder.toggle()}>
            {recording.state === "recording" ? (
              <Square aria-hidden className="size-4" />
            ) : (
              <Mic aria-hidden className="size-4" />
            )}
            {recording.state === "recording" ? texts.stop : recording.address ? texts.recordAgain : texts.record}
          </AppButton>
          <span data-rs={item.id} role="status" className="text-muted">
            {recordingText(recording, texts)}
          </span>
          {recording.address && (
            // biome-ignore lint/a11y/useMediaCaption: the student's own voice
            <audio controls data-pb={item.id} src={recording.address} className="max-w-full" />
          )}
        </div>
      )}
      <div className="mt-2.5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          data-send={item.id}
          disabled={busy}
          onClick={() => void send()}
          className={appButton("gold")}
        >
          {texts.send}
        </button>
        <span
          data-m={item.id}
          role="status"
          className={`msg m-0 font-semibold ${message?.error ? "err text-danger" : "text-success"}`}
        >
          {message?.text}
        </span>
      </div>
    </details>
  );
}

/** Opens the folded parts around an element, so that it is seen. */
function useOpenAround(element: RefObject<HTMLElement | null>, needed: boolean) {
  useEffect(() => {
    if (!needed) return;
    for (let part = element.current; part; part = part.parentElement)
      if (part instanceof HTMLDetailsElement) part.open = true;
  }, [element, needed]);
}
