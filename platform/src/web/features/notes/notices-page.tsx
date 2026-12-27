import {
  Bell,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  CalendarX2,
  ChevronDown,
  CircleCheck,
  FilePen,
  Goal,
  type LucideIcon,
  Mail,
  PartyPopper,
  PenLine,
  Pin,
  ReceiptText,
  RotateCcw,
  Trophy,
  Video,
} from "lucide-react";
import { type ReactNode, useCallback, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { weekdayAndTime } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { type CorrectedWork, type Notice, type WorkKind, workAddress } from "./notes";
import { NOTES_TEXTS } from "./texts";

const NOTICE_ICONS: Record<string, LucideIcon> = {
  note: PenLine,
  reviewed: CircleCheck,
  redo: RotateCcw,
  exam: Trophy,
  msg: Mail,
  task: Pin,
  live: Video,
  booked: CalendarCheck,
  moved: CalendarDays,
  cancel: CalendarX2,
  plan: CalendarDays,
  placement: Goal,
  active: PartyPopper,
  order: ReceiptText,
  books: BookOpen,
};
export const WORK_ICONS: Record<WorkKind, LucideIcon> = {
  sub: FilePen,
  work: CircleCheck,
  exam: Trophy,
  book: BookOpen,
};

interface LoadedNotices {
  notices: Notice[];
  works: CorrectedWork[];
}
export async function loadNotices(host: AppHost): Promise<LoadedNotices> {
  const [, corrected] = await Promise.all([
    host.notices.refresh(),
    host.load<{ items?: CorrectedWork[] }>("/api/me/notes"),
  ]);
  return { notices: [...host.notices.list()], works: corrected.items ?? [] };
}

/** One line that opens something; `isNew` until the student has seen it. The class names are for the browser tests. */
function Item({
  icon: Icon,
  isNew,
  end,
  children,
  ...button
}: {
  icon: LucideIcon;
  isNew: boolean;
  end?: ReactNode;
  children: ReactNode;
  onClick: () => void;
  "data-fx"?: string;
  "data-al"?: number;
}) {
  return (
    <button
      type="button"
      {...button}
      className={`alI flex min-h-14 w-full cursor-pointer items-start gap-3 rounded-[14px] border border-solid px-3.5 py-3 text-start text-[16px] text-ink ${isNew ? "new border-[#f2d98a] bg-[#fffbea]" : "border-line bg-white"}`}
    >
      <Icon aria-hidden className="mt-0.5 size-[22px] flex-none text-navy" />
      <span className="min-w-0 flex-1 wrap-anywhere">{children}</span>
      {end && <span className="flex-none">{end}</span>}
    </button>
  );
}

const Items = ({ children, ...props }: { children: ReactNode; id?: string }) => (
  <ul {...props} className="alL m-0 grid list-none gap-2 p-0">
    {children}
  </ul>
);
const Small = ({ children }: { children: ReactNode }) => (
  <small className="block text-[13.6px]/[1.6] text-[#5a6785]">{children}</small>
);

function WorkItems({ works, host }: { works: CorrectedWork[]; host: AppHost }) {
  const texts = useTexts(NOTES_TEXTS);
  return (
    <Items>
      {works.map((work) => (
        <li key={`${work.src}/${work.src_id}`}>
          <Item
            icon={WORK_ICONS[work.src] ?? PenLine}
            isNew={work.open > 0}
            data-fx={`${work.src}/${work.src_id}`}
            onClick={() => host.openPlace(workAddress(work.src, work.src_id))}
            end={
              work.open ? (
                <Pill>{texts.left(work.open)}</Pill>
              ) : (
                <CircleCheck aria-hidden className="size-5 text-success" />
              )
            }
          >
            <b className="block leading-normal">
              <bdi>{work.title || texts.yourWork}</bdi>
            </b>
            {work.q && (
              <Small>
                <German>{work.q}</German>
              </Small>
            )}
          </Item>
        </li>
      ))}
    </Items>
  );
}

function Corrections({ works, host }: { works: CorrectedWork[]; host: AppHost }) {
  const texts = useTexts(NOTES_TEXTS);
  const waiting = works.filter(({ open }) => open);
  const finished = works.filter(({ open }) => !open);
  return (
    <AppCard className="mb-3.5">
      <CardTitle>
        <PenLine aria-hidden className="size-5" /> {texts.waiting}
      </CardTitle>
      {waiting.length > 0 ? (
        <>
          <p className="mt-0 text-[14px] text-muted">{texts.waitingHelp}</p>
          <WorkItems works={waiting} host={host} />
        </>
      ) : (
        <p className="my-0">{texts.allDone}</p>
      )}
      {finished.length > 0 && (
        <details className="group mt-2.5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-muted">
            <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
            {texts.finished} ({finished.length})
          </summary>
          <div className="mt-2">
            <WorkItems works={finished} host={host} />
          </div>
        </details>
      )}
    </AppCard>
  );
}

function NoticeItem({ notice, host }: { notice: Notice; host: AppHost }) {
  const texts = useTexts(NOTES_TEXTS);
  const { language } = useLanguage();
  const text = texts.notices[notice.k]?.(notice.d, (iso) => weekdayAndTime(iso ?? null, language));
  if (!text) return null;
  const [title, details] = text;
  const open = () => {
    host.notices.seen(notice);
    if (notice.go) host.openPlace(notice.go === "#plan" && !host.hasSection("plan") ? "#home" : notice.go);
  };
  return (
    <li>
      <Item
        icon={NOTICE_ICONS[notice.k] ?? Bell}
        isNew={!notice.seen}
        data-al={notice.id}
        onClick={open}
        end={!notice.seen && <Pill>{texts.new}</Pill>}
      >
        <b className="block leading-normal">{title}</b>
        {details && (
          <Small>
            <bdi>{details}</bdi>
          </Small>
        )}
        <Small>{weekdayAndTime(notice.created, language)}</Small>
      </Item>
    </li>
  );
}

/** The page behind the bell: corrections to go through, then everything that happened. */
export function NoticesPage({ host, loaded }: { host: AppHost; loaded: LoadedNotices }) {
  const texts = useTexts(NOTES_TEXTS);
  const { language } = useLanguage();
  const [{ notices, works }, setLoaded] = useState(loaded);
  // the card of the daily plan is still drawn by the app
  const dayPlan = useCallback((place: HTMLDivElement | null) => host.drawDayPlan(place), [host]);
  const markAll = async () => {
    await post("/api/me/notices", { all: 1 }, language);
    setLoaded(await loadNotices(host));
  };
  return (
    <>
      <ViewTitle
        action={
          notices.some(({ seen }) => !seen) && (
            <AppButton variant="soft" id="alAll" onClick={() => void markAll()}>
              {texts.markAll}
            </AppButton>
          )
        }
      >
        {texts.title}
      </ViewTitle>
      <div ref={dayPlan} />
      {works.length > 0 && <Corrections works={works} host={host} />}
      {notices.length > 0 ? (
        <Items id="alL">
          {notices.map((notice) => (
            <NoticeItem key={notice.id} notice={notice} host={host} />
          ))}
        </Items>
      ) : (
        <div id="alL">
          <AppCard>{texts.none}</AppCard>
        </div>
      )}
    </>
  );
}
