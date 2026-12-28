/** A story goes on after a while, or at once when the player taps. */
export class Taps {
  #goOn: (() => void) | undefined;

  wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
      const goOn = () => {
        clearTimeout(timer);
        if (this.#goOn === goOn) this.#goOn = undefined;
        resolve();
      };
      const timer = setTimeout(goOn, ms);
      this.#goOn = goOn;
    });
  }
  tap() {
    this.#goOn?.();
  }
}
