import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/button";
import { inputClass } from "../../components/field";
import { useTexts } from "../../lib/language";
import type { CoursePackage } from "../../lib/site-config";
import { readText } from "../../lib/storage";
import { findableLevels, MODES, type Mode, matchingPackages } from "./packages";
import { PACKAGE_TEXTS } from "./texts-packages";

interface PackageFinderProps {
  offers: CoursePackage[];
  /** How many fit; undefined while nothing is being looked for. */
  count: number | undefined;
  onFind: (found: { level: string; offers: CoursePackage[] } | null) => void;
}

/** Finds a package by level and way of studying. */
export function PackageFinder({ offers, count, onFind }: PackageFinderProps) {
  const { finder: texts } = useTexts(PACKAGE_TEXTS);
  const levels = findableLevels(offers);
  const [level, setLevel] = useState(() => {
    const tested = readText(() => localStorage, "dd_level");
    return tested && levels.includes(tested) ? tested : (levels[0] ?? "");
  });
  const [mode, setMode] = useState<Mode>("alone");
  if (!levels.length) return null;
  const find = (nextLevel: string, nextMode: Mode) => {
    setLevel(nextLevel);
    setMode(nextMode);
    onFind({ level: nextLevel, offers: matchingPackages(offers, nextLevel, nextMode) });
  };
  const label = "grid gap-1.5 text-[14.5px] font-semibold";
  return (
    <div id="choosePlan" className="mx-auto mb-4 max-w-[760px]">
      <details className="rounded-[14px] border border-line bg-white px-[18px] py-1">
        <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold">
          <SlidersHorizontal aria-hidden className="size-[22px]" /> {texts.title}
        </summary>
        <form
          className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] items-end gap-3 pt-3 pb-1.5"
          onSubmit={(event) => {
            event.preventDefault();
            find(level, mode);
          }}
        >
          <label className={label}>
            {texts.level}
            <select
              id="goalLevel"
              value={level}
              onChange={(event) => find(event.target.value, mode)}
              className={inputClass}
            >
              {levels.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            {texts.mode}
            <select
              id="goalMode"
              value={mode}
              onChange={(event) => find(level, event.target.value as Mode)}
              className={inputClass}
            >
              {MODES.map((option, index) => (
                <option key={option} value={option}>
                  {texts.modes[index]}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit" variant="gold">
            {texts.show}
          </Button>
          <Button variant="soft" onClick={() => onFind(null)}>
            {texts.all}
          </Button>
        </form>
      </details>
      <p role="status" id="goalStatus" className="text-center not-empty:mt-2">
        {count === 0 && texts.none}
        {!!count && `${level} · ${count} ${texts.found}`}
      </p>
    </div>
  );
}
