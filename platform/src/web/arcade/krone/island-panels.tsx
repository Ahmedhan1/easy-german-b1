import { useLanguage } from "../../lib/language";
import { goldPerTrade, ISLANDS, plotName, SPIRE_STAGE, STAGES_PER_ISLAND, tradeOf } from "./isles";
import { journeyOf, purseOf } from "./kingdom";
import { recordingOf } from "./lines";
import { BackToPlay, Do, German, Hear, quarterOf, useKingdom, useKroneTexts } from "./parts";
import { SITE } from "./terrain";

export function Atlas() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { towns } = kingdom.realm;
  return (
    <>
      <div className="row">
        <BackToPlay />
        <strong>
          {texts.islands} · {towns.reduce((sum, { stage }) => sum + stage, 0)}/24
        </strong>
      </div>
      <p>{texts.atlasHelp}</p>
      <div className="atlas">
        {towns.map(({ stage }, island) => (
          <Do key={ISLANDS[island]?.join()} name={`island${island}`} onClick={() => kingdom.openIsland(island)}>
            <i style={quarterOf(island)} />
            {texts.sites[SITE.islands + island]} · {stage}/6
          </Do>
        ))}
      </div>
      <details>
        <summary>{texts.tradeRoutes}</summary>
        <p>{texts.tradeHelp}</p>
      </details>
      <div className="row">
        <Do name="home" onClick={() => kingdom.goHome()}>
          {texts.keep}
        </Do>
      </div>
    </>
  );
}

function useTradeText(island: number) {
  const { towns } = useKingdom().realm;
  const texts = useKroneTexts();
  const { isOpen, goods } = tradeOf(towns[island]?.tiles ?? []);
  if (!isOpen) return texts.noTrade;
  const count = towns.filter(({ tiles }) => tradeOf(tiles).isOpen).length;
  return `⚓ +${goldPerTrade(count)} 🪙 · ${purseOf(goods)} / 30 s`;
}
const Finish = ({ island }: { island: number }) => {
  const kingdom = useKingdom();
  return (
    <Do name={`finish${island}`} isGold onClick={() => kingdom.finishTask(island)}>
      ✓ +5 🪙
    </Do>
  );
};

export function Island({ island, speak }: { island: number; speak: (recording: number) => void }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { language } = useLanguage();
  const trade = useTradeText(island);
  const { stage = 0 } = kingdom.realm.towns[island] ?? {};
  const site = SITE.islands + island;
  const task = journeyOf(island, stage);
  return (
    <>
      <div className="row">
        <Do name="atlas" onClick={() => kingdom.openInPeace("atlas")}>
          ‹ {texts.islands}
        </Do>
        <BackToPlay />
      </div>
      <div className="panorama" style={quarterOf(island)} />
      <small>
        {texts.sites[site]}　{stage}/6
      </small>
      {stage === STAGES_PER_ISLAND ? (
        <h2>{texts.cityDone}</h2>
      ) : (
        <>
          <German>{task?.de}</German>
          <p>{language !== "de" && task?.[language]}</p>
          <Hear recording={recordingOf.journey(island * STAGES_PER_ISLAND + stage)} speak={speak} />
          {kingdom.canFinish(island) && <Finish island={island} />}
        </>
      )}
      <div className="row">
        <Do name={`to${site}`} onClick={() => kingdom.headTo(site)}>
          {texts.heading}
        </Do>
        <Do
          name={`fly${site}`}
          isGold={!stage && !kingdom.hasLandedOn(island)}
          disabled={!kingdom.world.isMounted}
          onClick={() => kingdom.flyTo(site)}
        >
          {texts.flight}
        </Do>
        {stage > 0 && (
          <Do name={`dock${island}`} onClick={() => kingdom.goTo(island)}>
            {texts.warp}
          </Do>
        )}
      </div>
      {stage > 0 && (
        <>
          <p>{trade}</p>
          <div className="row">
            <Do name={`design${island}`} isGold onClick={() => kingdom.design(island)}>
              {texts.freeBuild}
            </Do>
            {stage === SPIRE_STAGE && (
              <Do name={`runes${island}`} isGold onClick={() => kingdom.flyThroughSpires(island)}>
                {texts.spireRun}
              </Do>
            )}
          </div>
        </>
      )}
    </>
  );
}

/** Building on an island, seen from above. */
export function Design({ island }: { island: number }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { language } = useLanguage();
  const trade = useTradeText(island);
  const { stage = 0, tiles = [] } = kingdom.realm.towns[island] ?? {};
  const { tile } = kingdom.world;
  return (
    <>
      <div className="planTop">
        <div className="row">
          <Do name={`island${island}`} onClick={() => kingdom.openIsland(island)}>
            {texts.sites[SITE.islands + island]}　{stage}/6
          </Do>
          <Do name={`dock${island}`} onClick={() => kingdom.goTo(island)}>
            {texts.explore}
          </Do>
          <BackToPlay />
        </div>
        <div id="blueprint">
          {kingdom.canFinish(island) ? <Finish island={island} /> : (journeyOf(island, stage)?.[language] ?? trade)}
        </div>
      </div>
      <div className="planBottom">
        <div className="palette">
          {texts.pieces.map((name, piece) => (
            <Do
              key={name}
              name={`tool${piece}`}
              look={kingdom.piece === piece ? "selected" : ""}
              onClick={() => kingdom.choosePiece(piece)}
            >
              {name}
            </Do>
          ))}
        </div>
        <div className="row">
          <Do name="rotate" disabled={!tiles[tile]} onClick={() => kingdom.turnPiece()}>
            ↻ 90°
          </Do>
          <Do name="undo" disabled={!kingdom.undoable.length} onClick={() => kingdom.undo()}>
            {texts.undo}
          </Do>
          <Do name="place" isGold onClick={() => kingdom.putPiece()}>
            {texts.place}
          </Do>
          <b id="cell" dir="ltr">
            {plotName(tile)}
          </b>
        </div>
      </div>
    </>
  );
}
