import { type KeyboardEvent, useRef } from "react";
import { useLanguage } from "../../lib/language";
import { kitOf } from "./duel";
import { raidersIn } from "./fights";
import { purseOf } from "./kingdom";
import { ERRAND_LINES, LESSONS, ORDERS, recordingOf } from "./lines";
import { BackToPlay, Do, DragonFace, German, Hear, useKingdom, useKroneTexts } from "./parts";
import {
  COSTS,
  canPay,
  canRide,
  ERRAND_REWARD,
  ERRANDS,
  isOrderDone,
  MAX_LEVEL,
  MAX_PROVINCE_LEVEL,
  maxHealth,
  ORDER_GOALS,
  ORDER_REWARD,
  PROVINCE_COSTS,
  RELIC,
  times,
} from "./realm";
import { GATES, LOTS, PROVINCES, SITE, SITES } from "./terrain";

type Speak = (recording: number) => void;

export function Intro() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { language } = useLanguage();
  const name = useRef<HTMLInputElement>(null);
  const isNew = !kingdom.realm.name;
  const begin = () => kingdom.begin(name.current?.value ?? "");
  return (
    <>
      <small dir="ltr">DABEI　/　DRACHENREICH　✦</small>
      <h1>{texts.title}</h1>
      <p>{texts.intro}</p>
      <label>
        {texts.realmName}
        <input
          ref={name}
          id="name"
          dir="auto"
          maxLength={24}
          defaultValue={kingdom.realm.name || "Falkenstein"}
          onKeyDown={({ key }: KeyboardEvent) => key === "Enter" && begin()}
        />
      </label>
      <div className="row">
        <Do name="enter" isGold onClick={begin}>
          {isNew ? texts.enter : texts.continueGame}
        </Do>
        <Do name="help" onClick={() => kingdom.open("help")}>
          {texts.controls}
        </Do>
      </div>
      <div className="row">
        <a href="/arcade/">Arcade</a>
        <a href={`/arcade/drache/?lang=${language}`}>Legends</a>
      </div>
    </>
  );
}

export function Help({ isVoiceOn, onVoice }: { isVoiceOn: boolean; onVoice: () => void }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { name } = kingdom.realm;
  return (
    <>
      <h2>{name || "Drachenreich"}</h2>
      <p>{texts.instructions}</p>
      <p>{texts.resourcesHelp}</p>
      <div className="row">
        {name ? (
          <BackToPlay isGold />
        ) : (
          <Do name="intro" isGold onClick={() => kingdom.open("intro")}>
            {texts.back}
          </Do>
        )}
        <Do name="voice" onClick={onVoice}>
          {isVoiceOn ? "♪ ON" : "♪ OFF"}
        </Do>
      </div>
      {name && (
        <div className="row">
          <Do name="intro" onClick={() => kingdom.open("intro")}>
            {texts.rename}
          </Do>
          <Do name="home" disabled={Boolean(kingdom.fight)} onClick={() => kingdom.goHome()}>
            {texts.returnToCastle}
          </Do>
        </div>
      )}
      <p>
        <small>{kingdom.isSaved ? texts.savedHere : texts.cannotSave}</small>
      </p>
    </>
  );
}

/** What stands around the castle, seen from the north. */
const MAP_OF_LOTS = [4, 5, 2, 3, 0, 1, 7, 6, 8];
export function Construction() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { realm, world } = kingdom;
  const building = realm.lots[world.lot];
  const [x, z] = LOTS[world.lot] ?? [];
  return (
    <>
      <h2>{texts.construction}</h2>
      <small>{purseOf(realm.bag)}</small>
      <div className="grid" dir="ltr">
        {MAP_OF_LOTS.map((lot) => {
          const [kind, level] = realm.lots[lot] ?? [];
          return (
            <Do key={lot} name={`lot${lot}`} isGold={world.lot === lot} onClick={() => kingdom.chooseLot(lot)}>
              {lot + 1} · {kind === undefined ? "+" : `${texts.buildings[kind]} ${level}`}
            </Do>
          );
        })}
      </div>
      <p>
        {texts.plot} {world.lot + 1} · X {x} / Z {z}
      </p>
      {building ? (
        <BuildingCard kind={building[0]} level={building[1]} />
      ) : (
        <div className="grid">
          {COSTS.map((cost, kind) => (
            <Do
              key={texts.buildings[kind]}
              name={`buy${kind}`}
              disabled={!canPay(realm, cost)}
              onClick={() => kingdom.construct(kind)}
            >
              {texts.buildings[kind]}
              <br />
              <small>{texts.effects[kind]}</small>
              <br />
              {purseOf(cost)}
            </Do>
          ))}
        </div>
      )}
      <div className="row">
        <BackToPlay />
        <Do
          name="repair"
          disabled={realm.health >= maxHealth(realm) || realm.bag[1] < 2}
          onClick={() => kingdom.repair()}
        >
          {texts.repair} ◆ 2
        </Do>
      </div>
    </>
  );
}
function BuildingCard({ kind, level }: { kind: number; level: number }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const cost = times(COSTS[kind] ?? [0, 0, 0], level);
  return (
    <>
      <p>{texts.effects[kind]}</p>
      <div className="row">
        {level < MAX_LEVEL ? (
          <Do name="upgrade" isGold disabled={!canPay(kingdom.realm, cost)} onClick={() => kingdom.construct(kind)}>
            {texts.upgrade} {purseOf(cost)}
          </Do>
        ) : (
          "MAX"
        )}
        <Do name="remove" onClick={() => kingdom.open("remove")}>
          {texts.remove}
        </Do>
      </div>
    </>
  );
}
export function TearDown() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  return (
    <>
      <h2>{texts.removeQuestion}</h2>
      <div className="row">
        <Do name="delete" onClick={() => kingdom.tearDown()}>
          {texts.removeNow}
        </Do>
        <Do name="build" onClick={() => kingdom.openBuilding()}>
          {texts.cancel}
        </Do>
      </div>
    </>
  );
}

