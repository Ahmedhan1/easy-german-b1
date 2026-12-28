import { beginUpload, driveToken, shareFile } from "./drive";
import { type DriveFile, type DriveUpload, driveLink, PART } from "./drive-upload";
import { type RecordState, recordState, setRecordState } from "./record-state";

/**
 * Records a live lesson on the trainer's own computer: the picture and the sound of the meeting's tab and the trainer's
 * microphone. The parts leave for the trainer's Google Drive while the lesson runs, or are written to a file on the
 * computer. Needs Chrome or Edge on a computer.
 */
export type KeepLink = (link: string) => Promise<void>;
type Done = Omit<Extract<RecordState, { step: "done" }>, "step">;

const TYPE = "video/webm";
const FORMATS = [`${TYPE};codecs=vp9,opus`, `${TYPE};codecs=vp8,opus`, TYPE];
/** How long the button that starts the recording waits to be pressed. */
const PATIENCE = 5 * 60_000;

const textOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

let isBusy = false;
const warn = (event: BeforeUnloadEvent) => event.preventDefault();
function begin() {
  if (isBusy) throw new Error("فيه تسجيل أو رفع شغال بالفعل.");
  isBusy = true;
}
function end(state?: RecordState) {
  isBusy = false;
  removeEventListener("beforeunload", warn);
  setRecordState(state);
}

function download(parts: Blob[], name: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(parts, { type: TYPE }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10 * 60_000);
}

/** The finished file is opened for the students, and its link is stored with the lesson. */
async function publish(file: DriveFile, keepLink: KeepLink): Promise<Done> {
  const link = driveLink(file);
  const problem = await shareFile(file).then(() => undefined, textOf);
  await keepLink(link);
  return problem
    ? { sign: "⚠️", text: problem, link }
    : { sign: "✅", text: "التسجيل اتحفظ في Google Drive بتاعك واللينك ظهر للطلاب الحاجزين.", link };
}

/** Where a recording goes while it runs. */
interface Target {
  write: (part: Blob) => void;
  /** After the last part. */
  finish: () => Promise<Done>;
}

/** Whole parts leave while the lesson runs. When that fails, the rest is kept here. */
function intoDrive(upload: DriveUpload, name: string, keepLink: KeepLink, onProblem: () => void): Target {
  let waiting = new Blob([], { type: TYPE });
  let size = 0;
  let problem: string | undefined;
  let file: DriveFile | undefined;
  let queue = Promise.resolve();
  const kept: Blob[] = [];
  const send = (part: Blob, total?: number) => {
    queue = queue.then(async () => {
      if (problem !== undefined) return void kept.push(part);
      try {
        file = (await upload.send(part, total)) ?? file;
      } catch (error) {
        problem = textOf(error);
        kept.push(part);
        onProblem();
      }
    });
  };
  return {
    write(part) {
      size += part.size;
      waiting = new Blob([waiting, part], { type: TYPE });
      const whole = waiting.size - (waiting.size % PART);
      if (!whole) return;
      send(waiting.slice(0, whole));
      waiting = waiting.slice(whole);
    },
    async finish() {
      send(waiting, size);
      await queue;
      if (file) return publish(file, keepLink);
      if (upload.sent) return { sign: "❌", text: `${problem} جزء من التسجيل بس اتحفظ.` };
      download(kept, name);
      return { sign: "❌", text: `${problem} نزّلنا التسجيل على جهازك بدل Drive.` };
    },
  };
}

/** Into the file the trainer chose, or, where the browser cannot do that, as a download at the end. */
function intoFile(file: FileSystemWritableFileStream | undefined, name: string): Target {
  const parts: Blob[] = [];
  let queue = Promise.resolve();
  return {
    write(part) {
      if (file) queue = queue.then(() => file.write(part));
      else parts.push(part);
    },
    async finish() {
      await queue;
      if (file) await file.close();
      else download(parts, name);
      return {
        sign: "✅",
        text: "التسجيل اتحفظ على جهازك. ارفعه من «ارفع ملف تسجيل على Drive» لو عايز الطلاب يشوفوه.",
      };
    },
  };
}

type SavePicker = (options: {
  suggestedName: string;
  types: { description: string; accept: Record<string, string[]> }[];
}) => Promise<FileSystemFileHandle>;
async function chooseFile(name: string): Promise<FileSystemWritableFileStream | undefined> {
  const choose = (window as { showSaveFilePicker?: SavePicker }).showSaveFilePicker;
  if (!choose) return;
  const types = [{ description: "Video", accept: { [TYPE]: [".webm"] } }];
  return (await choose({ suggestedName: name, types })).createWritable();
}

