/** JSON in the storage of the browser; blocked or damaged storage counts as empty. */
export function read<T>(storage: () => Storage, key: string): T | null {
  try {
    return JSON.parse(storage().getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export function write(storage: () => Storage, key: string, value: object) {
  try {
    storage().setItem(key, JSON.stringify(value));
  } catch {
    // storage is full or blocked: the next page asks the server again
  }
}
