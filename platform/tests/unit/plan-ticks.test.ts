import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { hashOf, randomNumbers } from "../../src/shared/random";
import type { PlanDay, PlanVolume } from "../../src/web/features/plan/volume";
import { type CourseMarks, planTicks, type ServerDay, stepName, stepsOf } from "../../src/web/frame/plan-rules";
import type { Progress } from "../../src/web/frame/progress-data";
import { oldLines } from "./old-app";

interface OldRules {
  key: (volume: string, day: PlanDay, step: number) => string;
  hand: (volume: string, day: PlanDay, step: number) => boolean;
  tickOf: (volume: string, day: PlanDay, step: number) => boolean;
  dayDone: (volume: string, day: PlanDay) => boolean;
  posOf: (volume: string, plan: PlanVolume) => number;
}
const oldRules = new Function(
  ...["P", "known", "soft", "SV"],
  `const st = () => P.plan || {}; ${oldLines("daily.js", "const did = (t)", "const first = ()")}
   return { key, hand, tickOf, dayDone, posOf };`,
) as (progress: Progress, known: object, soft: object, server: ServerDay | null) => OldRules;

const volumeOf = (name: string): PlanVolume =>
  JSON.parse(readFileSync(new URL(`../../../10_platform/public/learn/daily/${name}.en.json`, import.meta.url), "utf8"));

describe("the ticks of the daily plan", () => {
  it.each(["a1-60-8", "b1-90-12", "career", "kids", "kids-pro", "club-a2", "exam-b1"])(
    "are those of the old app: %s",
    (name) => {
      const volume = volumeOf(name);
      const roll = randomNumbers(hashOf(name));
      for (let round = 0; round < 12; round++) {
        const progress: Progress = { plan: {} };
        const plan = progress.plan as Record<string, number>;
        const marks: CourseMarks = { passed: new Map(), extra: new Set() };
        const reached = roll() * volume.d.length;
        for (const day of volume.d) {
          const likely = day.n < reached ? 0.95 : 0.03;
          if (roll() < likely / 8) plan[`${name}/${day.n}`] = roll() < 0.7 ? 1 : 0;
          for (const [index, { p }] of stepsOf(day).entries()) {
            if (roll() < likely) plan[stepName(name, day, index)] = roll() < 0.9 ? 1 : 0;
            if (roll() < 0.02) plan[`${name}/${day.n}_${index}`] = 1;
            if (!p) continue;
            if (roll() < 0.5) marks.passed.set(p.join("/"), roll() < likely);
            if (roll() < 0.1) marks.extra.add(p.join("/"));
            if (roll() < likely) progress[p[1] as "read"] = { ...progress[p[1] as "read"], [p[2]]: 1 };
          }
        }
        const at = volume.d[Math.floor(reached)] as PlanDay;
        const server: ServerDay | null =
          round % 3 === 0
            ? {
                v: round % 2 ? name : "another",
                n: at.n,
                pos: at.n,
                map: volume.d.map(() => (roll() < 0.5 ? { d: 1 } : {})),
                day: { tasks: at.tasks.map(() => ({ ok: roll() < 0.5, auto: roll() < 0.3, man: roll() < 0.5 })) },
              }
            : null;
        const soft = Object.fromEntries([...marks.extra].map((lesson) => [lesson, 1]));
        const old = oldRules(progress, Object.fromEntries(marks.passed), soft, server);
        const ticks = planTicks(name, volume, progress, marks, server);
        expect(ticks.position()).toBe(old.posOf(name, volume));
        for (const day of volume.d) {
          expect(ticks.isFinished(day)).toBe(old.dayDone(name, day));
          for (const index of day.tasks.keys()) {
            expect(stepName(name, day, index)).toBe(old.key(name, day, index));
            expect(ticks.byHand(day, index)).toBe(old.hand(name, day, index));
            expect(ticks.isTicked(day, index)).toBe(old.tickOf(name, day, index));
          }
        }
      }
    },
  );
});
