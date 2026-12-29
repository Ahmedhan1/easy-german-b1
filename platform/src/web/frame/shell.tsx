import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Assistant } from "../features/coach/assistant";
import { wasWelcomed } from "../features/welcome/welcome";
import { WelcomeTour } from "../features/welcome/welcome-tour";
import { useLanguage, useTexts } from "../lib/language";
import { readText, writeText } from "../lib/storage";
import { reportError } from "../lib/telemetry";
import { PreviewBar, ViewAsBar, WithoutServerBar } from "./bars";
import { ACCOUNT_TEXTS } from "./frame-texts";
import { markTexts } from "./german-marks";
import { LockWindow, WaitingLine } from "./lock-window";
import { ViewLeft } from "./open-view";
import { Page, useIsStep } from "./page";
import { SideMenu, useSignal } from "./side-menu";
import type { StudentApp } from "./student-app";
import { TasterWindow } from "./taster-window";

/** Leads every tap on a link of the app: `data-go` names a view, `data-lgo` a lesson, which can still be closed. */
function useLinks(app: StudentApp) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const view = event.target.closest<HTMLElement>("[data-go]")?.dataset.go;
      if (view) app.navigation.open({ v: view });
      const link = event.target.closest<HTMLElement>("[data-lgo]");
      if (!link?.dataset.lgo) return;
      event.preventDefault();
      const go = JSON.parse(link.dataset.lgo) as string[];
      const [v = "home", lv = null, id = null] = go;
      if (link.dataset.open !== undefined) app.navigation.follow({ v, lv, id });
      else void app.tap(go, link.closest("#view") !== null);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [app]);
}

/** The books are another site: their links carry the language along. */
function useBookLinks(language: string) {
  useEffect(() => {
    const onTouch = ({ target }: Event) => {
      const link = target instanceof Element ? target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link) return;
      const address = new URL(link.href, location.href);
      const isBook =
        (address.origin === location.origin && address.pathname === "/api/me/books") ||
        address.hostname === "books.dabeideutsch.com";
      if (!isBook || address.searchParams.get("lang") === language) return;
      address.searchParams.set("lang", language);
      link.href = address.href;
    };
    const events = ["pointerdown", "click", "auxclick", "keydown", "focusin"];
    for (const name of events) addEventListener(name, onTouch, true);
    return () => {
      for (const name of events) removeEventListener(name, onTouch, true);
    };
  }, [language]);
}

/** A fault is said once in plain words and reported; a page that was left is none. */
function useFaults(show: () => void) {
  useEffect(() => {
    const onFault = (fault: unknown) => reportError(fault) && show();
    const onError = ({ filename, error, message }: ErrorEvent) => {
      if (!filename || filename.startsWith(location.origin)) onFault(error ?? message);
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      if (event.reason instanceof ViewLeft) event.preventDefault();
      else onFault(event.reason);
    };
    addEventListener("error", onError);
    addEventListener("unhandledrejection", onRejection);
    return () => {
      removeEventListener("error", onError);
      removeEventListener("unhandledrejection", onRejection);
    };
  }, [show]);
}

const NOTE_MS = 7000;
const FAULT_MS = 6000;

