import { describe, expect, it } from "vitest";
import { type Article, articleFor, byTopic, meaningOf } from "../../src/web/features/daily-reading/articles";

const article = (id: number, lv: string, k?: string): Article => ({
  id,
  lv,
  title: `Text ${id}`,
  st: "new",
  ...(k && { k }),
});

describe("the list of the daily reading", () => {
  const { topics, single } = byTopic([
    article(1, "A2", "pfand"),
    article(2, "B1", "pfand"),
    article(3, "A1"),
    article(4, "C1", "bahn"),
  ]);

  it("keeps the levels of one topic together and other articles single, in the order of the server", () => {
    expect(topics.map(({ key, articles }) => [key, Object.keys(articles)])).toEqual([
      ["pfand", ["A2", "B1"]],
      ["bahn", ["C1"]],
    ]);
    expect(single.map(({ id }) => id)).toEqual([3]);
  });

  it("opens the chosen level, or the lowest one the topic has", () => {
    const [pfand] = topics;
    if (!pfand) throw new Error("no topic");
    expect(articleFor(pfand, "B1")?.id).toBe(2);
    expect(articleFor(pfand, "C1")?.id).toBe(1);
  });

  it("shows a meaning in the other language rather than none", () => {
    expect(meaningOf({ l: "Pfand", en: "deposit" }, "ar")).toBe("deposit");
    expect(meaningOf({ l: "Pfand", ar: "تأمين", en: "deposit" }, "de")).toBe("deposit");
    expect(meaningOf({ l: "Pfand" }, "en")).toBe("");
  });
});