/** The browser asks which tab to share only right after a click; the window of Google may have used that click up. */
const freshClick = () =>
  new Promise<void>((resolve, reject) => {
    if (navigator.userActivation?.isActive !== false) return resolve();
    const timer = setTimeout(() => reject(new Error("محصلش ضغط على «ابدأ التسجيل».")), PATIENCE);
    setRecordState({
      step: "ready",
      begin: () => {
        clearTimeout(timer);
        resolve();
      },
    });
  });

/** Chrome's wishes for sharing a tab, which TypeScript does not know yet. */
const TAB = {
  video: { frameRate: 10, width: { max: 1280 }, height: { max: 720 } },
  audio: { suppressLocalAudioPlayback: false },
  preferCurrentTab: false,
  selfBrowserSurface: "exclude",
  systemAudio: "include",
} as DisplayMediaStreamOptions;

/** `target`: the trainer's Google Drive, or a file on the computer. */
export async function record(title: string, target: "drive" | "computer", keepLink: KeepLink): Promise<void> {
  if (!("getDisplayMedia" in (navigator.mediaDevices ?? {})) || !("MediaRecorder" in window))
    throw new Error("التسجيل محتاج كمبيوتر ومتصفح Chrome أو Edge.");
  begin();
  const streams: MediaStream[] = [];
  let audio: AudioContext | undefined;
  const release = () => {
    for (const track of streams.flatMap((stream) => stream.getTracks())) track.stop();
    void audio?.close();
  };
  try {
    const name = `${title.replace(/[\\/:*?"<>|]+/g, "-")}.webm`;
    if (target === "drive") await driveToken();
    const file = target === "computer" ? await chooseFile(name) : undefined;
    await freshClick();
    const tab = await navigator.mediaDevices.getDisplayMedia(TAB);
    streams.push(tab);
    const voice = await navigator.mediaDevices
      .getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
      .catch(() => undefined);
    if (voice) streams.push(voice);
    const hearsStudents = tab.getAudioTracks().length > 0;
    if (!hearsStudents && !voice)
      throw new Error("مفيش صوت: اختار تاب Google Meet وعلّم على «مشاركة صوت علامة التبويب».");
    audio = new AudioContext();
    const mixed = audio.createMediaStreamDestination();
    if (hearsStudents) audio.createMediaStreamSource(new MediaStream(tab.getAudioTracks())).connect(mixed);
    if (voice) audio.createMediaStreamSource(voice).connect(mixed);

    const recorder = new MediaRecorder(new MediaStream([...tab.getVideoTracks(), ...mixed.stream.getAudioTracks()]), {
      mimeType: FORMATS.find((format) => MediaRecorder.isTypeSupported(format)) ?? TYPE,
      videoBitsPerSecond: 700_000,
      audioBitsPerSecond: 64_000,
    });
    const stop = () => {
      if (recorder.state !== "inactive") recorder.stop();
    };
    const show = (isKeptHere: boolean) =>
      setRecordState({ step: "recording", since, hearsStudents, hearsTrainer: !!voice, isKeptHere, stop });
    const since = Date.now();
    const into =
      target === "drive"
        ? intoDrive(await beginUpload(name, TYPE), name, keepLink, () => {
            if (recordState()?.step === "recording") show(true);
          })
        : intoFile(file, name);
    recorder.ondataavailable = ({ data }) => {
      if (data.size) into.write(data);
    };
    recorder.onstop = async () => {
      release();
      setRecordState({ step: "saving" });
      const done = await into.finish().catch((error): Done => ({ sign: "❌", text: textOf(error) }));
      end({ step: "done", ...done });
    };
    // "stop sharing" in the browser ends the recording too
    tab.getVideoTracks()[0]?.addEventListener("ended", stop);
    recorder.start(4000);
    addEventListener("beforeunload", warn);
    show(false);
  } catch (error) {
    release();
    end();
    const name = error instanceof DOMException && error.name;
    if (name === "NotAllowedError") throw new Error("المشاركة اتلغت قبل ما التسجيل يبدأ.");
    if (name === "AbortError") throw new Error("اختيار مكان الحفظ اتلغى.");
    throw error;
  }
}

/** A finished recording, such as from Teams, Zoom or a phone, into the same Drive. */
export async function uploadRecordingFile(file: File, keepLink: KeepLink): Promise<void> {
  begin();
  addEventListener("beforeunload", warn);
  try {
    const upload = await beginUpload(file.name, file.type || "video/mp4");
    let sent: DriveFile | undefined;
    while (!sent && upload.sent < file.size) {
      setRecordState({ step: "uploading", percent: Math.round((upload.sent / file.size) * 100) });
      sent = await upload.send(file.slice(upload.sent, upload.sent + 4 * PART), file.size);
    }
    if (!sent) throw new Error("الملف فاضي.");
    const done = await publish(sent, keepLink);
    end({ step: "done", ...done });
  } catch (error) {
    end({ step: "done", sign: "❌", text: textOf(error) });
    throw error;
  }
}
