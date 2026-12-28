import { type ReactNode, useState } from "react";
import { RIDDLES, rankOfPuzzle, type Stage } from "./campaign";
import { followLight, newGrid, turned } from "./light";
import { Button, Card, MapButton, useDracheTexts } from "./screens";

interface PuzzleProps {
  stage: Stage;
  onSolved: (rank: number, moves: number) => void;
  onMap: () => void;
  onTap: () => void;
}
function Puzzle({
  stage,
  task,
  hint,
  onHint,
  onMap,
  children,
}: Pick<PuzzleProps, "stage" | "onMap"> & {
  task: string;
  hint: string | undefined;
  onHint: () => void;
  children: ReactNode;
}) {
  const texts = useDracheTexts();
  const kind = stage.kind === "riddle" ? 1 : 4;
  return (
    <Card>
      <small>
        {stage.index + 1} / 18 · {texts.stages[stage.index]}
      </small>
      <h2>{texts.stageKinds[kind]}</h2>
      <p>{task}</p>
      {children}
      {hint ? (
        <p>{hint}</p>
      ) : (
        <Button id="clue" onClick={onHint}>
          {texts.hint}
        </Button>
      )}
      <MapButton onMap={onMap} />
    </Card>
  );
}

/** Signs in the order that a German text gives away. */
export function Riddle({ stage, onSolved, onMap, onTap, onWrong }: PuzzleProps & { onWrong: () => void }) {
  const texts = useDracheTexts();
  const [given, setGiven] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [retries, setRetries] = useState(0);
  const [wasHelped, setHelped] = useState(false);
  const { order, clue } = RIDDLES[stage.realm] ?? { order: [], clue: "" };
  const shown = order.map((_, i) => order[(i + stage.realm + 1) % order.length] ?? "");
  function check() {
    if (order.join() === given.join()) return onSolved(rankOfPuzzle(moves, wasHelped, retries), moves);
    setRetries(retries + 1);
    setGiven([]);
    onWrong();
  }
  return (
    <Puzzle
      stage={stage}
      task={texts.orderSymbols}
      hint={wasHelped ? texts.riddles[stage.realm] : undefined}
      onHint={() => setHelped(true)}
      onMap={onMap}
    >
      <p lang="de" dir="ltr">
        {clue}
      </p>
      <p dir="ltr" className="runes">
        {order.map((_, i) => given[i] ?? "·").join("　")}
      </p>
      <div dir="ltr">
        {shown.map((sign, i) => (
          <Button
            key={sign}
            id={`glyph${i}`}
            disabled={given.includes(sign)}
            onClick={() => {
              setGiven([...given, sign]);
              setMoves(moves + 1);
              onTap();
            }}
          >
            {sign}
          </Button>
        ))}
      </div>
      <Button id="undo" onClick={() => setGiven(given.slice(0, -1))}>
        {texts.undo}
      </Button>
      <Button id="verify" look="gold" onClick={check}>
        {texts.confirm}
      </Button>
    </Puzzle>
  );
}

const ARROWS = "↑→↓←";
/** Tiles that are turned until the light gets from the upper left to the lower right. */
export function LightWay({ stage, onSolved, onMap, onTap }: PuzzleProps) {
  const texts = useDracheTexts();
  const [grid, setGrid] = useState(() => newGrid(stage.realm));
  const [moves, setMoves] = useState(0);
  const [wasHelped, setHelped] = useState(false);
  const { lit } = followLight(grid);
  function turn(tile: number) {
    const next = { ...grid, tiles: grid.tiles.map((ends, i) => (i === tile ? turned(ends) : ends)) };
    setGrid(next);
    setMoves(moves + 1);
    onTap();
    if (followLight(next).isThrough) onSolved(rankOfPuzzle(moves + 1, wasHelped, 0, grid), moves + 1);
  }
  return (
    <Puzzle
      stage={stage}
      task={texts.rotateTiles}
      hint={wasHelped ? texts.followGold : undefined}
      onHint={() => setHelped(true)}
      onMap={onMap}
    >
      <p dir="ltr" lang="de">
        Von links oben nach rechts unten.
      </p>
      <div dir="ltr" className="board" style={{ "--n": grid.size }}>
        {grid.tiles.map((ends, i) => (
          <button
            key={i}
            type="button"
            id={`pipe${i}`}
            aria-label={`${i + 1}: ${ends.map((end) => ARROWS[end]).join("")}`}
            className={`${lit.has(i) ? "lit" : ""} ${wasHelped && grid.path.includes(i) ? "path" : ""}`}
            onClick={() => turn(i)}
          >
            {ends.map((end) => (
              <i key={end} style={{ transform: `rotate(${end * 90}deg)` }} />
            ))}
          </button>
        ))}
      </div>
    </Puzzle>
  );
}
