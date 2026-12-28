import {
  ArrowUpRight,
  BookOpen,
  Check,
  Clapperboard,
  Cloud,
  Flame,
  Headphones,
  Languages,
  Layers,
  Lock,
  type LucideIcon,
  Mic,
  NotebookText,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
} from "lucide-react";
import { appButton, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { currentBook } from "../books/books";
import { CurrentBookCard } from "../books/current-book";
import type { LessonKeeper } from "../lessons/lessons";
import { GoTo, LevelBar } from "../lessons/parts";
import { German } from "../student/parts";
import { CourseWeeks } from "./course";
import { Badge, Bar, FOLD_CARD, Fold, Section } from "./parts";
import type { LearningPath } from "./path";
import { PATH_TEXTS } from "./texts";

const ICONS: Record<string, LucideIcon> = {
  books: BookOpen,
  kompass: Languages,
  gram: Languages,
  voc: Layers,
  read: Layers,
  hear: Headphones,
  write: NotebookText,
  speak: Mic,
  dict: Headphones,
  fun: Clapperboard,
  words: Star,
  test: Target,
  prep: ShieldCheck,
};

/** The days in a row, the goal of the day and the words that are due. */
function Today({ today: { goal, done, streak, due } }: { today: LearningPath["today"] }) {
  const texts = useTexts(PATH_TEXTS);
  const [days, unit] = texts.streak(streak);
  return (
    <>
      <Section className="flex flex-wrap items-center justify-between gap-3.5">
        <div className="flex items-center gap-1.5">
          <Flame aria-hidden className="size-5" /> <span className="sr-only">🔥</span> <b>{days}</b> {unit}
        </div>
        <div>
          <b>{texts.goal}:</b>{" "}
          <span className="dots">
            {Array.from({ length: goal }, (_, index) => (
              <i key={index} className={index < done ? "on" : ""} />
            ))}
          </span>{" "}
          <small className="text-[13.6px] text-muted">{texts.goalDone(done, goal)}</small>
        </div>
        {due > 0 && (
          <GoTo to={["words"]} variant="soft" arrow={false}>
            {texts.due(due)}
          </GoTo>
        )}
      </Section>
      <p className="-mt-1.5 mb-3 flex items-center gap-1 text-[13.6px] text-muted">
        <Cloud aria-hidden className="size-4 flex-none" /> {texts.synced}
      </p>
    </>
  );
}

function PronunciationCourse() {
  const texts = useTexts(PATH_TEXTS);
  const { language } = useLanguage();
  return (
    <a
      href={`${language === "ar" ? "" : "/en"}/aussprache/`}
      target="_blank"
      rel="noopener"
      className="card mb-3.5 flex items-center gap-3 rounded-[14px] bg-white p-5 text-ink no-underline shadow-[0_1px_2px_rgb(16_24_40/.05)] max-[900px]:p-4"
    >
      <Mic aria-hidden className="size-6 flex-none" />
      <span>
        <b>{texts.soundsTitle}</b>
        <br />
        <small className="text-[13.6px] text-muted">{texts.sounds}</small>
      </span>
      <ArrowUpRight aria-hidden className="ms-auto size-4.5 flex-none" />
    </a>
  );
}

function Skill({
  skill,
  number,
  isOpen,
  isCurrent,
}: {
  skill: LearningPath["skills"][number];
  number: number;
  isOpen: boolean;
  isCurrent: boolean;
}) {
  const texts = useTexts(PATH_TEXTS);
  const { language } = useLanguage();
  const arrow = language === "ar" ? "←" : "→";
  const { items, lock = [] } = skill;
  const done = items.filter((item) => item.done).length;
  const allDone = items.length > 0 && done === items.length;
  const Icon = ICONS[skill.k] ?? BookOpen;
  return (
    <Fold
      open={isOpen}
      className={`${FOLD_CARD} lw px-5 py-4 max-[900px]:px-4 ${allDone ? "ok" : ""} ${isCurrent ? "cur" : ""}`}
      summary={
        <>
          <Badge tone={allDone ? "done" : isCurrent ? "current" : "plain"}>
            {allDone ? <Check aria-hidden className="size-4" strokeWidth={3} /> : number}
          </Badge>
          <div className="b min-w-0 flex-1">
            <h3 className="my-1 flex flex-wrap items-center gap-1.5 text-[17px] font-bold">
              <Icon aria-hidden className="size-5" /> {skill.t}
              {items.length > 0 && (
                <span className="text-[13.6px] font-semibold text-muted">
                  · {done}/{items.length}
                </span>
              )}
            </h3>
            <p className="my-0 text-muted">{skill.x}</p>
          </div>
        </>
      }
    >
      <div className="b ps-[46px]">
        <div className="it mt-2 flex flex-wrap gap-1.5">
          {skill.link && (
            <a href={skill.link} className={appButton("navy")}>
              {texts.open} {arrow}
            </a>
          )}
          {skill.go && (
            <GoTo to={skill.go} variant="navy" arrow={false}>
              {texts.open}
              {!!skill.n && ` · ${texts.due(skill.n)}`}
            </GoTo>
          )}
          {items.map((item) => (
            <GoTo key={item.id} to={item.go} variant="soft" arrow={false}>
              <span className="text-start text-[13px] whitespace-normal">
                {item.done && "✓ "}
                {item.t}
              </span>
            </GoTo>
          ))}
          {lock.map((title, index) => (
            <a
              key={index}
              href="#shop"
              data-go="shop"
              aria-label={texts.trial.locked}
              title={texts.trial.locked}
              className={`paylock border-dashed ${appButton("soft")}`}
            >
              <Lock aria-hidden className="size-4 flex-none" />
              <span className="pointer-events-none blur-[3.5px] select-none">{title}</span>
            </a>
          ))}
        </div>
        {lock.length > 0 && (
          <p className="mt-2.5 mb-0 text-[13.6px]">
            <a href="#shop" data-go="shop" className="max-[900px]:leading-11">
              {texts.trial.more(lock.length)} – {texts.trial.subscribe} {arrow}
            </a>
          </p>
        )}
      </div>
    </Fold>
  );
}

/** The learning path of a level: the course week by week, and the same lessons sorted by skill. */
export function PathPage({ keeper, path }: { keeper: LessonKeeper; path: LearningPath }) {
  const texts = useTexts(PATH_TEXTS);
  const { level, course, skills, next, advice, books, percent } = path;
  const book = books && currentBook(books.map, level, books.states, path.isTrial);
  const progress = `${texts.progress}: ${percent}%`;
  return (
    <>
      <ViewTitle>
        {texts.title} <span className="de">{level}</span>
      </ViewTitle>
      <p className="text-muted">{texts.about}</p>
      <LevelBar keeper={keeper} level={level} view="learn" />
      {book && <CurrentBookCard current={book} linkToAll />}
      <Today today={path.today} />
      {level === "A1" && <PronunciationCourse />}
      {course && (
        <>
          <CourseWeeks keeper={keeper} path={path} course={course} />
          <h2 className="lpH mt-[26px] mb-1">{texts.course.library}</h2>
          <p className="mt-0 text-muted">{texts.course.libraryAbout}</p>
        </>
      )}
      <Section id="lpP">
        <b>{progress}</b>
        <Bar percent={percent} label={progress} />
        {next && !course && (
          <>
            <p className="mt-3 mb-1.5">
              <b className="inline-flex items-center gap-1.5">
                <Rocket aria-hidden className="size-5" /> {texts.nextStep}:
              </b>{" "}
              {next.st} – <German>{next.t}</German>
            </p>
            <GoTo to={next.go}>{texts.begin}</GoTo>
          </>
        )}
      </Section>
      {advice.length > 0 && (
        <Section>
          <b className="flex items-center gap-1.5">
            <Sparkles aria-hidden className="size-5" /> {texts.recommended}
          </b>
          {advice.map(({ t, it }) => (
            <div key={t}>
              <p className="mt-2.5 mb-1">{t}</p>
              <GoTo to={it.go} variant="soft">
                {it.t}
              </GoTo>
            </div>
          ))}
        </Section>
      )}
      {skills.map((skill, index) => {
        const isCurrent = next?.k === skill.k && skill.items.some((item) => !item.done);
        return (
          <Skill
            key={skill.k}
            skill={skill}
            number={index + 1}
            isCurrent={isCurrent}
            isOpen={isCurrent || (!next && index === 0)}
          />
        );
      })}
    </>
  );
}
