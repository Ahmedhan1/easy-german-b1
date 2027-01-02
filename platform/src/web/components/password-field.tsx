import { Eye, EyeOff } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { useTexts } from "../lib/language";
import { Field } from "./field";

const TEXTS = {
  ar: {
    show: "إظهار",
    hide: "إخفاء",
    password: "كلمة المرور",
    capitals: "زر الحروف الكبيرة (Caps Lock) شغّال.",
    arabic: "لوحة المفاتيح عربي. لو كلمة المرور بحروف إنجليزية غيّر اللغة.",
  },
  en: {
    show: "Show",
    hide: "Hide",
    password: "password",
    capitals: "Caps Lock is on.",
    arabic: "Your keyboard is set to Arabic. Switch it if the password has Latin letters.",
  },
  de: {
    show: "Anzeigen",
    hide: "Verbergen",
    password: "Passwort",
    capitals: "Die Feststelltaste ist an.",
    arabic: "Deine Tastatur steht auf Arabisch. Stell sie um, falls das Passwort lateinische Buchstaben hat.",
  },
};

/** A password that can be looked at while it is typed; a wrong keyboard is pointed out before it costs a try. */
export function PasswordField({ hint, ...field }: Omit<ComponentProps<typeof Field>, "type" | "end">) {
  const texts = useTexts(TEXTS);
  const [isShown, setShown] = useState(false);
  const [warning, setWarning] = useState<"capitals" | "arabic">();
  const Icon = isShown ? EyeOff : Eye;
  const look = ({ value }: HTMLInputElement, hasCapitals: boolean) =>
    setWarning(hasCapitals ? "capitals" : /[\u0621-\u064A]/.test(value) ? "arabic" : undefined);
  return (
    <Field
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      {...field}
      type={isShown ? "text" : "password"}
      hint={warning ? texts[warning] : hint}
      onKeyUp={(event) => look(event.currentTarget, event.getModifierState("CapsLock"))}
      onBlur={() => setWarning((known) => (known === "capitals" ? undefined : known))}
      end={
        <button
          type="button"
          aria-controls={field.id}
          aria-pressed={isShown}
          onClick={() => setShown(!isShown)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 border-0 bg-transparent px-3 text-[14px] font-semibold text-navy"
        >
          <Icon aria-hidden className="size-4.5" />
          <span>
            {isShown ? texts.hide : texts.show}
            <span className="sr-only"> {texts.password}</span>
          </span>
        </button>
      }
    />
  );
}
