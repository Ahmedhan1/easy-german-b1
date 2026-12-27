import { Award, CalendarDays, Flame, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { AppDrawn } from "../../app/app-drawn";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { weekdayAndTime } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { LessonSoon } from "../live/next-lesson";
import { German } from "../student/parts";
import { PackageCards } from "../subscribe/package-cards";
import { PdfBooks } from "../subscribe/pdf-books";
import { ActivePlan, PlanBenefits } from "./my-plan";
import {
  CertificateDetails,
  ConfirmEmail,
  GraceNotice,
  NoSubscription,
  OfficialExam,
  PlacementReminder,
  TrialCard,
} from "./reminders";
import { GrammarCompass, MyWords } from "./study-cards";
import { OVERVIEW_TEXTS } from "./texts";
import { ThisWeek } from "./this-week";

const GRID = "mt-3.5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5";

/** An account without a subscription: how to begin, the packages and the books to buy. */
function Visitor({ host }: { host: AppHost }) {
  const { hello } = useTexts(OVERVIEW_TEXTS);
  const { access } = host;
  return (
    <>
      <ViewTitle>{hello(host.user.name.split(" ")[0] ?? "")}</ViewTitle>
      <GraceNotice host={host} />
      <ConfirmEmail host={host} />
      <CertificateDetails host={host} />
      <PlacementReminder host={host} />
      <TrialCard host={host} />
      {host.canLearn && (
        <>
          {!!access.trial && <AppDrawn id="bookHero" height="min-h-[300px]" draw={host.drawBooks} />}
          <AppDrawn id="todaySlot" height="min-h-[180px]" draw={host.drawToday} />
        </>
      )}
      {!access.expired && <NoSubscription host={host} />}
      <AppCard className="mt-3.5">
        <PackageCards host={host} />
      </AppCard>
      <AppCard className="mt-3.5" id="homeShop">
        <PdfBooks host={host} single={false} />
      </AppCard>
    </>
  );
}

const Figure = ({ label, children, details }: { label: string; children: ReactNode; details?: ReactNode }) => (
  <AppCard>
    <small className="text-[13.6px] text-muted">{label}</small>
    <b className="block font-latin text-[30px] leading-[1.4] font-extrabold text-navy">{children}</b>
    {details && <small className="text-[13.6px] text-muted">{details}</small>}
  </AppCard>
);

function Figures({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const texts = useTexts(OVERVIEW_TEXTS);
  const { points, streak, rank } = host.standing;
  return (
    <div className="grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-2">
      <Figure label={texts.level} details={<German>{(host.enrollment?.levels ?? []).join(" → ")}</German>}>
        {host.fullLevel}
      </Figure>
      <Figure label={texts.points}>{points.toLocaleString(language === "de" ? "de" : "en")}</Figure>
      <Figure label={texts.streak}>
        <Flame aria-hidden className="inline size-6 align-[-3px]" /> {streak}
      </Figure>
      <Figure label={texts.rank}>{points > 0 ? <bdi dir="ltr">#{rank}</bdi> : "—"}</Figure>
    </div>
  );
}

/** The homework that opens the level exam, as a ring. */
function ExamHomework({ host }: { host: AppHost }) {
  const texts = useTexts(OVERVIEW_TEXTS);
  const { open, total } = host.examHomework;
  const done = total - open;
  const RING = "fill-none stroke-12";
  return (
    <AppCard className="flex flex-wrap items-center gap-[18px]">
      <div className="relative grid size-[120px] flex-none place-items-center">
        <svg viewBox="0 0 120 120" aria-hidden className="absolute inset-0 -rotate-90">
          <circle cx="60" cy="60" r="54" className={`${RING} stroke-line`} />
          <circle
            cx="60"
            cy="60"
            r="54"
            pathLength="100"
            strokeDasharray={`${total ? (done / total) * 100 : 0} 100`}
            className={`${RING} stroke-gold`}
          />
        </svg>
        <b className="font-latin text-[22px] font-extrabold text-navy">
          <bdi dir="ltr">
            {done}/{total}
          </bdi>
        </b>
      </div>
      <div className="min-w-0 flex-[1_1_180px]">
        <CardTitle>
          {texts.examHomework} <German>{host.fullLevel}</German>
        </CardTitle>
        <p className="mt-0 mb-3 text-muted">{texts.examHomeworkDone(done, total)}</p>
        <AppButton variant="navy" data-go={open ? "hw" : "exam"}>
          {open ? texts.homework : texts.exam}
        </AppButton>
      </div>
    </AppCard>
  );
}

function NextSession({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const texts = useTexts(OVERVIEW_TEXTS);
  const { nextLesson, enrollment } = host;
  return (
    <AppCard>
      <CardTitle>
        <CalendarDays aria-hidden className="size-5" /> {texts.nextLesson}
      </CardTitle>
      {nextLesson ? (
        <p className="mt-0">
          <b>{weekdayAndTime(nextLesson.starts_at, language)}</b>
          <br />
          <span className="text-muted">{nextLesson.title}</span>
        </p>
      ) : (
        <p className="mt-0 text-muted">{texts.none}</p>
      )}
      <p className="mt-0 mb-3 text-muted">
        {texts.lessonsUsed(enrollment?.sessions_used ?? 0, enrollment?.sessions_total ?? 0)}
      </p>
      <AppButton variant="soft" data-go="sess">
        {texts.lessons}
      </AppButton>
    </AppCard>
  );
}

function Student({ host }: { host: AppHost }) {
  const texts = useTexts(OVERVIEW_TEXTS);
  // with a plan of the day this page stands behind the menu and leaves the study cards to the start page
  const isStart = !host.hasDayPlan;
  const level = (host.fullLevel || host.access.levels?.[0] || "A1").slice(0, 2).toUpperCase();
  return (
    <>
      <ViewTitle>{isStart ? texts.hello(host.user.name.split(" ")[0] ?? "") : texts.title}</ViewTitle>
      {isStart && (
        <>
          <LessonSoon host={host} />
          <AppDrawn id="bookHero" height="min-h-[300px]" draw={host.drawBooks} />
          <AppDrawn id="dpHome" draw={host.drawDayPlan} />
        </>
      )}
      <ActivePlan host={host} />
      <GraceNotice host={host} />
      <ConfirmEmail host={host} />
      <CertificateDetails host={host} />
      <PlacementReminder host={host} />
      <Figures host={host} />
      {isStart && <AppDrawn id="todaySlot" height="min-h-[180px]" draw={host.drawToday} />}
      {host.hasMagazine && (
        <div className="my-3">
          <AppButton variant="soft" data-go="mag">
            <Sparkles aria-hidden className="size-4" /> {host.sectionName("mag")} · XP
          </AppButton>
        </div>
      )}
      {isStart && <ThisWeek host={host} />}
      <PlanBenefits host={host} />
      <div className={GRID}>
        <ExamHomework host={host} />
        <NextSession host={host} />
      </div>
      {host.hasBooks && (
        <div id="contBox" className={GRID}>
          <GrammarCompass level={level} />
          <MyWords host={host} />
        </div>
      )}
      {host.certificates.length > 0 && (
        <AppCard className="mt-3.5">
          <CardTitle>
            <Award aria-hidden className="size-5" /> {texts.certificates}
          </CardTitle>
          <div className="flex flex-wrap gap-2">
            {host.certificates.map((certificate) => (
              <a
                key={certificate.id}
                href={`/cert/?id=${encodeURIComponent(certificate.id)}`}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center rounded-md bg-[#eceff5] px-3 font-semibold text-navy no-underline"
              >
                <German>
                  {certificate.level} · {certificate.score}%
                </German>
              </a>
            ))}
          </div>
        </AppCard>
      )}
      <OfficialExam host={host} />
    </>
  );
}

/** Level, points, homework and what the subscription contains. */
export const OverviewPage = ({ host }: { host: AppHost }) =>
  host.subscribed ? <Student host={host} /> : <Visitor host={host} />;
