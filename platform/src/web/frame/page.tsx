import {
  Component,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AppButton, AppCard, CardTitle } from "../app/ui";
import { LessonLocks } from "../features/lessons/lesson-locks";
import { useTexts } from "../lib/language";
import { reportError } from "../lib/telemetry";
import { CourseBar } from "./course-bar";
import { addressOf, type Place } from "./day-rules";
import { ACCOUNT_TEXTS } from "./frame-texts";
import type { Place as MenuPlace } from "./menu";
import { titleOfFamily } from "./menu";
import { MENU_TEXTS } from "./menu-texts";
import type { OpenPage } from "./navigation";
import { ViewLeft } from "./open-view";
import { drawPage, fetchTheRest, isLessonView } from "./pages";
import { Offline } from "./server";
import { StepBar, StepEnd, useOpenStep } from "./step-bar";
import type { StudentApp } from "./student-app";

/** Pages with a place of their own in the menu: only as a step of the day they have the bar that leads back to it. */
const WITHOUT_BAR = new Set([
  "home",
  "plan",
  "msgs",
  "hw",
  "alerts",
  "fix",
  "stats",
  "mybooks",
  "acct",
  "profile",
  "shop",
]);

/** The lessons beside each other in the menu; not inside a lesson. */
function FamilyRow({ app, chosen }: { app: StudentApp; chosen: string }) {
  const row = useRef<HTMLElement>(null);
  const family = app.menu.families.find((places) => places.includes(chosen as MenuPlace));
  useLayoutEffect(() => {
    const on = row.current?.querySelector("[aria-current]");
    if (!row.current || !on) return;
    const [box, button] = [row.current.getBoundingClientRect(), on.getBoundingClientRect()];
    row.current.scrollLeft += button.left - box.left - (box.width - button.width) / 2;
  }, []);
  if (!family) return null;
  return (
    <nav
      ref={row}
      id="famRow"
      aria-label={MENU_TEXTS[app.language].groups[titleOfFamily(family)]}
      className="mb-4 flex gap-1 overflow-x-auto border-0 border-b border-solid border-line p-0 [scrollbar-width:thin]"
    >
      {family.map((place) => (
        <button
          key={place}
          type="button"
          data-fam={place}
          aria-current={place === chosen ? "page" : undefined}
          onClick={() => app.navigation.open({ v: place })}
          className={`min-h-11 flex-none cursor-pointer border-0 border-b-3 border-solid bg-transparent px-3 py-2 text-[15px] leading-[normal] ${place === chosen ? "on border-navy font-bold text-navy" : "border-transparent font-semibold text-muted"}`}
        >
          {app.nameOf(place)}
        </button>
      ))}
    </nav>
  );
}

const Loading = () => (
  <div
    aria-busy="true"
    className="card flex items-center gap-2.5 rounded-[14px] bg-white p-5 text-muted max-[901px]:p-4"
  >
    <span
      aria-hidden
      className="spin size-4.5 animate-spin rounded-full border-3 border-solid border-[#e5e7eb] border-t-gold"
    />
    {useTexts(ACCOUNT_TEXTS).loading}
  </div>
);

/** A script of the page did not arrive; every browser words it differently. */
const isMissingScript = (error: unknown) =>
  error instanceof TypeError && /import(ed|ing).* module|module script/i.test(error.message);

/** A page that could not be drawn: one clear sentence and a button that loads it again, never a technical message. */
function CrashCard({ app, error }: { app: StudentApp; error: unknown }) {
  const { crash, locked } = useTexts(ACCOUNT_TEXTS);
  const { places } = useTexts(MENU_TEXTS);
  if (!app.isActive && !app.isPreview && !(error instanceof Offline) && !isMissingScript(error))
    return (
      <AppCard role="status">
        <CardTitle>🔒 {locked.title}</CardTitle>
        <p>{locked.about}</p>
        <AppButton variant="gold" data-go="shop">
          {places.shop}
        </AppButton>
      </AppCard>
    );
  return (
    <AppCard role="alert" data-crash={String(error instanceof Error ? error.message : error).slice(0, 200)}>
      <CardTitle>{crash.title}</CardTitle>
      <p className="mt-0">{crash.about}</p>
      <p className="m-0 flex flex-wrap gap-2">
        <AppButton variant="gold" onClick={() => location.reload()}>
          {crash.again}
        </AppButton>
        <AppButton variant="soft" data-go="home">
          {crash.home}
        </AppButton>
      </p>
    </AppCard>
  );
}

