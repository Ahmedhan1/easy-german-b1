import { useEffect, useRef, useState } from "react";
import { LANGUAGES } from "../../../shared/languages";
import { useLanguage, useTexts } from "../../lib/language";
import { useStore } from "../store";
import { drawBike } from "./drawing";
import { playSound, speakWord, wakeSounds } from "./kurier-sounds";
import {
  afterRide,
  BIKES,
  type Bike,
  isUnlocked,
  progress,
  type RideResult,
  starsFor,
  wordsToRepair,
} from "./progress";
import { REPAIR_TEXTS, RepairShop } from "./repair-shop";
import { RidePage } from "./ride-page";
import { KURIER_TEXTS } from "./texts";
import { ARTICLES, COLOURS, DISTRICTS, type District, keyOf, meaningOf, type Noun } from "./words";

type View =
  | { at: "map" | "repair" }
  | { at: "words" | "ride"; district: number }
  | { at: "result"; district: number; result: RideResult; isBest: boolean };

/** Kiez-Kurier: a cargo bike, six districts, and three doors for der, die and das. */
export function Kurier({ isOpen }: { isOpen: boolean }) {
  const texts = useTexts(KURIER_TEXTS);
  const { language, setLanguage } = useLanguage();
  const [view, setView] = useState<View>({ at: "map" });
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [view]);
  const toMap = () => setView({ at: "map" });
  const index = "district" in view ? view.district : 0;
  const district = DISTRICTS[index];
  function end(result: RideResult) {
    if (!district) return;
    const isBest = result.isWon && result.score > (progress.value.best[district.id] ?? 0);
    progress.set(afterRide(progress.value, district.id, result));
    setView({ at: "result", district: index, result, isBest });
  }
  return (
    <>
      <a className="skip" href="#kmain">
        Skip
      </a>
      <header className="ktop">
        <a className="kback" href="/arcade/" id="kback">
          {language === "ar" ? "→" : "←"} {texts.back}
        </a>
        <b className="brand">
          Kiez-<span>Kurier</span>
        </b>
        <span className="sp" />
        <div className="lsw" id="klsw">
          {LANGUAGES.map((other) => (
            <button
              key={other}
              type="button"
              data-l={other}
              className={other === language ? "on" : ""}
              aria-pressed={other === language}
              onClick={() => setLanguage(other)}
            >
              {other.toUpperCase()}
            </button>
          ))}
        </div>
      </header>
      <main id="kmain" ref={main} tabIndex={-1}>
        {!isOpen ? (
          <section className="kcard">
            <h1>{texts.title}</h1>
            <h2>{texts.forPlans}</h2>
            <p>{texts.forPlansText}</p>
            <a className="kbtn" href="/arcade/">
              ← {texts.back}
            </a>
          </section>
        ) : view.at === "map" ? (
          <CityMap
            onRepair={() => setView({ at: "repair" })}
            onOpen={(open) => {
              wakeSounds();
              setView({ at: "words", district: open });
            }}
          />
        ) : view.at === "repair" ? (
          <RepairShop onLeave={toMap} />
        ) : !district ? null : view.at === "words" ? (
          <DistrictWords
            index={index}
            district={district}
            onStart={() => setView({ at: "ride", district: index })}
            onMap={toMap}
          />
        ) : view.at === "ride" ? (
          <RidePage index={index} district={district} onEnd={end} onQuit={toMap} />
        ) : view.at === "result" ? (
          <Result
            district={district}
            result={view.result}
            isBest={view.isBest}
            onRepair={() => setView({ at: "repair" })}
            onNext={DISTRICTS[index + 1] && (() => setView({ at: "words", district: index + 1 }))}
            onAgain={() => setView({ at: "ride", district: index })}
            onMap={toMap}
          />
        ) : null}
      </main>
    </>
  );
}

const skyStyle = ({ sky: [a, b] }: District) => ({ "--a": a, "--b": b });

