import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../lib/language";
import { shuffled, type Translated } from "./story";

const TEXTS = {
  ar: { title: "تحدّي الذاكرة", next: "التالي", again: "حاول مرة أخرى", result: "صحيح من أول مرة" },
  en: { title: "Recall challenge", next: "Next", again: "Play again", result: "right on the first try" },
  de: { title: "Wortschatzrunde", next: "Weiter", again: "Noch einmal", result: "direkt richtig" },
};
const WORDS_PER_ROUND = 6;

interface Card {
  word: string;
  meaning: string;
  options: string[];
}

/** An optional round with the words of a story that was just played; a wrong word comes again. Nothing is stored. */
export function Recall({ words }: { words: readonly Partial<Translated>[] }) {
  const { language } = useLanguage();
  const texts = TEXTS[language];
  const pairs = new Map<string, string>();
  for (const word of words) {
    const meaning = (language === "ar" && word.ar) || word.en;
    if (word.de && meaning && !pairs.has(word.de) && ![...pairs.values()].includes(meaning))
      pairs.set(word.de, meaning);
  }
  const newRound = () => shuffled([...pairs.keys()]).slice(0, WORDS_PER_ROUND);
  const drawCard = (word: string | undefined): Card | undefined => {
    const meaning = word && pairs.get(word);
    if (!meaning) return undefined;
    const others = shuffled([...pairs.values()].filter((other) => other !== meaning)).slice(0, 2);
    return { word, meaning, options: shuffled([meaning, ...others]) };
  };

  const [queue, setQueue] = useState(newRound);
  const [total, setTotal] = useState(queue.length);
  const [card, setCard] = useState(() => drawCard(queue[0]));
  const [given, setGiven] = useState<string>();
  const [missed, setMissed] = useState<ReadonlySet<string>>(new Set());
  const prompt = useRef<HTMLDivElement>(null);
  const isOpen = useRef(false);
  const isRight = given === card?.meaning;

  useEffect(() => {
    if (isOpen.current) prompt.current?.focus();
  }, [card]);
  if (pairs.size < 3) return null;

  const begin = (round: string[]) => {
    setQueue(round);
    setCard(drawCard(round[0]));
    setGiven(undefined);
  };
  const choose = (option: string) => {
    setGiven(option);
    if (card && option !== card.meaning) setMissed(new Set([...missed, card.word]));
  };
  const goOn = () => begin(isRight || !card ? queue.slice(1) : [...queue.slice(1), card.word]);
  const restart = () => {
    const round = newRound();
    setTotal(round.length);
    setMissed(new Set());
    begin(round);
  };
  const button = (text: string, onClick: () => void, isFirst = false) => (
    // biome-ignore lint/a11y/noAutofocus: the button that was pressed is gone, this one goes on
    <button key={text} type="button" className="abtn ghost" dir="auto" autoFocus={isFirst} onClick={onClick}>
      {text}
    </button>
  );
  return (
    <details
      className="recall"
      onToggle={(event) => {
        isOpen.current = event.currentTarget.open;
      }}
    >
      <summary>{texts.title}</summary>
      <div ref={prompt} role="status" tabIndex={-1} dir="auto">
        {!card
          ? `${total - missed.size}/${total} · ${texts.result}`
          : given === undefined
            ? card.word
            : `${isRight ? "✓" : "✗"} ${card.word} · ${card.meaning}`}
      </div>
      <div className="choices">
        {!card
          ? button(texts.again, restart)
          : given === undefined
            ? card.options.map((option) => button(option, () => choose(option)))
            : button(texts.next, goOn, true)}
      </div>
    </details>
  );
}
