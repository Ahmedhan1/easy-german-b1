import { useEffect, useRef, useState } from "react";
import { Button } from "../../components/button";
import { Field } from "../../components/field";
import { PasswordField } from "../../components/password-field";
import { Turnstile, type TurnstileHandle } from "../../components/turnstile";
import { type ApiResult, post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { forgetDraft, keepDraft, restoreDraft } from "./draft";
import { ACCOUNT_TEXTS } from "./texts";

export type AccountKind = "student" | "parent";

interface RegisterFormProps {
  hidden: boolean;
  kind: AccountKind;
  onKind: (kind: AccountKind) => void;
  onResult: (result: ApiResult) => void;
  /** The number or the address has an account already: on to the sign-in form with it. */
  onKnown: (login: string) => void;
}

const digitsOf = (phone: string) => phone.replace(/[^\d\u0660-\u0669\u06F0-\u06F9]/g, "").length;
const LONGEST_PHONE = 15;
/** The first thing that is missing, per field; the same rules as on the server (account/register.ts). */
const RULES: Record<string, (value: string) => boolean> = {
  first_name: (value) => value.trim().length > 0,
  last_name: (value) => value.trim().length > 0,
  phone: (value) => digitsOf(value) >= 8 && digitsOf(value) <= LONGEST_PHONE && !value.includes("@"),
  email: (value) => !value.trim() || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim()),
  password: (value) => value.length >= 8,
};

export function RegisterForm({ hidden, kind, onKind, onResult, onKnown }: RegisterFormProps) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { language } = useLanguage();
  const check = useRef<TurnstileHandle>(null);
  const form = useRef<HTMLFormElement>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const [known, setKnown] = useState<"phone" | "email">();
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (form.current) restoreDraft(form.current);
  }, []);
  const mark = (names: string[]) => {
    setWrong(names);
    const first = form.current?.elements.namedItem(names[0] ?? "");
    if (first instanceof HTMLInputElement) first.focus();
  };
  const register = onSubmit(async (fields) => {
    setKnown(undefined);
    const missing = Object.keys(RULES).filter((name) => !RULES[name]?.(fields[name] ?? ""));
    mark(missing);
    if (missing.length) return;
    setBusy(true);
    const result = await post<{ by?: "phone" | "email" }>(
      "/api/auth/register",
      { ...fields, ts: check.current?.token() },
      language,
    );
    setBusy(false);
    if (result.ok) forgetDraft();
    else check.current?.reset();
    if (result.code === "taken") setKnown(result.by);
    onResult(result);
  });
  const errorOf = (name: keyof typeof texts.wrong) => wrong.includes(name) && texts.wrong[name];
  const knownBy = (name: "phone" | "email") =>
    known === name && (
      <button
        type="button"
        id="rKnown"
        onClick={() => onKnown(String(new FormData(form.current ?? undefined).get(name) ?? ""))}
        className="min-h-11 cursor-pointer text-start underline"
      >
        {texts.known}
      </button>
    );
  return (
    <form
      id="fR"
      ref={form}
      hidden={hidden}
      method="post"
      noValidate
      onSubmit={register}
      onInput={({ currentTarget, target }) => {
        keepDraft(currentTarget);
        const { name } = target as HTMLInputElement;
        setWrong((names) => names.filter((one) => one !== name));
        setKnown(undefined);
      }}
    >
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
          error={errorOf("first_name")}
          required
          maxLength={50}
          autoComplete="given-name"
          placeholder="Ahmed"
        />
        <Field
          id="rLastI"
          label={texts.lastName}
          name="last_name"
          error={errorOf("last_name")}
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
        type="tel"
        error={errorOf("phone") || knownBy("phone")}
        maxLength={30}
        placeholder="01xxxxxxxxx"
        autoComplete="tel"
        latin
      />
      <Field
        id="rMailI"
        label={texts.email}
        hint={texts.emailHint}
        name="email"
        type="email"
        maxLength={120}
        autoComplete="email"
        error={errorOf("email") || knownBy("email")}
        latin
      />
      <PasswordField
        id="rPwI"
        label={texts.newPassword}
        name="password"
        error={errorOf("password")}
        required
        minLength={8}
        autoComplete="new-password"
      />
      {!hidden && <Turnstile id="ts" handle={check} />}
      <Button id="bR" type="submit" variant="gold" disabled={busy} className="mt-3.5 min-h-12 w-full">
        {texts.register}
      </Button>
    </form>
  );
}
