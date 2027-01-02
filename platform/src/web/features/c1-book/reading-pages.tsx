import { Headphones, NotebookText, Play } from "lucide-react";
import { useState } from "react";
import { AppButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { GoTo } from "../lessons/parts";
import { Quiz } from "../lessons/quiz";
import { YouTubeVideo } from "../lessons/video-player";
import { German } from "../student/parts";
import { GERMAN, Hint, Meaning, type PageProps, Part, PartTitle, Sentences, useListening } from "./parts";
import { BOOK_TEXTS } from "./texts";

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** What the chapter is about, its goals, a video and a piece of life in Germany. */
export function StartPage({ chapter, keeper }: PageProps) {
  const texts = useTexts(BOOK_TEXTS).start;
  const { language } = useLanguage();
  const listening = useListening(keeper);
  const [title, life] = chapter.L;
  return (
    <>
      <Part>
        <p id="cbI" lang="de" className={`mt-0 text-[18px]/[1.75] ${GERMAN}`}>
          <Sentences sentences={keeper.sentencesOf(chapter.i)} current={listening.sentenceOf("cbIp")} />
        </p>
        {listening.buttons("cbIp", [["N", chapter.i]])}
      </Part>
      <Part>
        <PartTitle>{texts.goals}</PartTitle>
        <ul className="m-0 ps-5 leading-[1.7]">
          {chapter.k.map(([german, arabic, english]) => (
            <li key={german} className="mb-2">
              <b lang="de" className={`block ${GERMAN}`}>
                {german}
              </b>
              <Meaning>{{ ar: arabic, en: english, de: "" }[language]}</Meaning>
            </li>
          ))}
        </ul>
      </Part>
      {chapter.vid.length > 0 && (
        <Part>
          <PartTitle>
            <Play aria-hidden className="size-5" /> {texts.watch}
          </PartTitle>
          <Hint>{texts.watchAbout}</Hint>
          <div className="cb-vd grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-3">
            {chapter.vid.map(([id, name, seconds]) => (
              <YouTubeVideo key={id} id={id} title={name} details={minutes(seconds)} />
            ))}
          </div>
        </Part>
      )}
      <Part>
        <PartTitle>{texts.life}</PartTitle>
        <p id="cbL" lang="de" className={GERMAN}>
          <b>{title}.</b> <Sentences sentences={keeper.sentencesOf(life)} current={listening.sentenceOf("cbLp")} />
        </p>
        {listening.buttons("cbLp", [["N", life]])}
      </Part>
    </>
  );
}

/** Several texts in sentences, which are counted through from the first text to the last. */
function numbered<T>(texts: T[], sentencesOf: (text: T) => string[]) {
  let first = 0;
  return texts.map((text) => {
    const sentences = sentencesOf(text);
    const part = { text, sentences, first };
    first += sentences.length;
    return part;
  });
}

/** The text of the chapter with its gaps, and the dialogue or talk to listen to. */
export function TextPage({ chapter, number, keeper, onScore }: PageProps) {
  const texts = useTexts(BOOK_TEXTS).text;
  const { language } = useLanguage();
  const listening = useListening(keeper);
  const [shown, show] = useState(false);
  const { h: talk } = chapter;
  const [gaps] = useState(() =>
    chapter.gap.map(([before, word, after, others, [ar, en, de]]) => ({
      q: `${before}______${after}`,
      o: [word, ...others],
      a: 0,
      x: { ar, en, de },
    })),
  );
  return (
    <>
      <Part>
        <PartTitle>
          <NotebookText aria-hidden className="size-5" /> {texts.read}
        </PartTitle>
        {listening.buttons(
          "cbTp",
          chapter.p.map((paragraph) => ["N", paragraph]),
        )}
        <div id="cbT" lang="de" className={`mt-3 text-[19px]/[1.95] ${GERMAN}`}>
          {numbered(chapter.p, keeper.sentencesOf).map(({ sentences, first }) => (
            <p key={first}>
              <Sentences sentences={sentences} first={first} current={listening.sentenceOf("cbTp")} />
            </p>
          ))}
        </div>
        <GoTo to={["read", "C1", chapter.id]} variant="soft">
          <span className="whitespace-normal">{texts.questions}</span>
        </GoTo>
      </Part>
      <PartTitle>{texts.gaps}</PartTitle>
      <Hint>{texts.gapsAbout}</Hint>
      <Quiz
        name={`cb${number}g`}
        questions={gaps}
        place={{ k: "book", lv: "C1", id: `${number}-text` }}
        byServer={false}
        keeper={keeper}
        onScore={(score) => onScore(Math.max(1, score))}
      />
      <Part className="mt-4.5">
        <PartTitle>
          <Headphones aria-hidden className="size-5" /> {texts.listening}: <German>{talk.t}</German>
        </PartTitle>
        <Hint>{texts.listeningAbout}</Hint>
        {listening.buttons("cbHp", keeper.voicesOf({ lv: "C1", lines: talk.lines }))}
        <p>
          <AppButton variant="soft" id="cbHs" aria-expanded={shown} aria-controls="cbH" onClick={() => show(!shown)}>
            {shown ? texts.hide : texts.show}
          </AppButton>
        </p>
        <div id="cbH" lang="de" hidden={!shown} className={`leading-[1.8] [&[hidden]]:hidden ${GERMAN}`}>
          {numbered(talk.lines, ([, line]) => keeper.sentencesOf(line)).map(({ text: [speaker], sentences, first }) => (
            <span key={first} className="mb-2.5 block">
              <b className="text-[#8a3e12]">{talk.who?.[speaker] ?? speaker}:</b>{" "}
              <Sentences sentences={sentences} first={first} current={listening.sentenceOf("cbHp")} />
            </span>
          ))}
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,270px),1fr))] gap-2">
          {talk.words?.map(([german, arabic, english]) => (
            <button
              key={german}
              type="button"
              data-say={german}
              onClick={() => keeper.say(german, 0.95)}
              className="cursor-pointer rounded-xl border border-solid border-line bg-white px-3 py-3 text-start text-[16px] text-ink hover:bg-soft"
            >
              <b lang="de" className={`block ${GERMAN}`}>
                {german}
              </b>
              {language !== "de" && (
                <small className="text-[13.6px] text-muted">{language === "ar" ? arabic : english}</small>
              )}
            </button>
          ))}
        </div>
        <p className="mb-0">
          <GoTo to={["hear", "C1", talk.id]} variant="soft">
            <span className="whitespace-normal">{texts.listeningQuestions}</span>
          </GoTo>
        </p>
      </Part>
    </>
  );
}
