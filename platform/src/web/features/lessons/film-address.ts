/** Where the films are, and where they stop. */
export const PLAYER = "https://www.youtube-nocookie.com";

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

export function levelsOf({ range, lv }: { range?: string; lv: string }): string[] {
  const [first = lv, last = first] = (range ?? lv).split("–");
  return LEVELS.slice(LEVELS.indexOf(first), LEVELS.indexOf(last) + 1);
}

export const AT_ONCE = 50;

/** The parts of a playlist: the player takes at most 50 videos at a time. */
export const partsOf = (videos: string[]): string[][] =>
  Array.from({ length: Math.ceil(videos.length / AT_ONCE) }, (_, part) =>
    videos.slice(part * AT_ONCE, (part + 1) * AT_ONCE),
  );

export function playlistAddress(
  { vids = [], pl, yt }: { vids?: string[]; pl?: string; yt?: string },
  part: number,
): string {
  const videos = partsOf(vids)[part];
  if (videos) return `${PLAYER}/embed/${videos[0]}?playlist=${videos.join(",")}`;
  return pl ? `${PLAYER}/embed/videoseries?list=${pl}` : `${PLAYER}/embed/${yt}`;
}

/** Where the part begins that a question is about: after the last stop, but not more than 25 seconds before this one. */
export const partBefore = (stops: number[], at: number) =>
  Math.max(at ? (stops[at - 1] ?? 0) : 0, (stops[at] ?? 0) - 25, 0);
