/** A whole number from anything a request or a setting may hold. */
export function toInteger(value: unknown, fallback = 0): number {
  const number = Number(value);
  return value !== undefined && Number.isFinite(number) ? Math.round(number) : fallback;
}

export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** The value of a JSON column or setting; anything unreadable counts as missing. */
export function parseJson<T>(text: string | null | undefined): T | null {
  try {
    return text ? (JSON.parse(text) as T) : null;
  } catch {
    return null;
  }
}

export const timestamp = () => new Date().toISOString();
export const today = () => timestamp().slice(0, 10);
/** The moment so many milliseconds before now, as it is stored. */
export const ago = (milliseconds: number) => new Date(Date.now() - milliseconds).toISOString();
