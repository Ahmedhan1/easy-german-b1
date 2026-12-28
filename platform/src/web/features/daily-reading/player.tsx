import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { stopRecording } from "./parts";
import { READING_TEXTS } from "./texts";

const SPEEDS = [1, 0.85, 0.7];

/** Plays the recordings of a text one after the other; the first one is the title, the others the paragraphs. */
export function Player({
  files,
  onStart,
  onPart,
}: {
  files: string[];
  /** Before the sound starts, so that nothing else speaks. */
  onStart: () => void;
  /** The recording that plays; -1 at the end. */
  onPart: (part: number) => void;
}) {
  const texts = useTexts(READING_TEXTS);
  const sound = useRef<HTMLAudioElement>(null);
  const [part, setPart] = useState(0);
  const [running, setRunning] = useState(false);
  const [within, setWithin] = useState(0);
  const [speed, setSpeed] = useState(0);

  const toggle = () => {
    const audio = sound.current;
    if (!audio) return;
    if (!audio.paused) return audio.pause();
    stopRecording();
    onStart();
    onPart(part);
    audio.playbackRate = SPEEDS[speed] ?? 1;
    audio.play().catch(() => setRunning(false));
  };
  const next = () => {
    const following = part + 1 < files.length ? part + 1 : 0;
    setPart(following);
    setWithin(0);
    if (!following) {
      setRunning(false);
      onPart(-1);
    }
  };
  // the recording that has just been chosen goes on by itself, but not the first one again
  useEffect(() => {
    const audio = sound.current;
    if (!part || !audio) return;
    onPart(part);
    audio.play().catch(() => setRunning(false));
  }, [part, onPart]);
  useEffect(() => {
    if (sound.current) sound.current.playbackRate = SPEEDS[speed] ?? 1;
  }, [speed]);

  const Icon = running ? Pause : Play;
  const BUTTON = "min-h-11 cursor-pointer rounded-[11px] border-0 text-[15.2px] font-bold";
  return (
    <div
      id="mgPlay"
      className="sticky top-2 z-20 mb-4 flex items-center gap-2.5 rounded-2xl bg-[#0b1222] px-2.5 py-2 text-white shadow-[0_8px_24px_rgb(11_18_34/.22)]"
    >
      {/* biome-ignore lint/a11y/useMediaCaption: the text that is read out stands below */}
      <audio
        ref={sound}
        src={`/api/mag/${files[part]}`}
        preload="none"
        onPlay={() => setRunning(true)}
        onPause={() => setRunning(false)}
        onTimeUpdate={({ currentTarget: { currentTime, duration } }) =>
          setWithin(duration ? currentTime / duration : 0)
        }
        onLoadedMetadata={({ currentTarget }) => {
          currentTarget.playbackRate = SPEEDS[speed] ?? 1;
        }}
        onEnded={next}
      />
      <button
        type="button"
        aria-pressed={running}
        onClick={toggle}
        className={`pl ${BUTTON} inline-flex items-center gap-2 bg-gold px-4 text-[#0b1222]`}
      >
        <Icon aria-hidden className="size-4 fill-current" /> {running ? texts.pause : texts.listenToText}
      </button>
      <div aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-md bg-[#22304f]">
        <div className="h-full bg-gold" style={{ width: `${((part + within) / files.length) * 100}%` }} />
      </div>
      <button
        type="button"
        dir="ltr"
        aria-label={`${texts.speed}: ${SPEEDS[speed]}×`}
        onClick={() => setSpeed((speed + 1) % SPEEDS.length)}
        className={`sp ${BUTTON} min-w-[58px] bg-[#22304f] px-3 text-white`}
      >
        {SPEEDS[speed]}×
      </button>
    </div>
  );
}
