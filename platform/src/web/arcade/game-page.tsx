import { type ReactNode, StrictMode, useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { LanguageProvider, useTexts } from "../lib/language";
import { reportError } from "../lib/telemetry";
import { askOnce } from "./server";

/** Puts a game with a page of its own on that page. */
export function startGame(game: ReactNode) {
  addEventListener("error", ({ error, message }) => reportError(error ?? message));
  addEventListener("unhandledrejection", ({ reason }) => reportError(reason));
  const container = document.getElementById("root");
  if (!container) throw new Error("#root is missing");
  document.dispatchEvent(new Event("page-ready"));
  createRoot(container).render(
    <StrictMode>
      <LanguageProvider>{game}</LanguageProvider>
    </StrictMode>,
  );
}

const TEXTS = {
  ar: { closed: "اللعبة متاحة للمشتركين في الألعاب", retry: "إعادة المحاولة" },
  en: { closed: "Available with Arcade access", retry: "Retry" },
  de: { closed: "Mit Arcade-Zugang verfügbar", retry: "Erneut versuchen" },
};
/** Asks whether the account has the arcade before a game is shown. */
export function ArcadeAccess({ children }: { children: (isOpen: boolean) => ReactNode }) {
  const texts = useTexts(TEXTS);
  const [isOpen, setIsOpen] = useState<boolean | "unknown">();
  const check = useCallback(async () => {
    setIsOpen(undefined);
    const answer = await askOnce<{ arcade?: { open: boolean } }>("/api/me/arcade");
    setIsOpen(answer.ok ? Boolean(answer.arcade?.open) : "unknown");
  }, []);
  useEffect(() => {
    void check();
  }, [check]);
  if (typeof isOpen === "boolean") return children(isOpen);
  if (isOpen === undefined)
    return (
      <div className="loading" role="status">
        …
      </div>
    );
  return (
    <button type="button" onClick={check}>
      {texts.retry}
    </button>
  );
}
export function ArcadeOnly({ children }: { children: ReactNode }) {
  const texts = useTexts(TEXTS);
  return <ArcadeAccess>{(isOpen) => (isOpen ? children : texts.closed)}</ArcadeAccess>;
}
