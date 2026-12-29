import { useEffect, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { DAY_TEXTS } from "../day/texts";
import { PLAN_TEXTS } from "./texts";
import { useVolumeName } from "./use-volume-name";
import { minutesOf, type PlanState } from "./volume";

/** The day the student is at, for accounts whose start page is not the day itself. */
export function PlanCard({ host }: { host: AppHost }) {
  const texts = useTexts(PLAN_TEXTS);
  const { time } = useTexts(DAY_TEXTS);
  const nameOf = useVolumeName();
  const [plan, setPlan] = useState<PlanState>();
  const isShown = host.plan.volumes.length > 0 && !host.hasDayPlan;
  useEffect(() => {
    if (isShown) void host.plan.load().then(setPlan, () => undefined);
  }, [host, isShown]);
  const day = plan?.days[plan.n - 1];
  if (!day) return null;
  return (
    <AppCard
      id="dpToday"
      className="my-3.5 grid grid-cols-[92px_1fr_auto] items-center gap-3.5 max-[561px]:grid-cols-[72px_1fr]"
    >
      <img src={`/${day.img}`} alt="" className="aspect-square w-full rounded-[14px] object-cover" />
      <div>
        <small className="text-muted">
          {texts.yourPlan} · {nameOf(plan.volume)}
        </small>
        <h3 className="m-0 text-[18px]">
          {texts.dayNumber(day.n)}: <bdi>{day.title}</bdi>
        </h3>
        <span className="text-muted">{time(...minutesOf(day))}</span>
      </div>
      <div className="max-[561px]:col-span-full *:w-full">
        <AppButton variant="gold" data-go="plan">
          {texts.start}
        </AppButton>
      </div>
    </AppCard>
  );
}
