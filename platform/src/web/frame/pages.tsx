import type { ReactNode } from "react";
import type { AppHost } from "../app/host";
import { AskParents, ChildAccount, FamilyCard } from "../features/family/in-app";
import type { LessonKeeper } from "../features/lessons/lessons";
import { LockedTitles } from "../features/lessons/level-note";
import { LockedLesson } from "./course-bar";
import { lockedAt } from "./course-state";
import type { Place } from "./day-rules";
import { whileOpen } from "./open-view";
import type { StudentApp } from "./student-app";

/** Draws a view; the address is #name or #name/level/lesson, and `place` is what follows the name. */
type Draw = (host: AppHost, place: (string | undefined)[]) => ReactNode | Promise<ReactNode>;

const notices = async (): Promise<Draw> => {
  const { loadNotices, NoticesPage } = await import("../features/notes/notices-page");
  return async (host) => <NoticesPage host={host} loaded={await loadNotices(host)} />;
};

/** Every view is a file of its own, loaded when it is opened. It asks the server first and is shown then. */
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

/** The lessons; the place in the course and its locks come around them. */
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

/** The files of contents a lesson reads, so that they travel in one request. */
const FILES: Record<string, string[]> = {
  gram: ["grammar", "reading"],
  read: ["reading"],
  hear: ["listening"],
  dict: ["reading"],
  speak: ["reading", "speaking"],
  write: ["writing"],
  fun: ["fun"],
  prep: ["exams"],
};

const ownPlace = ({ lv, id }: Place) => [lv ?? undefined, id ?? undefined];

async function drawLesson(app: StudentApp, load: () => Promise<DrawLesson>, place: Place): Promise<ReactNode> {
  const { lessons, rights, courses, contents } = app;
  const { v, lv, id } = place;
  const level = rights.levelOf(lv);
  if (v !== "beruf" || !lessons.workLocked()) contents.announce(...(v === "beruf" ? ["beruf"] : (FILES[v] ?? [])));
  const loading = load();
  if (id != null && app.runsCourse(level)) {
    const state = await whileOpen(courses.load(level, true).catch(() => null));
    const closed = state && lockedAt(state, [v, level, id]);
    if (closed) return <LockedLesson level={level} lesson={closed} state={state} />;
  }
  const draw = await whileOpen(loading);
  const [page, titles] = await Promise.all([
    draw(lessons, ownPlace(place)),
    id == null ? lessons.lockedTitles(v, lv ?? undefined) : [],
  ]);
  return (
    <>
      {page}
      {titles.length > 0 && <LockedTitles titles={titles} />}
    </>
  );
}

const lockedSection = async () => (await import("../features/subscribe/locked-section")).LockedSection;

/** The start page depends on the account: the kids' course, the plan of the day, or how things stand. */
function startPage({ menu }: StudentApp) {
  if (menu.isForKids) return "kids";
  return menu.isDaily ? "home" : "stats";
}

export const isLessonView = (view: string) => view in LESSONS;

/** Everything of a page, ready to be shown. */
export async function drawPage(app: StudentApp, place: Place): Promise<ReactNode> {
  const { host } = app;
  const { v } = place;
  if (app.isClosed(v)) {
    const LockedSection = await whileOpen(lockedSection());
    return <LockedSection host={host} lock={host.lockOf(v)} />;
  }
  const lesson = LESSONS[v];
  if (lesson) return drawLesson(app, lesson, place);
  if (app.isChild && v === "shop") return <AskParents />;
  if (app.isChild && v === "acct") return <ChildAccount host={host} />;
  const isStart = v === "home";
  const view = VIEWS[isStart ? startPage(app) : v];
  if (!view) throw new Error(`No such page: ${v}`);
  const draw = await whileOpen(view());
  const page = await draw(host, isStart ? [] : ownPlace(place));
  if (!isStart || !app.isParent) return page;
  return (
    <>
      <FamilyCard host={host} />
      {page}
    </>
  );
}

const IDLE = 4000;
/** The other pages follow once the first one is there and the browser is idle, so that they open at once and without a connection. */
export function fetchTheRest() {
  const later = window.requestIdleCallback ?? ((work: () => void) => setTimeout(work, 1000));
  const all = [...Object.values(VIEWS), ...Object.values(LESSONS), lockedSection];
  setTimeout(() => later(() => void Promise.allSettled(all.map((load) => load()))), IDLE);
}
