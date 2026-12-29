import { type ReactNode, useState } from "react";
import { AppButton, type AppButtonVariant } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage } from "../../lib/language";

/** Starts the free trial; the app then starts again with the lessons that are open now. */
export function StartTrial({ variant, children }: { variant: AppButtonVariant; children: ReactNode }) {
  const { language } = useLanguage();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  async function start() {
    setBusy(true);
    const result = await post("/api/me/trial", {}, language);
    if (result.ok) return location.reload();
    setBusy(false);
    setProblem(result.error || "✗");
  }
  return (
    <>
      <AppButton variant={variant} data-trialstart="" disabled={busy} onClick={() => void start()}>
        {children}
      </AppButton>
      {problem && (
        <p role="alert" className="m-0 basis-full font-semibold text-danger">
          {problem}
        </p>
      )}
    </>
  );
}
