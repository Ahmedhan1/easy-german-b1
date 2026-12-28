/** FNV-1a: a number from a text. */
function hashOf(text: string): number {
  let hash = 2_166_136_261;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16_777_619);
  }
  return hash >>> 0;
}

/** Always the same order for the same seed; nobody can work it out in the browser when the seed holds the secret. */
export function shuffled<T>(items: readonly T[], seed: string): T[] {
  const result = [...items];
  let state = hashOf(seed) || 1;
  for (let last = result.length - 1; last > 0; last--) {
    state = (Math.imul(state, 1_103_515_245) + 12_345) >>> 0;
    const other = state % (last + 1);
    [result[last], result[other]] = [result[other] as T, result[last] as T];
  }
  return result;
}