function Stars({ count }: { count: number }) {
  const texts = useTexts(KURIER_TEXTS);
  return (
    <span className="kstars" role="img" aria-label={`${count} / 3 ${texts.stars}`}>
      {[1, 2, 3].map((star) => (
        <i key={star} className={star <= count ? "on" : ""}>
          ★
        </i>
      ))}
    </span>
  );
}

function Words({ words }: { words: Noun[] }) {
  const texts = useTexts(KURIER_TEXTS);
  const { language } = useLanguage();
  return (
    <ul className="kwords">
      {words.map((word, i) => (
        <li key={keyOf(word)}>
          <button type="button" className="kw" data-say={i} title={texts.listen} onClick={() => speakWord(word)}>
            <span className="ka" style={{ background: COLOURS[word.article] }} dir="ltr">
              {word.article}
            </span>
            <b dir="ltr">{word.noun}</b>
            <small>{meaningOf(word, language)}</small>
            <span aria-hidden="true">🔊</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function CityMap({ onRepair, onOpen }: { onRepair: () => void; onOpen: (district: number) => void }) {
  const texts = useTexts(KURIER_TEXTS);
  const repairTexts = useTexts(REPAIR_TEXTS);
  const { language } = useLanguage();
  const values = useStore(progress);
  const broken = wordsToRepair(values).length;
  return (
    <>
      <section className="khero">
        <h1>{texts.title}</h1>
        <p>{texts.intro}</p>
        <div className="kleg" dir="ltr">
          {ARTICLES.map((article) => (
            <span key={article} style={{ background: COLOURS[article] }} dir="ltr">
              {article}
            </span>
          ))}
        </div>
      </section>
      {broken > 0 && (
        <section className="kcard">
          <h2>{repairTexts.title}</h2>
          <button type="button" className="kbtn" id="repair" onClick={onRepair}>
            {repairTexts.open} · {broken}
          </button>
        </section>
      )}
      <ol className="kmap">
        {DISTRICTS.map((district, i) => {
          const stars = values.stars[district.id] ?? 0;
          const best = values.best[district.id];
          const isOpen = isUnlocked(values, i);
          return (
            <li
              key={district.id}
              className={`knode${isOpen ? "" : " lk"}${stars ? " done" : ""}`}
              style={skyStyle(district)}
            >
              <span className="kn">{i + 1}</span>
              <div className="kt">
                <b dir="ltr">{district.name.de}</b>
                <small>
                  {district.name[language === "ar" ? "ar" : "en"]} · {district.theme[language]}
                </small>
                {stars > 0 && <Stars count={stars} />}
                {best && (
                  <small dir="ltr">
                    {texts.score}: {best}
                  </small>
                )}
              </div>
              {isOpen ? (
                <button type="button" className="kbtn" data-go={i} onClick={() => onOpen(i)}>
                  {texts.play}
                </button>
              ) : (
                <span className="klock" role="img" title={texts.locked} aria-label={texts.locked}>
                  🔒
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <Garage />
      <section className="kcard">
        <h2>{texts.how}</h2>
        <ol>
          {texts.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Garage() {
  const texts = useTexts(KURIER_TEXTS);
  const { bottles, bikes, bike: inUse } = useStore(progress);
  function buy({ id, price }: Bike) {
    progress.set({ bottles: bottles - price, bikes: [...bikes, id], bike: id });
    playSound("bottle");
  }
  return (
    <section className="kcard">
      <h2>🍾 {texts.garage}</h2>
      <p className="kmut">
        {texts.garageText} · {texts.total}: <b id="kbt">{bottles}</b>
      </p>
      <div className="kgar">
        {BIKES.map((bike) => (
          <div key={bike.id} className={`kbike${bike.id === inUse ? " on" : ""}`}>
            <canvas
              ref={(canvas) => {
                const context = canvas?.getContext("2d");
                context?.clearRect(0, 0, 120, 80);
                if (context) drawBike(context, 60, 50, 0.9, bike.colour);
              }}
              width="120"
              height="80"
              data-bike={bike.colour}
            />
            {bike.id === inUse ? (
              <span className="kmut">✓ {texts.inUse}</span>
            ) : bikes.includes(bike.id) ? (
              <button
                type="button"
                className="kbtn sm ghost"
                data-use={bike.id}
                onClick={() => progress.set({ bike: bike.id })}
              >
                {texts.use}
              </button>
            ) : (
              <button
                type="button"
                className="kbtn sm"
                data-buy={bike.id}
                disabled={bottles < bike.price}
                onClick={() => buy(bike)}
              >
                {texts.buy} · {bike.price} 🍾
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function DistrictWords({
  index,
  district,
  onStart,
  onMap,
}: {
  index: number;
  district: District;
  onStart: () => void;
  onMap: () => void;
}) {
  const texts = useTexts(KURIER_TEXTS);
  const { language } = useLanguage();
  return (
    <section className="kcard kintro" style={skyStyle(district)}>
      <p className="kmut">
        <bdi dir="ltr">{`${index + 1} / ${DISTRICTS.length}`}</bdi> · {district.theme[language]}
      </p>
      <h1 dir="ltr">{district.name.de}</h1>
      <h2>
        {texts.words} ({district.words.length})
      </h2>
      <Words words={district.words} />
      <div className="kact">
        <button type="button" className="kbtn big" id="kstart" onClick={onStart}>
          {texts.start} →
        </button>
        <button type="button" className="kbtn ghost" id="kmap" onClick={onMap}>
          ← {texts.map}
        </button>
      </div>
    </section>
  );
}

function Result({
  district,
  result,
  isBest,
  onRepair,
  onNext,
  onAgain,
  onMap,
}: {
  district: District;
  result: RideResult;
  isBest: boolean;
  onRepair: () => void;
  onNext: (() => void) | undefined;
  onAgain: () => void;
  onMap: () => void;
}) {
  const texts = useTexts(KURIER_TEXTS);
  const repairTexts = useTexts(REPAIR_TEXTS);
  const { isWon, score, right, wrong, bestCombo, bottles } = result;
  const accuracy = Math.round((100 * right) / Math.max(1, right + wrong.length));
  const facts = [
    [texts.score, score],
    [texts.accuracy, `${accuracy}%`],
    [texts.bestCombo, `×${bestCombo}`],
    [`🍾 ${texts.bottles}`, `+${bottles}`],
  ];
  const next = isWon ? onNext : undefined;
  return (
    <section className={`kcard kres ${isWon ? "win" : "lose"}`} style={skyStyle(district)}>
      <h1>{isWon ? texts.delivered : texts.failed}</h1>
      {isWon ? <Stars count={starsFor(result)} /> : <p>{texts.tryAgain}</p>}
      {isBest && <p className="kbest">🏆 {texts.newBest}</p>}
      <div className="kstats">
        {facts.map(([label, value]) => (
          <div key={label}>
            <small>{label}</small>
            <b dir="ltr">{value}</b>
          </div>
        ))}
      </div>
      <h2>{wrong.length ? texts.review : texts.noMistakes}</h2>
      {wrong.length > 0 && <Words words={wrong} />}
      <div className="kact">
        {wrong.length > 0 && (
          <button type="button" className="kbtn" id="repair" onClick={onRepair}>
            {repairTexts.open}
          </button>
        )}
        {next && (
          <button type="button" className="kbtn big" id="knext" onClick={next}>
            {texts.nextDistrict} →
          </button>
        )}
        <button type="button" className={`kbtn ${next ? "ghost" : "big"}`} id="kagain" onClick={onAgain}>
          {texts.retry}
        </button>
        <button type="button" className="kbtn ghost" id="kmap" onClick={onMap}>
          {texts.map}
        </button>
      </div>
    </section>
  );
}
