import {
  CalendarDays,
  CircleCheck,
  ClipboardCheck,
  Flag,
  Flame,
  Lightbulb,
  type LucideIcon,
  MessageCircle,
  Printer,
} from "lucide-react";
import type { ReactNode } from "react";
import { UNIT_NAMES } from "../../../shared/kids-units";
import { fullDateAndTime, mediumDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import type { ChildReport } from "./family-api";
import { Action, Box, German, Hero, Hint, Row, Rows } from "./parts";
import { REPORT_TEXTS } from "./texts";

const UNIT_COUNT = Object.keys(UNIT_NAMES).length;
const GOOD_WEEK = 4;
const BUSY_DAY = 3;

export const unitName = (id: string) => UNIT_NAMES[id] ?? id;

interface NumberCardProps {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}
const NumberCard = ({ icon: Icon, label, children }: NumberCardProps) => (
  <div className="break-inside-avoid rounded-2xl border border-[#e1e7f0] bg-white p-3 text-center">
    <Icon aria-hidden className="mx-auto size-6 text-[#b45309]" />
    <b className="block text-[26px]" dir="ltr">
      {children}
    </b>
    {label}
  </div>
);

function Week({ report, week }: { report: ChildReport; week: NonNullable<ChildReport["week"]> }) {
  const texts = useTexts(REPORT_TEXTS);
  const tip = week.days >= GOOD_WEEK ? 2 : week.days ? 1 : 0;
  return (
    <Box title={texts.thisWeek}>
      <Rows>
        <Row label={texts.studyDays} latin>{`${week.days} / 7`}</Row>
        <Row label={texts.weekBefore} latin>{`${week.prev} / 7`}</Row>
        {week.units.length > 0 && (
          <Row label={texts.newUnits}>
            <German>{week.units.map(unitName).join(" · ")}</German>
          </Row>
        )}
        {week.next && (
          <Row label={texts.nextUnit}>
            <German>{unitName(week.next)}</German>
          </Row>
        )}
      </Rows>
      {(report.kids || report.units.length > 0) && (
        <Hint>
          <Lightbulb aria-hidden className="inline size-[18px]" /> {texts.tips[tip]}
        </Hint>
      )}
    </Box>
  );
}

function Calendar({ days, active }: { days: ChildReport["days"]; active: number }) {
  const texts = useTexts(REPORT_TEXTS);
  const tone = (count: number) => (count > BUSY_DAY ? "bg-[#1f7a4d]" : count ? "bg-[#9ad8b5]" : "bg-[#e6ebf3]");
  return (
    <Box title={texts.calendar}>
      <div role="img" aria-label={`${active} ${texts.activeDays}`} className="grid grid-cols-14 gap-[5px]">
        {days.map(([day, count]) => (
          <i key={day} title={day} className={`aspect-square rounded-md ${tone(count)}`} />
        ))}
      </div>
      <Hint>{active ? texts.calendarHint : texts.notStarted}</Hint>
    </Box>
  );
}

/** One child's progress; opened with a private link or as a part of the parent's own page. */
export function Report({ report }: { report: ChildReport }) {
  const texts = useTexts(REPORT_TEXTS);
  const { language, localize } = useLanguage();
  const active = report.days.filter(([, count]) => count).length;
  const plan = localize(report.plan);
  const facts = [
    plan && `${texts.plan}: ${plan}`,
    report.until && `${texts.until} ${mediumDate(report.until, language)}`,
    report.trainer && `${texts.trainer}: ${report.trainer}`,
  ];
  const skills = Object.entries(texts.skills).filter(([skill]) => report.learn[skill]);
  return (
    <>
      <Hero title={texts.title(report.name)}>
        <p className="m-0">{texts.subtitle}</p>
        <p className="m-0">{facts.filter(Boolean).join(" · ")}</p>
      </Hero>
      <div className="mb-3.5 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5">
        <NumberCard icon={Flame} label={report.streak === 1 ? texts.streakOne : texts.streak}>
          {report.streak}
        </NumberCard>
        <NumberCard icon={CalendarDays} label={texts.activeDays}>
          {active}
        </NumberCard>
        {(report.kids || report.units.length > 0) && (
          <NumberCard icon={Flag} label={texts.unitsFinished}>
            {`${report.units.filter((unit) => unit.done).length} / ${UNIT_COUNT}`}
          </NumberCard>
        )}
        {!report.kids && (
          <NumberCard icon={ClipboardCheck} label={texts.homework}>
            {report.homework}
          </NumberCard>
        )}
      </div>
      {report.week && <Week report={report} week={report.week} />}
      {report.note && (
        <Box
          tone="!bg-[#fff8e1]"
          title={
            <>
              <MessageCircle aria-hidden className="size-5" /> {texts.trainerMessage}
            </>
          }
        >
          <p dir="auto" className="m-0 whitespace-pre-line">
            {report.note}
          </p>
        </Box>
      )}
      <Calendar days={report.days} active={active} />
      {report.units.length > 0 && (
        <Box title={texts.kidsUnits}>
          <Rows>
            {report.units.map((unit) => (
              <Row key={unit.id} label={<German>{unitName(unit.id)}</German>}>
                {unit.done ? (
                  <>
                    <CircleCheck aria-hidden className="inline size-[18px] text-[#1f7a4d]" /> {texts.finished}
                  </>
                ) : (
                  `${unit.steps} ${texts.steps}`
                )}{" "}
                · {unit.avg}%
              </Row>
            ))}
          </Rows>
          <Hint>{texts.kidsNote}</Hint>
        </Box>
      )}
      {skills.length > 0 && (
        <Box title={texts.completed}>
          <Rows>
            {skills.map(([skill, name]) => (
              <Row key={skill} label={name}>
                {report.learn[skill]}
              </Row>
            ))}
          </Rows>
        </Box>
      )}
      {report.exams.length > 0 && (
        <Box title={texts.exams}>
          <Rows>
            {report.exams.map((exam, index) => (
              <Row key={index} label={exam.level}>
                {exam.score}%
              </Row>
            ))}
          </Rows>
        </Box>
      )}
      <Box title={texts.sessions}>
        {report.sessions.length ? (
          <Rows>
            {report.sessions.map((session) => (
              <Row key={session.starts_at} label={session.title ?? ""}>
                {fullDateAndTime(session.starts_at, language)}
              </Row>
            ))}
          </Rows>
        ) : (
          <Hint>{texts.noSessions}</Hint>
        )}
      </Box>
      <p className="my-4 print:hidden">
        <Action tone="gold" id="pr" onClick={() => print()}>
          <Printer aria-hidden className="size-5" /> {texts.print}
        </Action>
      </p>
    </>
  );
}
