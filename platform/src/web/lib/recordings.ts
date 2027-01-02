/** Which recording belongs to a German sentence: the rules of tools/voice_build.py, which makes the recordings (keep both in step). */
const VOICES = {
  /** A woman and a man, the narrator, and a second pair. */
  A: "f",
  B: "h",
  N: "h",
  C: "s",
  D: "n",
  /** The woman and the man of C1; the girl and the boy of the kids' course. */
  W: "w",
  M: "m",
  G: "g",
  O: "b",
};
export type Speaker = keyof typeof VOICES;
/** These lie on the host of the books: one site may only have 20,000 files. */
const FAR_VOICES = "wmgbsn";
export const isFar = (recording: string) => FAR_VOICES.includes(recording.charAt(0));

const tidy = (text: string) => text.replace(/\s+/g, " ").trim();
const ABBREVIATION =
  /^(?:[A-Za-zÄÖÜäöü]|\d+|usw|bzw|ca|Dr|Nr|Str|Hr|Fr|Prof|etc|ggf|evtl|inkl|vgl|Tel|Mio|Mrd|St|Std|Min|Jh|Abs|bspw|zzgl|Mo|Di|Mi|Do|Sa)$/;

export function sentences(text: string): string[] {
  const clean = tidy(text);
  const found: string[] = [];
  let start = 0;
  for (const match of clean.matchAll(/[.!?…]+["“”»«)']*(?= |$)/g)) {
    const before = clean.slice(start, match.index).split(" ").pop() ?? "";
    if (match[0] === "." && ABBREVIATION.test(before)) continue;
    const end = match.index + match[0].length;
    found.push(clean.slice(start, end).trim());
    start = end;
  }
  found.push(clean.slice(start).trim());
  return found.filter((sentence) => /[A-Za-zÄÖÜäöüß0-9]/.test(sentence));
}

/** FNV-1a over the code points, as the files are named. */
export function recordingName(speaker: Speaker, sentence: string): string {
  const voice = VOICES[speaker] ?? "h";
  let hash = 0x811c9dc5;
  for (const character of `${voice}|${tidy(sentence)}`) {
    hash ^= character.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return voice + hash.toString(16).padStart(8, "0");
}
