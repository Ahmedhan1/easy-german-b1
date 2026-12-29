import { readFileSync } from "node:fs";

/** The lines of a file of the old student app from the one that starts with `from` up to the one that starts with `to`. */
export function oldLines(file: string, from: string, to: string): string {
  const lines = readFileSync(new URL(`../../../10_platform/public/app/${file}`, import.meta.url), "utf8").split("\n");
  const start = lines.findIndex((line) => line.trimStart().startsWith(from));
  const end = lines.findIndex((line, index) => index >= start && line.trimStart().startsWith(to));
  if (start < 0 || end < 0) throw new Error(`Not found in ${file}: ${from} … ${to}`);
  return lines.slice(start, end).join("\n");
}
