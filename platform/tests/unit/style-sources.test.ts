import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { expect, it } from "vitest";

const WEB = join(import.meta.dirname, "../../src/web");

const fileOf = (path: string) =>
  ["", ".ts", ".tsx", "/index.ts", "/index.tsx"]
    .map((end) => path + end)
    .find((file) => existsSync(file) && statSync(file).isFile());

/** Every file a page loads, now or later. */
function filesFrom(start: string): Set<string> {
  const files = new Set<string>();
  const open = [start];
  for (let file = open.pop(); file; file = open.pop()) {
    if (files.has(file) || !/\.tsx?$/.test(file)) continue;
    files.add(file);
    for (const [, name = ""] of readFileSync(file, "utf8").matchAll(/(?:from|import)\s*\(?\s*["'](\.[^"']+)["']/g)) {
      const next = fileOf(resolve(dirname(file), name));
      if (next) open.push(next);
    }
  }
  return files;
}

/** Tailwind writes only the classes of the files it is told to read: a forgotten folder is a page without its look. */
it.each([
  ["styles.css", "main.tsx"],
  ["app/app.css", "app/main.tsx"],
  ["admin/admin.css", "admin/main.tsx"],
])("%s reads every component its pages load", (sheet, page) => {
  const folder = dirname(join(WEB, sheet));
  const sources = [...readFileSync(join(WEB, sheet), "utf8").matchAll(/@source "([^"]+)"/g)].map(([, path = ""]) =>
    resolve(folder, path),
  );
  const forgotten = [...filesFrom(join(WEB, page))]
    .filter((file) => file.startsWith(WEB) && file.endsWith(".tsx"))
    .filter((file) => !sources.some((source) => file === source || file.startsWith(`${source}/`)))
    .filter((file) => /className=/.test(readFileSync(file, "utf8")))
    .map((file) => relative(WEB, file));
  expect(forgotten).toEqual([]);
});

/**
 * `max-[900px]` of Tailwind means narrower than 900 pixels. The rules of the old site, and the sheets that are still shared,
 * mean 900 and narrower: a window of exactly that width would get half of each. So it is written `max-[901px]`.
 */
it("ends its rules for narrow windows at the same pixel as the old site", () => {
  const files = globSync("**/*.{ts,tsx,css}", { cwd: WEB });
  const found = files.flatMap((file) =>
    [...readFileSync(join(WEB, file), "utf8").matchAll(/max-\[(\d+)px\]/g)]
      .filter(([, width]) => Number(width) % 10 === 0)
      .map(([rule]) => `${file}: ${rule}`),
  );
  expect(files.length).toBeGreaterThan(100);
  expect(found).toEqual([]);
});
