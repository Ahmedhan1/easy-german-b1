import { describe, expect, it } from "vitest";
import { faultsOf, volumeNames } from "../../scripts/plan-principles";

// what was taught comes back, every skill every week, a gentle first week, nothing before its lesson, a mock before the exam
describe("the daily plans follow the principles of docs/content/LEARNING_STRATEGY.md", () => {
  const names = volumeNames();

  it("knows every volume", () => {
    expect(names).toHaveLength(30);
  });

  it.each(names)("%s", (name) => {
    expect(faultsOf(name)).toEqual([]);
  });
});
