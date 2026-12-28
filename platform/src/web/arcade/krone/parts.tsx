import { createContext, type ReactNode, use } from "react";
import { useTexts } from "../../lib/language";
import type { Kingdom } from "./kingdom";
import { KRONE_TEXTS } from "./texts";

export const useKroneTexts = () => useTexts(KRONE_TEXTS);

const KingdomContext = createContext<Kingdom | null>(null);
export const KingdomProvider = KingdomContext;
/** The running game. The page is drawn again whenever the game says that something changed. */
export function useKingdom(): Kingdom {
  const kingdom = use(KingdomContext);
  if (!kingdom) throw new Error("useKingdom needs a KingdomProvider");
  return kingdom;
}

interface DoProps {
  /** The name by which the suites find the button. */
  name: string;
  isGold?: boolean;
  disabled?: boolean;
  look?: string;
  onClick: () => void;
  children: ReactNode;
}
export const Do = ({ name, isGold = false, look = "", ...button }: DoProps) => (
  <button type="button" data-do={name} className={isGold ? "gold" : look} {...button} />
);
export function BackToPlay({ isGold }: { isGold?: boolean }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  return (
    <Do name="back" isGold={isGold} onClick={() => kingdom.play()}>
      {isGold ? texts.back : texts.toTheWorld}
    </Do>
  );
}
/** One of four pictures that are in one file, two by two. */
export const quarterOf = (index: number) => ({
  backgroundPosition: `${(index % 2) * 100}% ${index > 1 ? 100 : 0}%`,
});
export const DragonFace = ({ dragon }: { dragon: number }) => <i className="wyrm" style={quarterOf(dragon)} />;
export const Hear = ({ recording, speak }: { recording: number; speak: (recording: number) => void }) => (
  <Do name={`say${recording}`} onClick={() => speak(recording)}>
    ▷ Deutsch
  </Do>
);
export const German = ({ children }: { children: ReactNode }) => (
  <h2 dir="ltr" lang="de">
    {children}
  </h2>
);
