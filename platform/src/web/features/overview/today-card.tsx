import { ChevronLeft, ChevronRight, Rocket } from "lucide-react";
import { useEffect, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, CardTitle } from "../../app/ui";
import { ACCOUNT_TEXTS } from "../../frame/frame-texts";
import { MENU_TEXTS } from "../../frame/menu-texts";
import { STUDY_TEXTS } from "../../frame/study-texts";
import { useLanguage, useTexts } from "../../lib/language";
import { PATH_TEXTS } from "../path/texts";
import { German } from "../student/parts";
import type { Today } from "./today";

const Forward = () => {
  const Arrow = useLanguage().language === "ar" ? ChevronLeft : ChevronRight;
  return <Arrow aria-hidden className="size-4 flex-none" />;
};
const LOOK = "border-2 border-gold bg-linear-135 from-[#fff9e6] to-white";

/** What to do next, and how today is going; for a free trial that is done, the packages. */
export function TodayCard({ host }: { host: AppHost }) {
  const [today, setToday] = useState<Today | null>();
  useEffect(() => {
    let isOpen = true;
    host
      .today()
      .catch(() => null)
      .then((loaded) => isOpen && setToday(loaded));
    return () => {
      isOpen = false;
    };
  }, [host]);
  return (
    <div id="todaySlot" className="my-3.5">
      {today === undefined && <span className="skel block min-h-[180px]" />}
      {today === null && <ToLessons variant="navy" />}
      {today?.kind === "taster" && <TasterDone />}
      {today?.kind === "next" && <NextStep today={today} />}
    </div>
  );
}

const ToLessons = ({ variant }: { variant: "navy" | "soft" }) => (
  <AppButton variant={variant} data-go="learn">
    {useTexts(MENU_TEXTS).places.learn}
  </AppButton>
);

function TasterDone() {
  const texts = useTexts(ACCOUNT_TEXTS).taster;
  return (
    <AppCard id="tasterUp" className={LOOK}>
      <CardTitle>{texts.title}</CardTitle>
      <p className="mt-0 mb-4">{texts.about}</p>
      <a className={`btn gold ${appButton("gold")}`} href="#shop" data-go="shop">
        {texts.packages} <Forward />
      </a>
    </AppCard>
  );
}

function NextStep({ today }: { today: Extract<Today, { kind: "next" }> }) {
  const texts = useTexts(STUDY_TEXTS);
  const path = useTexts(PATH_TEXTS);
  const { level, percent, next, waiting, streak, goal, done, due } = today;
  const [days, inARow] = path.streak(streak);
  return (
    <AppCard id="todayC" className={LOOK}>
      <CardTitle>
        <Rocket aria-hidden className="size-5 flex-none" /> {texts.today}: {texts.todayX}
      </CardTitle>
      {next && (
        <p className="mt-0 mb-2">
          <b>{next.step}</b> – <German>{next.title}</German>
        </p>
      )}
      {!next && waiting && <p className="mt-0 mb-2">{waiting}</p>}
      <div className="mt-2 mb-2.5">
        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${texts.progress} ${level}`}
          className="h-2.5 overflow-hidden rounded-full bg-[#e6e9f0]"
        >
          <i className="block h-full rounded-full bg-gold" style={{ width: `${percent}%` }} />
        </div>
        <small className="text-[13.6px] text-muted">
          {texts.progress} {level}: {percent}%
        </small>
      </div>
      <div className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]">
        <span>
          🔥 <b>{days}</b> {inARow}
        </span>
        <span aria-hidden>·</span>
        <span className="inline-flex items-center gap-1.5">
          {texts.goal}:{" "}
          <span role="img" aria-label={path.goalDone(done, goal)} className="inline-flex gap-1">
            {Array.from({ length: goal }, (_, index) => (
              <i key={index} className={`size-2.5 rounded-full ${index < done ? "bg-gold" : "bg-[#dfe4ee]"}`} />
            ))}
          </span>
        </span>
        {due > 0 && (
          <AppButton variant="soft" data-lgo='["words"]'>
            {path.due(due)}
          </AppButton>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {next && (
          <button type="button" data-lgo={JSON.stringify(next.go)} className={`btn gold ${appButton("gold")}`}>
            {texts.go} <Forward />
          </button>
        )}
        <ToLessons variant="soft" />
      </div>
    </AppCard>
  );
}
