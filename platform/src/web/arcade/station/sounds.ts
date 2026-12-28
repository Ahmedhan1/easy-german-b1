/** The background of the station: two loops and one effect at a time. */
export class StationSounds {
  readonly #loops = [new Audio(), new Audio()] as const;
  readonly #effect = new Audio();
  readonly #pulse = new Audio();
  readonly #end = new AbortController();
  #volume = 1;

  constructor(
    private readonly folder: string,
    private readonly files: Record<string, string>,
  ) {
    for (const loop of this.#loops) loop.loop = true;
    const onChange = () => {
      for (const loop of this.#loops) {
        if (document.hidden) loop.pause();
        else if (loop.src) play(loop);
      }
    };
    document.addEventListener("visibilitychange", onChange, { signal: this.#end.signal });
  }
  set volume(volume: number) {
    this.#volume = volume;
    for (const loop of this.#loops) loop.volume = volume * 0.45;
    this.#effect.volume = volume * 0.8;
    this.#pulse.volume = volume * 0.6;
  }
  background(...names: [string, string]) {
    this.#loops.forEach((loop, i) => {
      const file = this.files[names[i] ?? ""];
      if (!file) return;
      if (!loop.src.endsWith(file)) loop.src = this.folder + file;
      loop.volume = this.#volume * 0.45;
      play(loop);
    });
  }
  quieter() {
    for (const loop of this.#loops) loop.volume = this.#volume * 0.2;
  }
  effect(name: string) {
    this.#start(this.#effect, name);
  }
  /** The heartbeat of the last 60 seconds; returns how to end it. */
  pulse(): () => void {
    this.#start(this.#pulse, "mus_pulse");
    return () => this.#pulse.pause();
  }
  stop() {
    this.#end.abort();
    for (const sound of [...this.#loops, this.#effect, this.#pulse]) sound.pause();
  }
  #start(sound: HTMLAudioElement, name: string) {
    const file = this.files[name];
    if (!file) return;
    sound.src = this.folder + file;
    play(sound);
  }
}

/** A browser may refuse sound before the first tap: the game goes on without it. */
const play = (sound: HTMLAudioElement) => void sound.play().catch(() => undefined);
