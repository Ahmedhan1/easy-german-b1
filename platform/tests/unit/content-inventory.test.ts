import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FOLDER, inventory, summary } from "../../scripts/content-inventory";

const kept = JSON.parse(readFileSync(join(FOLDER, "inventory.json"), "utf8")) as {
  summary: ReturnType<typeof summary>;
  areas: ReturnType<typeof inventory>;
};

describe("the list of the teaching content", () => {
  const now = inventory();

  it("names every entry whose text changed since it was read", () => {
    const changed = Object.entries(now).flatMap(([area, items]) => {
      const before = kept.areas[area] ?? {};
      return [...new Set([...Object.keys(items), ...Object.keys(before)])]
        .filter((id) => items[id]?.mark !== before[id]?.mark)
        .map((id) => `${area}: ${id}`);
    });
    // read these entries again, then run `bun run content:inventory`
    expect(changed).toEqual([]);
  });

  it("adds up", () => {
    expect(kept.summary).toEqual(summary(now));
    expect(Object.keys(now["interactive books"] ?? {})).toHaveLength(497);
  });
});
