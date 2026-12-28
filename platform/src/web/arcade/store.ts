import { useSyncExternalStore } from "react";

/** A value the game changes while it runs and the page shows. */
export class Store<T extends object> {
  #value: T;
  readonly #listeners = new Set<() => void>();

  constructor(value: T) {
    this.#value = value;
  }
  get value(): T {
    return this.#value;
  }
  set(change: Partial<T>) {
    this.#value = { ...this.#value, ...change };
    for (const listener of this.#listeners) listener();
  }
  readonly subscribe = (listener: () => void) => {
    this.#listeners.add(listener);
    return () => void this.#listeners.delete(listener);
  };
}

export const useStore = <T extends object>(store: Store<T>): T =>
  useSyncExternalStore(store.subscribe, () => store.value);
