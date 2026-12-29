import { Button } from "../../components/button";
import { Field } from "../../components/field";
import { type ApiResult, post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { useSiteConfig } from "../../lib/site-config";
import { whatsappLink } from "../../lib/whatsapp";
import { ACCOUNT_TEXTS } from "./texts";

interface SignInFormProps {
  /** The forms stay in the page, so nothing typed is lost when the visitor switches between them. */
  hidden: boolean;
  onResult: (result: ApiResult) => void;
  onForgot: () => void;
  /** Password reset by mail is switched off: show how to reach support instead. */
  resetUnavailable: boolean;
}

export function SignInForm({ hidden, onResult, onForgot, resetUnavailable }: SignInFormProps) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { language, localize } = useLanguage();
  const { config } = useSiteConfig();
  const support = config?.phones?.support?.[0]?.number;
  return (
    <form
      id="fL"
      hidden={hidden}
      method="post"
      onSubmit={onSubmit(async (fields) => onResult(await post("/api/auth/login", fields, language)))}
    >
      <Field id="lLoginI" label={texts.login} name="login" required autoComplete="username" latin />
      <Field
        id="lPwI"
        label={texts.password}
        name="password"
        type="password"
        required
        autoComplete="current-password"
      />
      <Button id="bL" type="submit" variant="navy" className="mt-4 min-h-12 w-full">
        {texts.signIn}
      </Button>
      <p className="mt-2.5 text-sm">
        <button id="fgLink" type="button" onClick={onForgot} className="cursor-pointer underline max-[901px]:min-h-11">
          {texts.forgotLink}
        </button>
      </p>
      {resetUnavailable && (
        <p className="mt-3.5 text-sm text-muted">
          {texts.forgotUnavailable}{" "}
          {support && (
            <a
              href={whatsappLink(support, localize(config?.wa_ask))}
              target="_blank"
              rel="noopener"
              dir="ltr"
              className="font-latin underline"
            >
              {support}
            </a>
          )}
        </p>
      )}
    </form>
  );
}
