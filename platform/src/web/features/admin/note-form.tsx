import { Mic, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appInput } from "../../app/ui";
import { useRecorder } from "../../lib/use-recorder";
import { minuteAndSecond } from "../notes/notes";
import { German } from "../student/parts";
import { SMALL } from "./kit";
import { uploadVoice } from "./voice";
import type { Place, StaffNote } from "./work-place";

const MAX_SECONDS = 120;
/** Whose work it is; the server looks up the work itself. */
export interface WorkId {
  user: number;
  src: "sub" | "exam" | "work" | "book";
  id: string | number;
  title: string;
}

function About({ place }: { place: Place }) {
  if (place.part === "t")
    return (
      <>
        الجزء:{" "}
        <mark className="rounded-sm bg-[#ffe1e4] text-inherit">
          <German>{place.quote}</German>
        </mark>
      </>
    );
  if (place.part === "a")
    return (
      <>
        ⏱ من الثانية <b>{minuteAndSecond(place.a)}</b>
      </>
    );
  if (place.part === "q")
    return (
      <>
        السؤال {place.a + 1}: <German>{place.quote}</German>
      </>
    );
  return "تعليق على الواجب كله";
}

/** What is right, a short explanation, and the voice of the trainer: one of the three is enough. */
export function NoteForm({
  host,
  work,
  place,
  onSent,
  onCancel,
}: {
  host: AdminHost;
  work: WorkId;
  place: Place;
  onSent: (note: StaffNote) => void;
  onCancel: () => void;
}) {
  const [fix, setFix] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const recorder = useRecorder(MAX_SECONDS);
  const recording = recorder.state === "recording";
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const first = box.current?.querySelector<HTMLElement>(place.part === "t" ? "input" : "textarea");
    first?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [place]);

  async function send() {
    const voice = await recorder.stop();
    const texts = { fix: fix.trim(), body: body.trim() };
    if (!texts.fix && !texts.body && !voice) return host.notify("✗ اكتب التصحيح أو سجّل صوتك", false);
    let audio_key: string | null = null;
    if (voice) {
      const { key, error } = await uploadVoice(voice, "note");
      if (!key) return host.notify(`✗ ${error ?? "التسجيل ما اترفعش. جرّب تاني."}`, false);
      audio_key = key;
    }
    const { part, a, b } = place;
    const { note, error } = await host.send<{ note?: StaffNote }>("notes", {
      ...{ user: work.user, src: work.src, id: String(work.id), title: work.title },
      ...{ part, a, b, ...texts, audio_key },
    });
    if (!note) return host.notify(`✗ ${error ?? "ما اتبعتش"}`, false);
    host.notify("✓ وصل للطالب إشعار بيفتح الجزء ده", true);
    onSent(note);
  }
  return (
    <div
      ref={box}
      className="ntF mt-2 grid gap-2 rounded-[14px] border-2 border-solid border-[#1e2a44] bg-[#fbfcff] p-3"
    >
      <div>
        <About place={place} />
      </div>
      <label className={SMALL}>
        الصح بالألماني
        <input
          data-f="fix"
          dir="ltr"
          maxLength={500}
          placeholder={place.part === "t" ? place.quote.slice(0, 60) : "z. B. Ich habe gegessen."}
          value={fix}
          onChange={({ target }) => setFix(target.value)}
          className={`${appInput} font-latin`}
        />
      </label>
      <label className={SMALL}>
        اشرح له ليه (بسيط وقصير)
        <textarea
          data-f="body"
          rows={2}
          maxLength={1500}
          placeholder="مثال: مع «gegessen» نستخدم haben مش sein."
          value={body}
          onChange={({ target }) => setBody(target.value)}
          className={appInput}
        />
      </label>
      <div className="flex flex-wrap items-center gap-1.5">
        <AppButton
          variant="soft"
          data-f="rec"
          onClick={() => void (recording ? recorder.stop() : recorder.start())}
          disabled={busy}
        >
          {recording ? <Square aria-hidden className="size-4 fill-current" /> : <Mic aria-hidden className="size-4" />}
          {recording ? "وقّف" : recorder.recording ? "سجّل تاني" : "سجّل صوتك"}
        </AppButton>
        <span data-f="st" role="status" className={`${SMALL} text-muted`}>
          {recording
            ? `بيسجّل… ${recorder.seconds}`
            : recorder.state === "refused"
              ? "✗ المتصفح مانع الميكروفون. اسمح بيه من علامة القفل جنب العنوان."
              : recorder.recording && "✓ جاهز"}
        </span>
        {/* biome-ignore lint/a11y/useMediaCaption: what the trainer has just said */}
        <audio
          data-f="pb"
          controls
          hidden={recording || !recorder.recording}
          src={recorder.address}
          className="h-9.5 w-full"
        />
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <AppButton
          variant="navy"
          data-f="ok"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            void send().finally(() => setBusy(false));
          }}
        >
          ابعت التعليق للطالب
        </AppButton>
        <AppButton variant="soft" data-f="no" onClick={onCancel}>
          إلغاء
        </AppButton>
      </div>
    </div>
  );
}
