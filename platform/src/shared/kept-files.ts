const MAX_AGE_MS = 300_000;

/** JSON files of a bucket, kept for five minutes. Only finished values: a request never waits for the read of another. */
export class KeptFiles {
  private readonly files = new Map<string, { value: unknown; at: number }>();

  async read<T>(bucket: R2Bucket, key: string): Promise<T | null> {
    const kept = this.files.get(key);
    if (kept && Date.now() - kept.at < MAX_AGE_MS) return kept.value as T;
    const file = await bucket.get(key);
    if (!file) return null;
    const value = await file.json<T>();
    this.files.set(key, { value, at: Date.now() });
    return value;
  }
}