export function Lesson({ lesson, isHere, speak }: { lesson: number; isHere: boolean; speak: Speak }) {
  const kingdom = useKingdom();
  const { language } = useLanguage();
  const { word, example } = LESSONS[lesson] ?? {};
  const site = isHere ? (kingdom.nearest?.site ?? -1) : -1;
  return (
    <>
      <small>{word?.[language]}</small>
      <p className="letter" dir="ltr" lang="de">
        {word?.de}
      </p>
      <German>{example?.de}</German>
      <p>{language !== "de" && example?.[language]}</p>
      {site >= SITE.provinces && site < SITE.islands && <Province province={site - SITE.provinces} />}
      {site >= SITE.lina && site <= SITE.astra && <Errand site={site} />}
      {site >= 0 && site < SITE.islands && <Gather site={site} />}
      <div className="row">
        <Hear recording={recordingOf.lesson(lesson)} speak={speak} />
        <BackToPlay />
      </div>
    </>
  );
}
function Gather({ site }: { site: number }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const canGather = kingdom.canGather(site);
  return (
    <Do name="gather" isGold disabled={!canGather} onClick={() => kingdom.gather()}>
      {kingdom.isAirborne
        ? texts.landFirst
        : canGather
          ? `${texts.gather} ${purseOf(SITES[site]?.goods ?? [0, 0, 0])}`
          : texts.refills}
    </Do>
  );
}
function Errand({ site }: { site: number }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const companion = site - SITE.lina;
  const name = texts.sites[site];
  return (
    <>
      <div className="speaker">
        <i style={{ backgroundPosition: `${companion * 50}% center` }} />
        <div>
          <b>{name}</b> ·{" "}
          <span lang="de" dir="ltr">
            {ERRAND_LINES[companion]}
          </span>
          <br />
          {texts.errands[companion]}
        </div>
      </div>
      <p>
        {name} · {texts.visit} {ERRANDS[companion]?.map((gate) => texts.sites[gate]).join(" + ")}
      </p>
      {kingdom.realm.quests.includes(site) ? (
        "✓"
      ) : (
        <Do name="claim" isGold disabled={!kingdom.canClaim(site)} onClick={() => kingdom.claimErrand()}>
          {texts.claim} {purseOf(ERRAND_REWARD)}
        </Do>
      )}
    </>
  );
}
function Province({ province }: { province: number }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { realm, isAirborne } = kingdom;
  const level = realm.levels[province] ?? 0;
  const cost = PROVINCE_COSTS[level];
  return (
    <>
      <div className="order">
        <DragonFace dragon={(province + 1) % 4} />
        <div>
          {texts.sites[SITE.provinces + province]} · {level}/2
          <br />
          {texts.provinces[province]}
          <br />🪙 {realm.gold} · {purseOf(realm.bag)}
        </div>
      </div>
      {!realm.free[province] ? (
        <Do name="fight" isGold disabled={Boolean(kingdom.fight) || isAirborne} onClick={() => kingdom.liberate()}>
          {texts.liberate}
        </Do>
      ) : cost && level < MAX_PROVINCE_LEVEL ? (
        <Do
          name="restore"
          isGold
          disabled={Boolean(kingdom.fight) || isAirborne || !canPay(realm, cost.goods) || realm.gold < cost.gold}
          onClick={() => kingdom.buildUpProvince()}
        >
          {texts.buildUp} {purseOf(cost.goods)} 🪙 {cost.gold}
        </Do>
      ) : (
        "✓"
      )}
    </>
  );
}

