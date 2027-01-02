import type { Language } from "../../shared/languages";
import type { Catalog } from "../../shop/types";
import type { AppHost, PlaceQuestion } from "../app/host";
import type { Guide } from "../features/coach/answers";
import type { LoadPast } from "../features/coach/past-chat";
import { ownPackageName } from "../features/overview/overview";
import type { Today } from "../features/overview/today";
import { PATH_TEXTS } from "../features/path/texts";
import { get, post } from "../lib/api";
import { salesPhone } from "../lib/config";
import { STORAGE_KEY } from "../lib/first-language";
import { arabicCount } from "../lib/plural";
import { forgetRecordings, leaveRecorder } from "../lib/recorder";
import { isRecorded, speak, stopSpeaking } from "../lib/speech";
import { read, readText, write, writeText } from "../lib/storage";
import { type Account, forgetAccount, type Start } from "./account";
import { createBell } from "./bell";
import { createContents, rightsOf } from "./contents";
import { hasCourse } from "./course-state";
import { createCourseStore } from "./course-store";
import { createDayStore } from "./day-store";
import { ACCOUNT_TEXTS } from "./frame-texts";
import { countDue, createPathStore, todayOf } from "./learning-path";
import { createLessonBooks } from "./lesson-books";
import { createLessonKeeper, isLessonDone } from "./lesson-keeper";
import type { Go, LessonLock } from "./locks";
import { createLocks } from "./locks";
import { isOpenIn, isOutsidePlan, type MenuAccount, menuOf } from "./menu";
import { MENU_TEXTS } from "./menu-texts";
import { createNavigation, partsOf } from "./navigation";
import { leaveView, rememberView, whileOpen } from "./open-view";
import { hasWork, needOf, showWork } from "./page-needs";
import { createPlanKeeper } from "./plan-store";
import { openProgress } from "./progress";
import type { Server } from "./server";
import { createSignal } from "./signal";
import { STEP_TEXTS } from "./step-texts";
import { createSteps } from "./steps";
import { STUDY_TEXTS } from "./study-texts";
import { createWords } from "./words";

/** The learning sections: closed without a subscription, a trial or a preview. */
const CLOSED = [
  ...["learn", "gram", "read", "hear", "words", "write", "speak", "watch", "fun", "prep"],
  ...["beruf", "interview", "hire"],
];
/** Pages that are in no menu; those of the lessons need open lessons. */
const HIDDEN = ["alerts", "fix"];
const HIDDEN_LESSONS = ["dict", "book", "vocab", "mag", "maga", "plan", "stats"];
/** On these pages nobody is sent back to the plan of the day. */
const HAND_IN = "#tdSteps, #hwBox, .hwg, #tdNeed";
const CATALOG_AGE = 600_000;
const SIGN_OUT_PATIENCE = 3000;

export interface Notification {
  text: string;
  id?: string;
  milliseconds?: number;
}

const session = () => sessionStorage;
const local = () => localStorage;

