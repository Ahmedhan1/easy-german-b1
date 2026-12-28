import { Synth } from "../synth";

/** Am, F, Dm and E as MIDI notes, two bars each. */
const CHORDS = [
  [57, 60, 64],
  [53, 57, 60],
  [50, 53, 57],
  [52, 56, 59],
] as const;
const frequencyOf = (note: number) => 440 * 2 ** ((note - 69) / 12);
/** Notes are planned this far ahead, so that a busy page does not make the music stumble. */
const AHEAD_S = 0.12;
const PLAN_MS = 30;

/** 0 = quiet, 1 = searching, 2 = the round against the clock. */
type Tension = 0 | 1 | 2;
const BRIGHTNESS: Record<Tension, number> = { 0: 600, 1: 900, 2: 1500 };

const EFFECTS = {
  click: (s, out) => s.tone(out, 1200, "square", { attack: 0.002, decay: 0.05, volume: 0.08 }),
  hover: (s, out) => s.tone(out, 2400, "sine", { attack: 0.002, decay: 0.03, volume: 0.04 }),
  ok(s, out) {
    s.tone(out, 660, "triangle", { attack: 0.005, decay: 0.18, volume: 0.35 });
    s.tone(out, 990, "triangle", { attack: 0.005, decay: 0.3, volume: 0.3, at: 0.09 });
    s.tone(out, 1320, "sine", { attack: 0.005, decay: 0.4, volume: 0.18, at: 0.18 });
  },
  bad(s, out) {
    s.tone(out, 150, "sawtooth", { attack: 0.005, decay: 0.35, volume: 0.35, to: 70 });
    s.drum(out, 0.8);
    s.noise(out, 400, "lowpass", { attack: 0.005, decay: 0.25, volume: 0.3 });
  },
  whoosh: (s, out) => s.noise(out, 300, "bandpass", { attack: 0.15, decay: 0.45, volume: 0.35, to: 4000 }),
  stamp(s, out) {
    s.drum(out, 1);
    s.noise(out, 900, "lowpass", { attack: 0.002, decay: 0.18, volume: 0.6 });
    s.tone(out, 70, "sine", { attack: 0.002, decay: 0.5, volume: 0.6 });
  },
  paper(s, out) {
    s.noise(out, 3000, "highpass", { attack: 0.01, decay: 0.12, volume: 0.25 });
    s.noise(out, 5000, "bandpass", { attack: 0.01, decay: 0.08, volume: 0.2, at: 0.1 });
  },
  tick: (s, out) => s.tone(out, 1800, "square", { attack: 0.001, decay: 0.03, volume: 0.08 }),
  tock: (s, out) => s.tone(out, 900, "square", { attack: 0.001, decay: 0.05, volume: 0.12 }),
  beat(s, out) {
    s.drum(out, 0.9);
    s.drum(out, 0.6, 0.18);
  },
  note(s, out) {
    s.tone(out, 880, "sine", { attack: 0.005, decay: 0.12, volume: 0.2 });
    s.tone(out, 1175, "sine", { attack: 0.005, decay: 0.2, volume: 0.18, at: 0.07 });
  },
  die(s, out) {
    s.tone(out, 400, "sawtooth", { attack: 0.01, decay: 1.6, volume: 0.4, to: 40 });
    s.noise(out, 200, "lowpass", { attack: 0.01, decay: 1.4, volume: 0.5 });
    s.drum(out, 1);
  },
  riser: (s, out) => s.noise(out, 200, "bandpass", { attack: 1.2, decay: 0.2, volume: 0.3, to: 6000 }),
  win(s, out) {
    for (const [i, frequency] of [523, 659, 784, 1047].entries())
      s.tone(out, frequency, "triangle", { attack: 0.01, decay: 0.5, volume: 0.28, at: i * 0.11 });
    s.tone(out, 1568, "sine", { attack: 0.01, decay: 0.9, volume: 0.15, at: 0.45 });
  },
  combo: (s, out) => s.tone(out, 1320, "triangle", { attack: 0.002, decay: 0.12, volume: 0.25, to: 1760 }),
} satisfies Record<string, (synth: Synth, out: AudioNode) => void>;
type Effect = keyof typeof EFFECTS;

interface Pad {
  voices: OscillatorNode[];
  filter: BiquadFilterNode;
  slowWave: OscillatorNode;
}

/** The score of LIE OR DIE, which follows the tension of the scene, and its effects. */
class StageSounds {
  #synth: Synth | undefined;
  #music: GainNode | undefined;
  #effects: GainNode | undefined;
  #timer: ReturnType<typeof setInterval> | undefined;
  #pad: Pad | undefined;
  #volumes = { music: 0.6, effects: 0.9 };
  #tension: Tension = 0;
  #tempo = 84;
  #isSpeaking = false;
  #beat = 0;
  #next = 0;

