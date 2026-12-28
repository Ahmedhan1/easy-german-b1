import { Play } from "lucide-react";
import { useState } from "react";
import { German } from "../student/parts";

/** A film on YouTube: its picture, and the player only after a tap. */
export function YouTubeVideo({ id, title, details }: { id: string; title: string; details: string }) {
  const [playing, play] = useState(false);
  const look = "block aspect-video w-full rounded-[10px] border-0";
  return (
    <div>
      {playing ? (
        <iframe
          className={`ytbox ${look}`}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=de&hl=de`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          aria-label={`▶ ${title}`}
          onClick={() => play(true)}
          className={`gvp relative cursor-pointer overflow-hidden bg-[#111] p-0 text-white ${look}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
          <Play aria-hidden className="relative mx-auto size-8 fill-current" />
        </button>
      )}
      <p className="mt-1.5 mb-0 text-[14px]">
        <German>
          <b>{title}</b>
          <br />
          <span className="text-muted">{details}</span>
        </German>
      </p>
    </div>
  );
}
