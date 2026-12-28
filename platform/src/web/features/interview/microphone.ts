export const closeDevices = (stream: MediaStream | undefined) => {
  for (const track of stream?.getTracks() ?? []) track.stop();
};

/** The picture of the camera stays on this device: only the microphone is recorded. */
export const openDevices = (withCamera: boolean): Promise<MediaStream> =>
  navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true },
    video: withCamera ? { facingMode: "user", width: { ideal: 640 } } : false,
  });

const FORMATS = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];

/**
 * Records one answer until done() or the time is up. pause() leaves out what the interviewer says in between: an answer and
 * the reply to the follow-up question are one recording.
 */
export function recordAnswer(stream: MediaStream, longest: number) {
  const mimeType = FORMATS.find((format) => MediaRecorder.isTypeSupported?.(format));
  const recorder = new MediaRecorder(
    new MediaStream(stream.getAudioTracks()),
    mimeType ? { mimeType, audioBitsPerSecond: 32_000 } : {},
  );
  const chunks: Blob[] = [];
  let seconds = 0;
  let limit = longest;
  const timer = setInterval(() => {
    if (recorder.state !== "recording") return;
    seconds++;
    if (seconds >= limit) recorder.stop();
  }, 1000);
  recorder.ondataavailable = ({ data }) => data.size && chunks.push(data);
  const result = new Promise<Blob>((resolve) => {
    recorder.onstop = () => {
      clearInterval(timer);
      resolve(new Blob(chunks, { type: (recorder.mimeType || mimeType || "audio/webm").split(";")[0] ?? "" }));
    };
  });
  recorder.start(500);
  return {
    result,
    time: () => `${seconds}s / ${limit}s`,
    done: () => {
      if (recorder.state !== "inactive") recorder.stop();
    },
    pause: () => {
      if (recorder.state === "recording") recorder.pause();
    },
    resume: (moreSeconds = 0) => {
      limit += moreSeconds;
      if (recorder.state === "paused") recorder.resume();
    },
  };
}
export type AnswerRecorder = ReturnType<typeof recordAnswer>;

/** How loud the student is, for the picture of the voice. */
export interface Meter {
  level: number;
  speaking: boolean;
}

const STEP = 50;
/** Less speech than this may still end, but after a longer pause. */
const FULL_SPEECH = 900;

/**
 * Notices from the loudness alone when the student begins to speak and when they have finished: after a pause of
 * `silence` milliseconds. What counts as quiet follows the noise of the room while nobody speaks.
 */
export function hearTurn(stream: MediaStream, meter: Meter, silence: number, onFinished: () => void) {
  const context = new AudioContext();
  const source = context.createMediaStreamSource(new MediaStream(stream.getAudioTracks()));
  const analyser = context.createAnalyser();
  analyser.fftSize = 1024;
  source.connect(analyser);
  if (context.state === "suspended") context.resume().catch(() => undefined);
  const samples = new Float32Array(analyser.fftSize);
  const begun = performance.now();
  let noise = 0.004;
  let spoken = 0;
  let quiet = 0;
  let firstWord: number | undefined;
  let lastWord = 0;
  let last = begun;
  let finished = false;
  const timer = setInterval(() => {
    const now = performance.now();
    const passed = now - last;
    last = now;
    analyser.getFloatTimeDomainData(samples);
    const loudness = Math.sqrt(samples.reduce((sum, sample) => sum + sample * sample, 0) / samples.length);
    meter.level = Math.min(1, loudness / 0.12);
    if (loudness > Math.max(0.012, noise * 3.2)) {
      spoken += passed;
      quiet = 0;
      lastWord = now;
      if (firstWord === undefined && spoken >= 150) {
        firstWord = now - spoken;
        meter.speaking = true;
      }
      return;
    }
    noise = Math.max(0.002, noise * 0.97 + loudness * 0.03);
    if (firstWord === undefined) return;
    quiet += passed;
    if (finished || spoken < 250 || quiet < silence + (spoken < FULL_SPEECH ? 900 : 0)) return;
    finished = true;
    onFinished();
  }, STEP);
  return {
    /** From the first word to the last, with the short pauses between the words. */
    speechMs: () => (firstWord === undefined ? 0 : Math.max(spoken, lastWord - firstWord)),
    latencyMs: () => (firstWord === undefined ? undefined : firstWord - begun),
    stop: () => {
      clearInterval(timer);
      source.disconnect();
      void context.close();
      meter.level = 0;
      meter.speaking = false;
    },
  };
}
