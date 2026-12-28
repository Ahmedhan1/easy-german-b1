import { Fragment, type ReactNode, useSyncExternalStore } from "react";

/** The player left the story: every wait of its script ends with this. */
export class Stopped extends Error {
  constructor() {
    super("the story was left");
  }
}

/**
 * Tells a story as a script: `const answer = await script.show("box", (done) => <Question onAnswer={done} />)`.
 * What is shown stays until something else takes its place.
 */
export class Script {
  readonly #views = new Map<string, ReactNode>();
  readonly #listeners = new Set<() => void>();
  readonly #waiting = new Set<(reason: Stopped) => void>();
  #stopped = false;
  #shown = 0;

  get stopped() {
    return this.#stopped;
  }
  view(slot: string): ReactNode {
    return this.#views.get(slot);
  }
  readonly subscribe = (listener: () => void) => {
    this.#listeners.add(listener);
    return () => void this.#listeners.delete(listener);
  };
  put(slot: string, view: ReactNode) {
    this.#views.set(slot, view && <Fragment key={++this.#shown}>{view}</Fragment>);
    for (const listener of this.#listeners) listener();
  }
  clear(slot: string) {
    this.put(slot, null);
  }

  /** Shows something and waits until it is done. */
  show<T = void>(slot: string, draw: (done: (value: T) => void) => ReactNode): Promise<T> {
    return this.until(new Promise<T>((resolve) => this.put(slot, draw(resolve))));
  }
  /** Waits for something else; a story that was left in the meantime does not go on. */
  until<T>(promise: Promise<T>): Promise<T> {
    if (this.#stopped) return Promise.reject(new Stopped());
    return new Promise<T>((resolve, reject) => {
      this.#waiting.add(reject);
      promise.then(resolve, reject).finally(() => this.#waiting.delete(reject));
    });
  }
  pause(ms: number) {
    return this.until(new Promise<void>((resolve) => setTimeout(resolve, ms)));
  }
  stop() {
    this.#stopped = true;
    for (const reject of this.#waiting) reject(new Stopped());
    this.#waiting.clear();
  }
  /** Runs the script; leaving it is no error. */
  async run(story: () => Promise<void>) {
    try {
      await story();
    } catch (error) {
      if (!(error instanceof Stopped)) throw error;
    }
  }
}

export function Slot({ script, name }: { script: Script; name: string }) {
  return useSyncExternalStore(script.subscribe, () => script.view(name));
}
