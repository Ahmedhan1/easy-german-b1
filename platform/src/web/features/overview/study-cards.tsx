import { Compass, Layers } from "lucide-react";
import { useEffect, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppCard, appButton, CardTitle } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { OVERVIEW_TEXTS } from "./texts";

const inBooks = (to: string) => `/api/me/books?to=${encodeURIComponent(to)}`;

export function GrammarCompass({ level }: { level: string }) {
  const texts = useTexts(OVERVIEW_TEXTS);
  if (!["A1", "A2", "B1", "B2"].includes(level)) return null;
  return (
    <AppCard>
      <CardTitle>
        <Compass aria-hidden className="size-5" /> {texts.compass} {level}
      </CardTitle>
      <p className="mt-0 mb-3 text-muted">{texts.compassText}</p>
      <a className={appButton("navy")} href={inBooks(`/kompass/${level.toLowerCase()}`)}>
        {texts.open}
      </a>
    </AppCard>
  );
}

interface SavedWords {
  total: number;
  due: number;
  learned: number;
  /** The book the words that are due come from. */
  band?: number | null;
}

/** The words the student has saved in the books. */
export function MyWords({ host }: { host: AppHost }) {
  const { words: texts } = useTexts(OVERVIEW_TEXTS);
  const [words, setWords] = useState<SavedWords | null>(null);
  useEffect(() => {
    void host.load<SavedWords | null>("/api/me/words").then(setWords, () => undefined);
  }, [host]);
  if (!words) return null;
  return (
    <AppCard id="wordsC">
      <CardTitle>
        <Layers aria-hidden className="size-5" /> {texts.title}
      </CardTitle>
      <p className="mt-0 mb-3 text-muted">
        {words.total ? (
          <>
            {texts.saved(words.total, words.learned)}
            <b>{words.due}</b> {texts.due}
          </>
        ) : (
          texts.none
        )}
      </p>
      {words.total > 0 && (
        <a className={appButton(words.due ? "gold" : "navy")} href={inBooks(`/band${words.band || 1}/?review=1`)}>
          {texts.review}
          {words.due > 0 && ` (${words.due})`}
        </a>
      )}
    </AppCard>
  );
}
