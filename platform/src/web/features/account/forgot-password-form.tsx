import { useRef, useState } from "react";
import { Button, buttonClass } from "../../components/button";
import { Field } from "../../components/field";
import { Turnstile, type TurnstileHandle } from "../../components/turnstile";
import { type ApiResult, post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { useSiteConfig } from "../../lib/site-config";
import { whatsappLink } from "../../lib/whatsapp";
import { ACCOUNT_TEXTS } from "./texts";

/** The team sees the request in its area too; the message is for those who want it at once. */
function AskTeam({ login }: { login: string }) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { config } = useSiteConfig();
  const support = config?.phones?.support?.[0]?.number;
  if (!support) return null;
  return (
    <div id="fgTeam" className="mt-4 rounded-xl bg-soft p-3.5">
      <p className="mb-2.5 text-[14.5px]/[1.7]">{texts.askTeam}</p>
      <a
        href={whatsappLink(support, texts.askTeamMessage(login))}
        target="_blank"
        rel="noopener"
        className={buttonClass({ variant: "whatsapp", className: "min-h-12 w-full" })}
      >
        {texts.askTeamButton}
      </a>
    </div>
  );
}

export type ForgotResult = ApiResult & { mail?: boolean };

export function ForgotPasswordForm({
  hidden,
  onResult,
  onBack,
}: {
  hidden: boolean;
  onResult: (result: ForgotResult) => void;
  onBack: () => void;
}) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { language } = useLanguage();
  const check = useRef<TurnstileHandle>(null);
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState("");
  const send = onSubmit(async ({ login = "" }) => {
    setBusy(true);
    const body = { login: login.trim(), ts: check.current?.token() };
    const result = await post<ForgotResult>("/api/auth/forgot", body, language);
    onResult(result);
    setBusy(false);
    // also after an error: the team helps when the form does not
    setAsked(login.trim());
    check.current?.reset();
  });
  return (
    <form id="fF" hidden={hidden} method="post" onSubmit={send}>
      <h2 className="mb-2.5 text-[19px]/tight font-bold">{texts.forgotTitle}</h2>
      <p className="my-4 text-muted">{texts.forgotIntro}</p>
      <Field
        id="fgLI"
        label={texts.forgotLogin}
        name="login"
        required
        autoComplete="username"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        latin
      />
      {!hidden && <Turnstile id="fgTs" handle={check} />}
      <Button id="fgB" type="submit" variant="navy" disabled={busy} className="mt-3 min-h-12 w-full">
        {texts.forgotSend}
      </Button>
      {asked && <AskTeam login={asked} />}
      <p className="mt-2.5 text-sm">
        <button id="fgBack" type="button" onClick={onBack} className="min-h-11 cursor-pointer underline">
          {texts.forgotBack}
        </button>
      </p>
    </form>
  );
}
