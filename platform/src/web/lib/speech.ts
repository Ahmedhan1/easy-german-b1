import { recordingName, type Speaker, sentences } from "./recordings";

/**
 * German audio. Every sentence of the content is recorded once (tools/voice_build.py) and named after a hash of its speaker
 * and text; a sentence without a recording is read by the voice of the browser.
 */
const SLOWEST = 0.7;

const address = (name: string) => `/voice/${name}.mp3`;

let recordings: Promise<Set<string>> | undefined;
/** The list of the recordings; worth calling as soon as audio is likely to be needed. */
export function loadRecordings(): Promise<Set<string>> {
  recordings ??= fetch("/learn/voice.json")
    .then((response) => (response.ok ? (response.json() as Promise<string[]>) : []))
    .catch(() => [])
    .then((names) => new Set(names));
  return recordings;
}

let player: HTMLAudioElement | undefined;
/** Raised by every start and stop: what an earlier one still wants to play is void. */
let turn = 0;

export function stopSpeaking() {
  turn++;
  player?.pause();
  player?.removeAttribute("src");
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

/** false when the recording cannot be played */
const playRecording = (audio: HTMLAudioElement, name: string, rate: number) =>
  new Promise<boolean>((resolve) => {
    audio.onended = () => resolve(true);
    audio.onerror = () => resolve(false);
    audio.src = address(name);
    audio.playbackRate = Math.max(SLOWEST, Math.min(1, rate));
    audio.play().catch(() => resolve(false));
  });

const readAloud = (speaker: Speaker, sentence: string, rate: number) =>
  new Promise<void>((resolve) => {
    if (!("speechSynthesis" in window)) return resolve();
    const german = speechSynthesis.getVoices().filter((voice) => /^de/i.test(voice.lang));
    const woman =
      german.find((voice) => /female|anna|petra|katja|helena|hedda|google deutsch/i.test(voice.name)) ?? german[0];
    const man =
      german.find((voice) => voice !== woman && /male|markus|yannick|stefan|conrad|killian/i.test(voice.name)) ??
      german.find((voice) => voice !== woman);
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.lang = "de-DE";
    utterance.rate = rate;
    utterance.voice = (speaker === "B" ? man : woman) ?? woman ?? null;
    if (speaker === "B" && !man) utterance.pitch = 0.8;
    utterance.onend = utterance.onerror = () => resolve();
    speechSynthesis.speak(utterance);
  });

const pause = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

/** Plays a dialogue; slower than normal speed keeps the pitch. */
export async function speak(lines: readonly (readonly [Speaker, string])[], rate = 1) {
  stopSpeaking();
  const mine = turn;
  player ??= new Audio();
  const audio = player;
  const names = await loadRecordings();
  const parts = lines.flatMap(([speaker, text]) => sentences(text).map((sentence) => ({ speaker, sentence })));
  for (const [index, { speaker, sentence }] of parts.entries()) {
    if (mine !== turn) return;
    const name = recordingName(speaker, sentence);
    const next = parts[index + 1];
    const nextName = next && recordingName(next.speaker, next.sentence);
    if (nextName && names.has(nextName)) void fetch(address(nextName)).catch(() => undefined);
    if (names.has(name) && (await playRecording(audio, name, rate))) await pause(next?.speaker === speaker ? 180 : 320);
    else if (mine === turn) await readAloud(speaker, sentence, rate);
  }
}
