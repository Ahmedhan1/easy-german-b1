import { Synth } from "../synth";
import type { Ambience } from "./episode";

/** Brightness (the highest frequency) and loudness of a place. */
const PLACES: Record<Ambience, { brightness: number; volume: number }> = {
  street: { brightness: 900, volume: 0.22 },
  hall: { brightness: 380, volume: 0.12 },
  stairs: { brightness: 320, volume: 0.12 },
  yard: { brightness: 1400, volume: 0.14 },
  room: { brightness: 260, volume: 0.07 },
  night: { brightness: 200, volume: 0.08 },
};
const LOOP_S = 4;
const LIFE_MS = 2600;
const FADE_MS = 2500;

type Shape = "sine" | "square" | "triangle";
type Play = (frequency: number, decay: number, shape: Shape, volume: number, at?: number) => void;
const EFFECTS = {
  click: (play) => play(660, 0.08, "triangle", 0.05),
  find(play) {
    play(784, 0.18, "sine", 0.06);
    play(1175, 0.25, "sine", 0.05, 0.08);
  },
  decide(play) {
    play(392, 0.5, "triangle", 0.06);
    play(587, 0.6, "sine", 0.04, 0.1);
  },
  knock(play) {
    for (const at of [0, 0.28, 0.56]) play(110, 0.12, "sine", 0.22, at);
  },
  rattle(play) {
    for (let i = 0; i < 6; i++) play(900 + Math.random() * 500, 0.04, "square", 0.02, i * 0.07);
  },
  end(play) {
    for (const [i, tone] of [523, 659, 784, 1046].entries()) play(tone, 0.9, "sine", 0.05, i * 0.16);
  },
  ok(play) {
    for (const [i, tone] of [659, 880, 1318].entries()) play(tone, 0.22, "triangle", 0.06, i * 0.07);
  },
  streak(play) {
    for (const [i, tone] of [784, 988, 1175, 1568].entries()) play(tone, 0.18, "triangle", 0.055, i * 0.055);
  },
  bad(play) {
    play(196, 0.18, "square", 0.035);
    play(147, 0.28, "square", 0.03, 0.09);
  },
  tick: (play) => play(880, 0.06, "square", 0.03),
  lastTick: (play) => play(1320, 0.06, "square", 0.03),
} satisfies Record<string, (play: Play) => void>;

/** Quiet surroundings and small effects. Nothing is heard while the page is in the background. */
class LifeSounds {
  #synth: Synth | undefined;
  #out: GainNode | undefined;
  #volume = 0.8;
  #place: Ambience | undefined;
  #endPlace: (() => void) | undefined;

  /** Browsers allow sound after a tap: called with the first one. */
  wake() {
    if (this.#synth) return;
    this.#synth = new Synth();
    this.#out = this.#synth.channel(this.#volume * 0.5);
    const { context } = this.#synth;
    document.addEventListener("visibilitychange", () => {
      void (document.hidden ? context.suspend() : context.resume());
    });
  }
  set volume(volume: number) {
    this.#volume = volume;
    if (this.#out) this.#out.gain.value = volume * 0.5;
  }
  play(effect: keyof typeof EFFECTS) {
    EFFECTS[effect](this.#tone);
  }
  readonly #tone: Play = (frequency, decay, shape, volume, at = 0) => {
    if (this.#out) this.#synth?.tone(this.#out, frequency, shape, { at, attack: 0.01, decay, volume });
  };

  /** Another place fades in while the one before fades out. */
  ambience(place: Ambience | undefined) {
    if (!this.#synth || !this.#out || place === this.#place) return;
    this.#place = place;
    this.#endPlace?.();
    this.#endPlace = undefined;
    if (!place) return;
    const { context } = this.#synth;
    const { brightness, volume } = PLACES[place];
    const source = context.createBufferSource();
    source.buffer = this.#rumble(context);
    source.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = brightness;
    const gain = context.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(volume, context.currentTime, 1.2);
    source.connect(filter).connect(gain).connect(this.#out);
    source.start();
    const timer = setInterval(() => {
      if (document.hidden) return;
      if (place === "street" && Math.random() < 0.25) this.#tramBell();
      if (place === "yard" && Math.random() < 0.5) this.#bird();
    }, LIFE_MS);
    this.#endPlace = () => {
      clearInterval(timer);
      gain.gain.setTargetAtTime(0, context.currentTime, 0.6);
      setTimeout(() => source.stop(), FADE_MS);
    };
  }
  /** Noise without its high part, like traffic behind a wall. */
  #rumble(context: AudioContext): AudioBuffer {
    const buffer = context.createBuffer(1, context.sampleRate * LOOP_S, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < samples.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      samples[i] = last * 3.5;
    }
    return buffer;
  }
  #tramBell() {
    this.#tone(1318, 1.4, "sine", 0.03);
    this.#tone(1975, 1.1, "sine", 0.015, 0.02);
  }
  #bird() {
    if (!this.#synth || !this.#out) return;
    this.#synth.tone(this.#out, 3200, "sine", { attack: 0.02, decay: 0.07, volume: 0.02, to: 4800 });
    this.#synth.tone(this.#out, 4800, "sine", { at: 0.08, attack: 0.02, decay: 0.07, volume: 0.02, to: 3000 });
  }
}

/** One for the page: browsers allow only a few sound outputs. */
export const lifeSounds = new LifeSounds();