/** Everything behind the pages of the student app: who the student is, what is open, and where they are. */
export function createStudentApp(start: Extract<Start, { kind: "ready" }>, language: Language, server: Server) {
  const { answers, config, isOffline } = start;
  let { account } = start;
  const access = account.ent ?? {};
  const { user, placement, trainer } = account;
  const names = MENU_TEXTS[language];
  const family = account.family ?? null;
  const children = family?.children ?? [];
  const isChild = family?.kind === "child";
  const isParent = family?.kind === "parent" || children.length > 0;
  const isPreview = user.role === "preview";
  const enrollment = user.status === "active" && account.enrollment && !access.expired ? account.enrollment : null;
  const isActive = enrollment !== null;
  const canLearn = isActive || isPreview || Boolean(access.trial);
  const isTrial = Boolean(access.trial && !access.paid && !access.all);
  const volumes = account.daily ?? [];
  const ownLevel = String(account.level || placement?.level || "");

  const menuAccount: MenuAccount = {
    access,
    isSubscribed: isActive,
    canLearn,
    isChild,
    hasPlan: volumes.length > 0,
    readsDaily: Boolean(account.reading),
  };
  const menu = menuOf(menuAccount);
  const { isDaily, isForKids } = menu;
  const isClosed = (view: string) => (canLearn ? isOutsidePlan(menuAccount, view) : CLOSED.includes(view));

  const nameOf = (view: string): string => {
    if (view === "home" && isDaily) return names.myDay;
    if (view === "msgs" && isDaily && trainer) return names.myTrainer;
    if (HIDDEN.includes(view)) return names.alerts;
    if (view === "vocab") return names.places.words;
    if (view === "maga") return names.places.mag;
    if (view === "book") return names.places.mybooks;
    if (view === "profile") return names.places.acct;
    return (names.places as Record<string, string>)[view] ?? "";
  };

  /* what the pages say to the frame */
  const note = createSignal<Notification | null>(null);
  const offline = createSignal(false);
  const lock = createSignal<LessonLock | null>(null);
  const isWaiting = createSignal(false);
  const isMenuOpen = createSignal(false);
  const isTourOpen = createSignal(false);
  const isTasterDone = createSignal(false);
  const notify = (text: string, more: Omit<Notification, "text"> = {}) => note.set({ text, ...more });

  /* the stores */
  server.keep(answers);
  addEventListener("dd:write", server.drop);
  const rights = rightsOf(access, ownLevel);
  const contents = createContents(access);
  const saved = openProgress({
    account: user.id,
    language,
    server,
    first: answers["/api/me/learn"],
    showOffline: offline.set,
  });
  const progress = {
    ...saved,
    mark: (kind: string, id: string, result?: number) => {
      saved.mark(kind, id, result);
      if (isTrial) setTimeout(() => void lookAtTaster(), 400);
    },
  };
  const courses = createCourseStore(server, contents, answers);
  const openLesson = (go: Go) => {
    const [view = "home", level = null, id = null] = go;
    navigation.open({ v: view ?? "home", lv: level, id });
  };
  const day = createDayStore({
    language,
    isOn: isDaily,
    server,
    progress,
    open: openLesson,
    onMoved: courses.planMoved,
  });
  const steps = createSteps({
    isOn: isDaily,
    isPreview,
    day,
    progress,
    need: () => (view() ? needOf(view() as Element) : "practice"),
    showWork: () => {
      const page = view();
      if (!page || !hasWork(page)) return false;
      showWork(page);
      return true;
    },
    remind: (need) => notify(STEP_TEXTS[language].missing[need].about),
    sayKept: () => notify(STEP_TEXTS[language].kept),
  });
  const coursePermits = (level: string) => hasCourse(level) && rights.opens(level);
  const runsCourse = (level: string) => !access.all && coursePermits(level);
  const loadCourse = async (level: string, fresh = false) =>
    coursePermits(level) ? courses.load(level, fresh).catch(() => null) : null;
  const words = createWords(progress);
  const books = createLessonBooks({ progress, server, day, isTrial, hasPlan: Boolean(isActive || isPreview) });
  const path = createPathStore({
    contents,
    progress,
    server,
    books,
    texts: STUDY_TEXTS[language],
    names: { mock: PATH_TEXTS[language].course.mock, exam: PATH_TEXTS[language].course.exam },
    dueWords: () => countDue(words.deck()),
    isDone: (level, kind, id) => isLessonDone(courses.known(level), { k: kind as "read", id }, progress),
    loadCourse,
    isTrial,
    hasSample: rights.teases,
  });
  const locks = createLocks({
    progress,
    day,
    hasDayPlan: isDaily,
    course: courses,
    runsCourse,
    // the browser tests open lessons in any order, unless they are about the order itself
    isInOrder: !access.all && (!navigator.webdriver || readText(local, "dd_seq") === "1"),
    loadSequence: path.sequence,
  });
  for (const name of ["dd:done", "dd:quiz", "dd:write"]) addEventListener(name, () => setTimeout(locks.changed));

  /* the pages */
  const view = () => document.querySelector("#view");
  const canOpen = (name: string) =>
    isOpenIn(menu, name) || HIDDEN.includes(name) || (canLearn && !isForKids && HIDDEN_LESSONS.includes(name));
  const hasSection = (name: string) => {
    if (name === "plan") return volumes.length > 0;
    return isOpenIn(menu, name) || (name === "book" && canLearn && !isForKids);
  };
  const leavePage = () => {
    stopSpeaking();
    leaveView();
    lock.set(null);
    isMenuOpen.set(false);
    const recorder = leaveRecorder();
    if (recorder) notify(ACCOUNT_TEXTS[language].recordingStopped(recorder.keep));
  };
  const locksOf = (go: Go, isFromPage: boolean) =>
    locks.at(go).filter(({ by }) => by !== "plan" || (isFromPage && !document.querySelector(HAND_IN)));
  /** A tap on a lesson: a closed one says why it is closed, any other opens. */
  const tap = async (go: Go, isFromPage = false) => {
    const missing = locks.prepare(go);
    if (missing) {
      const isHere = rememberView();
      isWaiting.set(true);
      await missing.catch(() => null);
      isWaiting.set(false);
      if (!isHere()) return;
    }
    const [closed] = locksOf(go, isFromPage);
    if (closed) return lock.set(closed);
    const [v = "home", lv = null, id = null] = go;
    navigation.follow({ v: v ?? "home", lv, id });
  };
  const navigation = createNavigation({
    exists: (name) => PAGES.has(name),
    isOpen: canOpen,
    isInMenu: (name) => menu.groups.some(({ entries }) => entries.some(({ place }) => place === name)),
    detour: () => (user.basics ? null : { v: "profile", lv: "first" }),
    onLeave: leavePage,
    tap: (go) => void tap(go),
  });
  const openPlace = (address: string | string[]) => {
    if (typeof address !== "string") return openLesson(address);
    if (!address) return;
    if (address.startsWith("/")) {
      // a chapter of the interactive books
      location.href = `/api/me/books?to=${encodeURIComponent(address)}&lang=${language}`;
      return;
    }
    const [v = "home", lv, ...rest] = partsOf(address);
    navigation.open(lv ? { v, lv, id: rest.join("/") || null } : { v });
  };

  /* the questions to the trainer, the notices, the plan */
  let question: PlaceQuestion | null = null;
  const bell = createBell(server, { notices: account.notices ?? [], unread: account.unread ?? 0 });
  const plan = createPlanKeeper({
    language,
    volumes,
    started: account.enrollment?.start ?? null,
    level: ownLevel,
    progress,
    courseOf: loadCourse,
    askServer:
      isActive && !isForKids
        ? async (address) => {
            const answer = await server.load<{ ok?: boolean }>(address);
            return answer.ok ? (answer as never) : null;
          }
        : null,
  });

  /* the free lessons of A1 are done: the packages, once as a window right after the last one */
  const hasFinishedTaster = async () => {
    if (!isTrial) return false;
    const { skills, next } = await path.skills("A1");
    return !next && skills.some(({ items }) => items.length > 0);
  };
  const TASTER = `dd_taster_done_${user.id}`;
  const lookAtTaster = async () => {
    if (readText(local, TASTER) || !(await hasFinishedTaster().catch(() => false))) return;
    write(local, TASTER, { at: Date.now() });
    isTasterDone.set(true);
  };

  const nextUp = async () => {
    const level = rights.levelOf(null);
    const course = await path.course(level, true).catch(() => null);
    if (!course) {
      const { next, percent, advice } = await path.skills(level);
      return { level, percent, next: next && { step: next.st, title: next.t, go: next.go }, advice, waiting: null };
    }
    const { course: texts, lock: waits } = PATH_TEXTS[language];
    const { next, percent, waiting } = course;
    const { advice } = await path.skills(level);
    return {
      level,
      percent,
      advice,
      waiting: waiting && waits.waiting(waiting.w),
      next: next
        ? {
            step: `${texts.week(next.w)} · ${texts.kinds[next.k as keyof typeof texts.kinds] ?? texts.homework}`,
            title: next.t,
            go: next.go,
            isHomework: next.k === "hw",
          }
        : null,
    };
  };
  const today = async (): Promise<Today> => {
    if (await hasFinishedTaster().catch(() => false)) return { kind: "taster" };
    const { level, percent, next, waiting } = await nextUp();
    return {
      kind: "next",
      level,
      percent,
      next: next && {
        step: next.step,
        title: next.title,
        go: "isHomework" in next && next.isHomework ? ["learn", level] : next.go,
      },
      waiting,
      due: countDue(words.deck()),
      ...todayOf(progress),
    };
  };

  const lessons = createLessonKeeper({
    access,
    rights,
    language,
    contents,
    progress,
    words,
    course: courses,
    runsCourse,
    path,
    books,
    corrects: Boolean(config.ai),
    chooseLevel: (level, name) => {
      leaveView();
      navigation.changeLevel(name, level);
    },
    explainLock: (level, text) => {
      const [closed] = locks.at(["read", level, text]).filter(({ by }) => by === "course");
      if (closed) lock.set(closed);
    },
    nextStep: steps.nextStep,
  });

  const signOut = async (path: string, target: string, body = {}) => {
    server.signingOut();
    forgetAccount();
    void forgetRecordings().catch(() => undefined);
    // what is not saved yet goes to this account
    const patience = new Promise((resolve) => setTimeout(resolve, SIGN_OUT_PATIENCE));
    await Promise.race([progress.flush(), patience]).catch(() => undefined);
    await post(path, body, language);
    location.replace(target);
  };
  let catalog: Catalog | undefined;
  const loadCatalog = async () => {
    const key = `dd_cat_${user.id}${language}`;
    const kept = read<{ at: number; c: Catalog }>(session, key);
    if (kept && Date.now() - kept.at < CATALOG_AGE) return kept.c;
    if (catalog) return catalog;
    const answer = await get<Catalog | { ok: false }>("/api/shop/catalog");
    if (answer?.ok) {
      catalog = answer;
      write(session, key, { at: Date.now(), c: answer });
    }
    return answer;
  };

  const host: AppHost = {
    config: {
      ...(config.packages && { packages: config.packages }),
      ...(config.currency && { currency: config.currency }),
    },
    get user() {
      return account.user;
    },
    preview: isPreview,
    subscribed: isActive,
    canLearn,
    isChild,
    login: family?.login ?? "",
    access,
    enrollment,
    lastTrial: Number(account.trial) || null,
    trialLength: trialLength(config.trial?.hours ?? 24, language),
    placement,
    get standing() {
      return { points: account.points ?? 0, streak: account.streak ?? 0, rank: account.rank ?? 0 };
    },
    get examHomework() {
      return { open: account.exam?.open ?? 0, total: account.exam?.total ?? 0 };
    },
    hasBooks: Boolean(user.lic_key),
    hasMagazine: Boolean(account.reading),
    sendsMail: Boolean(config.mail),
    opens: (section) => !isOutsidePlan(menuAccount, section),
    sectionName: (section) => nameOf(section) || section,
    today: () => whileOpen(today()),
    level: ownLevel.slice(0, 2),
    fullLevel: String(account.level ?? ""),
    opensLevel: (level) => rights.shows(level),
    language,
    refresh: async () => {
      const fresh = await server.load<Partial<Account>>("/api/me");
      if (fresh.ok) account = fresh as Account;
    },
    speak: (lines, rate, onEnd) => void speak(lines, rate, { onEnd }),
    isRecorded: (german) => isRecorded(german),
    stopSpeaking,
    currentPackage: enrollment?.package ?? "",
    renewal: { last: account.enrollment, percent: config.renewal ?? 0 },
    family: children,
    isParent,
    salesNumber: salesPhone(config)?.number ?? "",
    salesMessage: salesMessage(account, language),
    catalog: loadCatalog,
    load: (path) => whileOpen(server.load(path)),
    loadFresh: (path) => {
      server.drop();
      return whileOpen(server.load(path));
    },
    notices: bell.notices,
    ask: (asked) => {
      question = asked;
      navigation.open({ v: "msgs" });
    },
    plan,
    lessons,
    bookInApp: books.inApp,
    say: lessons.say,
    hasSection,
    get certificates() {
      return account.certificates ?? [];
    },
    trainer: trainer ?? null,
    get nextSession() {
      return account.next_session?.starts_at ?? null;
    },
    get nextLesson() {
      return account.next_session ?? null;
    },
    get unread() {
      return bell.unread();
    },
    subscriptionStart: account.enrollment?.start ?? null,
    day: day.keeper,
    hasSessions: Boolean(account.enrollment?.sessions_total),
    hasDayPlan: isDaily,
    assistant: Boolean(config.ai),
    messagesSeen: bell.messagesSeen,
    takeQuestion: () => {
      const asked = question;
      question = null;
      return asked;
    },
    openPlace,
    setLanguage: (next) => changeLanguage(next),
    showTour: () => isTourOpen.set(true),
    signOut: (everywhere) => void signOut(everywhere ? "/api/auth/logout-all" : "/api/auth/logout", "/"),
    lockOf: (section) => {
      const level = access.secAt?.[section] ?? "";
      const reason = !canLearn ? "account" : level ? "level" : isActive ? "plan" : "trial";
      return {
        ...{ section, level, reason },
        name: nameOf(section) || section,
        about: names.about[section] ?? "",
        mayTry: !canLearn && !access.used,
      };
    },
  };

  return {
    language,
    get account() {
      return account;
    },
    config,
    isOffline,
    isPreview,
    isParent,
    isChild,
    isActive,
    canLearn,
    menu,
    nameOf,
    isClosed,
    chip: chipOf(account, config, language, isActive),
    host,
    lessons,
    navigation,
    locks,
    steps,
    bell,
    courses,
    progress,
    path,
    rights,
    runsCourse,
    contents,
    leavePreview: () => signOut("/api/auth/logout", "/admin/"),
    /** The sections the assistant can lead to. */
    sections: Object.fromEntries(
      menu.groups.flatMap(({ entries }) =>
        entries.flatMap(({ place, isLocked }) => (isLocked ? [] : [[place, nameOf(place)] as const])),
      ),
    ),
    loadPastChat: (before: number | null) =>
      server.load<Awaited<ReturnType<LoadPast>>>(`/api/me/coach${before ? `?before=${before}` : ""}`),
    guide: async (): Promise<Guide> => {
      const { advice, ...now } = await nextUp();
      return { ...now, advice: advice.map(({ t, it }) => ({ t, l: it.t, go: it.go })), due: countDue(words.deck()) };
    },
    tap,
    notify,
    /** The choice goes with the account, too; the page does not wait for that. */
    changeLanguage: (next: Language) => {
      const init = { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" } };
      fetch("/api/me/profile", { ...init, body: JSON.stringify({ lang: next }) }).catch(() => undefined);
      changeLanguage(next);
    },
    signals: { note, offline, lock, isWaiting, isMenuOpen, isTourOpen, isTasterDone },
  };
}
export type StudentApp = ReturnType<typeof createStudentApp>;

/** All pages of the app; pages.tsx draws them. */
const PAGES = new Set([
  ...CLOSED,
  ...HIDDEN,
  ...HIDDEN_LESSONS,
  ...["home", "mybooks", "shop", "placement", "msgs", "files", "certs", "germany", "acct", "profile", "hw", "exam"],
  ...["sess", "kids", "rank"],
]);

/** The texts of a session depend on the language in many places: the page starts again in the new one. */
function changeLanguage(next: Language) {
  writeText(local, STORAGE_KEY, next);
  const address = new URL(location.href);
  address.searchParams.delete("lang");
  history.replaceState(history.state, "", address);
  location.reload();
}

function trialLength(hours: number, language: Language): string {
  if (hours % 24) return `${hours} h`;
  const days = hours / 24;
  if (language === "ar") return arabicCount(days, "يوم واحد", "يومان", "أيام", "يومًا");
  if (language === "de") return `${days} ${days === 1 ? "Tag" : "Tage"}`;
  return `${days} ${days === 1 ? "day" : "days"}`;
}

/** The first message to sales, with what they need to find the account at once. */
function salesMessage({ user, placement, enrollment, ent }: Account, language: Language): string {
  const texts = ACCOUNT_TEXTS[language].sales;
  const level = [placement?.level, placement?.final?.start].filter(Boolean).join(" · ");
  const plan = [enrollment?.package || enrollment?.title, enrollment && ent?.expired ? "(expired)" : ""];
  const details = [
    [texts.email, user.email],
    [texts.account, `#${user.id}`],
    [texts.plan, plan.filter(Boolean).join(" ")],
  ];
  const known = details.flatMap(([name, value]) => (value ? [`${name}: ${value}`] : []));
  return `${texts.message(user.name, placement?.level ? level : "")}\n\n${known.join("\n")}`;
}

/** The package on top of the menu. */
function chipOf(
  { ent = {}, enrollment }: Account,
  { packages }: Extract<Start, { kind: "ready" }>["config"],
  language: Language,
  isActive: boolean,
) {
  const own = isActive ? packages?.find(({ id }) => id === enrollment?.package) : undefined;
  const isBest = own?.id === "komplett" || own?.id === "ziel";
  const texts = MENU_TEXTS[language];
  if (own) {
    const { name } = own;
    const text = typeof name === "string" ? name : name[language] || name.en || name.ar || name.de || "";
    return { text: ownPackageName(text, ent), isBest, isPackage: true };
  }
  const text = isActive ? texts.subscribed : ent.trial ? texts.trial : texts.free;
  return { text, isBest: false, isPackage: false };
}
