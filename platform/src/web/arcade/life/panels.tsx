import type { ReactNode } from "react";
import { Overlay } from "../overlay";
import { useStore } from "../store";
import { useStoryText } from "../use-story-text";
import { LEVELS, type Life, showsTranslation, signed, speedFor } from "./episode";
import { Entry, Meaning, useEpisode, useMoney } from "./life-context";

const PANELS = {
  journal: Journal,
  people: People,
  map: CityMap,
  tasks: Checklist,
  wallet: Wallet,
  settings: Settings,
};
export type PanelName = keyof typeof PANELS;
const SYMBOLS: Record<PanelName, string> = {
  journal: "📓",
  people: "👥",
  map: "🗺",
  tasks: "☑",
  wallet: "💶",
  settings: "⚙",
};
const NOTHING = <li>–</li>;

export function SidePanel({ name, onClose }: { name: PanelName; onClose: () => void }) {
  const { life, texts } = useEpisode();
  const Content = PANELS[name];
  return (
    <Overlay label={texts[name]} onClose={onClose}>
      <div className="gbox wide gpanelbox">
        <h2>
          {SYMBOLS[name]} {texts[name]}
        </h2>
        {life && <Content life={life} />}
        <div className="gactions sticky -bottom-4.5 bg-[#0F1628] py-3">
          <button type="button" className="abtn" data-x data-first onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </Overlay>
  );
}
/** The buttons of the bar. The case has no money. */
export function PanelButtons({ onOpen }: { onOpen: (name: PanelName) => void }) {
  const { game, texts } = useEpisode();
  return (Object.keys(PANELS) as PanelName[])
    .filter((name) => name !== "wallet" || game === "germanlife")
    .map((name) => (
      <button
        key={name}
        type="button"
        className="ib"
        data-p={name}
        aria-label={texts[name]}
        onClick={() => onOpen(name)}
      >
        {SYMBOLS[name]}
      </button>
    ));
}

interface PanelProps {
  life: Life;
}

function Journal({ life: { journal, clues, learned } }: PanelProps) {
  const { texts } = useEpisode();
  return (
    <>
      <ul className="gj">
        {journal.length
          ? journal.map((entry, i) => (
              <li key={i}>
                <small>
                  {texts.day} {entry.day} · {texts.blocks[entry.block]}
                </small>
                <span lang="de">{entry.de}</span>
                <Meaning text={entry} />
              </li>
            ))
          : NOTHING}
      </ul>
      <h3>🔎 {texts.clues}</h3>
      <p>{clues.length}</p>
      <h3>📘 {texts.learned}</h3>
      <ul className="gj">
        {learned.length
          ? learned.map((phrase) => (
              <li key={phrase.de}>
                <Entry text={phrase} />
              </li>
            ))
          : NOTHING}
      </ul>
    </>
  );
}

function People({ life: { rel, flags } }: PanelProps) {
  const { episode, picture, texts } = useEpisode();
  const { own } = useStoryText();
  const isMet = (id: string) =>
    Boolean(rel[id] || flags[`met_${id}`] || (id === "lina" && (flags.told_lina || flags.silent_lina)));
  return (
    <div className="gppl">
      {episode.people.map((person) => {
        const value = rel[person.id] ?? 0;
        return !person.locked && isMet(person.id) ? (
          <div key={person.id} className="gpp">
            <img src={picture(person.img)} alt={person.name} />
            <b>{person.name}</b>
            <small>{own(person)}</small>
            <span className="grel" aria-hidden="true">
              <i style={{ "--v": `${(value + 10) * 5}%` }} />
            </span>
            <small>
              {texts.relationship}: {signed(value)}
            </small>
          </div>
        ) : (
          <div key={person.id} className="gpp lock">
            <img src={picture(person.img)} alt="" />
            <b>?</b>
            <small>{texts.notMet}</small>
          </div>
        );
      })}
    </div>
  );
}

function CityMap() {
  const { game, episode, picture, texts } = useEpisode();
  const { meaning } = useStoryText();
  return (
    <>
      <div className="gmap">
        <img src={picture(episode.map.img)} alt="" />
        {episode.map.places.map((place) => {
          const isHere = place.id === "house";
          return (
            <span
              key={place.id}
              className={`gmp${isHere ? " here" : ""}`}
              style={{ left: `${place.x}%`, top: `${place.y}%` }}
            >
              <b lang="de">{place.de}</b>
              <small>{meaning(place)}</small>
              {isHere && <em>● {texts.here}</em>}
            </span>
          );
        })}
      </div>
      <p className="gsmall">{game === "last60" ? texts.city : "Rheinstadt (fiktiv)"}</p>
    </>
  );
}

