/**
 * The content files of the site that rules depend on. They change only with a deployment, so a Worker reads each of them
 * once. Only finished values are kept, never a running request: another visitor must not wait for it.
 */
const KEPT_FILES = 32;
const kept = new Map<string, unknown>();

export async function contentFile<T>(assets: Fetcher, path: string): Promise<T | null> {
  const known = kept.get(path);
  if (known) return known as T;
  try {
    const response = await assets.fetch(new Request(`https://assets.local${path}`));
    if (!response.ok) return null;
    const file = (await response.json()) as T;
    const [oldest] = kept.keys();
    if (kept.size >= KEPT_FILES && oldest) kept.delete(oldest);
    kept.set(path, file);
    return file;
  } catch {
    return null;
  }
}
