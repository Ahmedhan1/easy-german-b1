import { type RefObject, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { loadScript } from "../lib/external-script";
import { type Language, useLanguage, useTexts } from "../lib/language";
import { useSiteConfig } from "../lib/site-config";
import { Button } from "./button";

interface TurnstileApi {
  render: (element: HTMLElement, options: { sitekey: string; language: Language }) => string;
  getResponse: (id: string) => string | undefined;
  reset: (id: string) => void;
  remove: (id: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TEXTS = {
  ar: { failed: "تعذّر تحميل التحقق الأمني.", retry: "حاول مرة أخرى" },
  en: { failed: "Security check could not load.", retry: "Try again" },
  de: { failed: "Sicherheitsprüfung nicht geladen.", retry: "Erneut versuchen" },
};

export interface TurnstileHandle {
  token: () => string;
  reset: () => void;
}

/** The anti-bot check. Its script is about 1.8 MB, so it is loaded only where this component is shown. */
export function Turnstile({ id, handle }: { id: string; handle: RefObject<TurnstileHandle | null> }) {
  const { language } = useLanguage();
  const { config } = useSiteConfig();
  const sitekey = config?.turnstile;
  const texts = useTexts(TEXTS);
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [failed, setFailed] = useState(false);

  useImperativeHandle(handle, () => ({
    token: () => (widget.current && window.turnstile?.getResponse(widget.current)) || "",
    reset: () => widget.current && window.turnstile?.reset(widget.current),
  }));

  const start = useCallback(async () => {
    if (!sitekey) return;
    setFailed(false);
    const ready =
      !!window.turnstile || (await loadScript("https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"));
    if (!ready || !window.turnstile) setFailed(true);
    else if (box.current && !widget.current)
      widget.current = window.turnstile.render(box.current, { sitekey, language });
  }, [sitekey, language]);

  useEffect(() => {
    void start();
    return () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [start]);

  return (
    <div id={id} className="mt-2.5">
      {/* the widget is 65 px high; its place is kept from the start, or it would push a button away while it is being pressed */}
      <div ref={box} className={(!config || sitekey) && !failed ? "min-h-[65px]" : ""} />
      {failed && (
        <div className="flex min-h-[65px] flex-wrap items-center gap-x-3 gap-y-1">
          <p role="status" className="m-0">
            {texts.failed}
          </p>
          <Button variant="soft" size="small" onClick={() => void start()}>
            {texts.retry}
          </Button>
        </div>
      )}
    </div>
  );
}
