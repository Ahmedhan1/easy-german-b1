import { memo, useEffect, useRef, useState } from "react";
import { AppButton, AppCard } from "../../app/ui";
import { loadScript } from "../../lib/external-script";
import { useTexts } from "../../lib/language";
import { Quiz } from "../lessons/quiz";
import { German } from "../student/parts";
import { choice, clock, spokenAt, type TranscriptLine, type Unit } from "./hire";
import { HEADING, SpokenLine, type StepProps, Translated, TWO_COLUMNS } from "./parts";
import { HIRE_TEXTS } from "./texts";

const PLAYER = "https://www.youtube-nocookie.com";

/** The parts of YouTube's player that are used here. */
interface Player {
  getCurrentTime: () => number | undefined;
  seekTo: (seconds: number, load: boolean) => void;
  playVideo: () => void;
  setPlaybackRate: (rate: number) => void;
  loadModule: (name: "captions") => void;
  unloadModule: (name: "captions") => void;
  setOption: (module: "captions", option: "track", track: object) => void;
  destroy: () => void;
}
interface PlayerApi {
  Player: new (place: HTMLElement, options: object) => Player;
}
declare global {
  interface Window {
    YT?: Partial<PlayerApi>;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let api: Promise<PlayerApi | undefined> | undefined;
/** Loaded once; undefined when it is blocked. */
function playerApi(): Promise<PlayerApi | undefined> {
  api ??= new Promise<PlayerApi | undefined>((resolve) => {
    const ready = () => window.YT?.Player && resolve(window.YT as PlayerApi);
    if (window.YT?.Player) return ready();
    const others = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      others?.();
      ready();
    };
    void loadScript("https://www.youtube.com/iframe_api").then((loaded) => {
      if (loaded) return;
      api = undefined;
      resolve(undefined);
    });
  });
  return api;
}

/** The player is not there until it has loaded, and refuses some orders until the film runs. */
function tell(player: Player | undefined, order: (player: Player) => void) {
  try {
    if (player) order(player);
  } catch {
    // the button does nothing then
  }
}

const Line = memo(
  ({
    line,
    number,
    word,
    onPick,
  }: {
    line: TranscriptLine;
    number: number;
    /** The word that is spoken; undefined when it is another line's turn. */
    word: number | undefined;
    onPick: (line: TranscriptLine) => void;
  }) => (
    <button
      type="button"
      data-li={number}
      data-t={line.t}
      onClick={() => onPick(line)}
      className={`hz-l block w-full cursor-pointer rounded-lg border-0 px-2 py-1 text-left font-latin text-[17px] leading-[1.7] ${word === undefined ? "bg-transparent text-[#3b4256]" : "cur bg-[#fff6d6] text-[#111]"}`}
    >
      <span className="me-2 text-[12px] text-muted tabular-nums">{clock(line.t)}</span>
      <SpokenLine text={line.x} at={word ?? -1} />
    </button>
  ),
);

const SUBTITLES = { de: "DE", ar: "عربي", en: "EN", off: "" } as const;
type Subtitles = keyof typeof SUBTITLES;

function VideoWithTranscript({ video }: { video: Unit["video"] }) {
  const texts = useTexts(HIRE_TEXTS);
  const { id, a: start, b: end, t: title, tx: lines, auto } = video;
  const frame = useRef<HTMLDivElement>(null);
  const player = useRef<Player>(undefined);
  const transcript = useRef<HTMLDivElement>(null);
  const [blocked, setBlocked] = useState(false);
  const [now, setNow] = useState({ line: -1, word: -1 });
  const [follows, setFollows] = useState(true);
  const [slow, setSlow] = useState(false);
  const [repeated, setRepeated] = useState<TranscriptLine>();
  const [subtitles, setSubtitles] = useState<Subtitles>();
  const loop = useRef<TranscriptLine>(undefined);

  useEffect(() => {
    let left = false;
    void playerApi().then((loaded) => {
      if (left || !frame.current) return;
      if (!loaded) return setBlocked(true);
      // the player takes the place of an element of its own, which React does not know
      const place = document.createElement("div");
      frame.current.append(place);
      player.current = new loaded.Player(place, {
        host: PLAYER,
        videoId: id,
        width: "100%",
        height: "100%",
        playerVars: {
          start,
          end,
          rel: 0,
          playsinline: 1,
          hl: "de",
          cc_load_policy: 0,
          modestbranding: 1,
          origin: location.origin,
        },
      });
    });
    return () => {
      left = true;
      tell(player.current, (one) => one.destroy());
      player.current = undefined;
    };
  }, [id, start, end]);

  const [play] = useState(() => (line: TranscriptLine) => {
    tell(player.current, (one) => {
      one.seekTo(line.t, true);
      one.playVideo();
    });
  });
  const [pick] = useState(() => (line: TranscriptLine) => {
    loop.current = undefined;
    setRepeated(undefined);
    play(line);
  });

  // the player does not say where it is, so it is asked before every drawing
  useEffect(() => {
    let next = 0;
    const look = () => {
      next = requestAnimationFrame(look);
      let seconds = 0;
      tell(player.current, (one) => {
        seconds = one.getCurrentTime() ?? 0;
      });
      if (loop.current && seconds >= loop.current.e) play(loop.current);
      const spoken = spokenAt(lines, seconds);
      setNow((before) => (before.line === spoken.line && before.word === spoken.word ? before : spoken));
    };
    next = requestAnimationFrame(look);
    return () => cancelAnimationFrame(next);
  }, [lines, play]);

  useEffect(() => {
    const box = transcript.current;
    const line = box?.querySelector<HTMLElement>(`[data-li="${now.line}"]`);
    if (follows && box && line) box.scrollTo({ top: line.offsetTop - box.clientHeight / 3, behavior: "smooth" });
  }, [now.line, follows]);

  function repeat() {
    const line = repeated ? undefined : lines[now.line];
    loop.current = line;
    setRepeated(line);
    if (line) play(line);
  }
  function show(choice: Subtitles) {
    setSubtitles(choice);
    tell(player.current, (one) => {
      if (choice === "off") return one.unloadModule("captions");
      one.loadModule("captions");
      one.setOption("captions", "track", {
        languageCode: "de",
        ...(choice !== "de" && { translationLanguage: { languageCode: choice } }),
      });
    });
  }

  return (
    <div className="grid items-start gap-3.5 *:min-w-0 min-[980px]:grid-cols-[1.25fr_1fr]">
      <div>
        <div
          ref={frame}
          className="aspect-video w-full overflow-hidden rounded-xl bg-black [&>*]:block [&>*]:size-full [&>*]:border-0"
        >
          {blocked && (
            <iframe
              src={`${PLAYER}/embed/${encodeURIComponent(id)}?start=${start}&end=${end}&rel=0&playsinline=1`}
              title={title}
              allow="encrypted-media; fullscreen"
              allowFullScreen
            />
          )}
        </div>
        <div className="my-2 flex flex-wrap items-center gap-1.5 text-[14px]">
          <label className="inline-flex items-center gap-1.5 max-[900px]:min-h-11">
            <input
              type="checkbox"
              id="hzF"
              checked={follows}
              onChange={({ target }) => setFollows(target.checked)}
              className="size-4.5 accent-navy max-[900px]:size-6"
            />
            {texts.video.follow}
          </label>
          <AppButton
            variant={slow ? "gold" : "soft"}
            id="hzSl"
            aria-pressed={slow}
            onClick={() => {
              setSlow(!slow);
              tell(player.current, (one) => one.setPlaybackRate(slow ? 1 : 0.75));
            }}
          >
            {texts.video.slower}
          </AppButton>
          <AppButton variant={repeated ? "gold" : "soft"} id="hzLp" aria-pressed={!!repeated} onClick={repeat}>
            {texts.video.repeat}
          </AppButton>
          <fieldset className="m-0 ms-auto flex flex-wrap items-center gap-1.5 border-0 p-0">
            <legend className="float-start me-1 p-0 font-bold">{texts.video.subtitles}:</legend>
            {(Object.keys(SUBTITLES) as Subtitles[]).map((name) => (
              <AppButton
                key={name}
                variant={subtitles === name ? "gold" : "soft"}
                data-hcc={name}
                aria-pressed={subtitles === name}
                onClick={() => show(name)}
              >
                {SUBTITLES[name] || texts.video.off}
              </AppButton>
            ))}
          </fieldset>
        </div>
        {auto && <p className="mt-0 text-[14px] text-muted">{texts.video.automatic}</p>}
      </div>
      <div>
        <p className="mt-0 mb-2 text-[14px] text-muted">{texts.video.tap}</p>
        <div
          ref={transcript}
          id="hzTx"
          lang="de"
          dir="ltr"
          className="relative max-h-[340px] overflow-auto rounded-xl border border-solid border-line bg-white p-2 min-[980px]:max-h-[460px]"
        >
          {lines.map((line, number) => (
            <Line
              key={line.t}
              line={line}
              number={number}
              word={number === now.line ? now.word : undefined}
              onPick={pick}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const Outside = ({ to, name, about }: { to: string; name: string; about: string }) => (
  <li>
    <a href={to} target="_blank" rel="noopener" className="text-navy">
      {name}
    </a>{" "}
    – <span dir="auto">{about}</span>
  </li>
);

export function OutsideLinks({ links }: { links: [name: string, address: string, about: string][] }) {
  return (
    <ul className="my-2 list-disc ps-6 text-[14px]">
      {links.map(([name, address, about]) => (
        <Outside key={address} to={address} name={name} about={about} />
      ))}
    </ul>
  );
}

export function VideoStep({ unit, keeper, onScore }: StepProps) {
  const texts = useTexts(HIRE_TEXTS);
  const [questions] = useState(() => unit.vq.map(choice));
  return (
    <>
      <AppCard className="mb-3">
        <b>{texts.video.before}:</b> <Translated {...unit.vpre} />
      </AppCard>
      <VideoWithTranscript video={unit.video} />
      <h3 className={HEADING}>{texts.video.questions}</h3>
      <Quiz
        name={`hzv-${unit.id}`}
        questions={questions}
        place={{ k: "hire", lv: "", id: unit.id }}
        byServer={false}
        keeper={keeper}
        onScore={onScore}
      />
      {unit.more.length > 0 && (
        <>
          <h3 className={HEADING}>{texts.video.more}</h3>
          <div className={TWO_COLUMNS}>
            {unit.more.map(({ id, t, ch, ar }) => (
              <AppCard key={id}>
                <iframe
                  src={`${PLAYER}/embed/${encodeURIComponent(id)}?rel=0&playsinline=1&hl=de`}
                  title={t}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="block aspect-video w-full rounded-xl border-0 bg-black"
                />
                <p className="mt-3 mb-0 text-[14px]">
                  <German>
                    <b>{t}</b> · {ch}
                  </German>
                  <br />
                  <span dir="auto" className="text-muted">
                    {ar}
                  </span>
                </p>
              </AppCard>
            ))}
          </div>
        </>
      )}
      {unit.listen.length > 0 && (
        <>
          <h3 className={HEADING}>{texts.listenDaily}</h3>
          <OutsideLinks links={unit.listen.map(({ n, url, ar }) => [n, url, ar])} />
        </>
      )}
    </>
  );
}
