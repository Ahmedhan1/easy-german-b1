import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { type Placement, placementTable, reviewOf, startPoints } from "../../src/web/features/admin/placement";
import { columnName, xlsx } from "../../src/web/features/admin/xlsx";

const placement: Placement = {
  id: 1,
  created: "2026-12-28T10:00:00.000Z",
  name: "Mona",
  phone: "0501234567",
  level: "A2",
  status: "won",
  user_id: 7,
  scores: { Hören: 80, Lesen: 67, Schreiben: 40 },
  ai: { writing: { score: 63 }, speaking: { fluency: 60, grammar: 50, vocabulary: 70, task: 81 } },
};

describe("the points a trainer starts with", () => {
  it("are the automatic ones, in quarters of a hundred", () =>
    expect(startPoints(placement)).toEqual({ Hören: 20, Lesen: 16.75, Schreiben: 15.75, Sprechen: 16.31 }));
  it("are the ones given before", () =>
    expect(startPoints({ ...placement, final: { points: { Hören: 21.5 } } })).toEqual({
      ...{ Hören: 21.5, Lesen: 0, Schreiben: 0, Sprechen: 0 },
    }));
});

it("sorts results into released, waiting and without an account", () => {
  expect(reviewOf(placement)).toBe("pending");
  expect(reviewOf({ ...placement, review: "released" })).toBe("released");
  expect(reviewOf({ ...placement, user_id: null })).toBe("anon");
});

describe("the Excel file", () => {
  it("has a column for each heading, and the number as WhatsApp wants it", () => {
    const [head = [], row = []] = placementTable([placement]);
    expect(row).toHaveLength(head.length);
    expect(row[head.indexOf("لينك واتساب")]).toBe("https://wa.me/966501234567");
    expect(row[head.indexOf("Sprechen (AI)")]).toBe(65);
    expect(row[head.indexOf("المتابعة")]).toBe("اشترك");
  });
  it("names the columns after Z", () =>
    expect([0, 25, 26, 27, 701, 702].map(columnName)).toEqual(["A", "Z", "AA", "AB", "ZZ", "AAA"]));
  it("is an archive that other programs open", () => {
    const folder = mkdtempSync(join(tmpdir(), "xlsx-"));
    try {
      const file = join(folder, "table.xlsx");
      writeFileSync(
        file,
        xlsx(
          [
            ["Name", "Punkte"],
            ["Größe <b> & \u0001", 16.75],
          ],
          "Test",
        ),
      );
      const read = `import sys, zipfile, xml.dom.minidom as x
z = zipfile.ZipFile(sys.argv[1]); assert z.testzip() is None
[x.parseString(z.read(n)) for n in z.namelist()]
print(len(z.namelist()), z.read("xl/worksheets/sheet1.xml").decode())`;
      const text = execFileSync("python3", ["-I", "-c", read, file], { encoding: "utf8" });
      expect(text).toMatch(/^6 /);
      expect(text).toContain("Größe &lt;b&gt; &amp; </t>");
      expect(text).toContain('<c r="B2"><v>16.75</v></c>');
    } finally {
      rmSync(folder, { recursive: true });
    }
  });
});