export function Journal() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { language } = useLanguage();
  const { known } = kingdom.realm;
  return (
    <>
      <h2>
        {texts.journal} · {known.length}/{LESSONS.length}
      </h2>
      <div className="row">
        <BackToPlay />
        <Do name="nav" onClick={() => kingdom.open("destinations")}>
          {texts.destinations}
        </Do>
      </div>
      {known.map((lesson) => (
        <div key={lesson} className="entry">
          <Do name={`read${lesson}`} onClick={() => kingdom.openLesson(lesson)}>
            {LESSONS[lesson]?.word.de}
          </Do>{" "}
          {LESSONS[lesson]?.word[language]}
        </div>
      ))}
    </>
  );
}

export function Destinations() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { world, realm, destination } = kingdom;
  return (
    <>
      <h2>{texts.setWaypoint}</h2>
      <p>{texts.instructions}</p>
      {kingdom.canWarp && (
        <>
          <h3>{texts.fastTravel}</h3>
          <div className="grid">
            {GATES.map((_, i) => (
              <Do key={texts.sites[i + 1]} name={`warp${i + 1}`} isGold onClick={() => kingdom.warpTo(i + 1)}>
                {texts.sites[i + 1]}
              </Do>
            ))}
          </div>
        </>
      )}
      <div className="grid">
        {SITES.map(({ place: [x, z] }, site) => (
          <Do
            key={texts.sites[site]}
            name={`to${site}`}
            isGold={site === destination}
            onClick={() => kingdom.headTo(site)}
          >
            {texts.sites[site]} {realm.visits.includes(site) && "✓"}
            <br />
            {Math.round(Math.hypot(x - world.x, z - world.z))} m
          </Do>
        ))}
      </div>
      <div className="row">
        <BackToPlay />
      </div>
    </>
  );
}

export function Saga({ speak }: { speak: Speak }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { language } = useLanguage();
  const { realm, world } = kingdom;
  const { chapter } = realm;
  const order = ORDERS[chapter];
  const canFly = !kingdom.fight && world.isMounted;
  return (
    <>
      <div className="row">
        <BackToPlay />
        <b>
          🪙 {realm.gold} · {purseOf(realm.bag)}
        </b>
      </div>
      <div className="order">
        <DragonFace dragon={realm.breed} />
        <div>
          <small>
            {texts.dragons[realm.breed]?.name} · {Math.min(chapter + 1, ORDERS.length)} / {ORDERS.length}
          </small>
          {order ? (
            <>
              <German>{order.de}</German>
              <details key={chapter}>
                <summary>{texts.hint}</summary>
                {order[language]}
              </details>
            </>
          ) : (
            <h2>{texts.united}</h2>
          )}
        </div>
      </div>
      {order && (
        <div className="row">
          <Hear recording={recordingOf.order(chapter)} speak={speak} />
          <NextStep canFly={canFly} />
        </div>
      )}
      <h3>{texts.dragonsTitle}</h3>
      <div className="brood">
        {texts.dragons.map(({ name, gift }, dragon) => (
          <Do
            key={name}
            name={`breed${dragon}`}
            disabled={Boolean(kingdom.fight) || !canRide(realm, dragon)}
            onClick={() => kingdom.ride(dragon)}
          >
            <DragonFace dragon={dragon} />
            <b>
              {name} {dragon === realm.breed && "✓"}
            </b>
            <br />
            {canRide(realm, dragon) ? gift : `🔒 ${texts.sites[SITE.provinces - 1 + dragon]}`}
          </Do>
        ))}
      </div>
      <h3>{texts.market}</h3>
      <div className="row">
        <Do name="sell" disabled={realm.bag[2] < 3} onClick={() => kingdom.sellFood()}>
          🌾 3 → 🪙 5
        </Do>
        <Do name="wood" disabled={realm.gold < 4} onClick={() => kingdom.buy([5, 0, 0])}>
          🪙 4 → 🪵 5
        </Do>
        <Do name="stone" disabled={realm.gold < 4} onClick={() => kingdom.buy([0, 5, 0])}>
          🪙 4 → ◆ 5
        </Do>
      </div>
      <p>{texts.autoFlight}</p>
      <div className="grid">
        {PROVINCES.map((_, province) => {
          const site = SITE.provinces + province;
          return (
            <Do key={site} name={`fly${site}`} disabled={!canFly} onClick={() => kingdom.flyTo(site)}>
              {texts.sites[site]} · {realm.levels[province]}/2
            </Do>
          );
        })}
      </div>
      <BackToPlay />
    </>
  );
}
/** The reward of an order, or the way to do it. */
function NextStep({ canFly }: { canFly: boolean }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { realm } = kingdom;
  const to = ORDER_GOALS[realm.chapter]?.to;
  if (isOrderDone(realm))
    return (
      <Do name="reward" isGold onClick={() => kingdom.claimOrder()}>
        ✓ +6 🪙 {purseOf(ORDER_REWARD)}
      </Do>
    );
  if (typeof to === "number")
    return (
      <Do name={`fly${to}`} isGold disabled={!canFly} onClick={() => kingdom.flyTo(to)}>
        ➤ {texts.sites[to]}
      </Do>
    );
  if (to === "build")
    return (
      <Do name="build" isGold disabled={Boolean(kingdom.fight)} onClick={() => kingdom.openBuilding()}>
        {texts.build}
      </Do>
    );
  if (to === "raid")
    return (
      <Do name="raid" isGold disabled={Boolean(kingdom.fight)} onClick={() => kingdom.openInPeace("defence")}>
        ⚔ {texts.raid} {realm.wave + 1}
      </Do>
    );
}

