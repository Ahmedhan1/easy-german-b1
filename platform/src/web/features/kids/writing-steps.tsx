import { Check } from "lucide-react";
import { type FormEvent, useMemo, useRef, useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import { isRightSentence, isSameWord, meaningOf, mixedWords } from "./kids";
import {
  Bar,
  FOCUS,
  German,
  KidButton,
  ListenButton,
  Right,
  ScenePicture,
  SIDE_BY_SIDE,
  type StepProps,
  TWO,
  useLater,
  WordPicture,
} from "./parts";
import { KIDS_TEXTS } from "./texts";

const PIECE = `kd-w min-h-[50px] cursor-pointer rounded-[16px] border-0 bg-kid-blue px-4.5 py-2 font-kid text-[20px] font-bold text-white shadow-[0_4px_0_var(--color-kid-navy)] ${FOCUS}`;

/** Bring the words of a sentence into their order. */
export function BuildStep({ unit, keeper, onScore, onMessage }: StepProps) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  const later = useLater();
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState(false);
  const [chosen, setChosen] = useState<number[]>([]);
  const [waiting, setWaiting] = useState(false);
  const sentence = unit.s[at];
  const german = sentence?.[0] ?? "";
  const words = useMemo(() => german.split(" "), [german]);
  const mixed = useMemo(() => keeper.shuffled(words, german + at), [keeper, words, german, at]);
  const say = (rate: number) => keeper.sayParts([["G", german]], rate);

  if (!sentence) {
    return (
      <div className={SIDE_BY_SIDE}>
        {unit.s.map(([text, , , picture]) => (
          <div key={text} className="overflow-hidden rounded-[22px] bg-kid-sky pb-2.5">
            <ScenePicture src={picture} />
            <p lang="de" dir="ltr" className="m-0 flex items-center gap-2 px-3.5 py-1.5 font-kid text-[19px] font-bold">
              <Check aria-hidden className="size-5 flex-none" strokeWidth={3} /> {text}
            </p>
          </div>
        ))}
      </div>
    );
  }

  function move(number: number) {
    if (waiting) return;
    const now = chosen.includes(number) ? chosen.filter((other) => other !== number) : [...chosen, number];
    setChosen(now);
    if (now.length < words.length) return;
    setWaiting(true);
    if (!isRightSentence(german, now.map((place) => words[place]).join(" "))) {
      setMissed(true);
      onMessage(texts.again);
      say(0.8);
      return later(900, () => {
        setChosen([]);
        setWaiting(false);
      });
    }
    const score = right + (missed ? 0 : 1);
    say(0.9);
    onMessage(<Right>{texts.good}</Right>);
    later(1300, () => {
      setRight(score);
      setMissed(false);
      setChosen([]);
      setWaiting(false);
      setAt(at + 1);
      if (at + 1 === unit.s.length) onScore((score / unit.s.length) * 100);
    });
  }
  const piece = (number: number) => (
    <button key={number} type="button" lang="de" className={PIECE} onClick={() => move(number)}>
      {words[number]}
    </button>
  );
  return (
    <>
      <Bar done={at} all={unit.s.length} />
      <div className={TWO}>
        <ScenePicture src={sentence[3]} />
        <div>
          <p className="mt-0 mb-3 text-[20px] font-semibold">{meaningOf(sentence, language)}</p>
          <ListenButton onClick={() => say(0.8)} />
        </div>
      </div>
      <div
        id="kdS"
        className="my-3.5 flex min-h-[72px] flex-wrap gap-2.5 rounded-[20px] border-3 border-dashed border-[#a9beda] bg-[#f7fbff] p-2.5 [direction:ltr]"
      >
        {chosen.map(piece)}
      </div>
      <div id="kdQ" className="flex min-h-14 flex-wrap justify-center gap-3 [direction:ltr]">
        {mixed.filter(([, number]) => !chosen.includes(number)).map(([, number]) => piece(number))}
      </div>
    </>
  );
}

const WORDS = 6;

/** Write the word that belongs to a picture; there are two tries. */
export function SpellStep({ unit, keeper, onScore, onMessage }: StepProps) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  const later = useLater();
  const words = useMemo(() => mixedWords(keeper, unit.w, `${unit.id}sp`).slice(0, WORDS), [keeper, unit]);
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [written, setWritten] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const word = words[at];
  if (!word) {
    return (
      <strong className="block p-3.5 text-center text-[44px] leading-[1.2]">
        <bdi dir="ltr">
          {right} / {words.length}
        </bdi>{" "}
        ⭐
      </strong>
    );
  }
  const say = (rate: number) => keeper.sayParts([["G", word[0]]], rate);

  function check(event: FormEvent) {
    event.preventDefault();
    if (waiting || !word) return;
    const same = isSameWord(word[0], written);
    if (!same && !written.trim()) return;
    if (!same && !missed) {
      setMissed(true);
      onMessage(texts.again);
      return say(0.7);
    }
    const score = right + (same && !missed ? 1 : 0);
    setWaiting(true);
    say(0.9);
    onMessage(same ? <Right>{texts.good}</Right> : <German>{word[0]}</German>);
    later(1300, () => {
      setRight(score);
      setMissed(false);
      setWaiting(false);
      setWritten("");
      setAt(at + 1);
      if (at + 1 === words.length) onScore(Math.max(30, (score / words.length) * 100));
      // on a phone the keyboard would cover the next picture
      else if (matchMedia("(hover:hover)").matches) field.current?.focus();
    });
  }
  return (
    <>
      <Bar done={at} all={words.length} />
      <form
        onSubmit={check}
        className="mx-auto my-0 grid max-w-[640px] grid-cols-[minmax(0,220px)_minmax(0,1fr)] items-center gap-[22px] max-[760px]:grid-cols-1 max-[760px]:text-center"
      >
        <div className="w-full overflow-hidden rounded-[22px] border-3 border-solid border-kid-line shadow-[0_5px_0_var(--color-kid-line)] max-[760px]:mx-auto max-[760px]:max-w-[220px]">
          <WordPicture word={word} />
        </div>
        <div>
          <p className="mt-0 mb-2.5 font-bold">{meaningOf(word, language)}</p>
          <ListenButton onClick={() => say(0.8)} />
          <p className="my-3.5">
            <input
              ref={field}
              id="kdI"
              lang="de"
              dir="ltr"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label={texts.steps.spell}
              value={written}
              onChange={({ target }) => setWritten(target.value)}
              className="min-h-[54px] w-full max-w-[340px] rounded-[16px] border border-solid border-[#a9beda] bg-white px-3.5 py-2 text-center font-kid text-[22px] text-kid-ink focus:border-kid-blue focus:shadow-field focus:outline-none"
            />
          </p>
          <KidButton type="submit" look="blue">
            {texts.check}
          </KidButton>
        </div>
      </form>
    </>
  );
}
