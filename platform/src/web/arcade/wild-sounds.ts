/** Fire, wings, bells and the voice of a dragon, made while the page runs: no sound file is loaded for them. */
const VOLUME = 0.7;
const SILENCE = 0.0001;

interface Air {
  from: number;
  to: number;
  length: number;
  volume: number;
  sharpness?: number;
  filter?: BiquadFilterType;
  at?: number;
}

class Wilderness {
  readonly context = new AudioContext();
  readonly #output = this.context.createGain();
  readonly #noise = this.context.createBuffer(1, this.context.sampleRate * 2, this.context.sampleRate);
  #wind: { source: AudioBufferSourceNode; gain: GainNode } | undefined;

  constructor() {
    const limit = this.context.createDynamicsCompressor();
    limit.threshold.value = -14;
    this.#output.gain.value = VOLUME;
    this.#output.connect(limit).connect(this.context.destination);
    const samples = this.#noise.getChannelData(0);
    let last = 0;
    for (let i = 0; i < samples.length; i++) {
      last = 0.97 * last + 0.03 * (Math.random() * 2 - 1);
      samples[i] = last * 6;
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) void this.context.suspend();
      else void this.context.resume();
    });
  }
  #envelope(start: number, volume: number, attack: number, length: number) {
    const gain = this.context.createGain();
    gain.gain.setValueAtTime(SILENCE, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + attack);
    gain.gain.exponentialRampToValueAtTime(SILENCE, start + length);
    gain.connect(this.#output);
    return gain;
  }
  #air() {
    const source = this.context.createBufferSource();
    source.buffer = this.#noise;
    source.loop = true;
    return { source, filter: this.context.createBiquadFilter() };
  }

  /** Noise whose pitch moves: fire, wings, impacts. */
  air({ from, to, length, volume, sharpness = 0.7, filter: type = "lowpass", at = 0 }: Air) {
    const start = this.context.currentTime + at;
    const { source, filter } = this.#air();
    filter.type = type;
    filter.Q.value = sharpness;
    filter.frequency.setValueAtTime(from, start);
    filter.frequency.exponentialRampToValueAtTime(to, start + length);
    source.connect(filter).connect(this.#envelope(start, volume, length * 0.15, length));
    source.start(start, Math.random());
    source.stop(start + length + 0.05);
  }
  /** A soft bell with two overtones. */
  bell(frequency: number, volume: number, length: number, at = 0) {
    const start = this.context.currentTime + at;
    for (const [multiple, part] of [
      [1, 1],
      [2.01, 0.35],
      [3.9, 0.12],
    ] as const) {
      const oscillator = this.context.createOscillator();
      oscillator.frequency.value = frequency * multiple;
      oscillator.connect(this.#envelope(start, volume * part, 0.008, length / multiple ** 0.4));
      oscillator.start(start);
      oscillator.stop(start + length + 0.05);
    }
  }
  /** The dragon: rough tones that flutter through a moving filter. */
  growl(from: number, to: number, length: number, volume: number) {
    const start = this.context.currentTime;
    const end = start + length;
    const filter = this.context.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 3;
    filter.frequency.setValueAtTime(260, start);
    filter.frequency.exponentialRampToValueAtTime(900, start + length * 0.3);
    filter.frequency.exponentialRampToValueAtTime(180, end);
    const throat = this.context.createGain();
    throat.gain.value = 0.55;
    const flutter = this.context.createOscillator();
    flutter.frequency.value = 27;
    const depth = this.context.createGain();
    depth.gain.value = 0.45;
    flutter.connect(depth).connect(throat.gain);
    for (const multiple of [1, 1.013, 0.5]) {
      const oscillator = this.context.createOscillator();
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(from * multiple, start);
      oscillator.frequency.exponentialRampToValueAtTime(to * multiple, end);
      oscillator.connect(filter);
      oscillator.start(start);
      oscillator.stop(end);
    }
    filter.connect(throat).connect(this.#envelope(start, volume, length * 0.18, length));
    flutter.start(start);
    flutter.stop(end);
  }
  wind(isBlowing: boolean) {
    if (!isBlowing && this.#wind) {
      const { source, gain } = this.#wind;
      this.#wind = undefined;
      gain.gain.setTargetAtTime(SILENCE, this.context.currentTime, 0.3);
      source.stop(this.context.currentTime + 1.5);
    }
    if (!isBlowing || this.#wind) return;
    const { source, filter } = this.#air();
    filter.type = "bandpass";
    filter.frequency.value = 420;
    filter.Q.value = 0.6;
    const gusts = this.context.createOscillator();
    gusts.frequency.value = 0.17;
    const strength = this.context.createGain();
    strength.gain.value = 190;
    gusts.connect(strength).connect(filter.frequency);
    const gain = this.context.createGain();
    gain.gain.value = SILENCE;
    gain.gain.setTargetAtTime(0.1, this.context.currentTime, 0.8);
    source.connect(filter).connect(gain).connect(this.#output);
    source.start();
    gusts.start();
    this.#wind = { source, gain };
  }
}

const SOUNDS = {
  fire(on) {
    on.air({ from: 500, to: 2400, length: 0.5, volume: 0.5 });
    on.air({ from: 1800, to: 240, length: 1, volume: 0.4, at: 0.15 });
    on.growl(95, 60, 0.7, 0.12);
  },
  burst(on) {
    on.air({ from: 700, to: 3200, length: 0.5, volume: 0.6 });
    on.air({ from: 2600, to: 160, length: 1.4, volume: 0.55, at: 0.2 });
    on.growl(120, 48, 1.1, 0.2);
  },
  roar(on) {
    on.growl(130, 55, 1.5, 0.3);
    on.air({ from: 700, to: 200, length: 1.4, volume: 0.2 });
  },
  warn: (on) => on.growl(85, 70, 0.7, 0.17),
  hit(on) {
    on.air({ from: 1200, to: 70, length: 0.45, volume: 0.9 });
    on.growl(70, 38, 0.4, 0.2);
  },
  loss(on) {
    on.growl(110, 34, 1.6, 0.25);
    for (const [i, tone] of [392, 330, 262].entries()) on.bell(tone, 0.1, 0.9, i * 0.22);
  },
  win(on) {
    for (const [i, tone] of [523, 659, 784, 1047].entries()) on.bell(tone, 0.15, 1.1, i * 0.13);
  },
  good(on) {
    on.bell(784, 0.15, 0.6);
    on.bell(1175, 0.12, 0.8, 0.09);
  },
  ring: (on) => on.bell(1319, 0.09, 0.5),
  crystal(on) {
    on.bell(1568, 0.08, 0.6);
    on.bell(2093, 0.06, 0.7, 0.06);
  },
  shield(on) {
    on.bell(440, 0.12, 1);
    on.bell(660, 0.1, 1.1, 0.06);
    on.air({ from: 300, to: 1500, length: 0.6, volume: 0.15, sharpness: 2, filter: "bandpass" });
  },
  heal(on) {
    for (const [i, tone] of [440, 554, 659].entries()) on.bell(tone, 0.1, 0.9, i * 0.1);
  },
  move: (on) => on.air({ from: 420, to: 1300, length: 0.28, volume: 0.28, sharpness: 1, filter: "bandpass" }),
  dodge(on) {
    on.air({ from: 350, to: 2200, length: 0.42, volume: 0.4, sharpness: 1, filter: "bandpass" });
    on.bell(988, 0.07, 0.4, 0.1);
  },
  tap: (on) => on.bell(620, 0.07, 0.25),
  start(on) {
    on.air({ from: 300, to: 1600, length: 0.9, volume: 0.35, sharpness: 0.8, filter: "bandpass" });
    on.bell(523, 0.1, 0.8, 0.1);
    on.bell(784, 0.1, 1, 0.25);
  },
} satisfies Record<string, (on: Wilderness) => void>;
export type WildSound = keyof typeof SOUNDS;

let wilderness: Wilderness | undefined;
function awake() {
  wilderness ??= new Wilderness();
  if (wilderness.context.state === "suspended") wilderness.context.resume().catch(() => undefined);
  return wilderness;
}
export const playWild = (sound: WildSound) => SOUNDS[sound](awake());
export function setWind(isBlowing: boolean) {
  if (isBlowing) awake().wind(true);
  else wilderness?.wind(false);
}
