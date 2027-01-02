/**
 * Asks YouTube about every film the platform shows: does it exist, may it be shown on our pages, is it as long as we
 * say, and does every question come before its end? It reads public pages only: `bun run videos:check` (two minutes).
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SITE = join(import.meta.dir, "../../10_platform/public");
const PAGES = [
  ...["app/videos.json", "learn/lv/C1/book.json", "learn/lv/paid/kids.json", "learn/lv/paid/hire.json"],
  ...["grammar", "fun", "listening", "reading", "writing", "speaking", "beruf"].map((name) => `learn/${name}.json`),
];
const AT_ONCE = 5;
const TOLERANCE = 2;
const MOST_REFUSALS = 10;

const read = (file: string): unknown => JSON.parse(readFileSync(join(SITE, file), "utf8"));
const isFilm = (value: unknown): value is string => typeof value === "string" && /^[\w-]{11}$/.test(value);
const inSeconds = (length: unknown) =>
  typeof length === "number"
    ? length
    : /^\d+(:\d\d)+$/.test(String(length))
      ? String(length)
          .split(":")
          .reduce((sum, part) => sum * 60 + Number(part), 0)
      : 0;

type Film = { places: Set<string>; lengths: Set<number>; stops: number[] };
const films = new Map<string, Film>();
function film(id: string, place: string, length?: unknown, stops: number[] = []) {
  const known = films.get(id) ?? { places: new Set(), lengths: new Set(), stops: [] };
  known.places.add(place);
  known.stops.push(...stops);
  if (inSeconds(length)) known.lengths.add(inSeconds(length));
  films.set(id, known);
}

/** Films are written as `{ yt | y | id, len | d }`, as a row `[id, title, …, length]` or as a list of ids. */
function collect(value: unknown, place: string, key = "") {
  if (Array.isArray(value)) {
    const [first, ...rest] = value;
    if (["vid", "vids", "v"].includes(key) && isFilm(first) && !rest.every(isFilm))
      film(first, place, rest.slice(1).find(inSeconds));
    else
      for (const one of value)
        isFilm(one) && ["vids", "pick"].includes(key) ? film(one, place) : collect(one, place, key);
    return;
  }
  if (!value || typeof value !== "object") return;
  const entry = value as Record<string, unknown>;
  const id = entry.yt ?? entry.y ?? (key === "vids" || place.endsWith("hire.json") ? entry.id : undefined);
  if (isFilm(id)) film(id, place, entry.len ?? entry.d, Array.isArray(entry.at) ? entry.at : []);
  for (const [name, inner] of Object.entries(entry)) collect(inner, place, name);
}
for (const page of PAGES) collect(read(page), page);
for (const file of readdirSync(join(SITE, "app/vq")).filter((name) => name !== "index.json"))
  film(
    file.slice(0, -5),
    "app/vq",
    0,
    (read(`app/vq/${file}`) as [number][]).map(([second]) => second),
  );

async function playerOf(id: string) {
  const address = `https://www.youtube-nocookie.com/embed/${id}`;
  const answer = await fetch(address, { headers: { referer: "https://dabeideutsch.com/" } });
  const page = (await answer.text()).replaceAll('\\"', '"');
  const length = Number(/"videoDurationSeconds":"(\d+)"/.exec(page)?.[1]);
  return answer.ok && length ? { page, length } : undefined;
}

let refused = 0;
async function faultsOf([id, { places, lengths, stops }]: [string, Film]) {
  const where = `${id} (${[...places].join(", ")})`;
  const watch = encodeURIComponent(`https://www.youtube.com/watch?v=${id}`);
  const about = await fetch(`https://www.youtube.com/oembed?format=json&url=${watch}`);
  if (about.status === 401) return [`${where}: private, or not to be shown on other pages`];
  if (about.status === 400 || about.status === 404) return [`${where}: does not exist`];
  const { page, length } = (await playerOf(id)) ?? (await playerOf(id)) ?? {};
  if (!(about.ok && page && length)) {
    refused += 1;
    return [`${where}: YouTube did not answer (${about.status})`];
  }
  const faults = [];
  if (!page.includes('"playableInEmbed":true')) faults.push("may not be shown on other pages");
  for (const said of lengths)
    if (Math.abs(said - length) > TOLERANCE) faults.push(`is ${length} s long, we say ${said} s`);
  for (const stop of stops) if (stop > length - 1) faults.push(`has a question at ${stop} s, but ends at ${length} s`);
  return faults.map((fault) => `${where}: ${fault}`);
}

const waiting = [...films];
const faults: string[] = [];
let checked = 0;
await Promise.all(
  Array.from({ length: AT_ONCE }, async () => {
    for (let next = waiting.shift(); next && refused < MOST_REFUSALS; next = waiting.shift()) {
      faults.push(...(await faultsOf(next)));
      checked += 1;
    }
  }),
);
console.log(`checked ${checked} of ${films.size} films, ${faults.length} faults`);
if (faults.length) throw new Error(faults.join("\n"));
