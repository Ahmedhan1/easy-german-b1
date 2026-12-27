import {
  Award,
  BookOpen,
  Briefcase,
  CalendarDays,
  CircleCheck,
  Gift,
  GraduationCap,
  ListChecks,
  type LucideIcon,
  Mic,
  Newspaper,
  Sparkles,
  Star,
  Target,
  UserCheck,
} from "lucide-react";
import type { ReactNode } from "react";
import { localized } from "../../../shared/languages";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, CardTitle } from "../../app/ui";
import { longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { German } from "../student/parts";
import { ownPackageName } from "./overview";
import { OVERVIEW_TEXTS } from "./texts";

function usePackage(host: AppHost, id: string | null | undefined) {
  const { language } = useLanguage();
  const found = (host.config.packages ?? []).find((offer) => offer.id === id);
  if (!found) return;
  return { ...found, name: ownPackageName(localized(found.name, language), host.access) };
}

/** What is active, seen at once: the package, its levels and the last day. */
export function ActivePlan({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const { plan: texts } = useTexts(OVERVIEW_TEXTS);
  const { access } = host;
  const offer = usePackage(host, access.pkg);
  if (!access.paid || access.all || !access.pkg) return null;
  const until = access.grace || access.until;
  return (
    <div
      id="activePlan"
      role="status"
      className="mt-1.5 mb-3.5 flex max-w-full flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl bg-linear-135 from-[#102c4c] to-[#1c4a7a] px-4 py-3 text-white shadow-[0_6px_18px_rgb(16_44_76/.25)] wrap-anywhere"
    >
      <b className="flex items-center gap-1 rounded-full bg-[#1b7353] px-2.5 py-[3px]">
        <CircleCheck aria-hidden className="size-4" /> {texts.subscribed}
      </b>
      <b className="text-[17px]">
        <bdi>{offer?.name ?? access.pkg}</bdi>
      </b>
      {!!access.levels?.length && (
        <German className="rounded-xl bg-white/14 px-2.5 py-0.5">{access.levels.join(" · ")}</German>
      )}
      {until && (
        <span className="opacity-90">
          {texts.until} <bdi>{longDate(until, language)}</bdi>
        </span>
      )}
    </div>
  );
}

interface Benefit {
  icon: LucideIcon;
  text: ReactNode;
  /** An address outside the app, a section of it, or a lesson page with its level. */
  href?: string;
  section?: string;
  lessons?: string;
  part?: string;
}

function useBenefits(host: AppHost, levels: string[], ownTrainer: boolean): Benefit[] {
  const { plan: texts } = useTexts(OVERVIEW_TEXTS);
  const { access, enrollment, trainer } = host;
  const when = (condition: unknown, ...benefits: Benefit[]) => (condition ? benefits : []);
  const c1Books = texts.c1Books.map((text, i) => ({
    icon: BookOpen,
    text,
    href: `/learn/lv/C1/book-c1-${i + 1}.pdf`,
  }));
  return [
    { icon: GraduationCap, text: texts.lessons, lessons: "learn" },
    ...when(host.hasBooks, { icon: BookOpen, text: texts.books, href: "/api/me/books", part: "books" }),
    ...when(levels.includes("C1"), ...c1Books),
    ...when(access.sec?.includes("kids"), { icon: Star, text: texts.kids, section: "kids" }),
    ...when(host.opens("prep"), { icon: Target, text: texts.mock, lessons: "prep" }),
    { icon: Award, text: texts.exam, section: "exam" },
    { icon: ListChecks, text: texts.homework, section: "hw" },
    ...when(host.assistant, { icon: Sparkles, text: texts.ai }),
    ...when(host.opens("interview"), { icon: Mic, text: host.sectionName("interview"), section: "interview" }),
    ...when(host.hasMagazine, { icon: Newspaper, text: host.sectionName("mag"), section: "mag" }),
    ...when(host.opens("beruf"), { icon: Briefcase, text: texts.job, section: "beruf" }),
    ...when(enrollment?.sessions_total, {
      icon: CalendarDays,
      text: texts.live(enrollment?.sessions_used ?? 0, enrollment?.sessions_total ?? 0),
      section: "sess",
    }),
    ...(trainer
      ? [{ icon: UserCheck, text: texts.trainer(trainer.name ?? ""), section: "msgs" }]
      : when(ownTrainer, { icon: UserCheck, text: texts.trainerSoon })),
  ];
}

/** "Your plan includes": only what the server really opens for this account, never the sales text of the package. */
export function PlanBenefits({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const { plan: texts } = useTexts(OVERVIEW_TEXTS);
  const { access, enrollment } = host;
  const offer = usePackage(host, enrollment?.package);
  const levels = access.levels?.length ? access.levels : (enrollment?.levels ?? []);
  const benefits = useBenefits(host, levels, !!offer?.ent?.trainer);
  if (!enrollment || !access.paid || access.all) return null;
  const level = (host.fullLevel || levels[0] || "").slice(0, 2).toUpperCase();
  const PILL = "rounded-md px-2 py-0.5 text-[13px]/[1.6] font-semibold";
  return (
    <AppCard id="planC" className="mt-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2.5">
        <CardTitle>
          <Gift aria-hidden className="size-5" /> {texts.title}
        </CardTitle>
        {offer && (
          <small className="text-[13.6px] text-muted">
            {texts.yours}: <b>{offer.name}</b>
          </small>
        )}
      </div>
      <p className="mt-0 mb-1.5 text-[14px]">
        <b>{texts.levels}:</b> <German>{levels.join(" · ")}</German>
        {access.until && (
          <>
            {" · "}
            <b>{texts.until}</b> {longDate(access.until, language)}
          </>
        )}
        {access.grace && <span className="text-muted"> ({texts.grace(longDate(access.grace, language))})</span>}
      </p>
      <div className="my-3 flex flex-wrap gap-1.5">
        {(access.sec ?? []).map((section) => (
          <span key={section} data-included={section} className={`${PILL} bg-[#e3f6ef] text-[#105848]`}>
            ✓ {host.sectionName(section)}
          </span>
        ))}
        {Object.entries(access.secAt ?? {}).map(([section, from]) => (
          <span key={section} data-later={section} className={`${PILL} bg-[#eceff5] text-navy`}>
            {host.sectionName(section)} · {texts.opensWith} {from}
          </span>
        ))}
      </div>
      <ul className="m-0 list-none p-0">
        {benefits.map(({ icon: Icon, text, href, section, lessons, part }) => (
          <li
            key={href ?? section ?? lessons ?? String(text)}
            data-part={part}
            className="flex min-h-11 items-center gap-2.5 border-0 border-t border-solid border-line py-1"
          >
            <Icon aria-hidden className="size-5 flex-none text-navy" />
            <span className="flex-1">{text}</span>
            {href && (
              <a className={appButton("soft")} href={href}>
                {texts.open}
              </a>
            )}
            {section && (
              <AppButton variant="soft" data-go={section}>
                {texts.open}
              </AppButton>
            )}
            {lessons && (
              <AppButton variant="soft" data-lgo={JSON.stringify([lessons, level])}>
                {texts.open}
              </AppButton>
            )}
          </li>
        ))}
      </ul>
    </AppCard>
  );
}
