/** How long a line stays when the browser does not let it be heard. */
const UNHEARD_MS = 1800;
/** A recording that stands still this long (a lost connection reports nothing) counts as not to be heard. */
const STALLED_MS = 6000;
const LOOK_MS = 500;

/** One speaker at a time: a new line ends the one before it. */
export class Voice {
  readonly #audio = new Audio();
  #end: (() => void) | undefined;

  constructor() {
    this.#audio.preload = "auto";
  }
  set volume(volume: number) {
    this.#audio.volume = Math.min(1, Math.max(0, volume));
  }
  get isSpeaking() {
    return this.#end !== undefined;
  }
  /** Resolves when the line was heard, was stopped or cannot be heard. */
  play(address: string, rate = 1): Promise<void> {
    this.stop();
    const audio = this.#audio;
    audio.src = address;
    audio.playbackRate = rate;
    return new Promise((resolve) => {
      const end = () => {
        if (this.#end !== end) return;
        this.#end = undefined;
        clearInterval(watch);
        resolve();
      };
      this.#end = end;
      let heard = -1;
      let since = Date.now();
      const watch = setInterval(() => {
        // a page in the background sleeps: that is not a lost connection
        if (audio.currentTime !== heard || document.hidden) {
          heard = audio.currentTime;
          since = Date.now();
        } else if (Date.now() - since >= STALLED_MS) end();
      }, LOOK_MS);
      audio.onended = end;
      const unheard = () => setTimeout(end, UNHEARD_MS);
      audio.onerror = unheard;
      audio.play().catch(unheard);
    });
  }
  stop() {
    this.#audio.pause();
    this.#end?.();
  }
}
