import { type ReactNode, StrictMode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { animatePortrait, loadPortrait, type Portrait } from "../../features/interview/portrait";
import { reportError } from "../../lib/telemetry";
import { type Call, type CallOptions, type CallState, createCall, MEASURED, type Turn } from "./call";
import "./lab.css";
import { loadVoice } from "./voice";

/** The team tries the spoken interview with Frau Schulz here before students get it. */
interface Track {
  id: string;
  de: string;
  lv: string;
}
interface Lab {
  tracks: Track[];
  problem?: string;
}
const PROBLEMS = {
  team: "الصفحة دي للفريق بس: ادخل بحساب المعاينة أو سجّل دخول الأدمن في نفس المتصفح.",
  closed: "مش قادر أفتح النموذج دلوقتي.",
  assistant: "الذكاء الاصطناعي مش متاح دلوقتي (مفيش مفتاح Groq شغّال).",
  notAllowed: "محتاجين إذن الميكروفون: اسمح بيه من إعدادات المتصفح وجرّب تاني.",
  noMicrophone: "مفيش ميكروفون شغّال على الجهاز ده.",
  noVoice: "صوت Piper ما اتحمّلش، هنستخدم صوت الجهاز.",
};
const STATES: Record<CallState, string> = {
  idle: "",
  speaking: "Frau Schulz spricht · Sie können jederzeit unterbrechen",
  listening: "Ich höre Ihnen zu …",
  thinking: "Einen Moment …",
  done: "Gespräch beendet",
};
const LEVELS = ["A1", "A2", "B1", "B2"];
const MODELS = [
  ["", "الافتراضي (إعدادات الموقع)"],
  ["openai/gpt-oss-20b", "gpt-oss-20b"],
  ["openai/gpt-oss-120b", "gpt-oss-120b"],
  ["qwen/qwen3.8-27b", "qwen3.8-27b (preview)"],
] as const;
/** Frau Schulz is a woman: an interview whose portrait shows a man gets the one of the call centre. */
const faceOf = (track: string) => (["callcenter", "visum", "studium"].includes(track) ? track : "callcenter");

async function openLab(): Promise<Lab> {
  const response = await fetch("/api/me/ivchat").catch(() => null);
  if (response?.status === 401) {
    location.href = "/account/?next=/lab/interview/";
    return { tracks: [] };
  }
  const result = (await response?.json().catch(() => null)) as {
    ok?: boolean;
    error?: string;
    ai?: boolean;
    tracks?: Track[];
  } | null;
  if (!result?.ok) return { tracks: [], problem: result?.error === "preview" ? PROBLEMS.team : PROBLEMS.closed };
  return { tracks: result.tracks ?? [], ...(!result.ai && { problem: PROBLEMS.assistant }) };
}

const CARD = "mb-4 rounded-[18px] border border-[#22314f] bg-[#131d33] p-[18px]";
const NOTE = "my-2 leading-[1.7] text-[#afc3e8]";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]";

function Choice({ id, name, children, ...select }: { id: string; name: string } & React.ComponentProps<"select">) {
  return (
    <label className="flex min-w-0 flex-[1_1_200px] flex-col gap-1.5 text-[14px]">
      {name}
      <select
        id={id}
        className={`min-h-11 max-w-full rounded-[10px] border border-[#34476e] bg-[#0e1629] px-2.5 text-[#e8edf7] ${FOCUS}`}
        {...select}
      >
        {children}
      </select>
    </label>
  );
}

