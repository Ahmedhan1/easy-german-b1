import type { ReactNode } from "react";
import type { AiSettings } from "../features/admin/ai";
import type { Builder } from "../features/admin/builder";
import type { Desk } from "../features/admin/desk/desk";
import type { FollowList } from "../features/admin/desk/follow";
import type { StaffLibrary } from "../features/admin/desk/staff-library";
import type { Student } from "../features/admin/desk/student";
import type { StudentFile } from "../features/admin/desk/student-file";
import type { TrainerBook } from "../features/admin/desk/trainer-book";
import type { LevelFile } from "../features/admin/files";
import type { Films } from "../features/admin/films";
import type { Homework } from "../features/admin/homework";
import type { Conversation } from "../features/admin/inbox";
import type { Keys } from "../features/admin/keys";
import type { LiveSessions } from "../features/admin/live/live";
import type { Orders } from "../features/admin/orders";
import type { Overview } from "../features/admin/overview";
import { type Placement, reviewOf } from "../features/admin/placement";
import type { Package } from "../features/admin/plan-text";
import type { Question } from "../features/admin/questions";
import type { Queue } from "../features/admin/queue";
import type { ArticleList } from "../features/admin/reading/reading";
import type { Settings } from "../features/admin/settings";
import type { ShopSettings } from "../features/admin/shop-settings";
import type { Signature } from "../features/admin/signature";
import type { Slots } from "../features/admin/slots";
import type { StudentList } from "../features/admin/students";
import type { Member } from "../features/admin/team";
import type { Times } from "../features/admin/times";
import { addStyles, mount } from "../lib/mount";
import css from "./admin.css?inline";
import type { AdminHost } from "./host";

/** Reads what the view shows first, so that the page never flashes empty. */
type Draw = (host: AdminHost, place: string[]) => Promise<ReactNode>;

/** The server does not show it to this person, or it does not exist. */
class Refused extends Error {}
async function loaded<T extends object>(answer: Promise<T>): Promise<T> {
  const data: T & { ok?: boolean; error?: string } = await answer;
  if (data.ok === false) throw new Refused(data.error || "الصفحة ما حمّلتش. جرّب تاني.");
  return data;
}

