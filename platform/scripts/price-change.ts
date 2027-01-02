/**
 * Writes the change of prices and sales texts for the live database as two files; it runs nothing:
 *   bun scripts/price-change.ts <folder> [day, e.g. 20270110]
 * apply.sql keeps every row it touches as "backup:prices-<key>:<day>" first, rollback.sql puts them back.
 * Packages without rows of their own come from the code: the release brings them, and this change belongs right after
 * it. How and when: docs/business/PRICING.md.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import packages from "../src/shop/default-packages.json";
import defaults from "../src/site/defaults.json";

const KEYS = ["builder", "flash", "hero", "stats", "faqs", "jobs"] as const;
const PACKAGES_BACKUP = "packages";

const text = (value: unknown) => `'${String(value).replaceAll("'", "''")}'`;
const json = (value: unknown) => `json(${text(JSON.stringify(value))})`;

/** A new answer for a question of the page, if it still stands at its place. */
function answer(place: number): string {
  const item = defaults.faqs[place];
  if (!item) throw new Error(`No question ${place}`);
  return `UPDATE settings SET value = json_set(value, '$[${place}].a', ${json(item.a)}) WHERE key = 'faqs' AND json_extract(value, '$[${place}].q.en') = ${text(item.q.en)};`;
}

export function priceChange(day: string): { apply: string; rollback: string } {
  if (!/^\d{8}$/.test(day)) throw new Error("The day is written as 20270110");
  const backup = (key: string) => text(`backup:prices-${key}:${day}`);

  const keep = [
    // a second run must not replace the old prices by the new ones; `null` says that there was no such row
    ...KEYS.map(
      (key) =>
        `INSERT OR IGNORE INTO settings (key, value) VALUES (${backup(key)}, coalesce((SELECT value FROM settings WHERE key = ${text(key)}), 'null'));`,
    ),
    `INSERT OR IGNORE INTO settings (key, value) SELECT ${backup(PACKAGES_BACKUP)}, json_group_array(json_object('id', id, 'sort', sort, 'data', data, 'active', active)) FROM packages2;`,
  ];
  const texts = [
    `UPDATE settings SET value = ${text(JSON.stringify(defaults.builder))} WHERE key = 'builder';`,
    `UPDATE settings SET value = json_set(value, '$.active', json('false')) WHERE key = 'flash';`,
    `UPDATE settings SET value = json_set(value, '$.sub', ${json(defaults.hero.sub)}) WHERE key = 'hero';`,
    `UPDATE settings SET value = json_set(value, '$[3]', ${json(defaults.stats[3])}) WHERE key = 'stats' AND json_extract(value, '$[3].n') = '24/7';`,
    `UPDATE settings SET value = json_set(value, '$.text', ${json(defaults.jobs.text)}) WHERE key = 'jobs';`,
    answer(2),
    answer(5),
  ];
  const prices = packages.map(
    (item) =>
      `UPDATE packages2 SET data = json_set(data, '$.price_new', ${item.price_new}, '$.prices', ${json(item.prices)}, '$.price_old', 0) WHERE id = ${text(item.id)};`,
  );
  const back = [
    ...KEYS.flatMap((key) => {
      const kept = (test: string) =>
        `EXISTS (SELECT 1 FROM settings WHERE key = ${backup(key)} AND value ${test} 'null')`;
      return [
        `DELETE FROM settings WHERE key = ${text(key)} AND ${kept("=")};`,
        `UPDATE settings SET value = (SELECT value FROM settings WHERE key = ${backup(key)}) WHERE key = ${text(key)} AND ${kept("<>")};`,
      ];
    }),
    // only the rows that were changed get their old contents again; what the team added since stays
    `UPDATE packages2 SET data = (SELECT json_extract(item.value, '$.data') FROM settings, json_each(settings.value) AS item WHERE settings.key = ${backup(PACKAGES_BACKUP)} AND json_extract(item.value, '$.id') = packages2.id) WHERE id IN (SELECT json_extract(item.value, '$.id') FROM settings, json_each(settings.value) AS item WHERE settings.key = ${backup(PACKAGES_BACKUP)});`,
  ];
  return { apply: `${[...keep, ...texts, ...prices].join("\n")}\n`, rollback: `${back.join("\n")}\n` };
}

if (import.meta.main) {
  const [folder, day = new Date().toISOString().slice(0, 10).replaceAll("-", "")] = process.argv.slice(2);
  if (!folder) throw new Error("bun scripts/price-change.ts <folder> [day]");
  const files = priceChange(day);
  mkdirSync(folder, { recursive: true });
  for (const [name, content] of Object.entries(files)) writeFileSync(`${folder}/${name}.sql`, content);
  console.log(`${folder}/apply.sql and rollback.sql written for ${day}. Nothing was changed.`);
}
