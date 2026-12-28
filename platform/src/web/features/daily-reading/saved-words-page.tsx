import { Volume2 } from "lucide-react";
import { useRef, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appInput, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { GoTo } from "../lessons/parts";
import { German } from "../student/parts";
import { LEVELS, meaningOf, type SavedWord, type SavedWords } from "./articles";
import { loadSavedWords } from "./load-articles";
import { BaseForm, ReadingClosed, sayWord } from "./parts";
import { READING_TEXTS } from "./texts";

const TYPING_PAUSE = 350;

/** The words that are due, one by one; the meaning is hidden until it is asked for. */
function Review({ words, onEnd }: { words: SavedWord[]; onEnd: () => void }) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(false);
  const [busy, setBusy] = useState(false);
  const word = words[at];
  if (!word) {
    return (
      <>
        <ViewTitle>{texts.myWords}</ViewTitle>
        <AppCard id="vcFin">{texts.reviewDone}</AppCard>
        <p>
          <AppButton id="vcBack" variant="soft" onClick={onEnd}>
            {texts.myWords}
          </AppButton>
        </p>
      </>
    );
  }
  const answer = async (known: boolean) => {
    setBusy(true);
    await post("/api/me/vocab/review", { id: word.id, ok: known }, language);
    setBusy(false);
    setShown(false);
    setAt(at + 1);
  };
  return (
    <>
      <ViewTitle>{texts.myWords}</ViewTitle>
      <AppCard id="vcCard" className="text-center">
        <p className="mt-0 text-[13.6px] text-muted">
          <bdi dir="ltr">
            {at + 1} / {words.length}
          </bdi>
        </p>
        <h3 lang="de" dir="ltr" className="de font-latin text-[25.6px]">
          <BaseForm word={{ ...word.info, l: word.lemma }} />
        </h3>
        {word.sentence && <German className="text-[14px] text-[#475569]">{word.sentence}</German>}
        <p id="vcM" hidden={!shown}>
          <b>{meaningOf(word.info, language)}</b>
        </p>
        <p>
          <AppButton id="vcShow" variant="soft" onClick={() => setShown(true)}>
            {texts.showMeaning}
          </AppButton>
        </p>
        <p className="mb-0 flex justify-center gap-2">
          <AppButton variant="navy" data-k="1" disabled={busy} onClick={() => answer(true)}>
            {texts.known}
          </AppButton>
          <AppButton variant="soft" data-k="0" disabled={busy} onClick={() => answer(false)}>
            {texts.notKnown}
          </AppButton>
        </p>
      </AppCard>
    </>
  );
}

const EVERYTHING = { search: "", level: "", status: "" };

export function SavedWordsPage({ host, loaded }: { host: AppHost; loaded: SavedWords }) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  const [words, setWords] = useState(loaded);
  const [filter, setFilter] = useState(EVERYTHING);
  const [review, setReview] = useState<SavedWord[]>();
  const latest = useRef(0);
  const typing = useRef<ReturnType<typeof setTimeout>>(undefined);

  const load = async (wanted = filter) => {
    const request = ++latest.current;
    const answer = await loadSavedWords(host, { ...wanted, search: wanted.search.trim() });
    // an older answer can arrive later
    if (request === latest.current) setWords(answer);
  };
  const choose = (change: Partial<typeof filter>, pause = 0) => {
    const next = { ...filter, ...change };
    setFilter(next);
    clearTimeout(typing.current);
    typing.current = setTimeout(() => load(next), pause);
  };
  const remove = async (id: number) => {
    await post("/api/me/vocab/del", { id }, language);
    await load();
  };

  if (!words.ok) return <ReadingClosed />;
  if (review) {
    const end = () => {
      setReview(undefined);
      load();
    };
    return <Review words={review} onEnd={end} />;
  }
  return (
    <>
      <ViewTitle
        action={
          <GoTo to={["mag"]} variant="soft" arrow={false}>
            {texts.title}
          </GoTo>
        }
      >
        {texts.myWords}
      </ViewTitle>
      <p id="vcTot" className="text-muted">
        {texts.total(words.total, words.due, words.learned)}
      </p>
      <AppCard className="mb-3.5 flex flex-wrap items-center gap-2">
        <div className="min-w-40 flex-1">
          <input
            id="vcQ"
            type="search"
            placeholder={texts.search}
            aria-label={texts.search}
            value={filter.search}
            onChange={({ target }) => choose({ search: target.value }, TYPING_PAUSE)}
            className={`${appInput} box-border`}
          />
        </div>
        <div className="w-[150px]">
          <select
            id="vcLv"
            aria-label={texts.level}
            value={filter.level}
            onChange={({ target }) => choose({ level: target.value })}
            className={appInput}
          >
            <option value="">{texts.allLevels}</option>
            {LEVELS.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </div>
        <div className="w-[170px]">
          <select
            id="vcSt"
            aria-label={texts.all}
            value={filter.status}
            onChange={({ target }) => choose({ status: target.value })}
            className={appInput}
          >
            <option value="">{texts.all}</option>
            <option value="due">{texts.due}</option>
            <option value="learned">{texts.learned}</option>
          </select>
        </div>
        {words.due > 0 && (
          <AppButton
            id="vcRev"
            variant="navy"
            onClick={async () => setReview((await loadSavedWords(host, { status: "due" })).items ?? [])}
          >
            {texts.review} ({words.due})
          </AppButton>
        )}
      </AppCard>
      {words.items.length > 0 ? (
        <div id="vcList" className="grid gap-2.5">
          {words.items.map((word) => (
            <AppCard key={word.id} data-vid={word.id} className="flex items-start justify-between gap-2.5">
              <div>
                <German className="font-bold">
                  <BaseForm word={{ ...word.info, l: word.lemma }} />
                </German>
                {word.info.pl && <German className="text-muted"> ({word.info.pl})</German>} –{" "}
                {meaningOf(word.info, language)}
                {word.sentence && (
                  <p lang="de" dir="ltr" className="de mt-1 mb-0 font-latin text-[14px] text-[#475569]">
                    {word.sentence}
                  </p>
                )}
                {word.title && (
                  <p className="mt-0.5 mb-0 text-[13.6px] text-muted">
                    {texts.from} <bdi lang="de">{word.title}</bdi>
                  </p>
                )}
              </div>
              <div className="flex gap-1.5">
                {(word.info.au || host.isRecorded(word.lemma)) && (
                  <AppButton
                    variant="soft"
                    data-vsay={word.lemma}
                    aria-label={`${texts.listen}: ${word.lemma}`}
                    onClick={() => sayWord(host, word.lemma, word.info.au)}
                  >
                    <Volume2 aria-hidden className="size-4" />
                  </AppButton>
                )}
                <AppButton
                  variant="soft"
                  data-vdel={word.id}
                  aria-label={`${texts.remove}: ${word.lemma}`}
                  onClick={() => remove(word.id)}
                >
                  {texts.remove}
                </AppButton>
              </div>
            </AppCard>
          ))}
        </div>
      ) : (
        <AppCard id="vcEmpty" className="text-muted">
          {texts.noWords}
        </AppCard>
      )}
    </>
  );
}
