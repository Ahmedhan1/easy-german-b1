import { Synth } from "../synth";
import { progress } from "./progress";
import type { Noun } from "./words";

type Shape = "sine" | "square" | "sawtooth" | "triangle";
const VOLUME = 0.55;
const MUSIC_VOLUME = 0.12;
const HALF_BEAT_S = 60 / 112 / 2;
const BASS = [45, 45, 52, 45, 48, 48, 43, 47];
const CHORDS = [
  [57, 60, 64],
  [57, 60, 64],
  [52, 55, 59],
  [55, 59, 62],
];
/** The frequency of a MIDI note. */
const pitch = (note: number) => 440 * 2 ** ((note - 69) / 12);

type Play = (frequency: number, at: number, length: number, shape: Shape, volume: number, to?: number) => void;
type Hiss = (length: number, volume: number, frequency: number) => void;
const EFFECTS = {
  move: (_, hiss) => hiss(0.07, 0.12, 2500),
  ok(play) {
    play(784, 0, 0.12, "triangle", 0.3);
    play(1175, 0.07, 0.22, "triangle", 0.3);
  },
  combo(play) {
    for (const [i, tone] of [880, 1109, 1319].entries()) play(tone, i * 0.05, 0.18, "square", 0.08);
  },
  bad(play, hiss) {
    play(150, 0, 0.35, "sawtooth", 0.25, 60);
    hiss(0.25, 0.25, 300);
  },
  cone(play, hiss) {
    hiss(0.18, 0.3, 800);
    play(220, 0, 0.2, "square", 0.12, 110);
  },
  bottle(play) {
    play(1568, 0, 0.08, "sine", 0.2);
    play(2093, 0.05, 0.12, "sine", 0.18);
  },
  win(play) {
    for (const [i, tone] of [523, 659, 784, 1047, 1319].entries()) play(tone, i * 0.1, 0.35, "triangle", 0.25);
  },
  lose(play) {
    for (const [i, tone] of [392, 330, 262, 196].entries()) play(tone, i * 0.16, 0.3, "triangle", 0.22);
  },
  count: (play) => play(660, 0, 0.1, "square", 0.1),
  go: (play) => play(990, 0, 0.25, "square", 0.12),
} satisfies Record<string, (play: Play, hiss: Hiss) => void>;

let synth: Synth | undefined;
let effects: GainNode | undefined;
let music: GainNode | undefined;
let timer: ReturnType<typeof setInterval> | undefined;
let step = 0;
let isHot = false;
const voice = new Audio();

/** Browsers allow sound after a tap. */
export function wakeSounds() {
  if (synth) return void synth.context.resume();
  synth = new Synth();
  effects = synth.channel(VOLUME);
  music = synth.channel(MUSIC_VOLUME);
}
export function playSound(effect: keyof typeof EFFECTS) {
  if (!progress.value.sound) return;
  wakeSounds();
  EFFECTS[effect](
    (frequency, at, decay, shape, volume, to) =>
      effects && synth?.tone(effects, frequency, shape, { at, attack: 0.012, decay, volume, to }),
    (decay, volume, frequency) =>
      effects && synth?.noise(effects, frequency, "highpass", { attack: 0.002, decay, volume }),
  );
}

/** A short loop: bass on the beat, a chord off the beat, hi-hats; brighter when the player is on a run. */
function playStep() {
  const { sound, music: isOn } = progress.value;
  if (!synth || !music || !sound || !isOn) return;
  const chord = CHORDS[Math.floor(step / 8) % CHORDS.length] ?? [];
  const at = 0.05;
  if (step % 2 === 0)
    synth.tone(music, pitch((BASS[(step / 2) % BASS.length] ?? 45) - 12), "triangle", {
      at,
      attack: 0.012,
      decay: HALF_BEAT_S * 1.6,
      volume: 0.5,
    });
  if (step % 4 === 2)
    for (const note of chord)
      synth.tone(music, pitch(note), "square", { at, attack: 0.012, decay: HALF_BEAT_S * 0.9, volume: 0.06 });
  synth.noise(music, 7000, "highpass", { at, attack: 0.002, decay: 0.04, volume: step % 2 ? 0.05 : 0.09 });
  if (step % 8 === 4) synth.noise(music, 1500, "highpass", { at, attack: 0.002, decay: 0.12, volume: 0.18 });
  if (isHot && step % 2 === 1)
    synth.tone(music, pitch((chord[step % 3] ?? 57) + 12), "sawtooth", {
      at,
      attack: 0.012,
      decay: HALF_BEAT_S * 0.5,
      volume: 0.035,
    });
  step++;
}
export function startMusic() {
  stopMusic();
  if (!progress.value.sound || !progress.value.music) return;
  wakeSounds();
  step = 0;
  timer = setInterval(playStep, HALF_BEAT_S * 1000);
}
export function stopMusic() {
  clearInterval(timer);
}
export const setHeat = (factor: number) => {
  isHot = factor > 2;
};

const fileName = (text: string) =>
  text
    .toLowerCase()
    .replace(/[äöü]/g, (letter) => ({ ä: "ae", ö: "oe", ü: "ue" })[letter] ?? letter)
    .replaceAll("ß", "ss")
    .replace(/[^a-z0-9-]/g, "");
/** Every word is recorded with its article. */
export function speakWord({ article, noun }: Noun) {
  if (!progress.value.sound) return;
  voice.src = `/arcade/kurier/speech/${fileName(`${article}-${noun}`)}.mp3`;
  voice.play().catch(() => undefined);
}
