import { playFirst, recordingAddresses } from "./recording-player";
import { isFar, recordingName, type Speaker, sentences } from "./recordings";

/**
 * German audio. Every sentence of the content is recorded once (tools/voice_build.py) and named after a hash of its speaker
 * and text; a sentence without a recording is read by the voice of the browser.
 */
const SLOWEST = 0.7;

const FAR_HOST = /^(127\.0\.0\.1|localhost)$/.test(location.hostname)
  ? `http://${location.hostname}:8797/_dabei`
  : "https://books.dabeideutsch.com/_dabei";
/** The old site still has what moved to the host of the books later (s, n), so a page is not silent before the books are published. */
const addresses = (name: string) =>
  isFar(name) ? [`${FAR_HOST}/voice/${name}.mp3`, ...recordingAddresses(name)] : recordingAddresses(name);

let recordings: Promise<Set<string>> | undefined;
let known: Set<string> | undefined;
/** The list of the recordings; worth calling as soon as audio is likely to be needed. */
export function loadRecordings(): Promise<Set<string>> {
  recordings ??= fetch("/learn/voice.json")
    .then((response) => (response.ok ? (response.json() as Promise<string[]>) : []))
    .catch(() => [])
    .then((names) => {
      known = new Set(names);
      return known;
    });
  return recordings;
}
/** There is a recording of this sentence; false as long as the list has not arrived. */
export function isRecorded(sentence: string, speaker: Speaker = "N"): boolean {
  if (!known) void loadRecordings();
  return known?.has(recordingName(speaker, sentence)) ?? false;
}

export const germanVoices = () =>
  "speechSynthesis" in window ? speechSynthesis.getVoices().filter(({ lang }) => /^de/i.test(lang)) : [];

let player: HTMLAudioElement | undefined;
function thePlayer() {
  if (!player) {
    player = new Audio();
    player.preload = "auto";
  }
  return player;
}
/** Raised by every start and stop: what an earlier one still wants to play is void. */
let turn = 0;

export function stopSpeaking() {
  turn++;
  if (player) {
    player.onended = player.onerror = null;
    player.pause();
    player.removeAttribute("src");
    player.load();
  }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

/** The part (0 to 1) of the recording that has been played; undefined while none plays. */
export const playedPart = () =>
  player && !player.paused && player.duration > 0 ? player.currentTime / player.duration : undefined;

/** false when the recording cannot be played */
const playRecording = (audio: HTMLAudioElement, name: string, rate: number) =>
  new Promise<boolean>((resolve) => {
    audio.onended = () => resolve(true);
    // loading another address would set the speed back to the default one
    audio.defaultPlaybackRate = Math.max(SLOWEST, Math.min(1, rate));
    audio.preservesPitch = true;
    playFirst(audio, addresses(name)).then(
      () => {
        audio.onerror = () => resolve(false);
      },
      () => resolve(false),
    );
  });

const PITCH: Partial<Record<Speaker, number>> = { G: 1.5, O: 1.35, C: 0.92, D: 0.92 };
const readAloud = (speaker: Speaker, sentence: string, rate: number) =>
  new Promise<void>((resolve) => {
    if (!("speechSynthesis" in window)) return resolve();
    const german = germanVoices();
    const woman =
      german.find(({ name }) => /female|anna|petra|katja|helena|hedda|google deutsch/i.test(name)) ?? german[0];
    const man =
      german.find((voice) => voice !== woman && /male|markus|yannick|stefan|conrad|killian/i.test(voice.name)) ??
      german.find((voice) => voice !== woman);
    const isWoman = "ACWGO".includes(speaker);
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.lang = "de-DE";
    utterance.rate = rate;
    utterance.voice = (isWoman ? woman : man) ?? woman ?? null;
    utterance.pitch = !man && (speaker === "B" || speaker === "D") ? 0.8 : (PITCH[speaker] ?? 1);
    utterance.onend = utterance.onerror = () => resolve();
    speechSynthesis.speak(utterance);
  });

const pause = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

export type Lines = readonly (readonly [speaker: string, text: string])[];
export interface Following {
  /** A sentence begins. */
  onPart?: (number: number, sentence: string) => void;
  /** Everything was said; not called when something else is played or it was stopped. */
  onEnd?: () => void;
}

/** Plays a dialogue; slower than normal speed keeps the pitch. */
export async function speak(lines: Lines, rate = 1, { onPart, onEnd }: Following = {}) {
  stopSpeaking();
  const mine = turn;
  const audio = thePlayer();
  // whoever takes over the voice (the browser tests do: 12_ops/check/voice_of_the_app.js) calls onEnd in its place
  const detail = { lines, rate, onEnd };
  if (!dispatchEvent(new CustomEvent("dd:speak", { cancelable: true, detail }))) return;
  const names = await loadRecordings();
  const parts = lines.flatMap(([name, text]) => {
    const speaker = name as Speaker;
    // "um … zu" is one recording, not two sentences
    const whole = text.includes("…") && names.has(recordingName(speaker, text));
    return (whole ? [text.replace(/\s+/g, " ").trim()] : sentences(text)).map((sentence) => ({ speaker, sentence }));
  });
  for (const [index, { speaker, sentence }] of parts.entries()) {
    if (mine !== turn) return;
    onPart?.(index, sentence);
    const name = recordingName(speaker, sentence);
    const next = parts[index + 1];
    const nextName = next && recordingName(next.speaker, next.sentence);
    const isKnown = names.has(name);
    if (isKnown && nextName && names.has(nextName))
      void fetch(addresses(nextName)[0] ?? "", { mode: "no-cors" }).catch(() => undefined);
    if (isKnown && (await playRecording(audio, name, rate))) await pause(next?.speaker === speaker ? 180 : 320);
    else if (mine === turn) await readAloud(speaker, sentence, rate);
  }
  if (mine === turn) onEnd?.();
}