  /** Browsers allow sound after a tap: called with the first one. */
  wake() {
    if (this.#synth) return void this.#synth.context.resume();
    this.#synth = new Synth();
    this.#music = this.#synth.channel(0);
    this.#effects = this.#synth.channel(0.7);
  }
  play(effect: Effect) {
    this.wake();
    if (this.#synth && this.#effects) EFFECTS[effect](this.#synth, this.#effects);
  }
  /** Too small a sound to wake the browser for. */
  hover() {
    if (this.#synth) this.play("hover");
  }
  start(tension: Tension, tempo: number) {
    this.wake();
    this.tension(tension, tempo);
    if (this.#synth && this.#timer === undefined) {
      this.#beat = 0;
      this.#next = this.#synth.now + 0.1;
      this.#startPad();
      this.#timer = setInterval(() => this.#plan(), PLAN_MS);
    }
    this.#mix();
  }
  tension(tension: Tension, tempo: number) {
    this.#tension = tension;
    this.#tempo = tempo;
    if (this.#synth) this.#pad?.filter.frequency.setTargetAtTime(BRIGHTNESS[tension], this.#synth.now, 1);
  }
  stop() {
    clearInterval(this.#timer);
    this.#timer = undefined;
    this.#mix();
    const pad = this.#pad;
    this.#pad = undefined;
    if (!pad) return;
    setTimeout(() => {
      for (const voice of [...pad.voices, pad.slowWave]) voice.stop();
    }, 900);
  }
  set volumes(volumes: { music: number; effects: number }) {
    this.#volumes = volumes;
    this.#mix();
  }
  /** The music steps back while somebody speaks. */
  set isSpeaking(isSpeaking: boolean) {
    this.#isSpeaking = isSpeaking;
    this.#mix();
  }
  pause() {
    void this.#synth?.context.suspend();
  }
  resume() {
    void this.#synth?.context.resume();
  }

  #mix() {
    if (!this.#synth) return;
    const { now } = this.#synth;
    const music = this.#timer === undefined ? 0 : 0.22 * this.#volumes.music * (this.#isSpeaking ? 0.4 : 1);
    this.#music?.gain.setTargetAtTime(music, now, 0.3);
    this.#effects?.gain.setTargetAtTime(0.7 * this.#volumes.effects, now, 0.05);
  }
  #startPad() {
    if (!this.#synth || !this.#music) return;
    const { context } = this.#synth;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = BRIGHTNESS[this.#tension];
    filter.Q.value = 2;
    const gain = context.createGain();
    gain.gain.value = 0.25;
    filter.connect(gain).connect(this.#music);
    const slowWave = context.createOscillator();
    slowWave.frequency.value = 0.07;
    const depth = context.createGain();
    depth.gain.value = 250;
    slowWave.connect(depth).connect(filter.frequency);
    slowWave.start();
    const voices = Array.from({ length: 6 }, (_, i) => {
      const voice = context.createOscillator();
      voice.type = "sawtooth";
      voice.detune.value = i % 2 ? 7 : -7;
      voice.connect(filter);
      voice.start();
      return voice;
    });
    this.#pad = { voices, filter, slowWave };
    this.#playChord(CHORDS[0], context.currentTime);
  }
  #playChord(chord: (typeof CHORDS)[number], time: number) {
    this.#pad?.voices.forEach((voice, i) => {
      voice.frequency.setTargetAtTime(frequencyOf((chord[i % 3] as number) - 12), time, 0.4);
    });
  }
  /** Sixteenth notes: what the bar needs at this tension. */
  #plan() {
    const synth = this.#synth;
    const out = this.#music;
    if (!synth || !out) return;
    while (this.#next < synth.now + AHEAD_S) {
      const at = this.#next - synth.now;
      const length = 60 / this.#tempo / 4;
      const bar = Math.floor(this.#beat / 16);
      const step = this.#beat % 16;
      const chord = CHORDS[Math.floor(bar / 2) % CHORDS.length] ?? CHORDS[0];
      const isTense = this.#tension === 2;
      if (step === 0 && bar % 2 === 0) this.#playChord(chord, this.#next);
      if (this.#tension === 0) {
        if (step === 0) synth.drum(out, 0.25, at);
      } else {
        if (step % 4 === 0) synth.drum(out, isTense ? 1 : 0.6, at);
        if (step % 2 === 1) synth.bass(out, frequencyOf(chord[0] - 24), length, at);
        if (isTense && (step === 4 || step === 12))
          synth.noise(out, 1800, "bandpass", { attack: 0.003, decay: 0.14, volume: 0.35, at });
        if (isTense || step % 2 === 0)
          synth.noise(out, 7500, "highpass", {
            attack: 0.002,
            decay: 0.04,
            volume: step % 4 === 2 ? 0.15 : 0.075,
            at,
          });
      }
      this.#next += length;
      this.#beat += 1;
    }
  }
}

/** One for the page: browsers allow only a few sound outputs. */
export const stageSounds = new StageSounds();
