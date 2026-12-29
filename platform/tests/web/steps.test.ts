import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { OwnDay, OwnStep } from "../../src/web/frame/day-rules";
import type { DayStore } from "../../src/web/frame/day-store";
import { createSteps } from "../../src/web/frame/steps";

const step = (i: number, more: Partial<OwnStep> = {}) =>
  ({ i, t: `Schritt ${i}`, go: ["gram", "A1", `g${i}`], p: ["A1", "gram", `g${i}`], ok: false, ...more }) as OwnStep;

/** A day whose server answers with `fresh` when it is read again. */
function openSteps(tasks: OwnStep[], more: { isPreview?: boolean; fresh?: OwnStep[] } = {}) {
  let own = { v: "a1-1", n: 3, day: { tasks } } as unknown as OwnDay;
  const day = {
    current: () => own,
    wasRead: () => true,
    isOutdated: () => false,
    load: vi.fn(async () => {
      if (more.fresh) own = { ...own, day: { ...own.day, tasks: more.fresh } };
      return own;
    }),
    sync: vi.fn(async () => undefined),
    tick: vi.fn(async () => undefined),
    open: vi.fn(),
    back: vi.fn(),
  };
  const said = { remind: vi.fn(), sayKept: vi.fn() };
  const steps = createSteps({
    isOn: true,
    isPreview: more.isPreview ?? false,
    day: day as unknown as DayStore,
    progress: { data: {}, flush: vi.fn(async () => undefined) } as never,
    need: () => "questions",
    showWork: () => true,
    ...said,
  });
  return { steps, day, ...said };
}

const quiz = (id: string, score: number, pass: boolean) =>
  window.dispatchEvent(new CustomEvent("dd:quiz", { detail: { lv: "A1", k: "gram", id, score, pass } }));

describe("the steps of the day", () => {
  beforeEach(() => {
    vi.stubGlobal("window", new EventTarget());
  });
  afterEach(() => vi.unstubAllGlobals());

  it("goes on to the next open step once an exercise is passed", async () => {
    const tasks = [step(0), step(1)];
    const { steps, day } = openSteps(tasks);
    quiz("g0", 0.9, true);
    const { step: here } = steps.at({ v: "gram", lv: "A1", id: "g0" });
    expect(here?.ok).toBe(true);
    await steps.next(tasks[0] as OwnStep);
    expect(day.open).toHaveBeenCalledWith(tasks[1]);
    expect(day.load).not.toHaveBeenCalled();
  });

  it("keeps the student at an exercise that is not passed and says what is missing", async () => {
    const tasks = [step(0), step(1)];
    const { steps, day, remind } = openSteps(tasks);
    quiz("g0", 0.4, false);
    expect(steps.scoreOf(tasks[0] as OwnStep)).toBe(0.4);
    await steps.next(tasks[0] as OwnStep);
    expect(remind).toHaveBeenCalledWith("questions");
    expect(day.open).not.toHaveBeenCalled();
    expect(day.tick).not.toHaveBeenCalled();
  });

  it("lets nobody but the team leave an exercise out", async () => {
    const student = openSteps([step(0), step(1)]);
    await student.steps.next(student.day.current().day.tasks[0] as OwnStep, true);
    expect(student.day.tick).not.toHaveBeenCalled();
    expect(student.remind).toHaveBeenCalled();
    const team = openSteps([step(0), step(1)], { isPreview: true });
    await team.steps.next(team.day.current().day.tasks[0] as OwnStep, true);
    expect(team.day.tick).toHaveBeenCalledWith(0, true);
    expect(team.day.open).toHaveBeenCalledWith(expect.objectContaining({ i: 1 }));
  });

  it("leaves a step open, says so and comes back to it after the others", () => {
    const tasks = [step(0), step(1)];
    const { steps, day, sayKept } = openSteps(tasks);
    steps.leaveOpen(tasks[0] as OwnStep);
    expect(day.open).toHaveBeenLastCalledWith(tasks[1]);
    expect(sayKept).toHaveBeenCalledOnce();
    steps.leaveOpen(tasks[1] as OwnStep);
    expect(day.open).toHaveBeenLastCalledWith(tasks[0]);
  });

  it("returns to the day after the last step and beside the steps of the day", async () => {
    const tasks = [step(0, { ok: true }), step(1, { ok: true }), step(2, { o: 1 } as Partial<OwnStep>)];
    const { steps, day } = openSteps(tasks);
    await steps.next(tasks[1] as OwnStep);
    expect(day.back).toHaveBeenCalledOnce();
    expect(steps.nextStep({ k: "gram", lv: "A1", id: "g1" } as never)?.label).toBe("last");
    expect(steps.nextStep({ k: "gram", lv: "A1", id: "g2" } as never)?.label).toBe("day");
    expect(steps.nextStep({ k: "gram", lv: "A1", id: "other" } as never)?.label).toBe("day");
  });

  it("counts practice without questions by its own event", () => {
    const { steps } = openSteps([step(0, { go: ["dict", "A1", "d1"], p: ["A1", "dict", "d1"] })]);
    window.dispatchEvent(new CustomEvent("dd:done", { detail: { k: "dict", id: "d1" } }));
    expect(steps.at({ v: "dict", lv: "A1", id: "d1" }).step?.ok).toBe(true);
  });
});
