import { useTexts } from "../../lib/language";
import { PLAN_TEXTS } from "./texts";
import { isKidsVolume, volumeLevel } from "./volume";

export function useVolumeName() {
  const texts = useTexts(PLAN_TEXTS);
  return (volume: string): string => {
    if (volume === "career") return texts.lastMonth;
    return isKidsVolume(volume) ? texts.kids : (volumeLevel(volume) ?? "");
  };
}
