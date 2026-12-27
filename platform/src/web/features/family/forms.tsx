import { type ComponentProps, type ReactNode, useState } from "react";
import { onSubmit } from "../../lib/form";
import { useTexts } from "../../lib/language";
import { Action } from "./parts";
import { FAMILY_TEXTS } from "./texts";

interface InputProps extends Omit<ComponentProps<"input">, "className"> {
  label: string;
  hint?: string;
}
const Input = ({ label, hint, ...input }: InputProps) => (
  <label className="grid content-start gap-1 font-semibold">
    {label}
    <input
      {...input}
      required
      className="box-border min-h-[46px] w-full rounded-xl border-[1.5px] border-[#9aa7bc] bg-white px-3 py-2 text-[17px] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
    />
    {hint && <small className="font-normal text-[#4b5568]">{hint}</small>}
  </label>
);
const CODE_INPUT = { dir: "ltr", autoCapitalize: "none", spellCheck: false, autoComplete: "off" } as const;
const PASSWORD_INPUT = { ...CODE_INPUT, autoComplete: "new-password", minLength: 6, maxLength: 100 } as const;

/** Sends the fields; gives the message to show when it did not work. */
export type Send = (fields: Record<string, string>) => Promise<string | undefined>;

function Form({ id, tone, action, send, children }: FormProps & { children: ReactNode }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = onSubmit(async (fields) => {
    setBusy(true);
    setError("");
    setError((await send(fields)) ?? "");
    setBusy(false);
  });
  return (
    <form
      id={id}
      autoComplete="off"
      onSubmit={submit}
      className="grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-2.5"
    >
      {children}
      <p className="col-span-full m-0">
        <Action type="submit" tone={tone} disabled={busy}>
          {action}
        </Action>
      </p>
      <p role="alert" hidden={!error} className="er col-span-full mt-1.5 mb-0 font-semibold text-[#a32020]">
        {error}
      </p>
    </form>
  );
}
interface FormProps {
  id: string;
  tone: "gold" | "navy";
  action: string;
  send: Send;
}

export function NewChildForm({ send }: { send: Send }) {
  const texts = useTexts(FAMILY_TEXTS);
  return (
    <Form id="fa" tone="gold" action={texts.createChild} send={send}>
      <Input name="name" label={texts.name} maxLength={50} />
      <Input name="age" label={texts.age} type="number" inputMode="numeric" min={4} max={17} dir="ltr" />
      <Input name="login" label={texts.login} hint={texts.loginHint} minLength={4} maxLength={24} {...CODE_INPUT} />
      <Input name="password" label={texts.password} hint={texts.passwordHint} {...PASSWORD_INPUT} />
    </Form>
  );
}

export function LinkForm({ send }: { send: Send }) {
  const texts = useTexts(FAMILY_TEXTS);
  return (
    <>
      <p className="text-[14px] text-[#4b5568]">{texts.linkHint}</p>
      <Form id="fl" tone="navy" action={texts.linkAccount} send={send}>
        <Input
          name="code"
          label={texts.code}
          maxLength={12}
          placeholder="ABCD-2345"
          {...CODE_INPUT}
          autoCapitalize="characters"
        />
      </Form>
    </>
  );
}

export function PasswordForm({ send }: { send: Send }) {
  const texts = useTexts(FAMILY_TEXTS);
  return (
    <Form id="fp" tone="navy" action={texts.save} send={send}>
      <Input name="password" label={texts.newPassword} hint={texts.passwordHint} {...PASSWORD_INPUT} />
    </Form>
  );
}
