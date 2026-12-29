import { Bell, Crown, Lock, LogOut, Menu as MenuIcon, Star, X } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useEffect, useRef, useSyncExternalStore } from "react";
import { useLanguage } from "../lib/language";
import type { MenuEntry, MenuGroup, Place } from "./menu";
import { MENU_TEXTS } from "./menu-texts";
import { DAY_ICON, PLACE_ICONS } from "./place-icons";
import type { StudentApp } from "./student-app";

/* wide screens: a column beside the page; up to 900 px: a slim bar on top, five places at the bottom, the rest in a sheet */
const ENTRY =
  "mb-0.5 flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] border-0 px-3 py-2.5 text-start text-[15px] leading-[normal] font-medium hover:bg-white/8 hover:text-white max-[900px]:m-0 max-[900px]:min-h-12 max-[900px]:min-w-0 max-[900px]:px-2.5 max-[900px]:py-2 max-[900px]:text-[14.5px] max-[900px]:leading-tight max-[900px]:wrap-break-word max-[900px]:whitespace-normal max-[900px]:hyphens-auto";
const LOOK = {
  chosen: "on bg-white/8 text-white",
  open: "bg-transparent text-[#aeb8d0]",
  locked: "lk bg-transparent text-[#8893ae]",
};
const BADGE = "b rounded-full bg-danger px-[7px] text-[12px]/[1.6] text-white empty:hidden";
const LINK =
  "arcl mt-1 flex flex-none items-center gap-2.5 rounded-[10px] border border-solid border-transparent px-3 py-2.5 text-[15px] leading-[normal] font-semibold whitespace-nowrap text-[#ffd34d] no-underline hover:bg-[rgb(242_183_5/.12)] max-[900px]:col-span-full max-[900px]:mt-1 max-[900px]:min-h-12";
const GRID = "max-[900px]:grid max-[900px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[900px]:gap-1.5";
const LANGUAGES = [
  ["ar", "ع"],
  ["en", "EN"],
  ["de", "DE"],
] as const;

export const useSignal = <T,>({
  get,
  subscribe,
}: {
  get: () => T;
  subscribe: (listener: () => void) => () => void;
}): T => useSyncExternalStore(subscribe, get, get);
const useBell = ({ bell }: StudentApp) => {
  useSyncExternalStore(bell.subscribe, bell.version, bell.version);
  return { open: bell.open(), unread: bell.unread() || null };
};

function Entry({ app, entry, chosen }: { app: StudentApp; entry: MenuEntry; chosen: string }) {
  const { place, isLocked, opensAt } = entry;
  const { unread } = useBell(app);
  const Icon = place === "home" && app.menu.isDaily ? DAY_ICON : PLACE_ICONS[place];
  const isChosen = place === chosen;
  const look = isChosen ? LOOK.chosen : isLocked ? LOOK.locked : LOOK.open;
  return (
    <button
      type="button"
      data-v={place}
      aria-current={isChosen ? "page" : undefined}
      onClick={() => app.navigation.open({ v: place })}
      className={`${ENTRY} ${look} ${isChosen && isLocked ? "lk" : ""}`}
    >
      <Icon aria-hidden className="ic size-5 flex-none" />
      <span className={isLocked ? "lkn min-w-0" : "min-w-0"}>
        {app.nameOf(place)}
        {isLocked && opensAt && (
          <>
            {" "}
            <bdi className="lvT rounded-md border border-solid border-[#4a5675] px-[5px] text-[12px]/[1.6] font-semibold whitespace-nowrap text-[#b9c3db]">
              {opensAt}
            </bdi>
          </>
        )}
      </span>
      {place === "msgs" && (
        <span id="unread" className={`${BADGE} ms-auto`}>
          {unread}
        </span>
      )}
      {isLocked && <Lock aria-hidden className="lki ms-auto size-3.5 flex-none opacity-80" />}
    </button>
  );
}

