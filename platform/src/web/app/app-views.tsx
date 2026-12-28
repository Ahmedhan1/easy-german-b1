import { type ReactNode, StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import type { LessonKeeper } from "../features/lessons/lessons";
import type { Tour } from "../features/welcome/welcome-tour";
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

/** Draws a view; the address is #name or #name/level/lesson, and `place` is what follows the name. */
type Draw = (host: AppHost, place: (string | undefined)[]) => ReactNode | Promise<ReactNode>;

const notices = async (): Promise<Draw> => {
  const { loadNotices, NoticesPage } = await import("../features/notes/notices-page");
  return async (host) => <NoticesPage host={host} loaded={await loadNotices(host)} />;
};

/**
 * Every view is a file of its own, loaded when it is opened. It asks the server first and is shown then: a lost
 * connection is reported by the app, as for the views that have not moved.
 */
const VIEWS: Record<string, () => Promise<Draw>> = {
  home: async () => {
    const { DayPage, loadDay } = await import("../features/day/day-page");
    return async (host) => {
      const day = await loadDay(host);
      if (day !== null) return <DayPage host={host} start={day} />;
      const { OverviewPage } = await import("../features/overview/overview-page");
      return <OverviewPage host={host} />;
    };
  },
  stats: async () => {
    const { OverviewPage } = await import("../features/overview/overview-page");
    return (host) => <OverviewPage host={host} />;
  },
  plan: async () => {
    const { loadPlan, PlanPage } = await import("../features/plan/plan-page");
    return async (host, [volume, day]) => <PlanPage host={host} start={await loadPlan(host, volume, day)} />;
  },
  mybooks: async () => {
    const [{ BooksPage }, { loadBooks }] = await Promise.all([
      import("../features/books/books-page"),
      import("../features/books/load-books"),
    ]);
    return async (host) => <BooksPage loaded={await loadBooks(host)} />;
  },
  shop: async () => {
    const { SubscribePage } = await import("../features/subscribe/subscribe-page");
    return (host) => <SubscribePage host={host} />;
  },
  placement: async () => {
    const { loadPlacement, PlacementResult } = await import("../features/student/placement-result");
    return async (host) => <PlacementResult host={host} placement={await loadPlacement(host)} />;
  },
  msgs: async () => {
    const { loadMessages, MessagesPage } = await import("../features/student/messages");
    return async (host) => {
      const loaded = await loadMessages(host);
      return <MessagesPage host={host} loaded={loaded} asked={host.takeQuestion()} />;
    };
  },
  files: async () => {
    const { FilesPage, loadFiles } = await import("../features/student/files");
    return async (host) => <FilesPage host={host} data={await loadFiles(host)} />;
  },
  certs: async () => {
    const { CertificatesPage } = await import("../features/student/certificates");
    return (host) => <CertificatesPage host={host} />;
  },
  germany: async () => {
    const { GermanyPage, loadGermany } = await import("../features/student/germany");
    return async (host) => <GermanyPage host={host} guide={await loadGermany()} />;
  },
  watch: async () => {
    const { loadVideos, VideosPage } = await import("../features/student/videos");
    return async (host, [level]) => <VideosPage host={host} topics={await loadVideos(host)} start={level} />;
  },
  acct: async () => {
    const { AccountPage } = await import("../features/student/account");
    return (host) => <AccountPage host={host} />;
  },
  profile: async () => {
    const { ProfilePage } = await import("../features/student/profile");
    return (host, [first]) => <ProfilePage host={host} first={first === "first"} />;
  },
  hw: async () => {
    const { HomeworkPage, loadHomework } = await import("../features/homework/homework-page");
    return async (host, [wanted]) => (
      <HomeworkPage host={host} loaded={await loadHomework(host, host.language)} wanted={wanted} />
    );
  },
  exam: async () => {
    const { ExamPage, loadExam } = await import("../features/exam/exam-page");
    return async (host) => <ExamPage host={host} loaded={await loadExam(host)} />;
  },
  sess: async () => {
    const { LivePage, loadLessons } = await import("../features/live/live-page");
    return async (host) => <LivePage host={host} loaded={await loadLessons(host)} />;
  },
  alerts: notices,
  fix: async () => {
    const { CorrectionPage, loadWork } = await import("../features/notes/correction-page");
    return async (host, [kind, id]) =>
      kind && id ? (
        <CorrectionPage host={host} kind={kind} id={id} work={await loadWork(host, kind, id)} />
      ) : (
        (await notices())(host, [])
      );
  },
  mag: async () => {
    const [{ ReadingListPage }, { loadReadingList }] = await Promise.all([
      import("../features/daily-reading/list-page"),
      import("../features/daily-reading/load-articles"),
    ]);
    return async (host) => <ReadingListPage host={host} list={await loadReadingList(host)} />;
  },
  maga: async () => {
    const [{ ArticlePage }, { loadArticle }] = await Promise.all([
      import("../features/daily-reading/article-page"),
      import("../features/daily-reading/load-articles"),
    ]);
    return async (host, [, id]) => <ArticlePage host={host} article={(await loadArticle(host, id)).a} />;
  },
  vocab: async () => {
    const [{ SavedWordsPage }, { loadSavedWords }] = await Promise.all([
      import("../features/daily-reading/saved-words-page"),
      import("../features/daily-reading/load-articles"),
    ]);
    return async (host) => <SavedWordsPage host={host} loaded={await loadSavedWords(host)} />;
  },
  book: async () => {
    const { BookPage, loadBook } = await import("../features/c1-book/book-page");
    return async (host, place) => <BookPage host={host} loaded={await loadBook(host)} place={place} />;
  },
  kids: async () => {
    const { KidsPage, loadKids } = await import("../features/kids/kids-page");
    return async (host, place) => <KidsPage host={host} loaded={await loadKids(host)} place={place} />;
  },
  hire: async () => {
    const { HirePage, loadHire } = await import("../features/hire/hire-page");
    return async (host, place) => <HirePage host={host} loaded={await loadHire(host, place)} place={place} />;
  },
  interview: async () => {
    const [{ InterviewPage }, { loadBank }] = await Promise.all([
      import("../features/interview/interview-page"),
      import("../features/interview/interview"),
    ]);
    return async (host, [id]) => <InterviewPage host={host} bank={await loadBank()} place={id} />;
  },
  rank: async () => {
    const { loadRanking, RankingPage } = await import("../features/student/ranking");
    return async (host) => <RankingPage ranking={await loadRanking(host)} />;
  },
};

type DrawLesson = (keeper: LessonKeeper, place: (string | undefined)[]) => Promise<ReactNode>;

/** The lessons. They are called by learn.js, which adds the place in the course and its locks around them. */
const LESSONS: Record<string, () => Promise<DrawLesson>> = {
  learn: async () => {
    const { PathPage } = await import("../features/path/path-page");
    return async (keeper, [level]) => <PathPage keeper={keeper} path={await keeper.learningPath(level)} />;
  },
  gram: async () => {
    const { GrammarPage, loadGrammar } = await import("../features/lessons/grammar");
    return async (keeper, [level, id]) => <GrammarPage keeper={keeper} loaded={await loadGrammar(keeper, level, id)} />;
  },
  read: async () => {
    const { loadReading, ReadingPage } = await import("../features/lessons/reading");
    return async (keeper, [level, id]) => <ReadingPage keeper={keeper} loaded={await loadReading(keeper, level, id)} />;
  },
  write: async () => {
    const { loadWriting, WritingPage } = await import("../features/lessons/writing");
    return async (keeper, [level, id]) => <WritingPage keeper={keeper} loaded={await loadWriting(keeper, level, id)} />;
  },
  words: async () => {
    const { loadWords, WordsPage } = await import("../features/lessons/words");
    return async (keeper, [level, mode]) => <WordsPage keeper={keeper} loaded={await loadWords(keeper, level, mode)} />;
  },
  fun: async () => {
    const { FilmsPage, loadFilms } = await import("../features/lessons/films");
    return async (keeper, [level, id]) => <FilmsPage keeper={keeper} loaded={await loadFilms(keeper, level, id)} />;
  },
  prep: async () => {
    const { ExamTrainingPage, loadExamTraining } = await import("../features/lessons/exam-training");
    return async (keeper, [level, id]) => (
      <ExamTrainingPage keeper={keeper} loaded={await loadExamTraining(keeper, level, id)} />
    );
  },
  beruf: async () => {
    const { loadWork, WorkPage } = await import("../features/lessons/work");
    return async (keeper, [field, id]) => <WorkPage keeper={keeper} loaded={await loadWork(keeper, field, id)} />;
  },
  speak: async () => {
    const { loadSpeaking, SpeakingPage } = await import("../features/lessons/speaking");
    return async (keeper, [level, id]) => (
      <SpeakingPage keeper={keeper} loaded={await loadSpeaking(keeper, level, id)} />
    );
  },
  hear: async () => {
    const { ListeningPage, loadListening } = await import("../features/lessons/listening");
    return async (keeper, [level, id]) => (
      <ListeningPage keeper={keeper} loaded={await loadListening(keeper, level, id)} />
    );
  },
  dict: async () => {
    const { DictationPage, loadDictation } = await import("../features/lessons/dictation");
    return async (keeper, [level, id]) => (
      <DictationPage keeper={keeper} loaded={await loadDictation(keeper, level, id)} />
    );
  },
};

export async function openLesson(name: string): Promise<DrawLesson> {
  const lesson = LESSONS[name];
  if (!lesson) throw new Error(`No such lesson: ${name}`);
  return lesson();
}

export async function showLesson(
  draw: DrawLesson,
  view: HTMLElement,
  keeper: LessonKeeper,
  place: (string | undefined)[],
) {
  mount(view, await draw(keeper, place));
}

/** Loads the file of a view that has moved, or of the page that stands in for a locked one. */
export async function open(name: string, locked: boolean): Promise<Draw> {
  const view = locked ? undefined : VIEWS[name];
  if (view) return view();
  const { LockedSection } = await import("../features/subscribe/locked-section");
  return (host) => <LockedSection host={host} lock={host.lockOf(name)} />;
}

/** The welcome of a new account lies above the page, so it has a place of its own. */
export async function showTour(tour: Tour) {
  const { WelcomeTour } = await import("../features/welcome/welcome-tour");
  const box = document.createElement("div");
  document.body.append(box);
  const root = createRoot(box);
  const close = () => {
    root.unmount();
    box.remove();
  };
  root.render(
    <StrictMode>
      <LanguageProvider>
        <WelcomeTour tour={tour} onClose={close} />
      </LanguageProvider>
    </StrictMode>,
  );
}

let waiting = true;

/** The other views follow once the first one is there and the browser is idle, so that they open at once and without a connection. */
function fetchTheRest() {
  waiting = false;
  const later = window.requestIdleCallback ?? ((work: () => void) => setTimeout(work, 1000));
  setTimeout(
    () =>
      later(() =>
        Promise.allSettled([
          ...Object.values(VIEWS).map((load) => load()),
          ...Object.values(LESSONS).map((load) => load()),
          open("", true),
        ]),
      ),
    4000,
  );
}

export async function show(draw: Draw, host: AppHost, place: (string | undefined)[]) {
  mount(host.view, await draw(host, place));
  if (waiting) fetchTheRest();
}