/** A short message over the page. */
function Notes({ app }: { app: StudentApp }) {
  const { note, offline } = app.signals;
  const shown = useSignal(note);
  const isOffline = useSignal(offline);
  const texts = useTexts(ACCOUNT_TEXTS);
  const [hasFault, setFault] = useState(false);
  const showFault = useRef(() => setFault(true)).current;
  useFaults(showFault);
  useEffect(() => {
    if (!hasFault) return;
    const timer = setTimeout(() => setFault(false), FAULT_MS);
    return () => clearTimeout(timer);
  }, [hasFault]);
  useEffect(() => {
    if (!shown) return;
    const timer = setTimeout(() => note.set(null), shown.milliseconds ?? NOTE_MS);
    return () => clearTimeout(timer);
  }, [shown, note]);
  return createPortal(
    <>
      {shown && (
        <div
          id={shown.id}
          role="status"
          className="card fixed top-[66px] left-1/2 z-[1200] m-0 w-max max-w-[min(92vw,460px)] -translate-x-1/2 rounded-[14px] bg-white px-4 py-3 shadow-[0_10px_30px_rgb(11_18_34/.3)]"
        >
          {shown.text}
        </div>
      )}
      {isOffline && (
        <div
          id="svErr"
          role="status"
          className="fixed inset-x-3 bottom-[76px] z-60 m-auto max-w-[420px] rounded-[10px] border border-solid border-[#e8c66a] bg-[#fff4d6] px-3.5 py-2.5 text-[14px] leading-[1.6] text-[#5a3e00] shadow-[0_4px_14px_rgb(0_0_0/.12)]"
        >
          {texts.offline}
        </div>
      )}
      {hasFault && (
        <div
          role="alert"
          className="fixed bottom-[18px] left-1/2 z-[99999] max-w-[92vw] -translate-x-1/2 rounded-[10px] bg-[#b42318] px-4 py-2.5 text-center text-[14px] font-semibold text-white shadow-[0_8px_24px_rgb(0_0_0/.25)]"
        >
          {texts.fault}
        </div>
      )}
    </>,
    document.body,
  );
}

function BackButton({ app, from, isHidden }: { app: StudentApp; from: string; isHidden: boolean }) {
  const texts = useTexts(ACCOUNT_TEXTS);
  const { language } = useLanguage();
  const isMenuOpen = useSignal(app.signals.isMenuOpen);
  return (
    <button
      type="button"
      id="ddBack"
      hidden={isMenuOpen || isHidden}
      aria-label={from ? `${texts.back}: ${from}` : texts.back}
      onClick={app.navigation.back}
      className="fixed z-60 max-w-[216px] cursor-pointer items-center justify-center gap-2 rounded-full border border-solid border-white/35 bg-deep text-[15px] leading-normal font-semibold text-white hover:bg-navy focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold min-[901px]:inset-s-3 min-[901px]:bottom-3 min-[901px]:min-h-12 min-[901px]:w-[216px] min-[901px]:px-3.5 min-[901px]:py-2 min-[901px]:shadow-[0_0_0_14px_var(--color-deep)] max-[901px]:inset-e-2.5 max-[901px]:top-[7px] max-[901px]:z-51 max-[901px]:min-h-11 max-[901px]:min-w-11 max-[901px]:max-w-[44vw] max-[901px]:px-3 max-[901px]:py-1 max-[381px]:w-11 max-[381px]:p-1 print:hidden [&:not([hidden])]:inline-flex"
    >
      <span aria-hidden className="text-[19px] text-gold">
        {language === "ar" ? "→" : "←"}
      </span>
      <b className="max-[381px]:hidden">{texts.back}</b>
    </button>
  );
}

const WELCOME_AFTER = 300;
const TIP = "dd_dsk";
const DAY = 86_400_000;
const local = () => localStorage;

/** What is said once when the app opens: the welcome of a new account, a confirmed address, a browser that shows the wide page on a phone. */
function useFirstWords(app: StudentApp) {
  const { account, isChild, isPreview, notify, signals, language } = app;
  useEffect(() => {
    const texts = ACCOUNT_TEXTS[language];
    const query = new URLSearchParams(location.search);
    if (query.get("verified") === "1") {
      history.replaceState(history.state, "", location.pathname + location.hash);
      notify(texts.confirmed, { milliseconds: 5000 });
    }
    const isPhone = Math.min(screen.width, screen.height) < 600 && innerWidth > 900 && navigator.maxTouchPoints > 0;
    if (isPhone && !isChild && Date.now() - Number(readText(local, TIP)) > DAY) {
      writeText(local, TIP, String(Date.now()));
      notify(texts.desktopSite, { id: "dskTip", milliseconds: 20_000 });
    }
    const isNew = !isChild && account.family?.kind !== "parent" && !isPreview && !account.view && account.user.basics;
    if (!isNew || wasWelcomed(account.user.id)) return;
    if (navigator.webdriver && !query.has("welcome")) return;
    const timer = setTimeout(() => signals.isTourOpen.set(true), WELCOME_AFTER);
    return () => clearTimeout(timer);
  }, [account, isChild, isPreview, notify, signals, language]);
}