function Preparation({ lab, onCall }: { lab: Lab | undefined; onCall: (call: Call, track: Track) => void }) {
  const [chosen, setChosen] = useState("");
  const [level, setLevel] = useState("B1");
  const [voice, setVoice] = useState<CallOptions["voice"]>("piper");
  const [model, setModel] = useState("");
  const [loading, setLoading] = useState("");
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);
  const tracks = lab?.tracks ?? [];
  const track = tracks.find(({ id }) => id === chosen) ?? tracks[0];
  const problem = lab?.problem ?? failure;

  const start = async () => {
    if (!track) return;
    setBusy(true);
    setFailure("");
    const options = { track: track.id, level, model, voice };
    const call = createCall(options);
    Object.assign(window, { __lab: call.seen });
    try {
      await call.open();
    } catch (error) {
      const isRefused = error instanceof DOMException && error.name === "NotAllowedError";
      setFailure(isRefused ? PROBLEMS.notAllowed : PROBLEMS.noMicrophone);
      return setBusy(false);
    }
    if (voice === "piper") {
      const megabytes = (bytes: number) => Math.round(bytes / 1_048_576) || "?";
      try {
        call.seen.voiceLoad = await loadVoice((received, total) =>
          setLoading(`بنحمّل صوت Frau Schulz … ${megabytes(received)} / ${megabytes(total)} MB`),
        );
      } catch (error) {
        call.seen.voice = "browser";
        setLoading(PROBLEMS.noVoice);
        call.note("piperFail", { e: String(error) });
      }
    }
    onCall(call, track);
  };

  return (
    <section
      id="lsetup"
      className={`${CARD} grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] items-start gap-5 max-[641px]:grid-cols-1`}
    >
      <div
        id="lpre"
        aria-hidden
        className="aspect-4/5 overflow-hidden rounded-2xl bg-[#0e1629] shadow-[0_10px_30px_rgb(0_0_0/.35)] max-[641px]:mx-auto max-[641px]:w-[150px]"
      >
        {track && <img src={`/app/avatar/${faceOf(track.id)}.webp`} alt="" className="size-full object-cover" />}
      </div>
      <div>
        <h1 className="mt-0 mb-1.5 text-[22px] font-bold">مقابلة بالكلام مع Frau Schulz</h1>
        <p className={NOTE}>
          مكالمة طبيعية بالألماني: هي بتتكلم وانت بترد بصوتك، من غير زراير. تقدر تقاطعها في أي لحظة فتسكت وتسمعك،
          وتسألها أي سؤال، وهي فاكرة كل اللي اتقال. صوتك بيتحوّل لنص على السيرفر بتاعنا (Groq Whisper) ولا يُسجَّل ولا يُخزَّن.
        </p>
        <div className="my-3 flex flex-wrap gap-3">
          <Choice id="ltrack" name="المقابلة" value={track?.id} onChange={({ target }) => setChosen(target.value)}>
            {tracks.map(({ id, de, lv }) => (
              <option key={id} value={id}>{`${de} (${lv})`}</option>
            ))}
          </Choice>
          <Choice id="llevel" name="المستوى" value={level} onChange={({ target }) => setLevel(target.value)}>
            {LEVELS.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Choice>
        </div>
        <details className="ladv mt-1 mb-2 text-[#afc3e8]">
          <summary className={`flex min-h-11 cursor-pointer items-center text-[14px] ${FOCUS}`}>إعدادات للفريق</summary>
          <div className="my-3 flex flex-wrap gap-3">
            <Choice
              id="lvoice"
              name="صوت Frau Schulz"
              value={voice}
              onChange={({ target }) => setVoice(target.value === "piper" ? "piper" : "browser")}
            >
              <option value="piper">Piper (في المتصفح، نفس الصوت على كل جهاز)</option>
              <option value="browser">صوت الجهاز (speechSynthesis)</option>
            </Choice>
            <Choice id="lmodel" name="موديل Groq" value={model} onChange={({ target }) => setModel(target.value)}>
              {MODELS.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </Choice>
          </div>
        </details>
        <p id="lload" role="status" className={NOTE}>
          {loading}
        </p>
        <button
          id="lstart"
          type="button"
          disabled={!track || busy || Boolean(lab?.problem)}
          onClick={() => void start()}
          className={`min-h-[52px] cursor-pointer rounded-full bg-[#f5c542] px-7 text-[17px] font-bold text-[#0b1222] disabled:cursor-default disabled:opacity-55 ${FOCUS}`}
        >
          ابدأ المكالمة
        </button>
        <p className="mt-2 text-[13px] text-[#8fa3c8]">استخدم سماعات إن أمكن، حتى لا يعود صوتها إلى الميكروفون.</p>
        <p id="lerr" role="alert" hidden={!problem} className="my-2 text-[#ff8a8a]">
          {problem}
        </p>
      </div>
    </section>
  );
}

function Face({ call }: { call: Call }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [portrait, setPortrait] = useState<Portrait | null>(null);
  const { seen } = call;
  useEffect(() => {
    loadPortrait(faceOf(seen.track)).then(setPortrait, (error) => call.note("avatarFail", { e: String(error) }));
  }, [call, seen]);
  useEffect(() => {
    if (!portrait || !canvas.current) return;
    // the jaw follows the loudness of her voice; a voice of the device cannot be measured
    const isMeasured = seen.voice === "piper";
    return animatePortrait(canvas.current, portrait, () => ({
      speaks: seen.state === "speaking",
      loudness: isMeasured ? Math.min(1, seen.outRms * 7) : undefined,
      listens: seen.state === "listening",
    }));
  }, [portrait, seen]);
  if (portrait)
    return (
      <canvas
        ref={canvas}
        width={portrait.mask.w}
        height={portrait.mask.h}
        aria-hidden
        className="absolute inset-0 size-full object-cover"
      />
    );
  return (
    <div
      aria-hidden
      className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_40%_35%,#5b7bd5,#22346b)] text-[44px] font-extrabold text-white"
    >
      FS
    </div>
  );
}

const two = (value: number) => String(Math.floor(value)).padStart(2, "0");
function Clock({ isRunning }: { isRunning: boolean }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => setSeconds((passed) => passed + 1), 1000);
    return () => clearInterval(timer);
  }, [isRunning]);
  return <>{`${two(seconds / 60)}:${two(seconds % 60)}`}</>;
}
function Meter({ call }: { call: Call }) {
  const [level, setLevel] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setLevel(Math.min(100, Math.round(call.seen.micRms * 400))), 50);
    return () => clearInterval(timer);
  }, [call]);
  return (
    <progress
      id="lmeter"
      value={level}
      max={100}
      className="h-1.5 w-[84px] appearance-none overflow-hidden rounded-full bg-[#22314f] [&::-moz-progress-bar]:bg-[#34d399] [&::-webkit-progress-bar]:bg-[#22314f] [&::-webkit-progress-value]:bg-[#34d399]"
    />
  );
}

