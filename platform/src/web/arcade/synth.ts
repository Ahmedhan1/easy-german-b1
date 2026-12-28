/** Music and effects made while the page runs, so that no sound file has to be loaded for them. */

type Shape = "sine" | "square" | "sawtooth" | "triangle";
interface Sound {
  /** Seconds from now. */
  at?: number;
  attack: number;
  decay: number;
  volume: number;
  /** The frequency at the end. */
  to?: number;
}
const SILENCE = 0.0001;

export class Synth {
  readonly context: AudioContext;
  readonly output: AudioNode;
  readonly #noise: AudioBuffer;

  constructor() {
    this.context = new AudioContext();
    const compressor = this.context.createDynamicsCompressor();
    compressor.connect(this.context.destination);
    this.output = compressor;
    this.#noise = this.context.createBuffer(1, this.context.sampleRate, this.context.sampleRate);
    const samples = this.#noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }
  get now() {
    return this.context.currentTime;
  }
  channel(volume: number): GainNode {
    const gain = this.context.createGain();
    gain.gain.value = volume;
    gain.connect(this.output);
    return gain;
  }

  tone(target: AudioNode, frequency: number, shape: Shape, sound: Sound) {
    const { start, end, gain } = this.#envelope(target, sound);
    const oscillator = this.context.createOscillator();
    oscillator.type = shape;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (sound.to) oscillator.frequency.exponentialRampToValueAtTime(sound.to, end);
    oscillator.connect(gain);
    oscillator.start(start);
    oscillator.stop(end + 0.05);
  }
  noise(target: AudioNode, frequency: number, filter: BiquadFilterType, sound: Sound) {
    const { start, end, gain } = this.#envelope(target, sound);
    const source = this.context.createBufferSource();
    source.buffer = this.#noise;
    const band = this.context.createBiquadFilter();
    band.type = filter;
    band.frequency.setValueAtTime(frequency, start);
    if (sound.to) band.frequency.exponentialRampToValueAtTime(sound.to, end);
    source.connect(band).connect(gain);
    source.start(start, Math.random() * 0.5);
    source.stop(end + 0.05);
  }
  drum(target: AudioNode, volume: number, at = 0) {
    const { start, gain } = this.#envelope(target, { at, attack: 0.005, decay: 0.28, volume });
    const oscillator = this.context.createOscillator();
    oscillator.frequency.setValueAtTime(130, start);
    oscillator.frequency.exponentialRampToValueAtTime(38, start + 0.16);
    oscillator.connect(gain);
    oscillator.start(start);
    oscillator.stop(start + 0.35);
  }
  bass(target: AudioNode, frequency: number, length: number, at: number) {
    const { start, gain } = this.#envelope(target, { at, attack: 0.005, decay: length * 1.6, volume: 0.5 });
    const oscillator = this.context.createOscillator();
    oscillator.type = "sawtooth";
    oscillator.frequency.value = frequency;
    const filter = this.context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(700, start);
    filter.frequency.exponentialRampToValueAtTime(120, start + length * 1.5);
    oscillator.connect(filter).connect(gain);
    oscillator.start(start);
    oscillator.stop(start + length * 2);
  }

  #envelope(target: AudioNode, { at = 0, attack, decay, volume }: Sound) {
    const start = this.now + at;
    const end = start + attack + decay;
    const gain = this.context.createGain();
    gain.gain.setValueAtTime(SILENCE, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + attack);
    gain.gain.exponentialRampToValueAtTime(SILENCE, end);
    gain.connect(target);
    return { start, end, gain };
  }
}
