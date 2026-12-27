import { useRef, useState } from "react";
import { Button } from "../../components/button";
import { Field } from "../../components/field";
import { Turnstile, type TurnstileHandle } from "../../components/turnstile";
import { type ApiResult, post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { ACCOUNT_TEXTS } from "./texts";

export function ForgotPasswordForm({
  hidden,
  onResult,
  onBack,
}: {
  hidden: boolean;
  onResult: (result: ApiResult) => void;
  onBack: () => void;
}) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { language } = useLanguage();
  const check = useRef<TurnstileHandle>(null);
  const [busy, setBusy] = useState(false);
  const send = onSubmit(async ({ login = "" }) => {
    setBusy(true);
    onResult(await post("/api/auth/forgot", { login: login.trim(), ts: check.current?.token() }, language));
    setBusy(false);
    check.current?.reset();
  });
  return (
    <form id="fF" hidden={hidden} method="post" onSubmit={send}>
      <h2 className="mb-2.5 text-[19px]/tight font-bold">{texts.forgotTitle}</h2>
      <p className="my-4 text-muted">{texts.forgotIntro}</p>
      <Field id="fgLI" label={texts.forgotLogin} name="login" required autoComplete="username" latin />
      {!hidden && <Turnstile id="fgTs" handle={check} />}
      <Button id="fgB" type="submit" variant="navy" disabled={busy} className="mt-3 min-h-12 w-full">
        {texts.forgotSend}
      </Button>
      <p className="mt-2.5 text-sm">
        <button id="fgBack" type="button" onClick={onBack} className="cursor-pointer underline max-[900px]:min-h-11">
          {texts.forgotBack}
        </button>
      </p>
    </form>
  );
}
