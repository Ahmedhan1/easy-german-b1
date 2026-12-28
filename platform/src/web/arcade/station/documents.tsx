import type { ReactNode } from "react";
import { useTexts } from "../../lib/language";
import { useStoryText } from "../use-story-text";
import { type Chapter, type DocumentId, type Level, markWords } from "./chapter";
import { STATION_TEXTS } from "./texts";

/** German text whose glossary words can be tapped. */
export function MarkedText({ text, chapter }: { text: string; chapter: Chapter }) {
  return markWords(text, chapter.glossary).map((part) =>
    typeof part === "string" ? (
      part
    ) : (
      <button key={part.index} type="button" className="g" data-g={part.index}>
        {part.word}
      </button>
    ),
  );
}

export function DocumentPaper({
  id,
  chapter,
  level,
  isTranslated,
}: {
  id: DocumentId;
  chapter: Chapter;
  level: Level;
  isTranslated: boolean;
}) {
  const { own, helpLanguage } = useStoryText();
  const { title, [level]: lines } = chapter.docs[id];
  const translation = lines[helpLanguage] ?? lines.en;
  if (id === "map")
    return (
      <div className="paper map max-w-[640px]">
        <h2 lang="de" className="text-[20px] text-[#1D1A14]">
          {title.de}
        </h2>
        <p className="t">{own(title)}</p>
        <StationMap labels={lines.de} chapter={chapter} />
        {isTranslated && <p className="t mt-2.5">{translation.join(" · ")}</p>}
      </div>
    );
  return (
    <div className={`paper${id === "shift" ? " note2" : ""}`}>
      <h2 lang="de">{lines.de[0]}</h2>
      <p className="t">{own(title)}</p>
      {lines.de.slice(1).map((line, i) => (
        <div key={line}>
          <p lang="de">
            <MarkedText text={line} chapter={chapter} />
          </p>
          {isTranslated && (
            <p className="t" lang={helpLanguage}>
              {translation[i + 1]}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

const INK = "#1D1A14";
const PLATFORM_GAP = 52;

/** `labels`: the main hall and what else is written on the plan, in the order of the document. */
function StationMap({ labels, chapter }: { labels: string[]; chapter: Chapter }) {
  const { platforms, closure } = chapter.canon;
  const bottom = platforms.length * PLATFORM_GAP;
  const label = (
    x: number,
    y: number,
    text: ReactNode,
    style: { fontSize?: number; fontWeight?: number; fill?: string } = {},
  ) => (
    <text key={y} x={x} y={y} textAnchor="middle" fontSize={14} fill={INK} fontFamily="Inter" {...style}>
      {text}
    </text>
  );
  return (
    <svg viewBox="0 0 600 470" role="img" aria-label={labels.join(", ")}>
      <rect width="600" height="470" fill="#EFE8D6" />
      {platforms.map((platform, i) => {
        const y = 30 + i * PLATFORM_GAP;
        const isClosed = platform === closure.gleis;
        return (
          <g key={platform}>
            <rect
              x="40"
              y={y}
              width="420"
              height="20"
              rx="4"
              fill={isClosed ? "#C9B9A0" : "#D8CDB6"}
              stroke="#6B604E"
            />
            <text x="20" y={y + 15} fontFamily="JetBrains Mono,monospace" fontSize="16" fontWeight="700" fill={INK}>
              {platform}
            </text>
            {isClosed && <line x1="40" y1={y} x2="460" y2={y + 20} stroke="#9B1C1C" strokeWidth="3" />}
          </g>
        );
      })}
      <rect x="490" y="30" width="90" height={bottom - 32} rx="8" fill="#D8CDB6" stroke="#6B604E" />
      {label(535, 130, labels[1])}
      {label(535, 200, labels[4])}
      {label(535, 270, labels[3])}
      {label(535, bottom + 30, `⬇ ${labels[2]}`, { fontSize: 15, fontWeight: 700 })}
      {label(250, bottom + 40, labels[0], { fill: "#5D5648" })}
    </svg>
  );
}

/** The departures; with `onPick` a train can be chosen. */
export function DepartureBoard({
  chapter,
  level,
  time,
  picked,
  onPick,
}: {
  chapter: Chapter;
  level: Level;
  time: string;
  picked?: string | undefined;
  onPick?: (train: string) => void;
}) {
  const texts = useTexts(STATION_TEXTS);
  return (
    // biome-ignore lint/a11y/useSemanticElements: a board, not a part of a form
    <div className="board" role="group" aria-label={texts.board}>
      <h2>
        <span lang="de">Abfahrt · Departures</span>
        <span>{time}</span>
      </h2>
      <table>
        <thead>
          <tr>
            <th>Zeit</th>
            <th>Zug</th>
            <th>Ziel</th>
            <th>Gleis</th>
            <td />
          </tr>
        </thead>
        <tbody>
          {chapter.canon.timetable.map(({ id, ab, zug, ziel, gleis, info }) => (
            <tr
              key={id}
              {...(onPick && {
                className: `pick${picked === id ? " sel" : ""}`,
                "data-tr": id,
                tabIndex: 0,
                role: "button",
                "aria-pressed": picked === id,
                onClick: () => onPick(id),
                onKeyDown: (event) => {
                  if (event.key !== "Enter" && event.key !== " ") return;
                  event.preventDefault();
                  onPick(id);
                },
              })}
            >
              <td>{ab}</td>
              <td>{zug}</td>
              <td lang="de">{ziel}</td>
              <td>
                <span className="gl">{gleis}</span>
              </td>
              <td className="inf">{info === "change" && level === "a" && "⚠"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
