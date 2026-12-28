import { useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import { playSound, speakWord } from "./kurier-sounds";
import { progress, REPAIRS, repaired, wordsToRepair } from "./progress";
import { KURIER_TEXTS } from "./texts";
import { ARTICLES, type Article, DARK_COLOURS, keyOf, meaningOf } from "./words";

export const REPAIR_TEXTS = {
  ar: {
    title: "ورشة التصليح",
    text: "اختر أداة التعريف. تخرج الكلمة من المراجعة بعد إجابتين صحيحتين.",
    done: "أحسنت! انتهت المراجعة.",
    next: "التالي",
    open: "راجع الكلمات",
  },
  de: {
    title: "Werkstatt",
    text: "Wähle den Artikel. Zwei richtige Antworten pro Wort schließen die Wiederholung ab.",
    done: "Alle Wörter geschafft!",
    next: "Weiter",
    open: "Wörter üben",
  },
  en: {
    title: "Repair shop",
    text: "Pick the article. Get a word right twice to remove it from review.",
    done: "All words repaired!",
    next: "Next",
    open: "Review words",
  },
};

/** The words of damaged parcels, until each was right twice. It opens no district and changes no result. */
export function RepairShop({ onLeave }: { onLeave: () => void }) {
  const { language } = useLanguage();
  const texts = useTexts(REPAIR_TEXTS);
  const { back } = useTexts(KURIER_TEXTS);
  const [queue, setQueue] = useState(() => wordsToRepair(progress.value));
  const [left, setLeft] = useState(() => progress.value.repair);
  const [given, setGiven] = useState<Article>();
  const [word] = queue;
  if (!word)
    return (
      <section className="kcard">
        <h1>{texts.done}</h1>
        <button type="button" className="kbtn" id="leaveShop" onClick={onLeave}>
          {back}
        </button>
      </section>
    );
  function choose(article: Article) {
    if (!word) return;
    const isRight = article === word.article;
    setGiven(article);
    progress.set({ repair: repaired(progress.value.repair, word, isRight) });
    playSound(isRight ? "ok" : "bad");
    speakWord(word);
  }
  function goOn() {
    if (!word) return;
    const { repair } = progress.value;
    setLeft(repair);
    setQueue(repair[keyOf(word)] ? [...queue.slice(1), word] : queue.slice(1));
    setGiven(undefined);
  }
  return (
    <section className="kcard workshop">
      <h1>{texts.title}</h1>
      <p>{texts.text}</p>
      <p className="kmut" dir="ltr">
        {`${REPAIRS - (left[keyOf(word)] ?? REPAIRS)} / ${REPAIRS}`}
      </p>
      <h2 lang="de" dir="ltr">
        ___ {word.noun}
      </h2>
      <p>{meaningOf(word, language)}</p>
      <div className="kact" dir="ltr">
        {ARTICLES.map((article) => (
          <button
            key={article}
            type="button"
            className="kbtn"
            data-article={article}
            style={{ background: DARK_COLOURS[article], color: "white" }}
            disabled={given !== undefined}
            onClick={() => choose(article)}
          >
            {article}
          </button>
        ))}
      </div>
      <p id="repairHint" role="status">
        {given && `${given === word.article ? "✓" : "✗"} ${keyOf(word)}`}
      </p>
      <div className="kact">
        <button type="button" className="kbtn ghost" id="leaveShop" onClick={onLeave}>
          {back}
        </button>
        {given && (
          // biome-ignore lint/a11y/noAutofocus: the buttons that were pressed are off now, this one goes on
          <button type="button" className="kbtn" id="repairNext" autoFocus onClick={goOn}>
            {texts.next} →
          </button>
        )}
      </div>
    </section>
  );
}
