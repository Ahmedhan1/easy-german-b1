import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { AppButton } from "../../../app/ui";
import { onRecordState, type RecordState, recordState, setRecordState } from "./record-state";

const two = (number: number) => String(number).padStart(2, "0");
function Clock({ since }: { since: number }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.floor((now - since) / 1000));
  return (
    <span id="recT" dir="ltr">
      {two(Math.floor(seconds / 60))}:{two(seconds % 60)}
    </span>
  );
}

function contentOf(state: RecordState): { text: ReactNode; button?: string; onPress?: () => void } {
  if (state.step === "ready")
    return { text: "✅ جاهز. اضغط واختار تاب Google Meet.", button: "ابدأ التسجيل", onPress: state.begin };
  if (state.step === "saving") return { text: "⏳ بنخلّص حفظ التسجيل… متقفلش الصفحة." };
  if (state.step === "uploading")
    return {
      text: (
        <>
          ⬆️ بيترفع على Google Drive بتاعك <span dir="ltr">{state.percent}%</span>
        </>
      ),
    };
  if (state.step === "done")
    return {
      text: (
        <>
          {state.sign} {state.text}{" "}
          {state.link && (
            <a className="text-gold" target="_blank" rel="noopener" href={state.link}>
              افتح الملف
            </a>
          )}
        </>
      ),
      button: "تمام",
      onPress: () => setRecordState(undefined),
    };
  return {
    text: (
      <>
        🔴 <b>بيسجّل</b> <Clock since={state.since} />
        {state.isKeptHere && " · النسخة بتتحفظ على الجهاز"}
        {!state.hearsStudents && " · ⚠️ صوت الطلاب مش واصل: ابدأ تاني وعلّم على «مشاركة صوت علامة التبويب»"}
        {!state.hearsTrainer && " · ⚠️ ميكروفونك مش داخل في التسجيل"}
        <br />
        <small>سيب صفحة الأدمن دي مفتوحة.</small>
      </>
    ),
    button: "أوقف واحفظ",
    onPress: state.stop,
  };
}

function RecordBar() {
  const state = useSyncExternalStore(onRecordState, recordState);
  if (!state) return null;
  const { text, button, onPress } = contentOf(state);
  return (
    <div
      id="recBar"
      role="status"
      className="fixed inset-x-3 bottom-3 z-[9999] flex flex-wrap items-center gap-3 rounded-2xl bg-deep px-4 py-3 text-white shadow-[0_8px_30px_rgb(0_0_0/.35)]"
    >
      <span className="min-w-[180px] flex-1">{text}</span>
      {button && (
        <AppButton variant="gold" onClick={onPress}>
          {button}
        </AppButton>
      )}
    </div>
  );
}

let isShown = false;
/** Puts the bar into the page once; it is empty as long as nothing is recorded. */
export function showRecordBar() {
  if (isShown) return;
  isShown = true;
  const place = document.createElement("div");
  document.body.append(place);
  createRoot(place).render(<RecordBar />);
}
