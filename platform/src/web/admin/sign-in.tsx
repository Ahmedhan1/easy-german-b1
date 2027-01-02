import { useRef, useState } from "react";
import { AppCard, AppField, appButton } from "../app/ui";
import { PasswordField } from "../components/password-field";
import { Turnstile, type TurnstileHandle } from "../components/turnstile";
import { post } from "../lib/api";
import { onSubmit } from "../lib/form";
import { SiteConfigProvider } from "../lib/site-config";

/** For the administrator (a password alone) and for trainers (their address as well). */
export function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const [error, setError] = useState<string>();
  const [isBusy, setBusy] = useState(false);
  const check = useRef<TurnstileHandle | null>(null);
  async function signIn({ email = "", password }: Record<string, string>) {
    setBusy(true);
    setError(undefined);
    const body = { password, email: email.trim() || undefined, ts: check.current?.token() ?? "" };
    const answer = await post("/api/admin/login", body, "ar");
    setBusy(false);
    if (answer.ok) return onSignedIn();
    setError(answer.error || "الدخول منفعش. جرّب تاني.");
    check.current?.reset();
  }
  return (
    <SiteConfigProvider>
      <main id="login" className="mx-auto my-[12vh] max-w-105 px-3">
        <AppCard>
          <img src="/assets/logo.svg" alt="dabei Deutsch" width="209" height="46" />
          <h1 className="mt-2 mb-2 text-[19px] font-bold">لوحة التحكم</h1>
          <form id="lf" method="post" onSubmit={onSubmit(signIn)}>
            <AppField
              id="em"
              name="email"
              type="email"
              autoComplete="username"
              dir="ltr"
              label={
                <>
                  إيميل الترينر <small className="text-muted">(سيبه فاضي لو إنت الأدمن)</small>
                </>
              }
            />
            <PasswordField id="pw" name="password" autoComplete="current-password" label="الباسورد" />
            <Turnstile id="lts" handle={check} />
            <button type="submit" disabled={isBusy} className={`mt-3 w-full ${appButton("navy")}`}>
              دخول
            </button>
            <p id="lm" role="alert" className="mt-2.5 mb-0 font-semibold text-danger">
              {error}
            </p>
          </form>
        </AppCard>
      </main>
    </SiteConfigProvider>
  );
}