const HEADS = ["#", "VAD end", "STT", "LLM 1st", "TTS 1st", "mouth→ear", "barge-in stop", "tokens"];
const inMs = (value: number | undefined) => (value === undefined ? "–" : `${Math.round(value)} ms`);
function Times({ turns }: { turns: Turn[] }) {
  const cell = "whitespace-nowrap border-b border-[#22314f] px-1.5 py-1 text-right";
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: a wide table has to be scrolled with the keyboard, too
    <section tabIndex={0} aria-label="القياسات لكل دور" className={`overflow-x-auto ${FOCUS}`}>
      <table id="ltimes" dir="ltr" className="w-full border-collapse text-[12px]">
        <thead>
          <tr>
            {HEADS.map((head) => (
              <th key={head} className={cell}>
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {turns.map((turn) => (
            <tr key={turn.n}>
              <td className={cell}>{turn.n}</td>
              {MEASURED.map((name) => (
                <td key={name} className={cell}>
                  {inMs(turn[name])}
                </td>
              ))}
              <td className={cell}>{turn.server?.usage ? `${turn.server.usage.in}+${turn.server.usage.out}` : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const PILL = "absolute rounded-full bg-[rgb(8_13_26/.62)] text-white backdrop-blur-[6px]";
const RINGS: Partial<Record<CallState, string>> = {
  speaking: "shadow-[0_0_0_3px_rgb(245_197_66/.85),0_18px_50px_rgb(0_0_0/.45)]",
  listening: "shadow-[0_0_0_3px_rgb(52_211_153/.85),0_18px_50px_rgb(0_0_0/.45)]",
};
const PILLS: Partial<Record<CallState, string>> = { speaking: "text-[#f5c542]", listening: "text-[#34d399]" };

function Side({ id, title, isOpen, children }: { id: string; title: string; isOpen: boolean; children: ReactNode }) {
  return (
    <div
      id={id}
      hidden={!isOpen}
      className="w-full max-w-[560px] rounded-2xl border border-[#22314f] bg-[#131d33] px-3.5 py-3"
    >
      <h2 className="mt-0.5 mb-2 text-[15px] font-bold text-[#afc3e8]">{title}</h2>
      {children}
    </div>
  );
}

function Room({ call, track }: { call: Call; track: Track }) {
  const [side, setSide] = useState({ lside: false, lmside: false });
  const { state, subtitle, hist, turns, greeting, problem } = call.seen;
  const end = useRef<HTMLLIElement>(null);
  const count = hist.length;
  useEffect(() => {
    if (count) end.current?.scrollIntoView({ block: "nearest" });
  }, [count]);
  const opener = (id: "ltog" | "lmtog", panel: "lside" | "lmside", name: string) => (
    <button
      id={id}
      type="button"
      aria-expanded={side[panel]}
      aria-controls={panel}
      onClick={() => setSide((open) => ({ ...open, [panel]: !open[panel] }))}
      className={`min-h-12 cursor-pointer rounded-full border border-[#34476e] bg-[#131d33] px-[18px] text-[14px] aria-expanded:bg-[#22314f] ${FOCUS}`}
    >
      {name}
    </button>
  );
  return (
    <section id="lroom" className="flex flex-col items-center gap-3">
      <div
        id="lstage"
        className={`relative aspect-4/5 max-h-[calc(100svh-190px)] w-full max-w-[560px] overflow-hidden rounded-[22px] bg-[#0e1629] transition-shadow duration-200 motion-reduce:transition-none ${RINGS[state] ?? "shadow-[0_0_0_2px_#22314f,0_18px_50px_rgb(0_0_0/.45)]"}`}
      >
        <Face call={call} />
        <div dir="ltr" className={`${PILL} top-3 left-3 px-[11px] py-[5px] text-[13px]`}>
          <b>Frau Schulz</b> <span className="text-[#afc3e8]">· {track.de}</span>
        </div>
        <div dir="ltr" aria-hidden className={`${PILL} top-3 right-3 px-[11px] py-[5px] text-[13px] tabular-nums`}>
          <Clock isRunning={state !== "done"} />
        </div>
        <div
          id="lstate"
          role="status"
          dir="ltr"
          lang="de"
          className={`absolute top-[52px] left-1/2 max-w-[calc(100%-24px)] -translate-x-1/2 truncate rounded-full bg-[rgb(8_13_26/.7)] px-3.5 py-1.5 text-[13px] font-semibold backdrop-blur-[6px] empty:hidden ${PILLS[state] ?? ""}`}
        >
          {STATES[state]}
        </div>
        <p
          id="lsub"
          dir="ltr"
          lang="de"
          className="absolute inset-x-0 bottom-0 m-0 bg-[linear-gradient(to_top,rgb(5_9_20/.92)_0%,rgb(5_9_20/.75)_55%,rgb(5_9_20/0)_100%)] px-[18px] pt-12 pb-[54px] text-center text-[19px]/[1.45] wrap-anywhere text-white [text-shadow:0_1px_2px_rgb(0_0_0/.6)] empty:hidden"
        >
          {subtitle}
        </p>
        <div
          aria-hidden
          className={`${PILL} bottom-3 left-3 flex items-center gap-2 px-2.5 py-[5px] text-[12px] text-[#cfe0ff]`}
        >
          <span>أنت</span>
          <Meter call={call} />
        </div>
      </div>
      {problem && (
        <p role="alert" className="my-2 text-[#ff8a8a]">
          {problem}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {opener("ltog", "lside", "نص المكالمة")}
        <button
          id="lend"
          type="button"
          disabled={state === "done"}
          onClick={call.finish}
          className={`min-h-14 cursor-pointer rounded-full bg-[#dc2626] px-[26px] text-[15px] font-bold text-white shadow-[0_8px_22px_rgb(220_38_38/.35)] disabled:cursor-default disabled:opacity-55 ${FOCUS}`}
        >
          إنهاء المكالمة
        </button>
        {opener("lmtog", "lmside", "القياسات")}
      </div>
      <Side id="lside" title="نص المكالمة" isOpen={side.lside}>
        <ol
          id="llog"
          dir="ltr"
          lang="de"
          className="flex max-h-[40vh] list-none flex-col gap-2 overflow-auto p-0 text-left"
        >
          {hist.map(({ r, t, cut }, index) => (
            <li
              key={index}
              ref={index === count - 1 ? end : undefined}
              className={`max-w-[92%] rounded-xl px-3 py-2 leading-normal wrap-anywhere ${r === "iv" ? "self-start bg-[#1c2b4d]" : "self-end bg-[#123b2e]"}`}
            >
              {t}
              {cut && <span className="text-[12px] text-[#f5c542]"> ⟂ unterbrochen</span>}
            </li>
          ))}
        </ol>
      </Side>
      <Side id="lmside" title="القياسات لكل دور" isOpen={side.lmside}>
        <Times turns={[greeting, ...turns]} />
      </Side>
    </section>
  );
}

const LATENCIES = {
  vad: "VAD end",
  stt: "STT",
  llm: "LLM first",
  tts: "TTS first",
  m2e: "mouth→ear",
  barge: "barge-in stop",
};
function ReportCard({ call }: { call: Call }) {
  const box = useRef<HTMLElement>(null);
  const { report } = call.seen;
  useEffect(() => {
    if (report) box.current?.scrollIntoView({ block: "start" });
  }, [report]);
  const list = (title: string, items: ReactNode[] | undefined, isGerman = false) =>
    items?.length ? (
      <>
        <h3 className="mt-4 mb-1 text-[17px] font-bold">{title}</h3>
        <ul dir={isGerman ? "ltr" : undefined} className="list-disc ps-6 leading-[1.7]">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </>
    ) : null;
  const { ok, rep = {}, lat } = report ?? {};
  return (
    <section id="lreport" ref={box} className={`${CARD} mt-4`}>
      <h2 className="mt-0 mb-2 text-[20px] font-bold">التقرير</h2>
      {!report && <p role="status">بنجهّز التقرير …</p>}
      {report && !ok && <p>مش قادر أعمل التقرير دلوقتي.</p>}
      {ok && (
        <>
          <p>
            <b>{rep.cefr}</b> · {rep.score}/100
          </p>
          <div className="my-2.5 grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2">
            {Object.entries(rep.scores ?? {}).map(([name, score]) => (
              <div key={name} className="rounded-[10px] bg-[#0e1629] p-2 text-center">
                <b className="block text-[22px]">{score}</b>
                {name}
              </div>
            ))}
          </div>
          <p>{rep.summary}</p>
          {list("نقط قوة", rep.strengths)}
          {list("تشتغل على", rep.improve)}
          {list(
            "تصحيحات",
            rep.corrections?.map(({ original, corrected, explanation }) => (
              <>
                <s>{original}</s> → <b>{corrected}</b> <small>{explanation}</small>
              </>
            )),
            true,
          )}
          {list("أسئلتك", rep.questions_asked, true)}
          <p className="my-3">
            <b>الخطوة الجاية:</b> {rep.next_step}
          </p>
        </>
      )}
      {lat && (
        <>
          <h3 className="mt-4 mb-1 text-[17px] font-bold">التوقيتات (الوسيط)</h3>
          <p dir="ltr">
            {MEASURED.map((name) => `${LATENCIES[name]} ${inMs(lat[name])}`.replace("–", "– ms")).join(" · ")}
          </p>
        </>
      )}
    </section>
  );
}

function OpenCall({ call, track }: { call: Call; track: Track }) {
  useSyncExternalStore(call.subscribe, call.version);
  return (
    <>
      <Room call={call} track={track} />
      {call.seen.state === "done" && <ReportCard call={call} />}
    </>
  );
}

function LabPage() {
  const [lab, setLab] = useState<Lab>();
  const [current, setCurrent] = useState<{ call: Call; track: Track }>();
  useEffect(() => void openLab().then(setLab), []);
  return (
    <div className="font-arabic">
      <header className="flex flex-wrap items-center gap-3 border-b border-[#1e2a44] px-4 py-1.5">
        <a href="/admin/" className={`inline-flex min-h-11 items-center text-[#afc3e8] no-underline ${FOCUS}`}>
          ← لوحة الإدارة
        </a>
        <b className="text-[17px]">
          Live-Interview <span className="text-[#f5c542]">Labor</span>
        </b>
        <span className="ms-auto rounded-full bg-[#3a2a06] px-2.5 py-1 text-[12px] text-[#f5c542]">
          نموذج أولي – للفريق بس
        </span>
      </header>
      <main id="lmain" className="mx-auto max-w-[1100px] px-4 pt-3.5 pb-6">
        {current ? (
          <OpenCall {...current} />
        ) : (
          <Preparation
            lab={lab}
            onCall={(call, track) => {
              setCurrent({ call, track });
              call.begin();
            }}
          />
        )}
      </main>
    </div>
  );
}

addEventListener("error", ({ error, message }) => reportError(error ?? message));
addEventListener("unhandledrejection", ({ reason }) => reportError(reason));
const container = document.getElementById("root");
if (!container) throw new Error("#root is missing");
createRoot(container).render(
  <StrictMode>
    <LabPage />
  </StrictMode>,
);
