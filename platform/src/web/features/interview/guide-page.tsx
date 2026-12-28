import { useState } from "react";
import { AppCard, CardTitle, ViewTitle } from "../../app/ui";
import type { LessonKeeper } from "../lessons/lessons";
import { German } from "../student/parts";
import { type Guide, isTicked, type Track, tick } from "./interview";
import { BackToList, SayButton, SMALL, Tick, TrackIcon, TWO_COLUMNS, useTranslated, Way } from "./parts";

const Source = ({ address }: { address: string }) => (
  <a href={address} target="_blank" rel="noopener nofollow" className="text-[14px]">
    {new URL(address).hostname.replace(/^www\./, "")} ↗
  </a>
);

/** What to know before applying: a summary of public sources, with links to them. */
export function GuidePage({
  guide,
  track,
  keeper,
  account,
}: {
  guide: Guide;
  /** The interview that belongs to it. */
  track: Track | undefined;
  keeper: LessonKeeper;
  account: number;
}) {
  const inLanguage = useTranslated();
  const ready = guide.sections.find(({ ck }) => ck)?.ck ?? [];
  const [ticked, setTicked] = useState(() => ready.map((_, item) => isTicked(account, guide.id, item)));
  const LIST = "my-3 ps-6 [&>li]:mb-1";
  return (
    <>
      <ViewTitle action={<BackToList />}>
        <TrackIcon icon={guide.icon} /> {inLanguage(guide.t)}
      </ViewTitle>
      <p className="text-muted">{inLanguage(guide.x)}</p>
      <AppCard tone="hint" className="mb-3.5">
        <p className="m-0 text-[14px] text-muted">ℹ️ {inLanguage(guide.note)}</p>
      </AppCard>
      {guide.sections.map(({ h, li, ol, co, rp, ck, src }) => (
        <AppCard key={h.en} className="mb-3.5">
          <CardTitle>{inLanguage(h)}</CardTitle>
          {li && (
            <ul className={`list-disc ${LIST}`}>
              {li.map((item) => (
                <li key={item.en}>{inLanguage(item)}</li>
              ))}
            </ul>
          )}
          {ol && (
            <ol className={`list-decimal ${LIST}`}>
              {ol.map((item) => (
                <li key={item.en}>{inLanguage(item)}</li>
              ))}
            </ol>
          )}
          {co && (
            <div className={TWO_COLUMNS}>
              {co.map(({ n, x, src }) => (
                <div key={n} className="rounded-[10px] border border-solid border-line p-3">
                  <b dir="ltr">{n}</b>
                  <p className="my-1.5 text-[14px] text-muted">{inLanguage(x)}</p>
                  <Source address={src} />
                </div>
              ))}
            </div>
          )}
          {rp && (
            <ul className={`ivRp list-disc ${LIST}`}>
              {rp.map(({ de, t }) => (
                <li key={de}>
                  <German>{de}</German> <SayButton keeper={keeper} text={de} />
                  <br />
                  <small className="text-[13.6px] text-muted">{inLanguage(t)}</small>
                </li>
              ))}
            </ul>
          )}
          {ck?.map((item, place) => (
            <Tick
              key={item.en}
              item={`${guide.id}:${place}`}
              checked={!!ticked[place]}
              onChange={(on) => {
                tick(account, guide.id, place, on);
                setTicked(ticked.with(place, on));
              }}
            >
              {inLanguage(item)}
            </Tick>
          ))}
          {src && (
            <p className={`mb-0 flex flex-wrap gap-x-3 ${SMALL}`}>
              {src.map((address) => (
                <Source key={address} address={address} />
              ))}
            </p>
          )}
        </AppCard>
      ))}
      {track && (
        <Way to={track.id} look="gold">
          <TrackIcon icon={track.icon} /> {inLanguage(track.t)}
        </Way>
      )}
    </>
  );
}
