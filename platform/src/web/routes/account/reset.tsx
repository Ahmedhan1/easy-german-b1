import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "../../components/button";
import { Field } from "../../components/field";
import { Message, type Notice } from "../../components/message";
import { post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { usePageReady } from "../../lib/page-ready";

const TEXTS = {
  ar: {
    title: "اختر كلمة مرور جديدة",
    intro: "8 حروف على الأقل. بعد حفظها تدخل حسابك مباشرة، ويخرج أي جهاز آخر كان مسجّل الدخول.",
    password: "كلمة المرور الجديدة",
    repeat: "اكتبها مرة أخرى",
    save: "حفظ كلمة المرور",
    back: "العودة إلى تسجيل الدخول",
    different: "كلمتا المرور غير متطابقتين.",
    expired: "انتهت صلاحية هذا الرابط أو استُخدم من قبل. اطلب رابطًا جديدًا من «نسيت كلمة المرور؟».",
    done: "تم تغيير كلمة المرور ✓ ندخلك إلى حسابك…",
    incomplete: "الرابط ناقص. افتحه من البريد الإلكتروني مرة أخرى أو اطلب رابطًا جديدًا.",
  },
  en: {
    title: "Choose a new password",
    intro:
      "At least 8 characters. After saving you are logged in, and any other device using your account is logged out.",
    password: "New password",
    repeat: "Repeat it",
    save: "Save password",
    back: "Back to log in",
    different: "The passwords don't match.",
    expired: "This link has expired or was already used. Ask for a new one under “Forgot your password?”.",
    done: "Password changed ✓ Logging you in…",
    incomplete: "The link is incomplete. Open it from the email again or ask for a new one.",
  },
  de: {
    title: "Neues Passwort wählen",
    intro: "Mindestens 8 Zeichen. Danach bist du eingeloggt, und andere Geräte mit deinem Konto werden abgemeldet.",
    password: "Neues Passwort",
    repeat: "Wiederholen",
    save: "Passwort speichern",
    back: "Zurück zum Login",
    different: "Die Passwörter stimmen nicht überein.",
    expired: "Dieser Link ist abgelaufen oder wurde schon benutzt. Fordere unter „Passwort vergessen?“ einen neuen an.",
    done: "Passwort geändert ✓ Du wirst eingeloggt…",
    incomplete: "Der Link ist unvollständig. Öffne ihn erneut aus der E-Mail oder fordere einen neuen an.",
  },
};

const token = new URLSearchParams(location.search).get("t") ?? "";
const validToken = /^[a-f0-9]{64}$/.test(token);

export const Route = createFileRoute("/account/reset")({ component: ResetPage });

function ResetPage() {
  usePageReady();
  const texts = useTexts(TEXTS);
  const { language } = useLanguage();
  const [open, setOpen] = useState(validToken);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(validToken ? null : { tone: "error", text: texts.incomplete });

  useEffect(() => {
    document.title = `${texts.title} – dabei Deutsch`;
  }, [texts]);
  useEffect(() => {
    // the token stays out of the history and out of screenshots
    if (token) history.replaceState(history.state, "", `${location.pathname}?t=…`);
  }, []);

  const save = onSubmit(async ({ password = "", repeat }) => {
    if (password !== repeat) return setNotice({ tone: "error", text: texts.different });
    setBusy(true);
    const result = await post("/api/auth/reset", { t: token, password }, language);
    setBusy(false);
    if (result.ok) {
      setOpen(false);
      setNotice({ tone: "success", text: texts.done });
      setTimeout(() => location.replace("/app/"), 900);
    } else {
      const expired = result.code === "expired";
      setOpen(!expired);
      setNotice({ tone: "error", text: expired ? texts.expired : (result.error ?? "…") });
    }
  });

  return (
    <div className="mx-auto min-h-screen max-w-[440px] px-[18px] pt-[60px] pb-[90px]">
      <div className="grid gap-1 rounded-[20px] border border-line bg-white p-[26px] shadow-card">
        <h1 className="mb-[.5em] text-[26px]/tight font-bold tracking-[-0.01em] text-balance">{texts.title}</h1>
        <p className="my-4 text-muted">{texts.intro}</p>
        {open && (
          <form method="post" onSubmit={save}>
            <Field
              id="pw1"
              label={texts.password}
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
            />
            <Field
              id="pw2"
              label={texts.repeat}
              name="repeat"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
            />
            <Button id="b" type="submit" variant="gold" disabled={busy} className="mt-3.5 w-full">
              {texts.save}
            </Button>
          </form>
        )}
        <Message notice={notice} />
        <p className="mt-2 text-sm">
          <Link
            to="/account/"
            className="underline max-[901px]:inline-flex max-[901px]:min-h-11 max-[901px]:items-center"
          >
            {texts.back}
          </Link>
        </p>
      </div>
    </div>
  );
}
