/** The storage of the browser; when it is blocked it counts as empty. */
export function readText(storage: () => Storage, key: string): string | null {
  try {
    return storage().getItem(key);
  } catch {
    return null;
  }
}

export function writeText(storage: () => Storage, key: string, value: string) {
  try {
    storage().setItem(key, value);
  } catch {
    // storage is full or blocked: the next page asks the server again
  }
}

export function forget(storage: () => Storage, key: string) {
  try {
    storage().removeItem(key);
  } catch {
    // blocked storage holds nothing
  }
}

/** JSON; damaged content counts as empty. */
export function read<T>(storage: () => Storage, key: string): T | null {
  try {
    return JSON.parse(readText(storage, key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export const write = (storage: () => Storage, key: string, value: object) =>
  writeText(storage, key, JSON.stringify(value));
