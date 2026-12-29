import { ArrowRight, LogOut, MessageCircle, Undo2 } from "lucide-react";
import { useState } from "react";
import { appButton } from "../app/ui";
import { post } from "../lib/api";
import { useTexts } from "../lib/language";
import { LEVELS } from "./contents";
import { ACCOUNT_TEXTS } from "./frame-texts";
import type { StudentApp } from "./student-app";

/* the two bars for the team are in Arabic, like the admin area they lead back to */

/** «عرض المنصة» of the admin area: a hidden account that has everything. */
export function PreviewBar({ app }: { app: StudentApp }) {
  const [busy, setBusy] = useState(false);
  const chooseLevel = async (level: string) => {
    setBusy(true);
    const { ok } = await post("/api/me/preview-level", { level }, app.language);
    if (ok) return location.reload();
    setBusy(false);
    app.notify("لم يتغيّر المستوى، جرّب مرة أخرى.");
  };
  const compact = "max-[900px]:min-w-11 max-[900px]:justify-center";
  const wide = "pvx max-[900px]:hidden";
  return (
    <div
      id="pvBar"
      dir="rtl"
      className="card mx-[clamp(14px,2vw,26px)] mt-4 flex max-w-[1098px] flex-wrap items-center justify-between gap-2.5 rounded-[14px] border-2 border-dashed border-gold bg-[#fffbea] p-5 max-[900px]:mt-2.5 max-[900px]:flex-nowrap max-[900px]:px-3 max-[900px]:py-1.5 max-[900px]:text-[14px]"
    >
      <span>
        👀 <b>وضع المعاينة</b>
        <span className={wide}>
          : أنت ترى المنصة مثل طالب مشترك في كل المستويات والكتب. ما تنجزه هنا لا يظهر للمدرّبين ولا في الإحصائيات، ولا
          يوجد شهادات ولا حجز حقيقي.
        </span>
      </span>
      <span className="flex flex-wrap items-center gap-2 max-[900px]:flex-nowrap">
        <label className={`text-[14px] ${wide}`} htmlFor="pvLv">
          المستوى
        </label>
        <select
          id="pvLv"
          aria-label="المستوى"
          disabled={busy}
          defaultValue={app.account.enrollment?.current_level ?? undefined}
          onChange={(event) => void chooseLevel(event.target.value)}
          className="min-h-11 w-auto rounded-xl border border-solid border-line bg-white px-2.5 py-1.5 text-[14px]"
        >
          {LEVELS.map((level) => (
            <option key={level}>{level}</option>
          ))}
        </select>
        <a className={`btn navy ${appButton("navy")} ${compact}`} href="/admin/" aria-label="لوحة التحكم">
          <Undo2 aria-hidden className="size-4" />
          <span className={wide}>لوحة التحكم</span>
        </a>
        <button
          type="button"
          id="pvExit"
          aria-label="خروج من المعاينة"
          onClick={() => void app.leavePreview()}
          className={`btn soft ${appButton("soft")} ${compact}`}
        >
          <LogOut aria-hidden className="size-4" />
          <span className={wide}>خروج من المعاينة</span>
        </button>
      </span>
    </div>
  );
}

/** A trainer looks at the platform as this student sees it: reading only, with the way back. */
export function ViewAsBar({ app, onChat }: { app: StudentApp; onChat: () => void }) {
  const { user } = app.account;
  const back = async () => {
    const init = { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"off":1}' };
    await fetch("/api/admin/viewas", init).catch(() => undefined);
    location.href = `/admin/#st/${user.id}`;
  };
  return (
    <div
      id="vwBar"
      dir="rtl"
      role="status"
      className="flex flex-wrap items-center justify-center gap-2.5 bg-gold px-4 py-2 text-center font-bold text-[#1d1400]"
    >
      <span>👀 أنت تعرض منصة {user.name} كما يراها الطالب. للقراءة فقط، ولا يتغير شيء لديه.</span>
      <button type="button" id="vwChat" onClick={onChat} className={`btn navy ${appButton("navy")}`}>
        <MessageCircle aria-hidden className="size-4" /> رسائله للمساعد
      </button>
      <button type="button" id="vwBack" onClick={() => void back()} className={`btn navy ${appButton("navy")}`}>
        <ArrowRight aria-hidden className="size-4" /> ارجع إلى صفحة الطالب
      </button>
    </div>
  );
}

/** The server does not answer; the app works with what this browser knows. */
export const WithoutServerBar = () => (
  <div
    id="downB"
    role="status"
    className="border-0 border-b border-solid border-[#e7c65a] bg-[#fff7db] px-4 py-2.5 text-center font-semibold"
  >
    {useTexts(ACCOUNT_TEXTS).withoutServer}
  </div>
);

/** Nothing can be shown: the server does not answer, and this browser knows no account. */
export function ServiceDown() {
  const texts = useTexts(ACCOUNT_TEXTS).down;
  return (
    <main id="downP" className="mx-auto mt-[12vh] max-w-[520px] px-4">
      <div className="card rounded-[14px] bg-white p-5">
        <h2 className="mt-0">{texts.title}</h2>
        <p>{texts.about}</p>
        <button type="button" onClick={() => location.reload()} className={`btn gold ${appButton("gold")}`}>
          {texts.again}
        </button>
      </div>
    </main>
  );
}
