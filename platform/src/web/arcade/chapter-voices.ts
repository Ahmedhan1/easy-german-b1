/** The server takes up to 16 names; twelve lines are about 300 KB. */
const PACK_SIZE = 12;
/** The next pack is asked for when fewer lines than this are left. */
const LINES_AHEAD = 4;

/** The recordings that a part of a story mentions, in its order. */
export const recordingsIn = (story: unknown): string[] =>
  Array.from(JSON.stringify(story ?? null).matchAll(/"([\w-]+\.mp3)"/g), ([, name]) => name as string);

/**
 * The spoken lines of a chapter, fetched a dozen at a time in the order of the story: every request counts against the
 * daily limit of the server, and a line that is already here starts without a wait. A line that is not here yet is
 * played from its own address.
 */
export class ChapterVoices {
  readonly #names: string[];
  readonly #ready = new Map<string, string>();
  readonly #asked = new Set<string>();
  #isClosed = false;

  constructor(
    private readonly folder: string,
    names: string[],
  ) {
    this.#names = [...new Set(names)];
    this.#prepare(0);
  }
  address(name: string): string {
    // whatever is played is not worth fetching a second time
    this.#asked.add(name);
    const place = this.#names.indexOf(name);
    if (place >= 0) this.#prepare(place + 1);
    return this.#ready.get(name) ?? this.folder + name;
  }
  close() {
    this.#isClosed = true;
    for (const address of this.#ready.values()) URL.revokeObjectURL(address);
    this.#ready.clear();
  }

  #prepare(from: number) {
    const next = this.#names.slice(from, from + LINES_AHEAD);
    if (next.every((name) => this.#asked.has(name))) return;
    const pack = this.#names
      .slice(from)
      .filter((name) => !this.#asked.has(name))
      .slice(0, PACK_SIZE);
    for (const name of pack) this.#asked.add(name);
    // without the pack every line is played from its own address
    void this.#fetchPack(pack).catch(() => undefined);
  }
  async #fetchPack(pack: string[]) {
    const response = await fetch(`${this.folder}voices?f=${pack.join(",")}`);
    if (!response.ok) return;
    const sizes = (response.headers.get("X-Sizes") ?? "").split(",").map(Number);
    const files = await response.blob();
    if (this.#isClosed) return;
    let start = 0;
    for (const [index, name] of pack.entries()) {
      const end = start + (sizes[index] || 0);
      if (end > start) this.#ready.set(name, URL.createObjectURL(files.slice(start, end, "audio/mpeg")));
      start = end;
    }
  }
}
