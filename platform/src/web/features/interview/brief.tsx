import { Check, UserCheck, Video } from "lucide-react";
import { useState } from "react";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { canListen } from "../../lib/speech-recognition";
import type { LessonKeeper } from "../lessons/lessons";
import { German } from "../student/parts";
import type { Manner } from "./conversation";
import { type Bank, type Track, translated } from "./interview";
import { closeDevices, openDevices } from "./microphone";
import { BackToList, SMALL, Tick, TrackIcon, TWO_COLUMNS, useTranslated } from "./parts";
import { Practice } from "./practice";
import { SelfView } from "./self-view";
import { INTERVIEW_TEXTS } from "./texts";

const nameOf = (error: unknown) => (error instanceof Error ? error.name : "");

/** Before the interview: clothes and room, the camera and the microphone, and what may leave the device. */
export function Brief({
  track,
  bank,
  keeper,
  stream,
  onStream,
  onEnter,
}: {
  track: Track;
  bank: Bank;
  keeper: LessonKeeper;
  stream: MediaStream | undefined;
  /** The devices that are open now; the ones before are closed. */
  onStream: (stream: MediaStream | undefined) => void;
  onEnter: (manner: Manner) => void;
}) {
  const { language } = useLanguage();
  const inLanguage = useTranslated();
  const { brief: texts, simulation } = useTexts(INTERVIEW_TEXTS);
  const [ready, setReady] = useState<string[]>([]);
  const [dressed, setDressed] = useState(false);
  const [problem, setProblem] = useState("");
  const [withoutCamera, setWithoutCamera] = useState(false);
  const [manner, setManner] = useState<Manner>({ relaxed: false, liveWords: false, feedback: false });
  const showsPicture = !!stream?.getVideoTracks().length;

  async function openMicrophone(): Promise<MediaStream | undefined> {
    try {
      return await openDevices(false);
    } catch (error) {
      setProblem(nameOf(error) === "NotFoundError" ? texts.noMicrophone : texts.allowMicrophone);
      return;
    }
  }
  async function openCamera() {
    setProblem("");
    onStream(undefined);
    const opened = await openDevices(true).catch(() => undefined);
    if (opened?.getVideoTracks().length) return onStream(opened);
    setWithoutCamera(true);
    // is it only the camera? The microphone is asked for alone, and let go again
    const microphone = opened ?? (await openMicrophone());
    if (microphone) setProblem(texts.cameraMissing);
    closeDevices(microphone);
  }
  async function openWithoutCamera() {
    onStream(undefined);
    const opened = await openMicrophone();
    if (!opened) return;
    setProblem("");
    onStream(opened);
  }

  return (
    <>
      <ViewTitle action={<BackToList />}>
        <TrackIcon icon={track.icon} /> <German>{track.de}</German>
      </ViewTitle>
      <div className={TWO_COLUMNS}>
        <AppCard>
          <CardTitle>
            {texts.title}: {texts.clothes}
          </CardTitle>
          {translated(track.dress, language).map((item) => (
            <Tick
              key={item}
              checked={ready.includes(item)}
              onChange={(on) => setReady(on ? [...ready, item] : ready.filter((one) => one !== item))}
            >
              {item}
            </Tick>
          ))}
          <div className="mt-1.5 border-0 border-t border-solid border-line pt-1">
            <Tick id="ivDress" checked={dressed} onChange={setDressed}>
              <b>{texts.confirm}</b>
            </Tick>
          </div>
        </AppCard>
        <AppCard>
          <CardTitle>
            <UserCheck aria-hidden className="size-5 flex-none" />
            <span>
              <German>{track.iv.name}</German> · <span className="text-muted">{inLanguage(track.iv.role)}</span>
            </span>
          </CardTitle>
          <p className="text-muted">{inLanguage(track.x)}</p>
          <p className={SMALL}>{simulation}</p>
          <div className="flex flex-wrap items-start gap-3.5">
            <div id="ivPrev" className="aspect-3/4 w-40 overflow-hidden rounded-[10px] bg-[#1f2937]">
              {stream && showsPicture && <SelfView stream={stream} />}
            </div>
            <div className="min-w-[180px] flex-1">
              <p className="mt-0 text-[14px]">{texts.cameraPrivacy}</p>
              <AppButton id="ivCam" variant="soft" onClick={openCamera}>
                {showsPicture ? <Check aria-hidden className="size-4.5" /> : <Video aria-hidden className="size-4.5" />}
                {showsPicture ? texts.cameraOn : texts.camera}
              </AppButton>
              <p className="my-3 has-[[hidden]]:hidden">
                <AppButton id="ivNoCam" variant="soft" hidden={!withoutCamera} onClick={openWithoutCamera}>
                  {texts.noCamera}
                </AppButton>
              </p>
              <p id="ivErr" role="status" className="mb-0 text-[14px] text-[#b91c1c]">
                {problem}
              </p>
            </div>
          </div>
          {canListen() && (
            <Tick id="ivLW" checked={manner.liveWords} onChange={(liveWords) => setManner({ ...manner, liveWords })}>
              {texts.liveWords}
              <br />
              <small className="text-[13.6px] text-muted">{texts.aboutLiveWords}</small>
            </Tick>
          )}
          <div className="ivCk">
            <Tick
              id="ivSendAudio"
              checked={manner.feedback}
              onChange={(feedback) => setManner({ ...manner, feedback })}
            >
              {texts.feedback}
            </Tick>
            <details className="text-[14px]">
              <summary className="min-h-8 cursor-pointer">{texts.howChecked}</summary>
              {texts.aboutFeedback}
            </details>
          </div>
          <Tick id="ivRelax" checked={manner.relaxed} onChange={(relaxed) => setManner({ ...manner, relaxed })}>
            {texts.relaxed}
          </Tick>
          <p className="mb-0">
            <AppButton id="ivGo" variant="gold" disabled={!dressed || !stream} onClick={() => onEnter(manner)}>
              {texts.enter} {language === "ar" ? "←" : "→"}
            </AppButton>
          </p>
        </AppCard>
      </div>
      <Practice track={track} bank={bank} keeper={keeper} />
    </>
  );
}
