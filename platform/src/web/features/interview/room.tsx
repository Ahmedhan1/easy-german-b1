import { Mic } from "lucide-react";
import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { appButton } from "../../app/ui";
import { uploadRecording } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import { German } from "../student/parts";
import { converse, createButtons, EMPTY_ROOM, GREETING, type Manner, type Scene } from "./conversation";
import { DrawnInterviewer } from "./drawn-interviewer";
import { type Bank, clock, type Interview, loudnessAt, type Question, type Track, translated } from "./interview";
import { requestFeedback } from "./load-feedback";
import type { Meter } from "./microphone";
import { animatePortrait, loadLoudness, loadPortrait, type Mood, type Portrait } from "./portrait";
import { SelfView } from "./self-view";
import { INTERVIEW_TEXTS } from "./texts";

function Photo({ portrait, name, mood }: { portrait: Portrait; name: string; mood: Mood }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvas.current ? animatePortrait(canvas.current, portrait, mood) : undefined), [portrait, mood]);
  return (
    <canvas
      ref={canvas}
      width={portrait.mask.w}
      height={portrait.mask.h}
      role="img"
      aria-label={name}
      className="ivPhoto absolute inset-0 size-full object-cover object-[50%_28%]"
    />
  );
}

const BARS = 40;
/** The voice of the student as moving bars: green while they speak. */
function VoicePicture({ meter }: { meter: Meter }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    const { width, height } = context.canvas;
    const bar = width / BARS;
    const levels: number[] = new Array(BARS).fill(0);
    let request = 0;
    const draw = () => {
      levels.push(meter.level);
      levels.shift();
      context.clearRect(0, 0, width, height);
      context.fillStyle = meter.speaking ? "#4ade80" : "#f5b700";
      levels.forEach((level, place) => {
        const high = Math.max(3, Math.min(1, level * 1.6) * height);
        context.globalAlpha = 0.35 + 0.65 * (place / BARS);
        context.fillRect(place * bar + 1, (height - high) / 2, bar - 3, high);
      });
      request = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(request);
  }, [meter]);
  return <canvas id="ivWave" ref={canvas} width={320} height={36} aria-hidden className="h-9 min-w-0 flex-1" />;
}

function Clock() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const begun = Date.now();
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - begun) / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span id="ivClock" dir="ltr" className="font-mono text-[14px] font-semibold text-[#a1f4d9]">
      {clock(seconds)}
    </span>
  );
}

/** Opens above the whole app, and is closed with the page. */
function useOpenDialog(dialog: RefObject<HTMLDialogElement | null>) {
  useLayoutEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [dialog]);
}

const ROOM_BUTTON =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[10px] border-0 px-3.5 py-[9px] text-[14px] leading-[1.2] font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#a1f4d9]";
const PHASE = {
  iv: { chip: "bg-deep/78", dot: "animate-pulse bg-gold", stage: "ring-3 ring-gold/85" },
  you: { chip: "bg-[#166534]/90", dot: "animate-pulse bg-[#86efac]", stage: "" },
  wait: { chip: "bg-deep/78", dot: "bg-[#9fb0cc]", stage: "" },
};

