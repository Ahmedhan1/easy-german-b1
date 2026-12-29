/** The microphone of the lab: how loud it is, when an answer begins and ends, and the answer itself with half a second before it. */
const PRE_ROLL = 0.5;
const UPLOAD_RATE = 16_000;
const LONGEST_ANSWER = 30;

export interface Heard {
  recording: Blob;
  /** Moments of performance.now(). */
  onset: number;
  lastVoice: number;
  ended: number;
}
interface Capture {
  frames: Float32Array[];
  length: number;
  onset: number;
  voiced: number;
}
export interface EarOptions {
  /** She is speaking: her own voice in the microphone must not count as the student. */
  isPlaying: () => boolean;
  isOpen: () => boolean;
  /** The student begins to speak; `since` is the first sound. */
  onStart: (since: number) => void;
  onAnswer: (heard: Heard) => void;
  onNoise: () => void;
  onLevel: (microphone: number, output: number) => void;
}

const loudnessOf = (analyser: AnalyserNode) => {
  const samples = new Float32Array(analyser.fftSize);
  analyser.getFloatTimeDomainData(samples);
  return Math.sqrt(samples.reduce((sum, sample) => sum + sample * sample, 0) / samples.length);
};

function joined(frames: Float32Array[], length: number): Float32Array {
  const whole = new Float32Array(length);
  let place = 0;
  for (const frame of frames) {
    whole.set(frame.subarray(0, length - place), place);
    place += frame.length;
    if (place >= length) break;
  }
  return whole;
}

/** 16 kHz, one channel: all that the transcription needs. */
export function toWav(samples: Float32Array, rate: number): Blob {
  const step = rate / UPLOAD_RATE;
  const count = Math.floor(samples.length / step);
  const file = new DataView(new ArrayBuffer(44 + count * 2));
  const write = (place: number, text: string) => {
    for (const [index, letter] of [...text].entries()) file.setUint8(place + index, letter.charCodeAt(0));
  };
  write(0, "RIFF");
  file.setUint32(4, 36 + count * 2, true);
  write(8, "WAVEfmt ");
  file.setUint32(16, 16, true);
  file.setUint16(20, 1, true);
  file.setUint16(22, 1, true);
  file.setUint32(24, UPLOAD_RATE, true);
  file.setUint32(28, UPLOAD_RATE * 2, true);
  file.setUint16(32, 2, true);
  file.setUint16(34, 16, true);
  write(36, "data");
  file.setUint32(40, count * 2, true);
  for (let index = 0; index < count; index++) {
    const part = samples.subarray(Math.floor(index * step), Math.floor((index + 1) * step));
    const mean = part.reduce((sum, sample) => sum + sample, 0) / Math.max(1, part.length);
    file.setInt16(44 + index * 2, Math.max(-1, Math.min(1, mean)) * 32_767, true);
  }
  return new Blob([file.buffer], { type: "audio/wav" });
}

export async function openEars({ isPlaying, isOpen, onStart, onAnswer, onNoise, onLevel }: EarOptions) {
  const context = new AudioContext();
  await context.resume();
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
  });
  const source = context.createMediaStreamSource(stream);
  const analyser = context.createAnalyser();
  analyser.fftSize = 1024;
  source.connect(analyser);
  const processor = context.createScriptProcessor(2048, 1, 1);
  const mute = context.createGain();
  mute.gain.value = 0;
  source.connect(processor).connect(mute).connect(context.destination);
  // everything she says goes through here
  const output = context.createGain();
  const outputAnalyser = context.createAnalyser();
  outputAnalyser.fftSize = 1024;
  output.connect(outputAnalyser).connect(context.destination);

  const ring: Float32Array[] = [];
  let ringLength = 0;
  let capture: Capture | undefined;
  processor.onaudioprocess = ({ inputBuffer }) => {
    const frame = new Float32Array(inputBuffer.getChannelData(0));
    ring.push(frame);
    ringLength += frame.length;
    while (ringLength - (ring[0]?.length ?? 0) > context.sampleRate) ringLength -= ring.shift()?.length ?? 0;
    if (!capture) return;
    capture.frames.push(frame);
    capture.length += frame.length;
  };

  let floor = 0.004;
  let voicedFor = 0;
  let quietFor = 0;
  let last = performance.now();
  let onset = 0;
  const begin = () => {
    const recent = joined(ring, ringLength);
    const before = recent.subarray(Math.max(0, recent.length - Math.round(context.sampleRate * PRE_ROLL)));
    capture = { frames: [before], length: before.length, onset, voiced: 0 };
  };
  const finish = (now: number, { frames, length, onset }: Capture) => {
    capture = undefined;
    const recording = toWav(joined(frames, length), context.sampleRate);
    onAnswer({ recording, onset, lastVoice: now - quietFor, ended: now });
  };
  const timer = setInterval(() => {
    const now = performance.now();
    const passed = now - last;
    last = now;
    const loudness = loudnessOf(analyser);
    onLevel(loudness, loudnessOf(outputAnalyser));
    const playing = isPlaying();
    // while she speaks the bar is higher and the voice must last longer: what the echo cancellation leaves of her voice
    // must not count as the student
    const isVoice = loudness > (playing ? Math.max(0.03, floor * 5) : Math.max(0.012, floor * 3.2));
    if (!isVoice && loudness < floor * 3) floor = Math.max(0.001, floor * 0.98 + loudness * 0.02);
    if (isVoice) {
      if (!voicedFor) onset = now;
      voicedFor += passed;
      quietFor = 0;
    } else {
      quietFor += passed;
      if (quietFor > 150) voicedFor = 0;
    }
    if (!capture && isOpen() && voicedFor >= (playing ? 220 : 150)) {
      begin();
      onStart(onset);
    }
    if (!capture) return;
    if (isVoice) capture.voiced += passed;
    // a short answer may still go on: wait a little longer
    const patience = capture.voiced < 600 ? 1300 : 900;
    const isFinished = quietFor >= patience && capture.voiced >= 250;
    if (isFinished || now - capture.onset > LONGEST_ANSWER * 1000) finish(now, capture);
    else if (quietFor >= 2500 && capture.voiced < 250) {
      capture = undefined;
      onNoise();
    }
  }, 20);

  return {
    context,
    output,
    source,
    outputLoudness: () => loudnessOf(outputAnalyser),
    close: () => {
      clearInterval(timer);
      capture = undefined;
      for (const track of stream.getTracks()) track.stop();
    },
  };
}
export type Ears = Awaited<ReturnType<typeof openEars>>;
