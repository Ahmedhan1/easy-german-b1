/**
 * Where the recorded voices are fetched from, for VITE_VOICE_HOST while building: prints the address, or nothing when it
 * does not serve them; then the Worker does it itself, and each recording is one of its requests.
 *
 *   VITE_VOICE_HOST=$(bun scripts/voice-host.ts) bun run build
 *
 * The old site stays deployed on Cloudflare Pages as the way back. Its /voice/ files are static there: free, without a
 * limit, and no request of the Worker, of which the free plan allows 100,000 a day. That is about half of all requests.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { isFar } from "../src/web/lib/recordings";

const HOST = process.argv[2] ?? "https://dabeideutsch.pages.dev";
const TRIED = 5;
const PATIENCE_MS = 15_000;

const LIST = join(import.meta.dir, "../../10_platform/public/learn/voice.json");
/** Without those that lie on the books site. */
const names = (JSON.parse(readFileSync(LIST, "utf8")) as string[]).filter((name) => !isFar(name));
const sample = Array.from({ length: TRIED }, (_, place) => names[Math.floor((place * names.length) / TRIED)] ?? "");

async function isServed(name: string): Promise<string | undefined> {
  const address = `${HOST}/voice/${name}.mp3`;
  try {
    const answer = await fetch(address, { redirect: "manual", signal: AbortSignal.timeout(PATIENCE_MS) });
    const type = answer.headers.get("content-type") ?? "";
    await answer.body?.cancel();
    return answer.status === 200 && type.startsWith("audio/") ? undefined : `${address}: ${answer.status} ${type}`;
  } catch (error) {
    return `${address}: ${String(error)}`;
  }
}

const faults = (await Promise.all(sample.map(isServed))).filter((fault) => fault !== undefined);
if (faults.length) console.error(`::warning::the recordings go through the Worker:\n${faults.join("\n")}`);
else console.log(HOST);