/** The interview itself: the interviewer, the student's camera, what is said, and the buttons. */
export function Room({
  track,
  bank,
  keeper,
  stream,
  manner,
  onEnd,
}: {
  track: Track;
  bank: Bank;
  keeper: LessonKeeper;
  stream: MediaStream;
  manner: Manner;
  /** Not called when the student leaves the page. */
  onEnd: (interview: Interview) => void;
}) {
  const { language } = useLanguage();
  const { room: texts, name } = useTexts(INTERVIEW_TEXTS);
  const [scene, setScene] = useState<Scene>(EMPTY_ROOM);
  /** Null when the photo could not be loaded. */
  const [portrait, setPortrait] = useState<Portrait | null>();
  const [translation, setTranslation] = useState(false);
  const [buttons] = useState(createButtons);
  const [meter] = useState<Meter>(() => ({ level: 0, speaking: false }));
  const dialog = useRef<HTMLDialogElement>(null);
  const conversation = useRef<AbortController>(undefined);
  const latest = useRef(scene);
  /** The loudness of the sentence that is being said, when it has a recording. */
  const sentence = useRef<string>(undefined);
  useOpenDialog(dialog);

  const [mood] = useState<Mood>(() => () => ({
    speaks: latest.current.phase === "iv",
    listens: latest.current.phase === "you",
    loudness: sentence.current ? loudnessAt(sentence.current, keeper.playedPart() ?? 1) : undefined,
  }));

  // the conversation runs once, from the opening of the room to its end
  const run = useRef(async (signal: AbortSignal) => {
    const [photo, loudness] = await Promise.all([loadPortrait(track.id).catch(() => null), loadLoudness()]);
    if (signal.aborted) return;
    setPortrait(photo);
    const { voice } = track.iv;
    return converse({
      track,
      bank,
      stream,
      manner,
      texts,
      inLanguage: (text) => translated(text, language),
      interviewer: {
        say: (german, rate) =>
          new Promise((resolve) =>
            keeper.sayParts([[voice, german]], rate, {
              onPart: (_, part) => {
                sentence.current = loudness[keeper.recordingOf(voice, part)];
              },
              onEnd: () => resolve(),
            }),
          ),
        stop: () => keeper.stopSpeaking(),
      },
      buttons,
      meter,
      show: (change) => {
        latest.current = { ...latest.current, ...change };
        setScene(latest.current);
      },
      send: async (question: Question, recording: Blob, followUp) => {
        if (recording.size < 1500) return "nothing recorded";
        const { key } = await uploadRecording(recording);
        return key ? requestFeedback({ key, track: track.id, question: question.id, followUp }, language) : "failed";
      },
      signal,
    });
  });
  const finished = useRef(onEnd);
  useEffect(() => {
    const controller = new AbortController();
    conversation.current = controller;
    let left = false;
    void run.current(controller.signal).then((interview) => {
      if (!interview) return;
      if (!left) return finished.current(interview);
      for (const { recording } of interview.answers) URL.revokeObjectURL(recording);
    });
    return () => {
      left = true;
      controller.abort();
    };
  }, []);

  const leave = () => {
    if (confirm(texts.reallyEnd)) conversation.current?.abort();
  };
  const phase = PHASE[scene.phase];
  const { iv: interviewer } = track;
  const count = track.q.length;
  return (
    <dialog
      ref={dialog}
      id="ivRoom"
      aria-label={name}
      data-ph={scene.phase}
      onCancel={(event) => {
        event.preventDefault();
        leave();
      }}
      onClose={() => conversation.current?.abort()}
      className="fixed inset-0 m-0 flex size-full max-h-none max-w-none flex-col overflow-auto border-0 bg-radial-[ellipse_at_top] from-[#233858] to-[#091321] to-80% p-0 text-white wide:grid wide:grid-cols-[minmax(0,1.5fr)_minmax(360px,1fr)] wide:grid-rows-[auto_5px_minmax(0,1fr)_auto] wide:gap-3 wide:px-[2vw] wide:pt-2.5 wide:pb-[3vh]"
    >
      <div className="col-span-full flex items-center gap-2.5 px-5 py-3.5 text-[14px] low:py-1.5">
        {scene.buttons === "answer" && (
          <span aria-hidden className="ivDot size-2.5 flex-none animate-pulse rounded-full bg-[#ef4444]" />
        )}
        <b lang="de" dir="ltr" className="de min-w-0 flex-1 truncate font-latin">
          {track.de}
        </b>
        <span id="ivN" dir="ltr">
          {scene.question > 0 && `${scene.question}/${count}`}
        </span>
        <Clock />
      </div>
      <progress
        aria-label={texts.question}
        value={scene.question}
        max={count}
        className="col-span-full block h-[5px] w-full appearance-none border-0 bg-white/13 [&::-moz-progress-bar]:bg-[#ffd04c] [&::-webkit-progress-bar]:bg-white/13 [&::-webkit-progress-value]:bg-[#ffd04c]"
      />
      <div
        id="ivStage"
        className={`relative mx-3 min-h-[130px] flex-1 overflow-hidden rounded-[20px] bg-[#1f2937] transition-shadow wide:row-span-2 wide:mx-0 ${phase.stage}`}
      >
        {portrait && (
          <Photo portrait={portrait} name={interviewer.voice === "A" ? "Interviewerin" : "Interviewer"} mood={mood} />
        )}
        {portrait === null && (
          <DrawnInterviewer voice={interviewer.voice} speaks={scene.phase === "iv"} listens={scene.phase === "you"} />
        )}
        <div
          id="ivPh"
          role="status"
          className={`absolute start-3 top-3 flex max-w-[calc(76%-32px)] items-center gap-2 rounded-full px-3 py-[7px] text-[14px] leading-[1.3] font-bold backdrop-blur-xs transition-colors ${phase.chip}`}
        >
          <span aria-hidden className={`size-2.5 flex-none rounded-full motion-reduce:animate-none ${phase.dot}`} />
          <span>{{ iv: texts.interviewer, you: texts.yourTurn, wait: texts.waiting }[scene.phase]}</span>
        </div>
        <div className="absolute start-3 bottom-[3%] rounded-xl border border-solid border-white/22 bg-deep/72 px-3.5 py-[9px] text-[13px] leading-[1.3] backdrop-blur-md">
          <b lang="de">{interviewer.name}</b>
          <br />
          {translated(interviewer.role, language)}
        </div>
        {stream.getVideoTracks().length > 0 && (
          <div
            className={`ivSelf absolute end-2.5 top-2.5 aspect-3/4 w-[24%] max-w-[150px] overflow-hidden rounded-[10px] border-2 border-solid bg-[#1f2937] shadow-[0_5px_25px_#06153452] ${scene.phase === "you" ? "border-[#4ade80] ring-3 ring-[#4ade80]/55" : "border-white/67"}`}
          >
            <SelfView stream={stream} />
          </div>
        )}
      </div>
      <div
        aria-live="polite"
        className="max-h-[31dvh] min-h-16 overflow-auto px-5 pt-4 text-center text-[16px] leading-normal text-pretty wrap-anywhere wide:max-h-full wide:self-center wide:p-6 wide:text-start wide:text-[clamp(21px,2vw,32px)] low:min-h-[42px] low:px-3 low:pt-1.5"
      >
        <div id="ivDe" lang="de" dir="ltr" className="de font-latin">
          {scene.german}
        </div>
        {translation && scene.translation && (
          <div id="ivTr" className="text-[14px] text-[#9fb0cc] wide:mt-4 wide:text-[18px]">
            {scene.translation}
          </div>
        )}
        {scene.mine && (
          <div id="ivMe" className="mt-1.5 text-[15px] text-[#a7f3d0]">
            <b className="text-[#6ee7b7]">{texts.you}:</b> <German>{scene.mine}</German>
          </div>
        )}
      </div>
      <div className="flex flex-none flex-wrap items-center justify-center gap-2 px-3 pt-2.5 pb-[max(16px,env(safe-area-inset-bottom))] wide:rounded-[18px] wide:bg-white/4 wide:p-5 low:gap-1.5 low:py-1.5">
        <div id="ivSt" role="status" className="min-h-5 w-full text-center text-[14px] text-[#fcd34d]">
          {scene.status}
        </div>
        <div
          id="ivMt"
          hidden={scene.buttons !== "answer"}
          className={`h-9 w-full max-w-[360px] items-center gap-2 ${scene.buttons === "answer" ? "flex" : "hidden"}`}
        >
          <span aria-hidden className="grid size-[30px] flex-none place-items-center rounded-full bg-[#16a34a]">
            <Mic className="size-4.5" />
          </span>
          {scene.buttons === "answer" && <VoicePicture meter={meter} />}
        </div>
        <div className="flex flex-wrap justify-center gap-2 empty:hidden wide:w-full">
          {scene.buttons === "interrupt" && (
            <button
              type="button"
              id="ivSkip"
              aria-label={`${texts.interrupt}: ${texts.stopInterviewer}`}
              onClick={() => {
                keeper.stopSpeaking();
                buttons.press("interrupt");
              }}
              className={appButton("soft")}
            >
              <Mic aria-hidden className="size-4" /> {texts.interrupt}
            </button>
          )}
          {scene.buttons === "greeting" && (
            <button
              type="button"
              id="ivHear"
              lang="de"
              onClick={() => buttons.press("greeting")}
              className={appButton("gold")}
            >
              {GREETING}
            </button>
          )}
          {scene.buttons === "answer" && (
            <>
              <button
                type="button"
                id="ivDone"
                key={`done ${scene.turn}`}
                onClick={() => buttons.press("done")}
                className={appButton("gold")}
              >
                {texts.done}
              </button>
              <button
                type="button"
                id="ivRep"
                key={`repeat ${scene.turn}`}
                onClick={() => buttons.press("repeat")}
                className={appButton("soft")}
              >
                {texts.repeat}
              </button>
            </>
          )}
        </div>
        <button
          type="button"
          id="ivSub"
          aria-pressed={translation}
          onClick={() => setTranslation(!translation)}
          className={translation ? `${ROOM_BUTTON} bg-[#a1f4d9] text-[#102b32]` : appButton("soft")}
        >
          {texts.translation}
        </button>
        <button type="button" id="ivEnd" onClick={leave} className={`${ROOM_BUTTON} bg-[#552338] text-[#ffe2e7]`}>
          {texts.end}
        </button>
      </div>
    </dialog>
  );
}
