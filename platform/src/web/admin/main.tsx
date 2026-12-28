import { StrictMode, useCallback, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { LanguageProvider } from "../lib/language";
import { reportError } from "../lib/telemetry";
import { adminApi } from "./admin-api";
import type { Staff } from "./menu";
import { useMessages } from "./messages";
import { SignIn } from "./sign-in";
import { Workplace } from "./workplace";
import "./admin.css";

/** Undefined until the server has said who is there; null: nobody is signed in. */
type Session = Staff | null | undefined;

function AdminArea() {
  const [staff, setStaff] = useState<Session>();
  const [messages, element] = useMessages();
  const api = useMemo(
    () =>
      adminApi({
        onProblem(text, isFault) {
          messages.notify(text, false);
          if (isFault) reportError(text);
        },
        onSignedOut: () => setStaff(null),
      }),
    [messages],
  );
  const start = useCallback(async () => {
    const answer = await api.load<Partial<Staff>>("whoami").catch(() => undefined);
    if (answer) setStaff({ role: answer.role || "admin", perms: answer.perms ?? [] });
  }, [api]);
  useEffect(() => {
    void start();
  }, [start]);
  useEffect(() => {
    const onError = (error: unknown) => {
      if (reportError(error)) messages.notify("✗ حصلت مشكلة صغيرة. جرّب تاني، ولو اتكررت حدّث الصفحة.", false);
    };
    const onScriptError = (event: ErrorEvent) => onError(event.error ?? event.message);
    const onRejection = (event: PromiseRejectionEvent) => onError(event.reason);
    addEventListener("error", onScriptError);
    addEventListener("unhandledrejection", onRejection);
    return () => {
      removeEventListener("error", onScriptError);
      removeEventListener("unhandledrejection", onRejection);
    };
  }, [messages]);
  return (
    <>
      {staff === null && <SignIn onSignedIn={() => void start()} />}
      {staff && <Workplace staff={staff} api={api} messages={messages} />}
      {element}
    </>
  );
}

const container = document.getElementById("root");
if (!container) throw new Error("#root is missing");
document.dispatchEvent(new Event("page-ready")); // the page started: hold-forms.ts forgets the reloads it took
createRoot(container).render(
  <StrictMode>
    <LanguageProvider only="ar">
      <AdminArea />
    </LanguageProvider>
  </StrictMode>,
);