/** A fault inside a page does not take the menu with it. */
class PageBoundary extends Component<{ app: StudentApp; children: ReactNode }, { error?: unknown }> {
  override state: { error?: unknown } = {};
  static getDerivedStateFromError = (error: unknown) => ({ error });
  override componentDidCatch(error: unknown) {
    reportError(error);
  }
  override render() {
    return this.state.error === undefined ? (
      this.props.children
    ) : (
      <CrashCard app={this.props.app} error={this.state.error} />
    );
  }
}

interface Shown {
  page: OpenPage;
  content: ReactNode;
}

let isFirst = true;
/** The page asks for what it needs first and is shown then; another one that was opened meanwhile takes its place. */
function useShownPage(app: StudentApp): { page: OpenPage; shown: Shown | null } {
  const page = useSyncExternalStore(app.navigation.subscribe, app.navigation.current);
  const [shown, setShown] = useState<Shown | null>(null);
  useEffect(() => {
    let isOpen = true;
    const show = (content: ReactNode) => {
      if (!isOpen) return;
      setShown({ page, content });
      if (isFirst) fetchTheRest();
      isFirst = false;
    };
    drawPage(app, page.place).then(show, (error) => {
      if (error instanceof ViewLeft) return;
      if (!(error instanceof Offline)) reportError(error);
      show(<CrashCard app={app} error={error} />);
    });
    return () => {
      isOpen = false;
    };
  }, [app, page]);
  // another level of the same page: the old list stays until the new one is there
  const isStill = page.staysUntilLoaded && shown?.page.place.v === page.place.v;
  return { page, shown: shown?.page === page || isStill ? shown : null };
}

const askedText = (heading: string | undefined) =>
  (heading ?? "")
    .replace(/\s*\n\s*/g, " · ")
    .trim()
    .slice(0, 120);

/** An open page with what the course and the plan of the day put around it. */
function PageWithBars({ app, shown }: { app: StudentApp; shown: Shown }) {
  const { steps, menu, host, runsCourse, rights, lessons, locks } = app;
  const { place } = shown.page;
  const { v, lv, id } = place;
  const open = useOpenStep(steps, place);
  const [isReady, setReady] = useState(steps.day() !== null);
  useEffect(() => {
    void steps.prepare().then(() => setReady(true));
  }, [steps]);
  const isStep = open.step !== undefined && open.required.length > 0;
  const isLesson = id != null;
  const mayHaveBar = open.step !== undefined || (isLesson && !WITHOUT_BAR.has(v));
  const hasBar = menu.isDaily && isReady && v !== "home" && mayHaveBar;
  const level = rights.levelOf(lv);
  // what is due today can be done today, whatever the plan says about later days
  const isHandIn =
    v === "home" || v === "hw" || (isLesson && lessons.homeworkOf({ k: v as "read", lv: level, id }) !== undefined);
  const shownLocks = useMemo(
    () =>
      isHandIn
        ? { ...locks, at: (go: Parameters<typeof locks.at>[0]) => locks.at(go).filter(({ by }) => by !== "plan") }
        : locks,
    [locks, isHandIn],
  );
  const ask = () => {
    const heading = document.querySelector("#view .topline h2, #view h1, #view h2")?.textContent;
    host.ask({ q: open.step?.t || askedText(heading), go: `#${addressOf(place)}` });
  };
  return (
    <LessonLocks value={shownLocks}>
      {hasBar && (
        <StepBar steps={steps} open={open} isLesson={isLesson} mayAsk={host.enrollment !== null} onAsk={ask} />
      )}
      {!isLesson && !(hasBar && isStep) && <FamilyRow app={app} chosen={v} />}
      <PageBoundary app={app}>
        {isLesson && isLessonView(v) && runsCourse(level) && (
          <CourseBar
            level={level}
            go={[v, level, id]}
            isStep={hasBar && isStep}
            loadCourse={app.path.course}
            progress={app.progress}
          />
        )}
        {shown.content}
      </PageBoundary>
      {hasBar && isLesson && <StepEnd steps={steps} open={open} view={v} />}
    </LessonLocks>
  );
}

export function Page({ app }: { app: StudentApp }) {
  const { page, shown } = useShownPage(app);
  return shown ? <PageWithBars key={shown.page.number} app={app} shown={shown} /> : <Loading key={page.number} />;
}

/** The page is a step of today, whose bar has the way back. */
export function useIsStep(app: StudentApp, place: Place): boolean {
  useSyncExternalStore(app.steps.subscribe, app.steps.version, app.steps.version);
  const { step, required } = app.steps.at(place);
  return app.menu.isDaily && step !== undefined && required.length > 0;
}
