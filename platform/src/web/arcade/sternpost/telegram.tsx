import { useState } from "react";
import { useTexts } from "../../lib/language";
import { DECODED_POINTS, messageOf, scramble, type Trip } from "./route";
import { useMeaning } from "./sternpost";
import { STAR_TEXTS } from "./texts";

/** The last delivery: one message of this flight is put together again from its words. */
export function Telegram({
  trip,
  onHome,
  onWrong,
  onDone,
}: {
  trip: Trip;
  onHome: () => void;
  onWrong: () => void;
  onDone: (bonus: number) => void;
}) {
  const texts = useTexts(STAR_TEXTS);
  const meaning = useMeaning();
  const [message] = useState(() => messageOf(trip.ids[Math.floor(trip.random() * trip.ids.length)] ?? 0));
  const [{ words, order }] = useState(() => scramble(message.line, trip.random));
  const [chosen, setChosen] = useState<number[]>([]);
  const [isHelped, setIsHelped] = useState(false);
  const [isWrong, setIsWrong] = useState(false);
  const rest = order.filter((word) => !chosen.includes(word));
  function choose(next: number[]) {
    setChosen(next);
    setIsWrong(false);
  }
  function check() {
    // the same word can stand there twice: words are compared, not their places
    if (chosen.every((word, i) => words[word] === words[i])) return onDone(isHelped ? 0 : DECODED_POINTS);
    onWrong();
    setChosen([]);
    setIsHelped(true);
    setIsWrong(true);
  }
  return (
    <>
      <div className="hud">
        <button type="button" data-act="home" onClick={onHome}>
          ‹ {texts.map}
        </button>
        <b>✦ {texts.decode}</b>
        <strong>+{isHelped ? 0 : DECODED_POINTS}</strong>
      </div>
      <section className="panel decoder">
        <h1>{texts.rebuild}</h1>
        <p>{meaning(message)}</p>
        <div className="slots" dir="ltr" lang="de">
          {words.map((_, i) => (
            <span key={i}>{words[chosen[i] ?? -1] ?? "…"}</span>
          ))}
        </div>
        <div className="tiles" dir="ltr" lang="de">
          {rest.map((word) => (
            <button
              key={word}
              type="button"
              className="gold"
              data-act={`word${word}`}
              onClick={() => choose([...chosen, word])}
            >
              {words[word]}
            </button>
          ))}
        </div>
        <p>{isWrong && texts.otherOrder}</p>
        {isHelped ? (
          <p lang="de" dir="ltr">
            {message.line}
          </p>
        ) : (
          <button type="button" data-act="show" onClick={() => setIsHelped(true)}>
            {texts.reveal}
          </button>
        )}
        {chosen.length > 0 && (
          <button type="button" data-act="undo" onClick={() => choose(chosen.slice(0, -1))}>
            {texts.undo}
          </button>
        )}
        {rest.length === 0 && (
          <button type="button" className="gold" data-act="check" onClick={check}>
            {texts.send}
          </button>
        )}
        <button type="button" data-act="finish" onClick={() => onDone(0)}>
          {texts.skip}
        </button>
      </section>
    </>
  );
}
