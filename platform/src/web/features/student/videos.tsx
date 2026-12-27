import { Clapperboard, Lock, Play } from "lucide-react";
import { useState } from "react";
import type { AppHost } from "../../app/host";
import { CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "./parts";
import { VIDEOS_TEXTS } from "./texts";

interface Video {
  id: string;
  /** Title, channel, length. */
  t: string;
  c: string;
  d?: string;
}
interface Topic {
  id: string;
  level: string;
  de: string;
  ar?: string;
  en: string;
  vids?: Video[];
}

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

export const loadVideos = async (host: AppHost) =>
  (await host.load<{ topics?: Topic[] }>("/api/me/videos").catch(() => ({ topics: [] }))).topics ?? [];

/** The picture first: the player of YouTube is only loaded for the video that is watched. */
function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const frame = "block aspect-video w-full rounded-[10px] border-0";
  return (
    <div>
      {playing ? (
        <iframe
          title={video.t}
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=de&hl=de`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className={frame}
        />
      ) : (
        <button
          type="button"
          data-id={video.id}
          aria-label={`▶ ${video.t}`}
          onClick={() => setPlaying(true)}
          className={`gvp ${frame} relative cursor-pointer overflow-hidden bg-[#111] p-0`}
        >
          <img
            src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`}
            alt=""
            loading="lazy"
            className="size-full object-cover"
          />
          <Play aria-hidden className="absolute inset-0 m-auto size-9 fill-white text-white drop-shadow-lg" />
        </button>
      )}
      <p className="mt-1.5 mb-0 wrap-anywhere">
        <German>
          <b>{video.t}</b>
        </German>
        <span className="block text-muted">{[video.c, video.d].filter(Boolean).join(" · ")}</span>
      </p>
    </div>
  );
}

function TopicVideos({ topic, number }: { topic: Topic; number: number }) {
  const { language } = useLanguage();
  const videos = topic.vids ?? [];
  return (
    <details id={`gv-${topic.id}`} className="gvt group border-0 border-t border-solid border-line">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-3 hover:bg-[#f8f9fc]">
        <span className="grid size-7 flex-none place-items-center rounded-lg bg-[#eef1f6] font-latin text-[13px] font-bold text-navy group-open:bg-gold group-open:text-deep">
          {number}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-px text-start">
          <b>
            <German>{topic.de}</German>
          </b>
          {language !== "de" && <span className="text-[13.5px] text-muted">{topic[language] || topic.en}</span>}
        </span>
        <Pill>
          <span className="inline-flex items-center gap-1.5">
            <Clapperboard aria-hidden className="size-4" /> {videos.length}
          </span>
        </Pill>
      </summary>
      <div className="grid grid-cols-2 gap-4 px-5 pb-[18px] max-[700px]:grid-cols-1">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </details>
  );
}

export function VideosPage({ host, topics, start }: { host: AppHost; topics: Topic[]; start: string | undefined }) {
  const texts = useTexts(VIDEOS_TEXTS);
  const [level, setLevel] = useState(
    () => [start, host.level].find((name) => name && host.opensLevel(name)) ?? LEVELS.find(host.opensLevel) ?? "A1",
  );
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <section className="gvl overflow-hidden rounded-[14px] bg-white shadow-[0_1px_2px_rgb(16_24_40/.05)]">
        <div className="flex flex-wrap items-start justify-between gap-3.5 px-5 py-[18px]">
          <div>
            <CardTitle>
              <Play aria-hidden className="size-5" /> {texts.heading}
            </CardTitle>
            <p className="mt-0 text-muted">{texts.intro}</p>
          </div>
          {/* biome-ignore lint/a11y/useSemanticElements: a group of buttons, not of form fields */}
          <div role="group" aria-label={texts.title} className="inline-flex gap-0.5 rounded-xl bg-[#eef1f6] p-1">
            {LEVELS.map((name) => {
              const open = host.opensLevel(name);
              return (
                <button
                  key={name}
                  type="button"
                  data-glv={name}
                  disabled={!open}
                  title={open ? undefined : texts.locked}
                  aria-pressed={open ? name === level : undefined}
                  onClick={() => setLevel(name)}
                  className={`inline-flex min-h-9 max-[900px]:min-h-11 cursor-pointer items-center gap-1 rounded-[9px] border-0 px-3.5 py-[7px] font-latin text-[14px] font-bold disabled:cursor-not-allowed ${
                    name === level
                      ? "bg-white text-navy shadow-[0_1px_4px_rgb(15_22_38/.12)]"
                      : "bg-transparent text-muted"
                  }`}
                >
                  {!open && <Lock aria-hidden className="size-3.5" />}
                  {name}
                </button>
              );
            })}
          </div>
          {!LEVELS.every(host.opensLevel) && (
            <a href="#shop" data-go="shop" className="inline-flex min-h-11 items-center gap-1.5 text-[13.6px]">
              <Lock aria-hidden className="size-4" /> {texts.unlock}
            </a>
          )}
        </div>
        {topics
          .filter((topic) => topic.level === level && topic.vids?.length)
          .map((topic, index) => (
            <TopicVideos key={topic.id} topic={topic} number={index + 1} />
          ))}
      </section>
    </>
  );
}
