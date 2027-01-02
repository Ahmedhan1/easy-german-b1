import { Eye } from "lucide-react";
import { type ComponentType, useEffect, useRef, useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton, appButton } from "../../../app/ui";
import { whatsappLink } from "../../../lib/whatsapp";
import { openAsStudent } from "../open-as-student";
import { SignInLinkButton } from "../sign-in-links";
import { DayTab } from "./day-tab";
import { HomeworkTab } from "./homework-tab";
import { MessagesTab } from "./messages-tab";
import { Block, Tag } from "./parts";
import { ProgressTab } from "./progress-tab";
import { ReportTab } from "./report-tab";
import { SessionTab } from "./session-tab";
import { type Destination, paceOf, type Student, TABS, type Tab, tabOf, waitingHomework } from "./student";

/** A message that is prepared: the place it is about, and its first words. */
export interface Draft {
  about?: { q: string; go: string } | undefined;
  draft?: string;
}
/** What every tab works with. */
export interface TabProps {
  host: AdminHost;
  student: Student;
  /** Reads the student again; the open day stays open. */
  refresh: () => Promise<void>;
  open: (tab: Tab, destination?: Destination) => void;
  /** Changes something and shows the result; false when it was refused. */
  change: (path: string, body: object, done?: string) => Promise<boolean>;
  /** Opens a place of the platform as the student sees it, to read only. */
  see: (address: string) => void;
  /** Prepares a message. */
  write: (draft: Draft) => void;
  showDay: (day: number) => void;
}

const NAMES: Record<Tab, string> = {
  day: "النهارده",
  prog: "تقدّمه وأخطاؤه",
  hw: "الواجبات",
  rep: "تقرير الأسبوع",
  ses: "الحصة",
  msg: "الرسايل",
  file: "ملفه الكامل",
};

function openWhole(host: AdminHost, student: Student, destination: Destination) {
  host.open(destination === "report" ? "followOne" : "studentFile", student.user.id);
}

const FileTab = ({ host, student }: TabProps) => (
  <>
    <Block title="📂 ملفه الكامل">
      <p className="mt-0 mb-2 text-muted">كل إجاباته: الكتب، التمارين سؤال بسؤال، الواجبات، التسجيلات والامتحانات.</p>
      <AppButton variant="navy" data-x="f" onClick={() => openWhole(host, student, "file")}>
        افتح ملفه وإجاباته
      </AppButton>
    </Block>
    <Block title="📈 تقرير الأسبوع أو الشهر">
      <p className="mt-0 mb-2 text-muted">عمل إيه بالساعة، ومتوسط درجاته، وتقرير جاهز تبعته واتساب أو تطبعه.</p>
      <AppButton variant="navy" data-x="r" onClick={() => openWhole(host, student, "report")}>
        افتح التقرير
      </AppButton>
    </Block>
  </>
);

const PAGES: Record<Exclude<Tab, "msg">, ComponentType<TabProps>> = {
  day: DayTab,
  prog: ProgressTab,
  hw: HomeworkTab,
  rep: ReportTab,
  ses: SessionTab,
  file: FileTab,
};

