import { read, write } from "../lib/storage";
import { Store } from "./store";

/** The settings of a game, kept in this browser. */
export class Preferences<T extends object> extends Store<T> {
  constructor(
    readonly key: string,
    defaults: T,
  ) {
    super({ ...defaults, ...read<Partial<T>>(() => localStorage, key) });
  }
  override set(change: Partial<T>) {
    super.set(change);
    write(() => localStorage, this.key, this.value);
  }
}
