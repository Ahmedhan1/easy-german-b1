import { useEffect, useEffectEvent, useRef, useState } from "react";
import { type ApiResult, post } from "../../lib/api";
import { loadScript } from "../../lib/external-script";
import { useLanguage, useTexts } from "../../lib/language";
import { ACCOUNT_TEXTS } from "./texts";

interface GoogleIdentity {
  initialize: (options: {
    client_id: string;
    callback: (response: { credential: string }) => void;
    use_fedcm_for_prompt: boolean;
    cancel_on_tap_outside: boolean;
    context: "signin" | "signup";
    itp_support: boolean;
  }) => void;
  prompt: () => void;
  renderButton: (element: HTMLElement, options: Record<string, string | number>) => void;
}

declare global {
  interface Window {
    google?: { accounts?: { id: GoogleIdentity } };
  }
}

interface GoogleSignInProps {
  /** Not known yet: only the place of the button is kept, so that nothing moves when it arrives. */
  clientId: string | undefined;
  /** What a new account is for; empty on the sign-in form. */
  kind: string;
  trial: boolean;
  onResult: (result: ApiResult) => void;
}

/** Google refuses to sign anybody in inside the browser of another app. */
const isInsideApp = () => /FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|Snapchat|; wv\)/.test(navigator.userAgent);

export function GoogleSignIn({ clientId, kind, trial, onResult }: GoogleSignInProps) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { language } = useLanguage();
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed" | "inside app">("loading");
  const signIn = useEffectEvent(async (credential: string) =>
    onResult(await post("/api/auth/google", { credential, kind }, language)),
  );

  useEffect(() => {
    let current = true;
    const start = async () => {
      if (!clientId) return;
      if (isInsideApp()) return setState("inside app");
      if (!window.google) await loadScript("https://accounts.google.com/gsi/client");
      if (!current) return;
      const google = window.google?.accounts?.id;
      if (!google || !box.current) {
        setState("failed");
        return;
      }
      google.initialize({
        client_id: clientId,
        callback: ({ credential }) => void signIn(credential),
        use_fedcm_for_prompt: true,
        cancel_on_tap_outside: true,
        context: trial ? "signup" : "signin",
        itp_support: true,
      });
      // One Tap for returning Google users; automated browsers get only the button, so nothing covers the forms
      if (!navigator.webdriver) google.prompt();
      setState("ready");
      google.renderButton(box.current, {
        theme: "outline",
        size: "large",
        text: "continue_with",
        locale: language,
        width: Math.max(200, Math.min(360, Math.floor(box.current.clientWidth || 300))),
      });
    };
    void start();
    return () => {
      current = false;
    };
  }, [clientId, language, trial]);

  // it stands above the forms: its height is the same in every state, or it would push a button away
  const text = state === "failed" ? texts.googleFailed : state === "inside app" ? texts.googleNotHere : "";
  return (
    <div id="gbox" role={text ? "status" : undefined} className={state === "loading" ? "invisible" : ""}>
      <div className="flex min-h-11 items-center justify-center">
        {text && <p className="m-0 text-[13.5px]/[1.5] text-muted">{text}</p>}
        <div ref={box} hidden={!!text} className="flex max-w-full justify-center overflow-hidden" />
      </div>
      <div className="mt-3 flex items-center gap-2.5 text-[13px] text-muted before:flex-1 before:border-t before:border-line after:flex-1 after:border-t after:border-line">
        {texts.or}
      </div>
    </div>
  );
}