function Header({ host, student, tab, open }: Pick<TabProps, "host" | "student" | "open"> & { tab: Tab }) {
  const { user, day, unread, tasks } = student;
  const pace = day && paceOf({ all: day.all, due: day.due, isFinished: !day.pos });
  const counts: Partial<Record<Tab, number>> = {
    hw: waitingHomework(student).length,
    msg: unread,
    day: tasks.filter(({ done, ok }) => done && !ok).length,
  };
  return (
    <header
      id="dkH"
      className="sticky top-0 z-20 mb-3.5 rounded-[18px] bg-[#1e2a44] px-4 py-3 text-white max-[861px]:static print:hidden"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <button
          type="button"
          data-desk
          onClick={() => host.open("desk")}
          className="bk min-h-11 cursor-pointer border-0 bg-transparent p-0 text-[15px] font-bold text-[#ffd34d]"
        >
          → كل طلابي
        </button>
        <h2 className="m-0 text-[20px] wrap-anywhere text-white">{user.name}</h2>
        {day && (
          <Tag>
            {day.lv} · اليوم {day.pos || day.N} من {day.N}
          </Tag>
        )}
        {pace && <Tag tone={pace.tone}>{pace.text}</Tag>}
        <span className="flex-1" />
        <AppButton variant="gold" data-see onClick={() => void openAsStudent(host, user.id, "#home")}>
          <Eye aria-hidden className="size-4" /> شوف منصته
        </AppButton>
        {user.phone && (
          <a
            target="_blank"
            rel="noopener"
            href={whatsappLink(user.phone, `أهلًا ${user.name.split(" ")[0]} 👋`)}
            className={appButton("whatsapp")}
          >
            واتساب
          </a>
        )}
        <SignInLinkButton host={host} id={user.id} />
      </div>
      <div role="tablist" className="tb mt-2 flex gap-1.5 overflow-x-auto [scrollbar-width:none] max-[861px]:flex-wrap">
        {TABS.map((name) => {
          const isOpen = name === tab;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={isOpen}
              data-t={name}
              onClick={() => open(name)}
              className={`min-h-11 flex-none cursor-pointer rounded-xl border-0 px-4 py-2 text-[15px] font-bold max-[861px]:flex-auto max-[861px]:px-3 ${isOpen ? "on bg-gold text-[#1d1400]" : "bg-[#2c3b60] text-[#dde5fa]"}`}
            >
              {NAMES[name]}
              {!!counts[name] && (
                <b className="ms-1 rounded-full bg-[#c81f37] px-[7px] text-[13px] text-white">{counts[name]}</b>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
}

const addressOfTab = (id: number, tab: Tab) => `#st/${id}/${tab}`;

/** Everything about one student. The address keeps the open tab: a reload or the Back button returns to it. */
export function StudentPage({ host, start, tab: first }: { host: AdminHost; start: Student; tab: string | undefined }) {
  const [student, setStudent] = useState(start);
  const [tab, setTab] = useState(tabOf(first));
  /** Opened again from its own tab, a tab starts anew. */
  const [visit, setVisit] = useState(0);
  const [draft, setDraft] = useState<Draft>({});
  const day = useRef("");
  const { id } = student.user;

  function show(next: Tab) {
    const address = addressOfTab(id, next);
    if (location.hash !== address) history.pushState(null, "", address);
    setTab(next);
    setVisit((count) => count + 1);
  }
  useEffect(() => {
    const address = addressOfTab(id, tab);
    if (location.hash !== address) history.replaceState(null, "", address);
    scrollTo(0, 0);
  }, []);

  async function read(look = day.current) {
    const loaded = await host
      .load<Student & { ok: boolean; error?: string }>(`student?id=${id}${look}`)
      .catch(() => undefined);
    if (!loaded?.ok) {
      host.notify(`✗ ${loaded?.error ?? "الصفحة ما حمّلتش. جرّب تاني."}`, false);
      return;
    }
    day.current = look;
    setStudent(loaded);
  }
  const page: TabProps = {
    host,
    student,
    refresh: () => read(),
    open: (next, destination) => {
      setDraft({});
      show(next);
      if (next === "file" && destination) openWhole(host, student, destination);
    },
    change: async (path, body, done) => {
      const { ok, error } = await host.send(path, { user: id, ...body });
      if (!ok) {
        host.notify(`✗ ${error ?? "ما اتحفظش. جرّب تاني."}`, false);
        return false;
      }
      if (done) host.notify(`✓ ${done}`, true);
      await read();
      return true;
    },
    see: (address) => void openAsStudent(host, id, address),
    write: (next) => {
      setDraft(next);
      show("msg");
    },
    showDay: (number) => void read(`&v=${student.day?.v}&n=${number}`),
  };
  const Page = tab === "msg" ? undefined : PAGES[tab];
  return (
    <>
      <Header host={host} student={student} tab={tab} open={page.open} />
      <div id="dkV" key={visit}>
        {Page ? (
          <Page {...page} />
        ) : (
          <MessagesTab
            {...page}
            draft={draft}
            // read messages do not count any more
            onDraftUsed={() => setStudent((now) => ({ ...now, unread: 0 }))}
          />
        )}
      </div>
    </>
  );
}
