import { useMemo, useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import { choicesFor, type KidsWord, meaningOf, mixedWords, wordsForMemory } from "./kids";
import {
  Bar,
  type CardState,
  cardLook,
  EarButton,
  FOCUS,
  German,
  KidButton,
  PictureChoice,
  Right,
  type StepProps,
  useLater,
  WordPicture,
} from "./parts";
import { KIDS_TEXTS } from "./texts";

/** Tap a picture and hear its word; done when every word was heard. */
export function WordsStep({ unit, keeper, onScore }: StepProps) {
  const { language } = useLanguage();
  const [heard, setHeard] = useState<ReadonlySet<number>>(new Set());
  function hear(number: number, word: KidsWord) {
    keeper.sayParts([["G", word[0]]], 0.85);
    const now = new Set(heard).add(number);
    setHeard(now);
    if (now.size === unit.w.length) onScore(100);
  }
  return (
    <div className="grid grid-cols-5 gap-3.5 max-[761px]:grid-cols-2">
      {unit.w.map((word, number) => (
        <button
          key={word[0]}
          type="button"
          data-i={number}
          onClick={() => hear(number, word)}
          className={`pb-2.5! ${cardLook(heard.has(number) ? "right" : undefined)}`}
        >
          <WordPicture word={word} />
          <German className="mt-2 max-w-full px-1.5 text-[19px] leading-[1.2] font-extrabold hyphens-auto wrap-anywhere">
            {word[0]}
          </German>
          <span className="px-1.5 text-[16px] leading-[1.25] text-kid-slate">{meaningOf(word, language)}</span>
        </button>
      ))}
    </div>
  );
}

const ROUNDS = 8;

/** Hear a word, or a riddle about it, and tap its picture. */
export function ListenStep({ unit, keeper, onScore, onMessage, riddles }: StepProps & { riddles?: string[] }) {
  const texts = useTexts(KIDS_TEXTS);
  const later = useLater();
  const [game, setGame] = useState(() => ({ at: 0, right: 0, name: `${unit.id}${Date.now()}` }));
  const [missed, setMissed] = useState(false);
  const [tapped, setTapped] = useState<{ word: KidsWord; state: CardState }>();
  const asked = useMemo(() => mixedWords(keeper, unit.w, game.name).slice(0, ROUNDS), [keeper, unit, game.name]);
  const word = asked[game.at];
  const choices = useMemo(
    () => (word ? choicesFor(keeper, unit.w, word, 4, `${word[0]}${game.at}`) : []),
    [keeper, unit, word, game.at],
  );

  const question = (asked: KidsWord) => riddles?.[unit.w.indexOf(asked)] ?? asked[0];
  // the riddles are recorded with the voice of a woman
  const ask = (asked: KidsWord, rate = 0.8) => keeper.sayParts([[riddles ? "W" : "G", question(asked)]], rate);

  if (!word) {
    const again = () => {
      setGame({ at: 0, right: 0, name: `${unit.id}${Date.now()}` });
      onMessage("");
    };
    return (
      <div className="p-3.5 text-center">
        <strong className="mb-2 block text-[44px] leading-[1.2]">
          <bdi dir="ltr">
            {game.right} / {asked.length}
          </bdi>{" "}
          ⭐
        </strong>
        <KidButton look="light" size="small" data-redo="" onClick={again}>
          {texts.redo}
        </KidButton>
      </div>
    );
  }

  function choose(chosen: KidsWord) {
    if (!word || tapped?.state === "right") return;
    if (chosen !== word) {
      setMissed(true);
      setTapped({ word: chosen, state: "wrong" });
      later(450, () => setTapped((now) => (now?.state === "wrong" ? undefined : now)));
      onMessage(texts.again);
      return ask(word);
    }
    setTapped({ word, state: "right" });
    if (riddles) keeper.sayParts([["G", word[0]]], 0.9);
    onMessage(
      <Right>
        {texts.good} <German>{word[0]}</German>
      </Right>,
    );
    const right = game.right + (missed ? 0 : 1);
    later(750, () => {
      const next = asked[game.at + 1];
      setTapped(undefined);
      setMissed(false);
      setGame({ ...game, at: game.at + 1, right });
      if (next) ask(next, 0.85);
      else onScore((right / asked.length) * 100);
    });
  }

  return (
    <>
      <Bar done={game.at} all={asked.length} />
      <div className="mb-4.5 text-center">
        <EarButton calls onClick={() => ask(word)} />
        {riddles && (
          <p lang="de" dir="ltr" className="mt-3.5 mb-0 font-kid text-[22px] font-bold">
            {question(word)}
          </p>
        )}
      </div>
      <div className="grid grid-cols-4 gap-3.5 max-[761px]:grid-cols-2">
        <PictureChoice
          choices={choices}
          right={word}
          mark="data-k"
          stateOf={(choice) => (choice === tapped?.word ? tapped.state : undefined)}
          onChoose={choose}
        />
      </div>
    </>
  );
}

/** Find each picture and its word. */
export function MemoryStep({ unit, keeper, onScore }: StepProps) {
  const later = useLater();
  const [cards] = useState(() => {
    const name = `${unit.id}${Date.now()}`;
    const words = wordsForMemory(keeper, unit.w, name);
    const pairs = words.flatMap((word) => [
      { word, written: false },
      { word, written: true },
    ]);
    const order = keeper.shuffled(
      pairs.map(({ word }) => word[0]),
      `${name}m`,
    );
    return order.flatMap(([, number]) => pairs[number] ?? []);
  });
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<ReadonlySet<KidsWord>>(new Set());
  const [tries, setTries] = useState(0);

  function turn(number: number) {
    const card = cards[number];
    if (!card || open.length === 2 || open.includes(number) || found.has(card.word)) return;
    const say = () => keeper.sayParts([["G", card.word[0]]], 0.9);
    if (card.written) say();
    const [first] = open;
    if (first === undefined) return setOpen([number]);
    setTries(tries + 1);
    if (cards[first]?.word !== card.word) {
      setOpen([first, number]);
      return later(1000, () => setOpen([]));
    }
    if (!card.written) say();
    const now = new Set(found).add(card.word);
    setOpen([]);
    setFound(now);
    if (now.size * 2 === cards.length) onScore(Math.max(60, 100 - Math.max(0, tries + 1 - 10) * 5));
  }

  return (
    <div className="mx-auto grid max-w-[680px] grid-cols-4 gap-3 max-[761px]:grid-cols-3 max-[761px]:gap-[9px]">
      {cards.map(({ word, written }, number) => {
        const isFound = found.has(word);
        const isShown = isFound || open.includes(number);
        const closed =
          "dn border-kid-blue bg-linear-135 from-[#2b8fe0] to-kid-blue text-[34px] font-extrabold text-white shadow-[0_5px_0_var(--color-kid-navy)]";
        return (
          <button
            key={number}
            type="button"
            data-k={number}
            aria-label={isShown ? word[0] : "?"}
            onClick={() => turn(number)}
            className={`aspect-square justify-center ${isShown ? cardLook(isFound ? "right" : undefined) : `flex min-w-0 cursor-pointer items-center rounded-[22px] border-3 border-solid p-0 font-kid ${FOCUS} ${closed}`}`}
          >
            {!isShown && "?"}
            {isShown &&
              (written ? (
                <German className="max-w-full px-1.5 text-[clamp(14px,3.6vw,20px)] leading-[1.2] font-extrabold hyphens-auto wrap-anywhere">
                  {word[0]}
                </German>
              ) : (
                <WordPicture word={word} />
              ))}
          </button>
        );
      })}
    </div>
  );
}
