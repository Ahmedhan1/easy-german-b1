import { Award, GraduationCap, Hourglass } from "lucide-react";
import type { AppHost } from "../../app/host";
import { AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { shortDay } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { SpeakingFeedback, WritingFeedback } from "./feedback";
import type { SpeakingFeedbackData, WritingFeedbackData } from "./feedback-data";
import { German } from "./parts";
import { PLACEMENT_TEXTS } from "./texts";

interface Placement {
  review: string;
  level: string;
  created: string;
  cert_id?: string | null;
  final?: { level?: string; start?: string; total?: number; note?: string; points?: Record<string, number> } | null;
  ai?: { writing?: WritingFeedbackData; speaking?: SpeakingFeedbackData } | null;
}

export const loadPlacement = async (host: AppHost) =>
  (await host.load<{ placement: Placement | null }>("/api/me/placement")).placement;

const Fact = ({ label, value }: { label: string; value: string }) => (
  <AppCard>
    <small className="text-[13.6px] text-muted">{label}</small>
    <b dir="ltr" className="block font-latin text-[30px]/[1.2] font-extrabold text-navy">
      {value}
    </b>
  </AppCard>
);

export function PlacementResult({ host, placement }: { host: AppHost; placement: Placement | null }) {
  const { language } = useLanguage();
  const texts = useTexts(PLACEMENT_TEXTS);

  if (!placement)
    return (
      <>
        <ViewTitle>{texts.title}</ViewTitle>
        <AppCard>
          <p>{host.subscribed ? texts.studying(host.level || "A1") : texts.none}</p>
          <a className={appButton(host.subscribed ? "soft" : "gold")} href="/test/">
            {texts.start}
          </a>
        </AppCard>
      </>
    );
  if (placement.review !== "released")
    return (
      <>
        <ViewTitle>{texts.title}</ViewTitle>
        <AppCard>
          <Hourglass aria-hidden className="inline size-5 align-text-bottom" /> {texts.pending}
        </AppCard>
        <div aria-hidden className="pointer-events-none mt-3.5 blur-[6px] select-none">
          <AppCard>
            <CardTitle>
              <German>Einstufungstest · ██</German>
            </CardTitle>
            <p dir="ltr">Hören ██ / 25 · Lesen ██ / 25 · Schreiben ██ / 25 · Sprechen ██ / 25</p>
          </AppCard>
        </div>
      </>
    );

  const { points = {}, ...final } = placement.final ?? {};
  return (
    <>
      <ViewTitle
        action={
          placement.cert_id && (
            <a
              className={appButton("gold")}
              href={`/cert/?id=${encodeURIComponent(placement.cert_id)}`}
              target="_blank"
              rel="noopener"
            >
              <Award aria-hidden className="size-5" /> {texts.certificate}
            </a>
          )
        }
      >
        {texts.title}
      </ViewTitle>
      <div className="kp grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-2">
        <Fact label={texts.level} value={final.level || placement.level} />
        <Fact label={texts.from} value={final.start ?? ""} />
        <Fact label={texts.total} value={`${final.total ?? "-"}/100`} />
        <Fact label={shortDay(placement.created, language)} value="✓" />
      </div>
      <AppCard className="mt-3.5">
        <CardTitle>{texts.points}</CardTitle>
        <dl className="m-0 grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2">
          {Object.entries(points).map(([skill, value]) => (
            <div key={skill} className="contents">
              <dt lang="de" className="font-latin font-bold">
                {skill}
              </dt>
              <dd className="m-0">
                <progress
                  max={25}
                  value={value}
                  aria-label={skill}
                  className="block h-2.5 w-full appearance-none overflow-hidden rounded-[10px] border-0 bg-[#e9ecf4] [&::-moz-progress-bar]:bg-gold [&::-webkit-progress-bar]:bg-[#e9ecf4] [&::-webkit-progress-value]:bg-gold"
                />
              </dd>
              <dd dir="ltr" className="m-0 font-latin">
                {String(value).replace(".", ",")} / 25
              </dd>
            </div>
          ))}
        </dl>
        {final.note && (
          <section className="mt-3.5 rounded-[14px] border border-solid border-[#bfe6d0] bg-[#f3fbf6] p-[18px]">
            <h4 className="mt-0 mb-2 flex items-center gap-2 text-[16px] font-bold text-success">
              <GraduationCap aria-hidden className="size-5" /> {texts.note}
            </h4>
            {final.note}
          </section>
        )}
        <WritingFeedback data={placement.ai?.writing} />
        <SpeakingFeedback data={placement.ai?.speaking} />
      </AppCard>
    </>
  );
}
