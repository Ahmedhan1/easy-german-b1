import { useRef } from "react";
import { Button } from "../../components/button";
import { Field } from "../../components/field";
import { Turnstile, type TurnstileHandle } from "../../components/turnstile";
import { type ApiResult, post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { ACCOUNT_TEXTS } from "./texts";

export type AccountKind = "student" | "parent";

interface RegisterFormProps {
  hidden: boolean;
  kind: AccountKind;
  onKind: (kind: AccountKind) => void;
  onResult: (result: ApiResult) => void;
}

export function RegisterForm({ hidden, kind, onKind, onResult }: RegisterFormProps) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { language } = useLanguage();
  const check = useRef<TurnstileHandle>(null);
  const register = onSubmit(async (fields) => {
    const result = await post("/api/auth/register", { ...fields, ts: check.current?.token() }, language);
    if (!result.ok) check.current?.reset();
    onResult(result);
  });
  return (
    <form id="fR" hidden={hidden} method="post" onSubmit={register}>
      <fieldset className="mb-2.5 grid grid-cols-2 gap-2">
        <legend className="mb-1.5 font-semibold">{texts.who}</legend>
        {(["student", "parent"] as const).map((option) => (
          <label key={option} className="relative cursor-pointer">
            <input
              type="radio"
              name="kind"
              value={option}
              checked={kind === option}
              onChange={() => onKind(option)}
              className="peer absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <span className="flex min-h-12 items-center justify-center rounded-xl border-2 border-line px-2 py-1 text-center font-bold peer-checked:border-gold peer-checked:bg-[#fff8e1] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#0b1f3a]">
              {texts[option]}
            </span>
          </label>
        ))}
      </fieldset>
      {kind === "parent" && (
        <p id="rPx" className="mb-2 text-[14px] text-muted">
          {texts.parentIntro}
        </p>
      )}
      <div className="grid grid-cols-2 gap-x-3 max-[521px]:grid-cols-1">
        <Field
          id="rFirstI"
          label={texts.firstName}
          name="first_name"
          required
          maxLength={50}
          autoComplete="given-name"
          placeholder="Ahmed"
        />
        <Field
          id="rLastI"
          label={texts.lastName}
          name="last_name"
          required
          maxLength={50}
          autoComplete="family-name"
          placeholder="Hany"
        />
      </div>
      <Field
        id="rPhoneI"
        label={texts.phone}
        hint={texts.phoneHint}
        name="phone"
        required
        inputMode="tel"
        maxLength={30}
        placeholder="01xxxxxxxxx"
        autoComplete="tel"
        latin
      />
      <Field id="rMailI" label={texts.email} name="email" type="email" maxLength={120} autoComplete="email" latin />
      <Field
        id="rPwI"
        label={texts.newPassword}
        name="password"
        type="password"
        required
        minLength={8}
        autoComplete="new-password"
      />
      {!hidden && <Turnstile id="ts" handle={check} />}
      <Button id="bR" type="submit" variant="gold" className="mt-3.5 min-h-12 w-full">
        {texts.register}
      </Button>
    </form>
  );
}
