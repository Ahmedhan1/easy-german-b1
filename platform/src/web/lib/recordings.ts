/** Which recording belongs to a German sentence: the rules of tools/voice_build.py, which makes the recordings (keep both in step). */
/** A = woman, B = man */
export type Speaker = "A" | "B";
const VOICES: Record<Speaker, string> = { A: "f", B: "h" };
const ABBREVIATION =
  /^(?:[A-Za-zÄÖÜäöü]|\d+|usw|bzw|ca|Dr|Nr|Str|Hr|Fr|Prof|etc|ggf|evtl|inkl|vgl|Tel|Mio|Mrd|St|Std|Min|Jh|Abs|bspw|zzgl|Mo|Di|Mi|Do|Sa)$/;

export function sentences(text: string): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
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
  const voice = VOICES[speaker];
  let hash = 0x811c9dc5;
  for (const character of `${voice}|${sentence}`) {
    hash ^= character.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return voice + hash.toString(16).padStart(8, "0");
}