function Group({ app, group, chosen }: { app: StudentApp; group: MenuGroup; chosen: string }) {
  const texts = MENU_TEXTS[app.language];
  const box = useRef<HTMLDetailsElement>(null);
  const isInside = group.entries.some(({ place }) => place === chosen);
  // the group of the open page is unfolded; what the student unfolded stays
  useEffect(() => {
    if (isInside && box.current) box.current.open = true;
  }, [isInside]);
  const entries = group.entries.map((entry) => <Entry key={entry.place} app={app} entry={entry} chosen={chosen} />);
  if (!group.title) return entries;
  if (!group.isFolded)
    return (
      <>
        <div className="ng mx-3 mt-3 mb-1 text-[11px] leading-[normal] font-bold tracking-[.08em] text-[#8a96b0] uppercase first:mt-0 max-[900px]:col-span-full max-[900px]:mx-1 max-[900px]:mt-2.5 max-[900px]:mb-0.5">
          {texts.groups[group.title]}
        </div>
        {entries}
      </>
    );
  return (
    <details
      ref={box}
      className="ngd group mt-1.5 border-0 border-t border-solid border-white/12 pt-1.5 max-[900px]:col-span-full"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-[10px] px-3 py-1 text-[14.5px] leading-[normal] font-semibold text-[#c9d3ee] hover:bg-white/6 max-[900px]:min-h-12 [&::-webkit-details-marker]:hidden after:ms-2 after:size-2 after:rotate-45 after:border-0 after:border-r-2 after:border-b-2 after:border-solid after:border-current after:content-[''] group-open:after:-rotate-135">
        {texts.groups[group.title]}
      </summary>
      <div className={`ngi flex flex-col ${GRID}`}>{entries}</div>
    </details>
  );
}

function PlanMark({ app }: { app: StudentApp }) {
  if (!app.isActive) return null;
  const Mark = app.chip.isBest ? Crown : Star;
  return <Mark aria-hidden className="inline-block size-[1.15em] align-[-0.2em]" />;
}

/** The plan of the student, on top of the menu. */
function PlanChip({ app }: { app: StudentApp }) {
  const { text, isPackage } = app.chip;
  // on a narrow phone the first word is enough
  const [, start = text, rest = ""] = (isPackage && /^(\S+\s+\S+)(\s.*)$/.exec(text)) || [];
  const target = app.menu.isForKids ? "home" : app.isActive ? "stats" : "shop";
  return (
    <button
      type="button"
      id="plChip"
      data-bv={target}
      title={text}
      dir="auto"
      onClick={() => app.navigation.open({ v: target })}
      className={`mb-0.5 block min-h-8 w-full max-w-[46vw] cursor-pointer truncate rounded-[10px] border-0 bg-gold/14 px-3 py-[5px] text-start text-[13px] leading-[normal] font-bold text-[#ffd67a] max-[900px]:mb-0 max-[900px]:w-auto max-[900px]:min-w-0 max-[900px]:flex-[0_1_auto] max-[480px]:px-[9px] max-[480px]:text-[12px] max-[470px]:hidden`}
    >
      <PlanMark app={app} /> {start}
      {rest && <span className="plr max-[480px]:hidden">{rest}</span>}
    </button>
  );
}

function BellButton({ app }: { app: StudentApp }) {
  const { open } = useBell(app);
  const texts = MENU_TEXTS[app.language];
  const label = open ? `${texts.bell} (${open})` : texts.bell;
  return (
    <button
      type="button"
      id="bell"
      title={label}
      aria-label={label}
      onClick={() => app.navigation.open({ v: "alerts" })}
      className="relative mx-2 mb-3 flex min-h-11 flex-none cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-solid border-white/18 bg-transparent p-0 text-[14px] leading-[normal] font-semibold text-white hover:bg-white/8 max-[900px]:m-0 max-[900px]:w-11"
    >
      <Bell aria-hidden className="size-[19px]" />
      <span className="max-[900px]:hidden">{texts.bell}</span>
      {open > 0 && (
        <span
          aria-hidden
          data-n={open > 9 ? "9+" : open}
          className="b absolute -inset-e-[5px] -top-[5px] min-w-[18px] rounded-full bg-danger px-1 text-center font-latin text-[12px]/[18px] font-bold text-white before:content-[attr(data-n)]"
        />
      )}
    </button>
  );
}

function LanguageSwitch({ app }: { app: StudentApp }) {
  const { language } = useLanguage();
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would bring its own frame into the menu
    <div
      role="group"
      aria-label="Language"
      className="lsw mx-2 mb-3.5 flex gap-1 max-[900px]:m-0 max-[900px]:ms-auto max-[900px]:flex-none max-[480px]:gap-[3px]"
    >
      {LANGUAGES.map(([name, label]) => (
        <button
          key={name}
          type="button"
          data-l={name}
          lang={name}
          aria-pressed={name === language}
          onClick={() => name !== language && app.changeLanguage(name)}
          className={`m-0 flex flex-1 cursor-pointer items-center justify-center rounded-[10px] border border-solid border-transparent px-2 py-1.5 text-[13px] leading-[normal] font-semibold max-[900px]:min-h-11 max-[900px]:min-w-11 max-[900px]:flex-none max-[900px]:py-0 max-[900px]:text-[14px] max-[480px]:px-[5px] max-[480px]:text-[13px] ${name === language ? "on bg-white/14 text-white" : "bg-transparent text-[#aeb8d0] hover:bg-white/8 hover:text-white"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function BottomBar({ app, chosen }: { app: StudentApp; chosen: string }) {
  const { menu, language, signals } = app;
  const texts = MENU_TEXTS[language];
  const { unread } = useBell(app);
  const isOpen = useSignal(signals.isMenuOpen);
  const badge = (
    <span id="unreadB" className={`${BADGE} absolute inset-s-[calc(50%+6px)] top-1 m-0`}>
      {unread}
    </span>
  );
  const look = (isChosen: boolean) =>
    `relative m-0 flex min-h-14 cursor-pointer flex-col items-center justify-center gap-[3px] rounded-xl border-0 bg-transparent px-0.5 py-1 text-center text-[12px]/[1.2] font-semibold ${isChosen ? "on text-white *:[svg]:text-gold" : "text-[#aeb8d0]"}`;
  const name = (place: Place) => (place === "hw" ? texts.homeworkShort : app.nameOf(place));
  const label = "line-clamp-2 max-w-full";
  return (
    <nav
      id="bnav"
      aria-label={texts.main}
      className="bnav fixed inset-x-0 bottom-0 z-[1002] hidden grid-cols-[repeat(5,minmax(0,1fr))] border-0 border-t border-solid border-white/10 bg-deep px-1 pt-1 pb-[calc(4px+env(safe-area-inset-bottom))] max-[900px]:grid print:hidden"
    >
      {menu.bar.map((place) => {
        const Icon = place === "home" && menu.isDaily ? DAY_ICON : PLACE_ICONS[place];
        return (
          <button
            key={place}
            type="button"
            data-bv={place}
            aria-current={place === chosen ? "page" : undefined}
            onClick={() => app.navigation.open({ v: place })}
            className={look(place === chosen)}
          >
            <Icon aria-hidden className="size-[22px]" />
            <span className={label}>{name(place)}</span>
            {place === "msgs" && badge}
          </button>
        );
      })}
      <button
        type="button"
        data-menu=""
        aria-controls="navSheet"
        aria-expanded={isOpen}
        onClick={() => signals.isMenuOpen.set(!isOpen)}
        className={look(!menu.bar.includes(chosen as Place))}
      >
        <MenuIcon aria-hidden className="size-[22px]" />
        <span className={label}>{texts.menu}</span>
        {!menu.bar.includes("msgs") && badge}
      </button>
    </nav>
  );
}

export function SideMenu({
  app,
  chosen,
  hasBack,
  isBlocked,
  children,
}: {
  app: StudentApp;
  /** The open view. */
  chosen: string;
  /** The back button stands in the bar on top of a phone. */
  hasBack: boolean;
  /** Nothing opens before the name and the phone are there. */
  isBlocked: boolean;
  /** The button of the assistant. */
  children?: ReactNode;
}) {
  const { menu, language, account, signals } = app;
  const texts = MENU_TEXTS[language];
  const isOpen = useSignal(signals.isMenuOpen);
  const nav = useRef<HTMLElement>(null);
  const close = () => signals.isMenuOpen.set(false);
  useEffect(() => {
    if (isOpen) nav.current?.querySelector<HTMLElement>(".mx")?.focus();
  }, [isOpen]);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !isOpen) return;
    close();
    nav.current?.querySelector<HTMLElement>("[data-menu]")?.focus();
  };
  return (
    <aside
      ref={nav}
      id="nav"
      onKeyDown={onKeyDown}
      className={`nav sticky top-0 flex h-screen flex-col overflow-auto bg-deep px-3 py-[18px] text-white print:hidden max-[900px]:z-50 max-[900px]:h-auto max-[900px]:min-h-14 max-[900px]:min-w-0 max-[900px]:flex-row max-[900px]:flex-nowrap max-[900px]:items-center max-[900px]:gap-2 max-[900px]:self-start max-[900px]:overflow-visible max-[900px]:px-2.5 max-[900px]:py-1.5 max-[480px]:gap-1.5 max-[480px]:px-2 ${hasBack ? "min-[901px]:pb-[84px] max-[900px]:pe-[116px] max-[380px]:pe-[62px]" : ""} ${isOpen ? "mopen" : ""}`}
    >
      <a
        href="/"
        aria-label="dabei Deutsch"
        className={`max-[900px]:min-h-11 max-[900px]:flex-none max-[900px]:items-center max-[360px]:hidden ${hasBack ? "max-[900px]:hidden" : "max-[900px]:flex"}`}
      >
        <img
          src="/assets/logo-dark.svg"
          alt="dabei Deutsch"
          width="147"
          height="38"
          className="mx-2 mb-5 h-[38px] w-auto max-[900px]:m-0 max-[900px]:h-7 max-[900px]:flex-none max-[480px]:h-[22px]"
        />
      </a>
      <PlanChip app={app} />
      {!app.isPreview && <BellButton app={app} />}
      <LanguageSwitch app={app} />
      {!isBlocked && (
        // biome-ignore lint/a11y/useSemanticElements: the menu of the page; the bar at the bottom is its main navigation
        <div
          id="navSheet"
          role="group"
          aria-label={texts.menu}
          className={`navtabs flex flex-col ${GRID} max-[900px]:fixed max-[900px]:inset-x-0 max-[900px]:bottom-0 max-[900px]:z-[1001] max-[900px]:max-h-[min(80vh,680px)] max-[900px]:content-start max-[900px]:overflow-auto max-[900px]:scroll-pt-2 max-[900px]:scroll-pb-[calc(86px+env(safe-area-inset-bottom))] max-[900px]:rounded-t-[18px] max-[900px]:gap-1.5 max-[900px]:bg-deep max-[900px]:px-3 max-[900px]:pt-1.5 max-[900px]:pb-[calc(86px+env(safe-area-inset-bottom))] max-[900px]:shadow-[0_-12px_40px_rgb(0_0_0/.35)] max-[900px]:transition-[translate,visibility] max-[900px]:duration-220 ${isOpen ? "" : "max-[900px]:invisible max-[900px]:translate-y-[105%]"}`}
        >
          <div className="mhead sticky -top-1.5 z-1 col-span-full hidden items-center justify-between bg-deep pt-2 pb-1 max-[900px]:flex">
            <b className="font-latin text-[17px] font-extrabold text-white">
              {texts.menu}
              <small className="ms-2.5 font-bold text-[#f6c453]">
                <PlanMark app={app} /> {app.chip.text}
              </small>
            </b>
            <button
              type="button"
              data-mclose=""
              aria-label={texts.close}
              onClick={close}
              className="mx m-0 flex size-11 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-white/4 p-0 text-[#aeb8d0]"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
          {menu.groups.map((group) => (
            <Group key={group.title ?? "first"} app={app} group={group} chosen={chosen} />
          ))}
          {account.arcade_open && (
            <a id="arcLink" href="/arcade/" className={LINK}>
              <span aria-hidden>🎮</span> {texts.arcade}
            </a>
          )}
          {app.isParent && (
            <a href="/parent/" className={LINK}>
              <span aria-hidden>👪</span> {texts.parents}
            </a>
          )}
          <button
            type="button"
            data-logout=""
            onClick={() => app.host.signOut(false)}
            className={`mout ${ENTRY} hidden bg-transparent text-[#fca5a5] max-[900px]:col-span-full max-[900px]:mt-2 max-[900px]:flex`}
          >
            <LogOut aria-hidden className="size-5 flex-none" /> {texts.signOut}
          </button>
        </div>
      )}
      {children}
      <div className="foot mt-auto border-0 border-t border-solid border-white/8 pt-3.5 text-[13px] text-[#8c97b2] max-[900px]:hidden">
        <span className="un">{account.user.name}</span>
        <br />
        <button
          type="button"
          id="logout"
          onClick={() => app.host.signOut(false)}
          className="cursor-pointer border-0 bg-transparent p-0 text-[13px] text-[#aeb8d0] underline"
        >
          {texts.signOut}
        </button>
      </div>
      {isOpen && (
        <button
          type="button"
          tabIndex={-1}
          data-mclose=""
          aria-label={texts.close}
          onClick={close}
          className="nscrim fixed inset-0 z-[1000] hidden cursor-default border-0 bg-[rgb(11_18_34/.55)] max-[900px]:block"
        />
      )}
      {!isBlocked && <BottomBar app={app} chosen={chosen} />}
    </aside>
  );
}
