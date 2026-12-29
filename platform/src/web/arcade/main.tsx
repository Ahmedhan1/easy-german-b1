import { lazy, StrictMode, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { LANGUAGES, type Language } from "../../shared/languages";
import { LanguageProvider, useLanguage } from "../lib/language";
import { reportError } from "../lib/telemetry";
import { Hub, type StoryPlace } from "./hub";
import { HUB_TEXTS } from "./hub-texts";
import { MessagesProvider } from "./messages";
import type { Run } from "./server-types";
import "./arcade.css";

const LevelMap = lazy(() => import("./lie-or-die/level-map"));
const EpisodeList = lazy(() => import("./life/episode-list"));
const ChapterPlayer = lazy(() => import("./station/chapter-player"));

type Place = { at: "hub" } | { at: StoryPlace } | { at: "chapter"; run: Run };

function Arcade() {
  const { language, setLanguage } = useLanguage();
  const [place, setPlace] = useState<Place>({ at: "hub" });
  const texts = HUB_TEXTS[language];
  useEffect(() => {
    document.title = `Dabei Arcade – ${texts.title}`;
  }, [texts]);
  useEffect(() => {
    scrollTo(0, 0);
  }, [place.at]);
  const toHub = () => setPlace({ at: "hub" });
  return (
    <>
      <a className="skip" href="#main">
        {texts.skip}
      </a>
      <header className="atop max-[421px]:gap-2 max-[421px]:px-3">
        <a className="back" href="/app/#back" id="back" aria-label={texts.back}>
          {language === "ar" ? "→" : "←"} {texts.back}
        </a>
        <b className="brand">
          Dabei <span>Arcade</span>
        </b>
        <span className="sp" />
        <div className="lsw" id="lsw">
          {LANGUAGES.map((other: Language) => (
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
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="loading" role="status">
              …
            </div>
          }
        >
          {place.at === "hub" && (
            <Hub onOpen={(at) => setPlace({ at })} onPlay={(run) => setPlace({ at: "chapter", run })} />
          )}
          {place.at === "chapter" && <ChapterPlayer run={place.run} onLeave={toHub} />}
          {place.at === "lieordie" && <LevelMap onLeave={toHub} />}
          {(place.at === "germanlife" || place.at === "last60") && <EpisodeList game={place.at} onLeave={toHub} />}
        </Suspense>
      </main>
    </>
  );
}

addEventListener("error", ({ error, message }) => reportError(error ?? message));
addEventListener("unhandledrejection", ({ reason }) => reportError(reason));

const container = document.getElementById("root");
if (!container) throw new Error("#root is missing");
document.dispatchEvent(new Event("page-ready"));
createRoot(container).render(
  <StrictMode>
    <LanguageProvider>
      <MessagesProvider>
        <Arcade />
      </MessagesProvider>
    </LanguageProvider>
  </StrictMode>,
);