/** From where the next raid comes. */
const SIDES = ["↓ S", "→ E", "↑ N", "← W"];
export function Defence() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { realm } = kingdom;
  return (
    <>
      <h2>{texts.defend}</h2>
      <p>{texts.defendHelp}</p>
      <p>
        ♥ {realm.health} / {maxHealth(realm)}　 ⚔ {raidersIn(realm.wave)}　 {SIDES[realm.wave % 4]}
      </p>
      <div className="row">
        <Do name="invade" isGold onClick={() => kingdom.callRaid()}>
          {texts.callWave}
        </Do>
        <BackToPlay />
      </div>
    </>
  );
}

export function Briefing() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { realm } = kingdom;
  const { armour, power, support, repair } = kitOf(realm);
  return (
    <>
      <small>DRACHENREICH　✦　VOLTAR</small>
      <h1>{texts.stormThrone}</h1>
      <p>{texts.stormStory}</p>
      <p>{texts.stormHelp}</p>
      <b dir="ltr">
        {texts.dragons[realm.breed]?.name}　🛡 {armour}　⚔ {power}+{support}　✚ {repair}
      </b>
      <div className="row">
        <Do name="normal" isGold onClick={() => kingdom.startDuel(false)}>
          {texts.challenge}
        </Do>
        <Do name="elite" disabled={!realm.wins} onClick={() => kingdom.startDuel(true)}>
          {texts.elite}
          {!realm.wins && " 🔒"}
        </Do>
      </div>
      {realm.wins > 0 && (
        <>
          <h3>{texts.chooseRelic}</h3>
          <div className="grid">
            {[RELIC.wind, RELIC.ember, RELIC.crown].map((relic) => (
              <Do
                key={relic}
                name={`relic${relic}`}
                isGold={realm.relic === relic}
                onClick={() => kingdom.chooseRelic(relic)}
              >
                {realm.relic === relic && "✓ "}
                {texts.relics[relic - 1]}
              </Do>
            ))}
          </div>
        </>
      )}
      <div className="row">
        <BackToPlay />
        <span>
          ♛ {realm.wins}　★ {realm.best}
        </span>
      </div>
    </>
  );
}
export function DuelPause() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  return (
    <>
      <h2>{texts.stormThrone}</h2>
      <div className="row">
        <Do name="resume" isGold onClick={() => kingdom.resumeDuel()}>
          {texts.resume}
        </Do>
        <Do name="retreat" onClick={() => kingdom.leaveDuel()}>
          {texts.withdraw}
        </Do>
      </div>
    </>
  );
}
interface VerdictProps {
  isWon: boolean;
  dodged: number;
  turns: number;
  gold: number;
}
export function Verdict({ isWon, dodged, turns, gold }: VerdictProps) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  return (
    <>
      <small>VOLTAR　/　{texts.stormThrone}</small>
      <h2>{isWon ? texts.routeIsSafe : texts.withdrew}</h2>
      <p>
        {texts.dodges}　{dodged}/{turns}　{isWon && `🪙 +${gold}`}
      </p>
      <div className="row">
        <Do name="storm" isGold onClick={() => kingdom.openInPeace("briefing")}>
          {isWon ? texts.toRelics : texts.newRun}
        </Do>
        <BackToPlay />
      </div>
    </>
  );
}
