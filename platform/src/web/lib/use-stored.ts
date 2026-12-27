import { useState } from "react";
import { read, write } from "./storage";

/** A state that the browser remembers under `key`. */
export function useStored<T extends object>(storage: () => Storage, key: string, initial: T) {
  const [value, setValue] = useState<T>(() => read<T>(storage, key) ?? initial);
  const store = (next: T) => {
    write(storage, key, next);
    setValue(next);
  };
  return [value, store] as const;
}