function Checklist({ life: { check, deadlines } }: PanelProps) {
  const { episode, picture, texts } = useEpisode();
  const { meaning } = useStoryText();
  return (
    <>
      <div className="gtasks" style={{ backgroundImage: `url('${picture(episode.checkimg)}')` }}>
        <ul>
          {episode.checklist.map((task) => {
            const state = check[task.id] ?? "none";
            return (
              <li key={task.id} className={state}>
                <span aria-hidden="true">{{ done: "✔", open: "☐", none: "·" }[state]}</span>
                <b lang="de">{task.de}</b>
                <small>{meaning(task)}</small>
              </li>
            );
          })}
        </ul>
      </div>
      <h3>⏳ {texts.deadlines}</h3>
      <ul className="gj">
        {deadlines.length
          ? deadlines.map((deadline) => (
              <li key={deadline.id}>
                <b>
                  {texts.day} {deadline.day} · {texts.blocks[deadline.block]}
                </b>{" "}
                <span lang="de">{deadline.de}</span> <small>{meaning(deadline)}</small>
              </li>
            ))
          : NOTHING}
      </ul>
    </>
  );
}

function Wallet({ life: { money, expenses, inv } }: PanelProps) {
  const { episode, texts } = useEpisode();
  const { meaning } = useStoryText();
  const toMoney = useMoney();
  return (
    <>
      <p className="gbig">{toMoney(money)}</p>
      <p className="gsmall">{texts.fictional}</p>
      <h3>{texts.expenses}</h3>
      <ul className="gj">
        {expenses.length
          ? expenses.map((expense) => (
              <li key={expense.de}>
                <b>{toMoney(expense.amount)}</b> {texts.every[expense.every] ?? expense.every} ·{" "}
                <span lang="de">{expense.de}</span>
              </li>
            ))
          : NOTHING}
      </ul>
      <h3>{texts.items}</h3>
      <ul className="gj">
        {inv.map((id) => {
          const item = episode.items[id];
          return (
            <li key={id}>
              {item ? (
                <>
                  <span lang="de">{item.de}</span> <small>{meaning(item)}</small>
                </>
              ) : (
                id
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Choice({
  name,
  label,
  value,
  options,
  onChoose,
}: {
  name: string;
  label: string;
  value: string | number;
  options: [value: string | number, label: ReactNode][];
  onChoose: (value: string) => void;
}) {
  return (
    <label>
      {label}
      <select data-k={name} value={value} onChange={(event) => onChoose(event.currentTarget.value)}>
        {options.map(([option, text]) => (
          <option key={option} value={option}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}
function Settings({ life }: PanelProps) {
  const { story, game, preferences, texts } = useEpisode();
  const { caps, size, timer, motion, vol } = useStore(preferences);
  const onOff = (off = texts.off): [string, string][] => [
    ["1", texts.on],
    ["0", off],
  ];
  const plain = (values: (string | number)[]) =>
    values.map((value): [string | number, string] => [value, String(value)]);
  return (
    <div className="gform">
      <Choice
        name="level"
        label={texts.level}
        value={life.level}
        options={plain(LEVELS)}
        onChoose={(level) => story.setPreference({ level })}
      />
      <Choice
        name="tr"
        label={texts.translation}
        value={showsTranslation(life) ? "1" : "0"}
        options={onOff()}
        onChoose={(value) => story.setPreference({ tr: value === "1" })}
      />
      <Choice
        name="speed"
        label={texts.speed}
        value={speedFor(life)}
        options={plain([0.8, 0.9, 1])}
        onChoose={(speed) => story.setPreference({ speed: Number(speed) })}
      />
      <Choice
        name="caps"
        label={texts.showText}
        value={caps}
        options={[
          ["auto", "auto"],
          ["show", texts.on],
          ["hide", texts.off],
        ]}
        onChoose={(value) => preferences.set({ caps: value as typeof caps })}
      />
      <Choice
        name="size"
        label={texts.textSize}
        value={size}
        options={plain([1, 1.15, 1.3])}
        onChoose={(value) => preferences.set({ size: Number(value) })}
      />
      {game === "last60" && (
        <Choice
          name="timer"
          label={texts.timer}
          value={timer ? "1" : "0"}
          options={onOff(texts.untimed)}
          onChoose={(value) => preferences.set({ timer: value === "1" })}
        />
      )}
      <Choice
        name="motion"
        label={texts.motion}
        value={motion ? "1" : "0"}
        options={onOff()}
        onChoose={(value) => preferences.set({ motion: value === "1" })}
      />
      <label>
        {texts.sound}
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={vol}
          data-k="vol"
          onChange={(event) => preferences.set({ vol: Number(event.currentTarget.value) })}
        />
      </label>
    </div>
  );
}
