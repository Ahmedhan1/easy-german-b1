import { Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { Brief } from "./brief";
import type { Manner } from "./conversation";
import { GuidePage } from "./guide-page";
import { type Bank, bestScore, type Interview, minutesOf, type Track } from "./interview";
import { closeDevices } from "./microphone";
import { SMALL, TrackIcon, TWO_COLUMNS, useTranslated, Way } from "./parts";
import { Report } from "./report";
import { Room } from "./room";
import { INTERVIEW_TEXTS } from "./texts";

function InterviewList({ bank, account }: { bank: Bank; account: number }) {
  const inLanguage = useTranslated();
  const texts = useTexts(INTERVIEW_TEXTS);
  return (
    <>
      <ViewTitle>
        <Video aria-hidden className="inline size-6 align-[-4px]" /> {texts.name}
      </ViewTitle>
      <p className="text-muted">{texts.about}</p>
      <p className={SMALL}>{texts.simulation}</p>
      {bank.guides.map(({ id, icon, t, x }) => (
        <AppCard key={id} className="mb-3.5 border-2 border-gold">
          <CardTitle>
            <TrackIcon icon={icon} /> {inLanguage(t)}
          </CardTitle>
          <p className="mt-0">{inLanguage(x)}</p>
          <Way to={`g:${id}`} look="gold">
            {texts.openGuide}
          </Way>
        </AppCard>
      ))}
      <div className={TWO_COLUMNS}>
        {bank.tracks.map((track) => {
          const best = bestScore(account, track.id);
          return (
            <AppCard key={track.id}>
              <img
                src={`/app/avatar/${track.id}.webp`}
                alt=""
                loading="lazy"
                className="float-end ms-3 h-20 w-17 rounded-2xl object-cover object-[50%_25%]"
              />
              <CardTitle>
                <TrackIcon icon={track.icon} /> {inLanguage(track.t)}
              </CardTitle>
              <p dir="ltr" lang="de" className="de mt-0 font-latin text-muted rtl:text-right">
                {track.de}
              </p>
              <p>{inLanguage(track.x)}</p>
              <p className={SMALL}>
                <Pill>{track.lv}</Pill> {texts.questions(track.q.length)} · ~{texts.minutes(minutesOf(track))} ·{" "}
                <German>{track.iv.name}</German>
                {best !== undefined && (
                  <>
                    {" "}
                    · {texts.best}:{" "}
                    <bdi dir="ltr">
                      <b>{best}</b>/100
                    </bdi>
                  </>
                )}
              </p>
              <Way to={track.id} look="gold">
                {texts.prepare}
              </Way>
            </AppCard>
          );
        })}
      </div>
    </>
  );
}

/** One interview: the briefing, the room, the report. The camera and the microphone never outlive this page. */
function OneInterview({ host, bank, track }: { host: AppHost; bank: Bank; track: Track }) {
  const keeper = host.lessons;
  const [stream, setStream] = useState<MediaStream>();
  /** Set while the conversation runs, and for its report. */
  const [manner, setManner] = useState<Manner>();
  const [interview, setInterview] = useState<Interview>();
  const open = useRef<MediaStream>(undefined);
  const recordings = useRef<string[]>([]);
  const change = (next: MediaStream | undefined) => {
    closeDevices(open.current);
    open.current = next;
    setStream(next);
  };
  useEffect(
    () => () => {
      closeDevices(open.current);
      for (const address of recordings.current) URL.revokeObjectURL(address);
    },
    [],
  );
  const parts = { track, bank, keeper };
  if (manner && interview)
    return <Report {...parts} account={host.user.id} interview={interview} feedback={manner.feedback} />;
  if (manner && stream)
    return (
      <Room
        {...parts}
        stream={stream}
        manner={manner}
        onEnd={(done) => {
          change(undefined);
          recordings.current = done.answers.map(({ recording }) => recording);
          if (done.answers.length) setInterview(done);
          else setManner(undefined);
        }}
      />
    );
  return <Brief {...parts} stream={stream} onStream={change} onEnter={setManner} />;
}

/** The interview simulator: the list, a guide (g:…) or an interview. */
export function InterviewPage({ host, bank, place }: { host: AppHost; bank: Bank; place: string | undefined }) {
  const account = host.user.id;
  const guide = bank.guides.find(({ id }) => place === `g:${id}`);
  const track = bank.tracks.find(({ id }) => id === (guide?.track ?? place));
  if (guide) return <GuidePage guide={guide} track={track} keeper={host.lessons} account={account} />;
  if (track) return <OneInterview host={host} bank={bank} track={track} />;
  return <InterviewList bank={bank} account={account} />;
}
