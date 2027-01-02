import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { Message, type Notice } from "../../components/message";
import { destinationAfterSignIn } from "../../features/account/destination";
import { ForgotPasswordForm, type ForgotResult } from "../../features/account/forgot-password-form";
import { GoogleSignIn } from "../../features/account/google-sign-in";
import { type AccountKind, RegisterForm } from "../../features/account/register-form";
import { SignInForm } from "../../features/account/sign-in-form";
import { ACCOUNT_TEXTS } from "../../features/account/texts";
import { type ApiResult, get } from "../../lib/api";
import { useTexts } from "../../lib/language";
import { usePageReady } from "../../lib/page-ready";
import { useSiteConfig } from "../../lib/site-config";

/** The element ids of this page are those of its predecessor: the test suites in 10_platform/tests and qa/ use them. */
type View = "sign-in" | "register" | "forgot";

const query = new URLSearchParams(location.search);
const isTrial = query.has("trial");
const asParent = query.get("as") === "parent";
const startsWithRegister = location.hash === "#register" || isTrial || (asParent && location.hash !== "#login");

interface Me {
  ok: boolean;
  family?: { kind?: string };
}

/** Somebody who is signed in already goes straight on. */
async function skipWhenSignedIn() {
  const me = await get<Me>("/api/me");
  if (me?.ok) location.replace(asParent ? "/parent/" : destinationAfterSignIn(location.search, me.family?.kind));
}

export const Route = createFileRoute("/account/")({
  // asked at once, without holding up the page
  loader: () => void skipWhenSignedIn(),
  component: AccountPage,
});

function AccountPage() {
  usePageReady();
  const texts = useTexts(ACCOUNT_TEXTS);
  const { config } = useSiteConfig();
  const [view, setView] = useState<View>(startsWithRegister ? "register" : "sign-in");
  const [kind, setKind] = useState<AccountKind>(asParent ? "parent" : "student");
  const [notice, setNotice] = useState<Notice | null>(
    query.get("verify") === "failed" ? { tone: "error", text: texts.verificationFailed } : null,
  );

  const show = (next: View) => {
    setView(next);
    setNotice(null);
  };
  const enter = (result: ApiResult) => {
    if (result.ok) location.replace(destinationAfterSignIn(location.search, result.family));
    else setNotice({ tone: "error", text: result.error ?? "…" });
  };
  /** Takes what was typed in one form along to another one. */
  const showWith = (next: View, field: string, login: string) => {
    show(next);
    const input = document.getElementById(field) as HTMLInputElement | null;
    if (input && login) input.value = login;
  };
  const afterForgot = (result: ForgotResult) => {
    const sent = result.mail ? texts.forgotSent : texts.forgotAsked;
    setNotice(result.ok ? { tone: "success", text: sent } : { tone: "error", text: result.error ?? "…" });
  };

  const tab = (id: string, target: "sign-in" | "register", label: string) => (
    <button
      id={id}
      type="button"
      aria-pressed={(view === "register") === (target === "register")}
      onClick={() => show(target)}
      className="flex-1 cursor-pointer rounded-[9px] p-[9px] text-[15px] font-semibold text-muted aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-card"
    >
      {label}
    </button>
  );

  return (
    <div className="grid min-h-[calc(100vh-70px)] grid-cols-2 max-[861px]:grid-cols-1 max-[861px]:content-start">
      <div className="relative flex flex-col justify-center overflow-hidden bg-[linear-gradient(#0a273bef,#103441c4),url(/assets/photo/student.webp)] bg-cover bg-center px-12 py-[60px] text-white before:absolute before:inset-0 before:bg-[radial-gradient(600px_300px_at_80%_0,rgb(242_183_5/0.18),transparent_60%)] max-[861px]:row-start-2 max-[861px]:px-[22px] max-[861px]:py-7">
        <img src="/assets/logo-dark.svg" alt="" className="relative mb-[26px] h-11 max-w-full self-start" />
        <h1 className="relative mb-[.5em] text-[clamp(28px,3.4vw,42px)]/tight font-bold tracking-[-0.01em] text-balance">
          {texts.title}
        </h1>
        <ul className="relative">
          {texts.benefits.map((benefit) => (
            <li key={benefit} className="flex gap-2.5 py-2 text-on-dark">
              <Check aria-hidden className="size-[22px] flex-none text-gold" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] place-items-center bg-sand px-5 py-10 max-[861px]:px-4 max-[861px]:py-6">
        <div className="w-[min(440px,100%)] rounded-[20px] border border-line bg-white p-[26px] shadow-card">
          <div className="mb-[18px] flex rounded-xl bg-soft p-[5px] max-[861px]:min-h-[54px]">
            {tab("tL", "sign-in", texts.signInTab)}
            {tab("tR", "register", texts.registerTab)}
          </div>
          {isTrial && (
            <div className="mb-4 rounded-xl bg-gold-soft px-3.5 py-3 leading-[1.6] font-semibold text-[#5a4300]">
              {texts.trial}
            </div>
          )}
          {view !== "forgot" && (!config || config.google) && (
            <GoogleSignIn
              clientId={config?.google}
              kind={view === "register" ? kind : ""}
              trial={isTrial}
              onResult={enter}
            />
          )}
          <SignInForm
            hidden={view !== "sign-in"}
            onResult={enter}
            onForgot={(login) => showWith("forgot", "fgLI", login)}
          />
          <ForgotPasswordForm hidden={view !== "forgot"} onResult={afterForgot} onBack={() => show("sign-in")} />
          <RegisterForm
            hidden={view !== "register"}
            kind={kind}
            onKind={setKind}
            onResult={(result) => (result.code === "taken" ? setNotice(null) : enter(result))}
            onKnown={(login) => showWith("sign-in", "lLoginI", login)}
          />
          <Message notice={notice} />
        </div>
      </div>
    </div>
  );
}
