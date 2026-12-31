import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import type { Language } from "../../shared/languages";
import { keepTarget, openAccount } from "../frame/account";
import { ServiceDown } from "../frame/bars";
import { createServer } from "../frame/server";
import { Shell } from "../frame/shell";
import { createStudentApp, type StudentApp } from "../frame/student-app";
import { startLanguage } from "../lib/first-language";
import { LanguageProvider } from "../lib/language";
import { reportError } from "../lib/telemetry";
import "./app.css";

/** The app of the student, or null when it cannot open. */
async function start(language: Language): Promise<StudentApp | null | undefined> {
  let isLeaving = false;
  const toSignIn = () => {
    isLeaving = true;
    keepTarget();
    location.replace("/account/");
  };
  const server = createServer(language, toSignIn);
  const opened = await openAccount(language, server);
  if (isLeaving) return undefined;
  if (opened.kind === "signedOut") {
    toSignIn();
    return undefined;
  }
  return opened.kind === "ready" ? createStudentApp(opened, language, server) : null;
}

const container = document.getElementById("root");
if (!container) throw new Error("#root is missing");
document.dispatchEvent(new Event("page-ready")); // the page started: hold-forms.ts forgets the reloads it took

const language = startLanguage();
// said at once: the document is written in Arabic, and the account of the student may take seconds to arrive
document.documentElement.lang = language;
document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

const app = await start(language).catch((error) => {
  reportError(error);
  return null;
});
// undefined: the browser is on its way to the sign-in
if (app !== undefined) {
  app?.navigation.openAddress(true);
  createRoot(container).render(
    <StrictMode>
      <LanguageProvider>{app ? <Shell app={app} /> : <ServiceDown />}</LanguageProvider>
    </StrictMode>,
  );
}
