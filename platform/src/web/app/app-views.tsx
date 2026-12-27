import { type ReactNode, StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { BooksPage } from "../features/books/books-page";
import { loadBooks } from "../features/books/load-books";
import { DayPage, loadDay } from "../features/day/day-page";
import { ExamPage, loadExam } from "../features/exam/exam-page";
import { HomeworkPage, loadHomework } from "../features/homework/homework-page";
import { LivePage, loadLessons } from "../features/live/live-page";
import { CorrectionPage, loadWork } from "../features/notes/correction-page";
import { loadNotices, NoticesPage } from "../features/notes/notices-page";
import { OverviewPage } from "../features/overview/overview-page";
import { loadPlan, PlanPage } from "../features/plan/plan-page";
import { AccountPage } from "../features/student/account";
import { CertificatesPage } from "../features/student/certificates";
import { FilesPage, loadFiles } from "../features/student/files";
import { GermanyPage, loadGermany } from "../features/student/germany";
import { loadMessages, MessagesPage } from "../features/student/messages";
import { loadPlacement, PlacementResult } from "../features/student/placement-result";
import { ProfilePage } from "../features/student/profile";
import { loadRanking, RankingPage } from "../features/student/ranking";
import { loadVideos, VideosPage } from "../features/student/videos";
import { LockedSection } from "../features/subscribe/locked-section";
import { SubscribePage } from "../features/subscribe/subscribe-page";
import { LanguageProvider } from "../lib/language";
import css from "./app.css?inline";
import type { AppHost } from "./host";

const style = document.createElement("style");
style.textContent = css;
document.head.append(style);

let current: { root: Root; box: HTMLElement } | undefined;

function mount(view: HTMLElement, content: ReactNode) {
  current?.root.unmount();
  const box = document.createElement("div");
  view.replaceChildren(box);
  const root = createRoot(box);
  current = { root, box };
  flushSync(() =>
    root.render(
      <StrictMode>
        <LanguageProvider>{content}</LanguageProvider>
      </StrictMode>,
    ),
  );
  // the app replaces the content of the view when it shows the next one
  const left = new MutationObserver(() => {
    if (box.isConnected) return;
    left.disconnect();
    root.unmount();
    if (current?.box === box) current = undefined;
  });
  left.observe(view, { childList: true });
}

const notices = async (host: AppHost) => <NoticesPage host={host} loaded={await loadNotices(host)} />;

/** Every view loads first and is shown then: a lost connection is reported by the app, as for the views that have not moved. */
const VIEWS: Record<string, (host: AppHost, place: (string | undefined)[]) => ReactNode | Promise<ReactNode>> = {
  home: async (host) => {
    const day = await loadDay(host);
    return day === null ? <OverviewPage host={host} /> : <DayPage host={host} start={day} />;
  },
  stats: (host) => <OverviewPage host={host} />,
  plan: async (host, [volume, day]) => <PlanPage host={host} start={await loadPlan(host, volume, day)} />,
  mybooks: async (host) => <BooksPage loaded={await loadBooks(host)} />,
  shop: (host) => <SubscribePage host={host} />,
  placement: async (host) => <PlacementResult host={host} placement={await loadPlacement(host)} />,
  msgs: async (host) => {
    const loaded = await loadMessages(host);
    return <MessagesPage host={host} loaded={loaded} asked={host.takeQuestion()} />;
  },
  files: async (host) => <FilesPage host={host} data={await loadFiles(host)} />,
  certs: (host) => <CertificatesPage host={host} />,
  germany: async (host) => <GermanyPage host={host} guide={await loadGermany()} />,
  watch: async (host, [level]) => <VideosPage host={host} topics={await loadVideos(host)} start={level} />,
  acct: (host) => <AccountPage host={host} />,
  profile: (host, [first]) => <ProfilePage host={host} first={first === "first"} />,
  hw: async (host, [wanted]) => (
    <HomeworkPage host={host} loaded={await loadHomework(host, host.language)} wanted={wanted} />
  ),
  exam: async (host) => <ExamPage host={host} loaded={await loadExam(host)} />,
  sess: async (host) => <LivePage host={host} loaded={await loadLessons(host)} />,
  alerts: notices,
  fix: async (host, [kind, id]) =>
    kind && id ? (
      <CorrectionPage host={host} kind={kind} id={id} work={await loadWork(host, kind, id)} />
    ) : (
      notices(host)
    ),
  rank: async (host) => <RankingPage ranking={await loadRanking(host)} />,
};

/** Shows a view that has moved; the address is #name or #name/level/lesson, and `place` is what follows the name. */
export async function show(name: string, host: AppHost, locked: boolean, place: (string | undefined)[]) {
  const view = VIEWS[name];
  const content = locked || !view ? <LockedSection host={host} lock={host.lockOf(name)} /> : await view(host, place);
  mount(host.view, content);
}
