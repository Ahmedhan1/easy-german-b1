import { Star } from "lucide-react";
import { useState } from "react";
import { AppButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { Quiz } from "../lessons/quiz";
import type { NewWord } from "../lessons/vocabulary";
import { shownWord, spokenWord } from "./book";
import {
  GERMAN,
  Hint,
  type PageProps,
  Part,
  PartTitle,
  PIECE,
  PIECES,
  PLAIN_LOOK,
  RIGHT_LOOK,
  WRONG_LOOK,
} from "./parts";
import { BOOK_TEXTS } from "./texts";

function WordList({ chapter: { voc: words }, keeper }: PageProps) {
  const texts = useTexts(BOOK_TEXTS).words;
  const { language } = useLanguage();
  const [kept, setKept] = useState(() => new Set(words.map(([word]) => word).filter(keeper.isSaved)));
  const [allKept, setAllKept] = useState(false);
  const meaning = ([, grammar, arabic, english]: NewWord) => ({ ar: arabic, en: english, de: grammar })[language];
  function toggle(entry: NewWord) {
    const [word, , arabic, english] = entry;
    const next = new Set(kept);
    if (keeper.isSaved(word)) {
      keeper.toggleWord([word, arabic, english]);
      next.delete(word);
    } else {
      keeper.addWords([entry]);
      next.add(word);
    }
    setKept(next);
  }
  return (
    <>
      <PartTitle>{texts.title}</PartTitle>
      <Hint>{texts.about}</Hint>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,270px),1fr))] gap-2">
        {words.map((entry, index) => {
          const isKept = kept.has(entry[0]);
          return (
            <div
              key={entry[0]}
              className="flex items-center gap-1.5 rounded-xl border border-solid border-line bg-white py-1 ps-3 pe-1.5"
            >
              <button
                type="button"
                data-say={spokenWord(entry)}
                onClick={() => keeper.say(spokenWord(entry), 0.95)}
                className="min-w-0 flex-1 cursor-pointer border-0 bg-transparent px-0 py-2 text-start text-[16px]/[1.6] text-ink"
              >
                <b lang="de" className={`block ${GERMAN}`}>
                  {shownWord(entry)}
                </b>
                <small lang={language === "de" ? "de" : undefined} className="text-[13.6px] text-muted">
                  {meaning(entry)}
                </small>
              </button>
              <button
                type="button"
                data-sv={index}
                aria-pressed={isKept}
                aria-label={`${texts.keep}: ${entry[0]}`}
                onClick={() => toggle(entry)}
                className="grid size-11 flex-none cursor-pointer place-items-center border-0 bg-transparent text-[#8a5a00]"
              >
                <Star aria-hidden className={`size-5 ${isKept ? "fill-current" : ""}`} />
              </button>
            </div>
          );
        })}
      </div>
      <p>
        <AppButton
          variant="soft"
          id="cbAll"
          onClick={() => {
            keeper.addWords(words);
            setKept(new Set(words.map(([word]) => word)));
            setAllKept(true);
          }}
        >
          {allKept ? texts.kept : texts.keepAll}
        </AppButton>
      </p>
    </>
  );
}

/** Words into their groups: tap a word, then a group. A sorted word goes back with a tap. */
function SortWords({ chapter, number, keeper, onScore }: PageProps) {
  const { words: texts, check } = useTexts(BOOK_TEXTS);
  const groups = chapter.M;
  const [words] = useState(() => {
    const all = groups.flatMap(([, list]) => list);
    return keeper.shuffled(all, `${number}sort`).map(([word]) => word);
  });
  const [chosen, choose] = useState<string>();
  /** In the order in which they were sorted. */
  const [placed, setPlaced] = useState<{ word: string; group: string; right?: boolean }[]>([]);
  const [result, setResult] = useState("");
  const isRight = (word: string, group: string) => groups.some(([name, list]) => name === group && list.includes(word));

  function putInto(group: string) {
    if (!chosen) return;
    setPlaced([...placed.filter(({ word }) => word !== chosen), { word: chosen, group }]);
    choose(undefined);
  }
  function checkAll() {
    const marked = placed.map(({ word, group }) => ({ word, group, right: isRight(word, group) }));
    const right = marked.filter((entry) => entry.right).length;
    setPlaced(marked);
    setResult(`\u2066${right} / ${words.length}\u2069${right === words.length ? " 🎉" : ""}`);
    if (right >= words.length / 2) onScore(Math.round((right / words.length) * 100));
  }
  return (
    <Part>
      <PartTitle>{texts.sort}</PartTitle>
      <Hint>{texts.sortAbout}</Hint>
      <div id="cbSp" className={PIECES}>
        {words
          .filter((word) => !placed.some((entry) => entry.word === word))
          .map((word) => (
            <button
              key={word}
              type="button"
              lang="de"
              data-w={word}
              aria-pressed={chosen === word}
              onClick={() => choose(chosen === word ? undefined : word)}
              className={`${PIECE} ${chosen === word ? "sel border-navy bg-[#e3ecff]" : PLAIN_LOOK}`}
            >
              {word}
            </button>
          ))}
      </div>
      <div id="cbSg" className="mt-2.5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-2.5">
        {groups.map(([group]) => (
          <div key={group} data-g={group} className="rounded-xl border border-solid border-line bg-white p-2">
            <button
              type="button"
              lang="de"
              onClick={() => putInto(group)}
              className="hd min-h-11 w-full cursor-pointer rounded-[9px] border-0 bg-[#eef2fa] font-latin text-[15px] font-bold text-ink hover:bg-[#dfe6f4]"
            >
              {group}
            </button>
            <div className={`mt-1.5 ${PIECES}`}>
              {placed
                .filter((entry) => entry.group === group)
                .map(({ word, right }) => (
                  <button
                    key={word}
                    type="button"
                    lang="de"
                    data-w={word}
                    onClick={() => (chosen ? putInto(group) : setPlaced(placed.filter((entry) => entry.word !== word)))}
                    className={`${PIECE} ${right === undefined ? PLAIN_LOOK : right ? RIGHT_LOOK : WRONG_LOOK}`}
                  >
                    {word}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mb-0 flex flex-wrap items-center gap-2">
        <AppButton variant="gold" id="cbSc" onClick={checkAll}>
          {check}
        </AppButton>
        <b id="cbSr" role="status">
          {result}
        </b>
      </p>
    </Part>
  );
}

/** The words of the chapter: the list, sorting, and their meaning in German. */
export function WordsPage(props: PageProps) {
  const { chapter, number, keeper, onScore } = props;
  const texts = useTexts(BOOK_TEXTS).words;
  const [questions] = useState(() => {
    const meanings = chapter.D.map(([, meaning]) => meaning);
    return chapter.D.map(([word, meaning]) => {
      const others = meanings.filter((other) => other !== meaning);
      const wrong = keeper.shuffled(others, word).slice(0, 3);
      return { q: word, o: [meaning, ...wrong.map(([text]) => text)], a: 0 };
    });
  });
  return (
    <>
      <WordList {...props} />
      <SortWords {...props} />
      <PartTitle>{texts.meaning}</PartTitle>
      <Quiz
        name={`cb${number}d`}
        questions={questions}
        place={{ k: "book", lv: "C1", id: `${number}-words` }}
        byServer={false}
        keeper={keeper}
        onScore={(score) => onScore(Math.max(1, score))}
      />
    </>
  );
}
