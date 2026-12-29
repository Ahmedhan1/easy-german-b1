import { read, write } from "../lib/storage";
import { LEVELS } from "./contents";
import type { Place } from "./day-rules";
import { currentSpot, holdSpot, isHolding, isLoading, letGo, type Spot } from "./scroll-memory";

/**
 * The pages of the app. The address shows the view only (#read); the level and the lesson are in the entry of the browser's
 * history, together with the place where the page was left. So the back button of the app, the Back key of the phone and a
 * reload all lead to the same spot. A router that finds its pages by their address alone cannot do that without changing
 * the addresses students and links use.
 */
interface Entry extends Place {
  /** How many pages of the app are before this one. */
  n?: number;
  /** The page before: its key and its name. */
  pk?: string;
  from?: string;
  p?: Spot | null;
}

export interface OpenPage {
  /** Another number for every page that is opened, also for the same one again. */
  number: number;
  place: Place;
  /** The name of the page the back button leads to; null without one. */
  from: string | null;
  /** The page before stays on the screen until this one is loaded. */
  staysUntilLoaded?: boolean;
}

export interface NavigationOptions {
  /** There is a page with this name for this account. */
  exists: (view: string) => boolean;
  /** The student may open it by its address. */
  isOpen: (view: string) => boolean;
  /** It stands in the menu, perhaps locked. */
  isInMenu: (view: string) => boolean;
  /** What comes before every other page; null when nothing does. */
  detour: () => Place | null;
  /** The page is left: sound, microphone and requests end. */
  onLeave: () => void;
  /** A tap on a lesson whose level is open: it leads there when no lock holds it. */
  tap: (go: string[]) => void;
}

export interface Navigation {
  current: () => OpenPage;
  open: (place: Place) => void;
  /** A tap on a link: when it leads to the page the student came from, the browser goes back to it. */
  follow: (place: Place) => void;
  back: () => void;
  /** Shows the list of another level in the place of the open one. */
  changeLevel: (view: string, level: string | null) => void;
  /** Opens the page of the address; `isStart`: the app has just been loaded. */
  openAddress: (isStart?: boolean) => void;
  subscribe: (listener: () => void) => () => void;
}

const LAST = "dd_last";
const LAST_AGE = 12 * 3_600_000;
const local = () => localStorage;
/** Views whose links carry a chapter, a unit or a day instead of a level. */
const WITHOUT_LEVEL = new Set(["kids", "hire", "interview", "beruf", "book", "fix", "plan", "hw"]);
const PART = /^[\w:.-]+$/;

const keyOf = ({ v, lv, id }: Place) => [v, lv ?? "", id ?? ""].join("|");
const entry = () => (history.state ?? null) as Entry | null;
const decoded = (part: string) => {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
};
export const partsOf = (address: string): string[] => address.replace(/^#/, "").split("/").map(decoded);

function pageName(): string {
  const heading = document.querySelector("#view .topline h2, #view h1, #view h2");
  return heading?.textContent?.trim().replace(/\s+/g, " ").slice(0, 60) ?? "";
}

export function createNavigation(options: NavigationOptions): Navigation {
  const { exists, isOpen, isInMenu, detour, onLeave, tap } = options;
  const listeners = new Set<() => void>();
  let page: OpenPage = { number: 0, place: { v: "home" }, from: null };

  const show = (place: Place) => {
    const now = entry();
    page = { number: page.number + 1, place, from: now?.n && now.pk ? (now.from ?? "") : null };
    for (const listener of listeners) listener();
    scrollTo({ top: 0, behavior: "instant" });
  };
  const remember = () => {
    const now = entry();
    if (isHolding() || !now?.v || isLoading()) return;
    const p = currentSpot();
    history.replaceState({ ...now, p }, "");
    write(local, LAST, { v: now.v, lv: now.lv, id: now.id, p, at: Date.now() });
  };
  const enter = (place: Place, push: boolean) => {
    const address = `#${place.v}`;
    const now = entry();
    const isSame = now?.v !== undefined && keyOf(now) === keyOf(place);
    if (!push) {
      letGo();
      return history.replaceState({ ...(isSame && now), ...place }, "", address);
    }
    remember();
    letGo();
    if (isSame) return history.replaceState({ ...now, ...place, p: null }, "", address);
    const before = now?.v ? { n: (now.n ?? 0) + 1, pk: keyOf(now), from: pageName() } : { n: now?.n ?? 0 };
    history.pushState({ ...place, ...before }, "", address);
  };
  const open = (wanted: Place, push = true) => {
    const first = detour();
    onLeave();
    if (first && wanted.v !== first.v) return show(first);
    const place = exists(wanted.v) ? wanted : { v: "home" };
    enter(place, push);
    show(place);
  };
  /** A page that is opened again where it was left. */
  const reopen = ({ v, lv = null, id = null, p }: Entry) => {
    open(lv != null || id != null ? { v, lv, id } : { v }, false);
    if (p) holdSpot(p, remember);
  };

  const openAddress = (isStart = false) => {
    let last = isStart ? entry() : null;
    if (location.hash === "#back") {
      // back from another page: a book, a game, the shop
      const kept = read<Entry & { at: number }>(local, LAST);
      last = kept && Date.now() - kept.at < LAST_AGE && kept.v !== "profile" ? kept : null;
      const { v, lv, id, p } = last ?? { v: "home" };
      history.replaceState(last && { v, lv, id, p }, "", `#${v}`);
    }
    const hasPlace = last?.v && (last.p || last.id != null || last.lv != null);
    if (last && hasPlace && location.hash === `#${last.v}` && exists(last.v) && isOpen(last.v)) return reopen(last);

    const [view = "", level, id] = partsOf(location.hash);
    if (!exists(view) || !isOpen(view)) return open({ v: exists(view) && isInMenu(view) ? view : "home" }, false);
    if (!level || !PART.test(level) || (id && !PART.test(id))) return open({ v: view }, false);
    if (WITHOUT_LEVEL.has(view)) return open({ v: view, lv: level, id: id || null }, false);
    if (!LEVELS.includes(level)) return open({ v: view }, false);
    // the list first, then the lesson the way a tap opens it, so that the rules of the course hold for a link, too
    open({ v: view, lv: level }, false);
    if (id) tap([view, level, id]);
  };

  history.scrollRestoration = "manual";
  addEventListener("popstate", () => {
    const now = entry() ?? { v: location.hash.slice(1) };
    if (exists(now.v)) reopen(now);
  });
  addEventListener("hashchange", () => {
    if (/^#[a-z]+\/./.test(location.hash)) openAddress();
  });
  let timer: ReturnType<typeof setTimeout>;
  const rememberSoon = () => {
    clearTimeout(timer);
    timer = setTimeout(remember, 250);
  };
  addEventListener("scroll", rememberSoon, { passive: true });
  document.addEventListener("toggle", rememberSoon, true);
  addEventListener("pagehide", remember);

  return {
    current: () => page,
    open: (place) => open(place),
    follow: (place) => {
      const now = entry();
      if (now?.n && now.pk === keyOf(place) && keyOf(now) !== now.pk) history.back();
      else open(place);
    },
    back: () => history.back(),
    changeLevel: (view, level) => {
      const now = entry();
      if (now?.v === view) history.replaceState({ ...now, lv: level, id: null, p: null }, "");
      const place = { v: view, lv: level };
      page = { ...page, number: page.number + 1, place, staysUntilLoaded: true };
      for (const listener of listeners) listener();
    },
    openAddress,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
