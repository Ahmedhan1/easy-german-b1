import { type MouseEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTexts } from "../../lib/language";
import { useMessages } from "../messages";
import { FullScreen } from "../overlay";
import { Preferences } from "../preferences";
import { Slot } from "../script";
import { loadStory, mediaFolder } from "../server";
import type { Run } from "../server-types";
import { useStoryText } from "../use-story-text";
import type { Chapter, GlossaryWord, Progress } from "./chapter";
import { StationSettings } from "./parts";
import { StationStory } from "./station-story";
import { STATION_TEXTS } from "./texts";

/** Pictures come with their whole address, so that nothing below needs to know the folder. */
const withAddresses = (chapter: Chapter, folder: string): Chapter => ({
  ...chapter,
  art: Object.fromEntries(Object.entries(chapter.art).map(([name, file]) => [name, folder + file])),
});

export default function ChapterPlayer({ run, onLeave }: { run: Run; onLeave: () => void }) {
  const texts = useTexts(STATION_TEXTS);
  const { notify } = useMessages();
  const [chapter, setChapter] = useState<Chapter>();
  useEffect(() => {
    const folder = mediaFolder(run.game, run.chapter);
    loadStory<Chapter>(`${folder}chapter.json`).then(
      (loaded) => setChapter(withAddresses(loaded, folder)),
      () => {
        notify(texts.error, true);
        onLeave();
      },
    );
  }, [run]);
  return chapter ? (
    <Station chapter={chapter} run={run as unknown as Run<Progress>} onLeave={onLeave} />
  ) : (
    <div className="loading" role="status">
      …
    </div>
  );
}

function Station({ chapter, run, onLeave }: { chapter: Chapter; run: Run<Progress>; onLeave: () => void }) {
  const texts = useTexts(STATION_TEXTS);
  const { own, language } = useStoryText();
  const { notify } = useMessages();
  const [preferences] = useState(() => new Preferences("arc_prefs", { vol: 0.9, tr: language !== "de", timer: true }));
  const [story, setStory] = useState<StationStory>();
  const [picture, setPicture] = useState("platform");
  const [clock, setClock] = useState("23:41");
  const [lightning, setLightning] = useState(0);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [word, setWord] = useState<{ word: GlossaryWord; at: DOMRect }>();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const next = new StationStory(chapter, run, preferences, {
      scene: setPicture,
      clock: setClock,
      lightning: () => setLightning((count) => count + 1),
      notSaved: () => notify(texts.notSaved, true),
      box: () => box.current,
      end: onLeave,
    });
    setStory(next);
    void next.play();
    return () => next.stop();
  }, []);

  async function leave() {
    await story?.leave();
    notify(texts.saved);
    onLeave();
  }
  const onWord = (event: MouseEvent) => {
    const marked = (event.target as Element).closest<HTMLElement>("[data-g]");
    const found = marked && chapter.glossary[Number(marked.dataset.g)];
    setWord(found ? { word: found, at: marked.getBoundingClientRect() } : undefined);
  };
  return (
    <FullScreen>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: it listens to the word buttons inside, which take the keyboard */}
      <section className="stage p-0" aria-label={own(chapter.title)} onClick={onWord}>
        <div className="scene" style={{ backgroundImage: `url('${chapter.art[picture]}')` }} />
        <div className="rain" aria-hidden="true" />
        <div key={lightning} className={`flash${lightning ? " go" : ""}`} aria-hidden="true" />
        <div className="hud">
          <time className="clock">{clock}</time>
          <span className="ttl">
            {own(chapter.title)} · <span lang="de">{chapter.title.de}</span>
          </span>
          <button
            type="button"
            className="ib"
            id="setB"
            aria-label={texts.settings}
            onClick={() => setSettingsOpen(true)}
          >
            ⚙
          </button>
          <button type="button" className="ib" id="exitB" aria-label={texts.leave} onClick={leave}>
            ⏸
          </button>
        </div>
        <div className="clues" role="toolbar" aria-label={texts.clues}>
          {story && <Slot script={story.script} name="clues" />}
        </div>
        <div className="dlg">
          <div ref={box} className="box" aria-live="polite">
            {story && <Slot script={story.script} name="box" />}
          </div>
        </div>
        {story && <Slot script={story.script} name="window" />}
        {isSettingsOpen && <StationSettings preferences={preferences} onClose={() => setSettingsOpen(false)} />}
        {word && createPortal(<WordNote {...word} />, document.body)}
      </section>
    </FullScreen>
  );
}

const NOTE_WIDTH = 290;

function WordNote({ word, at }: { word: GlossaryWord; at: DOMRect }) {
  const { meaning } = useStoryText();
  return (
    <div
      className="pop"
      role="tooltip"
      style={{
        left: Math.max(8, Math.min(innerWidth - NOTE_WIDTH, at.left)),
        bottom: Math.min(innerHeight - 80, innerHeight - at.top + 8),
      }}
    >
      <b lang="de">{word.de}</b> <small>{word.gram}</small>
      <br />
      {meaning(word)}
    </div>
  );
}