function Windows({ app }: { app: StudentApp }) {
  const { account, navigation, steps, signals } = app;
  const lock = useSignal(signals.lock);
  const isWaiting = useSignal(signals.isWaiting);
  const isTourOpen = useSignal(signals.isTourOpen);
  const isTasterDone = useSignal(signals.isTasterDone);
  const { user } = account;
  const [name = ""] = (user.first_name || user.name).split(" ");
  return (
    <>
      {isWaiting && <WaitingLine />}
      {lock && (
        <LockWindow
          lock={lock}
          onClose={() => signals.lock.set(null)}
          onDay={() => {
            signals.lock.set(null);
            steps.back();
          }}
        />
      )}
      {isTasterDone && <TasterWindow onClose={() => signals.isTasterDone.set(false)} />}
      {isTourOpen && (
        <WelcomeTour
          tour={{ account: user.id, name, open: (view) => navigation.open({ v: view }) }}
          onClose={() => signals.isTourOpen.set(false)}
        />
      )}
    </>
  );
}

/** The student app: the menu, the open page, and what lies above it. */
export function Shell({ app }: { app: StudentApp }) {
  const { navigation, account, language, isPreview, isOffline, isActive } = app;
  const page = useSyncExternalStore(navigation.subscribe, navigation.current);
  const isStep = useIsStep(app, page.place);
  const view = useRef<HTMLElement>(null);
  const [isChatOpen, setChatOpen] = useState(false);
  const { v, lv } = page.place;
  useLinks(app);
  useBookLinks(language);
  useFirstWords(app);
  const name = app.nameOf(v) || "dabei Deutsch";
  useLayoutEffect(() => {
    document.title = `${name} – dabei Deutsch`;
  }, [name]);
  useEffect(() => (view.current ? markTexts(view.current, language) : undefined), [language]);
  // a step of the day has its bar with the way back; on a phone so has a unit of the kids' course
  const hasBack = page.from !== null && !isStep && !(v === "kids" && lv);
  const chosen = v === "book" ? "mybooks" : v;
  const isBlocked = !account.user.basics;
  return (
    <>
      {account.view && <ViewAsBar app={app} onChat={() => setChatOpen(true)} />}
      {isOffline && <WithoutServerBar />}
      <div className="shell grid min-h-screen gap-0 grid-cols-[250px_minmax(0,1fr)] max-[901px]:grid-cols-[minmax(0,1fr)] max-[901px]:grid-rows-[auto_1fr]">
        <SideMenu app={app} chosen={isStep ? "home" : chosen} hasBack={hasBack} isBlocked={isBlocked}>
          {(isActive || account.view) && (
            <Assistant
              sections={app.sections}
              guide={app.guide}
              onOpen={(go) => void app.tap(go)}
              isOpen={isChatOpen}
              onToggle={setChatOpen}
              loadPast={account.view ? app.loadPastChat : undefined}
            />
          )}
        </SideMenu>
        <div className="min-w-0">
          <h1 id="pgH" aria-live="polite" className="sr-only">
            {name}
          </h1>
          {isPreview && <PreviewBar app={app} />}
          {page.from !== null && <BackButton app={app} from={page.from} isHidden={!hasBack} />}
          <main
            ref={view}
            id="view"
            className={`main w-full max-w-[1150px] min-w-0 p-6.5 pb-24 max-[901px]:p-3.5 max-[901px]:pb-[calc(96px+env(safe-area-inset-bottom))]`}
          >
            <Page app={app} />
          </main>
        </div>
      </div>
      <Notes app={app} />
      <Windows app={app} />
    </>
  );
}
