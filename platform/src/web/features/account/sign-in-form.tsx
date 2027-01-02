import { Button } from "../../components/button";
import { Field } from "../../components/field";
import { PasswordField } from "../../components/password-field";
import { type ApiResult, post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { ACCOUNT_TEXTS } from "./texts";

interface SignInFormProps {
  /** The forms stay in the page, so nothing typed is lost when the visitor switches between them. */
  hidden: boolean;
  onResult: (result: ApiResult) => void;
  /** With what stands in the field for the name, so that nobody types it again. */
  onForgot: (login: string) => void;
}

export function SignInForm({ hidden, onResult, onForgot }: SignInFormProps) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { language } = useLanguage();
  return (
    <form
      id="fL"
      hidden={hidden}
      method="post"
      onSubmit={onSubmit(async (fields) => onResult(await post("/api/auth/login", fields, language)))}
    >
      <Field
        id="lLoginI"
        label={texts.login}
        name="login"
        required
        autoComplete="username"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        latin
      />
      <PasswordField id="lPwI" label={texts.password} name="password" required autoComplete="current-password" />
      <Button id="bL" type="submit" variant="navy" className="mt-4 min-h-12 w-full">
        {texts.signIn}
      </Button>
      <p className="mt-2.5 text-sm">
        <button
          id="fgLink"
          type="button"
          onClick={({ currentTarget }) => {
            const login = currentTarget.form?.elements.namedItem("login");
            onForgot(login instanceof HTMLInputElement ? login.value : "");
          }}
          className="min-h-11 cursor-pointer font-semibold underline"
        >
          {texts.forgotLink}
        </button>
      </p>
    </form>
  );
}