/** The views written anew, by the names of the admin page. The others are still its own (scripts/admin-hook.ts). */
const VIEWS: Record<string, () => Promise<Draw>> = {
  overview: async () => {
    const { OverviewPage, showCounts } = await import("../features/admin/overview");
    return async (host) => {
      const overview = await host.load<Overview>("overview");
      showCounts(host, overview);
      return <OverviewPage host={host} overview={overview} />;
    };
  },
  questions: async () => {
    const { QuestionsPage } = await import("../features/admin/questions");
    return async (host) => <QuestionsPage host={host} questions={await host.load<Question[]>("questions")} />;
  },
  slots: async () => {
    const { SlotsPage } = await import("../features/admin/slots");
    return async (host) => <SlotsPage host={host} start={await host.load<Slots>("slots")} />;
  },
  packages: async () => {
    const { PackagesPage } = await import("../features/admin/packages");
    return async (host) => <PackagesPage host={host} start={await host.load<Package[]>("packages")} />;
  },
  builder: async () => {
    const { BuilderPage } = await import("../features/admin/builder");
    return async (host) => {
      const { builder } = await host.load<{ builder: Builder }>("settings");
      return <BuilderPage host={host} start={builder} />;
    };
  },
  ai: async () => {
    const { AiPage } = await import("../features/admin/ai");
    return async (host) => {
      const [{ ai }, keys] = await Promise.all([host.load<{ ai: AiSettings }>("settings"), host.load<Keys>("ai-keys")]);
      return <AiPage host={host} start={ai} keys={keys} />;
    };
  },
  keys: async () => {
    const { KeysPage } = await import("../features/admin/keys");
    return async (host) => <KeysPage host={host} start={await host.load<Keys>("ai-keys")} />;
  },
  videos: async () => {
    const { FilmsPage } = await import("../features/admin/films");
    return async (host) => <FilmsPage host={host} start={await host.load<Films>("videos")} />;
  },
  signature: async () => {
    const { SignaturePage } = await import("../features/admin/signature");
    return async (host) => {
      const { signature } = await host.load<{ signature?: Signature }>("settings");
      return <SignaturePage host={host} signature={signature ?? {}} />;
    };
  },
  inbox: async () => {
    const { InboxPage } = await import("../features/admin/inbox");
    return async (host) => {
      const conversations = await host.load<Conversation[]>("messages");
      host.count(
        "cIn",
        conversations.reduce((sum, { unread }) => sum + (unread ?? 0), 0),
      );
      return <InboxPage host={host} conversations={conversations} />;
    };
  },
  assign: async () => {
    const { HomeworkPage } = await import("../features/admin/homework");
    return async (host, [level = "A1"]) => {
      const homework = await host.load<Homework[]>(`assignments?level=${level}`);
      return <HomeworkPage key={level} host={host} level={level} start={homework} />;
    };
  },
  settings: async () => {
    const { SettingsPage } = await import("../features/admin/settings-page");
    return async (host) => {
      const [settings, plans] = await Promise.all([host.load<Settings>("settings"), host.load<Package[]>("packages")]);
      return <SettingsPage host={host} start={settings} plans={plans} />;
    };
  },
  placements: async () => {
    const { PlacementsPage } = await import("../features/admin/placements");
    return async (host) => {
      const placements = await host.load<Placement[]>("placements");
      host.count("cLeads", placements.filter((one) => reviewOf(one) === "pending").length);
      return <PlacementsPage host={host} placements={placements} />;
    };
  },
  files: async () => {
    const { FilesPage } = await import("../features/admin/files");
    return async (host) => <FilesPage host={host} start={await host.load<LevelFile[]>("files")} />;
  },
  trainers: async () => {
    const { TeamPage } = await import("../features/admin/team");
    return async (host) => <TeamPage host={host} start={await host.load<Member[]>("trainers")} />;
  },
  students: async () => {
    const { NEWEST, StudentsPage, studentsPath } = await import("../features/admin/students-page");
    return async (host) => <StudentsPage host={host} start={await host.load<StudentList>(studentsPath(NEWEST))} />;
  },
  queue: async () => {
    const { QueuePage } = await import("../features/admin/queue-page");
    return async (host) => <QueuePage host={host} start={await host.load<Queue>("queue")} />;
  },
  shop: async () => {
    const { ordersPath, ShopPage } = await import("../features/admin/shop-page");
    return async (host, [only]) => {
      const [orders, settings] = await Promise.all([
        host.load<Orders>(ordersPath(only)),
        host.load<ShopSettings>("shop/settings"),
      ]);
      return <ShopPage key={only} host={host} start={orders} settings={settings} only={only} />;
    };
  },
  times: async () => {
    const { TimesPage, timesPath } = await import("../features/admin/times-page");
    return async (host) => <TimesPage host={host} start={await host.load<Times>(timesPath())} />;
  },
  desk: async () => {
    const { DeskPage } = await import("../features/admin/desk/desk-page");
    return async (host) => <DeskPage host={host} start={await loaded(host.load<Desk>("desk"))} />;
  },
  student: async () => {
    const { StudentPage } = await import("../features/admin/desk/student-page");
    return async (host, [id, tab]) => {
      const student = await loaded(host.load<Student>(`student?id=${id}`));
      return <StudentPage key={id} host={host} start={student} tab={tab} />;
    };
  },
  studentFile: async () => {
    const { StudentFilePage } = await import("../features/admin/desk/student-file-page");
    return async (host, [id]) => (
      <StudentFilePage host={host} file={await loaded(host.load<StudentFile>(`follow?user=${id}&file=1`))} />
    );
  },
  follow: async () => {
    const { FollowPage } = await import("../features/admin/desk/follow-page");
    return async (host) => <FollowPage host={host} list={await loaded(host.load<FollowList>("follow?days=14"))} />;
  },
  followOne: async () => {
    const { FollowOne } = await import("../features/admin/desk/follow-one");
    return async (host, [id]) => (
      <FollowOne host={host} user={Number(id)} onFile={() => host.open("studentFile", Number(id))} />
    );
  },
  books: async () => {
    const { StaffLibraryPage } = await import("../features/admin/desk/staff-library");
    return async (host) => <StaffLibraryPage host={host} library={await host.load<StaffLibrary>("library")} />;
  },
  tbook: async () => {
    const { TrainerBookPage } = await import("../features/admin/desk/trainer-book-page");
    return async (host, place) => <TrainerBookPage book={await host.load<TrainerBook>("trainer-book")} place={place} />;
  },
  groups: async () => {
    const { LivePage } = await import("../features/admin/live/live-page");
    return async (host) => <LivePage host={host} start={await host.load<LiveSessions>("sessions")} />;
  },
  reading: async () => {
    const { ReadingPage } = await import("../features/admin/reading/reading-page");
    // the drafts are few; what is needed of the answer are the categories
    return async (host) => {
      const { cats } = await loaded(host.load<ArticleList>("reading?status=draft"));
      return <ReadingPage host={host} categories={cats} />;
    };
  },
  account: async () => {
    const { AccountPage } = await import("../features/admin/account");
    return async (host) => <AccountPage host={host} />;
  },
};

addStyles(css);

/** The code of a view; it fails when that cannot be loaded, and the page then shows its own. */
export const open = (name: string): Promise<Draw> => VIEWS[name]?.() ?? Promise.reject(new Error(`no view ${name}`));

export async function show(draw: Draw, host: AdminHost, place: (string | number)[]) {
  const page = await draw(host, place.filter((part) => part != null).map(String)).catch((error: unknown) => {
    if (error instanceof Refused) return <p className="msg err">✗ {error.message}</p>;
    throw error;
  });
  mount(host.view, page);
}
