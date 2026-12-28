import { Fragment, type ReactNode, useState } from "react";
import { useTexts } from "../../lib/language";
import { useMessages } from "../messages";
import { Overlay } from "../overlay";
import { useStore } from "../store";
import type { Translated } from "../story";
import { useStoryText } from "../use-story-text";
import type { Card, Choice, Comparison, Inspection, Interview, JudgedTask, Matching, Ordering } from "./stage";
import { stageSounds } from "./stage-sounds";
import { click, German, GermanParagraph, useStage } from "./stage-text";
import { STAGE_TEXTS } from "./texts";

interface TaskProps<Task> {
  step: Task;
  submit: (answer: string) => void;
  /** The button for a hint, which stands in the bar of every task. */
  hint: ReactNode;
}

/** A task the server judges: it stays until it is solved or no attempt is left. */
export function TaskBox({
  step,
  onSubmit,
}: {
  step: JudgedTask;
  /** Resolves when the player has seen what the answer was worth. */
  onSubmit: (answer: string, hints: number) => Promise<void>;
}) {
  const texts = useTexts(STAGE_TEXTS);
  const { notify } = useMessages();
  const { meaning } = useStoryText();
  const { preferences } = useStage();
  const { tr } = useStore(preferences);
  const [isWaiting, setWaiting] = useState(false);
  const [usedHints, setUsedHints] = useState(0);

  const submit = async (answer: string) => {
    if (isWaiting) return;
    stageSounds.play("stamp");
    setWaiting(true);
    await onSubmit(answer, usedHints);
    setWaiting(false);
  };
  const showHint = () => {
    const next = step.hints[usedHints];
    if (!next) return notify(texts.noHint);
    setUsedHints(usedHints + 1);
    stageSounds.play("note");
    notify(tr ? `${next.de} – ${meaning(next)}` : next.de);
  };
  const hint = step.hints.length > 0 && (
    <button type="button" className="abtn ghost sm" onClick={showHint}>
      💡 {texts.hint}
    </button>
  );
  const props = { submit, hint };
  return (
    <div className={`lbox${isWaiting ? " dim" : ""}`}>
      {step.ask && (
        <div className="lask">
          <GermanParagraph text={step.ask} />
        </div>
      )}
      {step.type === "inspect" && <InspectionTask step={step} {...props} />}
      {step.type === "compare" && <ComparisonTask step={step} {...props} />}
      {step.type === "choice" && <ChoiceTask step={step} {...props} />}
      {step.type === "order" && <OrderingTask step={step} {...props} />}
      {step.type === "match" && <MatchingTask step={step} {...props} />}
    </div>
  );
}

function Bar({
  hint,
  label,
  isReady,
  onClick,
}: {
  hint: ReactNode;
  label: string;
  isReady: boolean;
  onClick: () => void;
}) {
  return (
    <div className="lbar">
      {hint}
      <button type="button" className="abtn" data-p disabled={!isReady} onClick={onClick}>
        ⚖ {label}
      </button>
    </div>
  );
}

/** Which piece of evidence answers the question? */
function InspectionTask({ step: { cards }, submit, hint }: TaskProps<Inspection>) {
  const texts = useTexts(STAGE_TEXTS);
  const { folder } = useStage();
  const [picked, setPicked] = useState<string>();
  const [open, setOpen] = useState<Card>();
  const present = () => picked && submit(picked);
  return (
    <>
      <div className="lcards">
        {cards.map((card, i) => (
          <button
            key={card.id}
            type="button"
            className={`lcard${picked === card.id ? " sel" : ""}`}
            data-c={card.id}
            style={{ "--r": `${(i - (cards.length - 1) / 2) * 4}deg` }}
            onClick={() => {
              stageSounds.play("paper");
              setPicked(card.id);
              setOpen(card);
            }}
          >
            <span className="lci" style={{ backgroundImage: `url('${folder}${card.img}.webp')` }} />
            <German text={card.title} as="b" />
          </button>
        ))}
      </div>
      <Bar hint={hint} label={texts.present} isReady={Boolean(picked)} onClick={present} />
      {open && (
        <Panel
          title={open.title.de}
          onClose={() => setOpen(undefined)}
          action={
            <button
              type="button"
              className="abtn"
              onClick={() => {
                setOpen(undefined);
                present();
              }}
            >
              ⚖ {texts.present}
            </button>
          }
        >
          <div className="lev">
            <img src={`${folder}${open.img}.webp`} alt="" />
            <div>
              <div className="ldoc stamp">
                <div className="ldh" lang="de">
                  {open.title.de}
                </div>
                {open.doc.map((line) => (
                  <GermanParagraph key={line.de} text={line} />
                ))}
              </div>
            </div>
          </div>
        </Panel>
      )}
    </>
  );
}

/** Which line of the documents does not fit? */
function ComparisonTask({ step: { docs }, submit, hint }: TaskProps<Comparison>) {
  const texts = useTexts(STAGE_TEXTS);
  const [picked, setPicked] = useState<string>();
  return (
    <>
      <div className="ldocs">
        {docs.map(({ id, title, lines }) => (
          <div key={id} className="ldoc">
            <div className="ldh" lang="de">
              {id} · {title.de}
            </div>
            {lines.map((line) => (
              <button
                key={line.id}
                type="button"
                className={`ldl${picked === line.id ? " sel" : ""}`}
                data-l={line.id}
                onClick={() => {
                  click();
                  setPicked(line.id);
                }}
              >
                <German text={line} />
              </button>
            ))}
          </div>
        ))}
      </div>
      <Bar hint={hint} label={texts.check} isReady={Boolean(picked)} onClick={() => picked && submit(picked)} />
    </>
  );
}

function ChoiceTask({ step: { opts }, submit, hint }: TaskProps<Choice>) {
  return (
    <>
      <div className="lopts">
        {opts.map((option, i) => (
          <button key={option.id} type="button" className="lopt" data-o={option.id} onClick={() => submit(option.id)}>
            <span className="lol">{String.fromCharCode(65 + i)}</span>
            <span>
              <German text={option} />
            </span>
          </button>
        ))}
      </div>
      <div className="lbar">{hint}</div>
    </>
  );
}

function OrderingTask({ step: { items }, submit, hint }: TaskProps<Ordering>) {
  const texts = useTexts(STAGE_TEXTS);
  const [order, setOrder] = useState(() => items.map(({ id }) => id));
  const [dragged, setDragged] = useState<string>();
  const move = (from: number, to: number) => {
    const [id] = order.slice(from, from + 1);
    if (!id || to < 0 || to >= order.length) return;
    const others = order.filter((other) => other !== id);
    setOrder([...others.slice(0, to), id, ...others.slice(to)]);
  };
  const arrow = (index: number, step: -1 | 1) => (
    <button
      type="button"
      {...(step < 0 ? { "data-up": index } : { "data-dn": index })}
      aria-label={step < 0 ? "↑" : "↓"}
      disabled={!order[index + step]}
      onClick={() => {
        click();
        move(index, index + step);
      }}
    >
      {step < 0 ? "▲" : "▼"}
    </button>
  );
  return (
    <>
      <p className="lmuted">{texts.orderText}</p>
      <ol className="lord">
        {order.map((id, i) => {
          const item = items.find((other) => other.id === id);
          if (!item) return null;
          return (
            <li
              key={id}
              draggable
              data-id={id}
              onDragStart={() => setDragged(id)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => {
                stageSounds.play("paper");
                if (dragged) move(order.indexOf(dragged), i);
              }}
            >
              <span className="lnum2">{i + 1}</span>
              <span className="lot">
                <German text={item} />
              </span>
              <span className="lmv">
                {arrow(i, -1)}
                {arrow(i, 1)}
              </span>
            </li>
          );
        })}
      </ol>
      <Bar hint={hint} label={texts.check} isReady onClick={() => submit(order.join(","))} />
    </>
  );
}

function MatchingTask({ step: { left, right }, submit, hint }: TaskProps<Matching>) {
  const texts = useTexts(STAGE_TEXTS);
  const [pairs, setPairs] = useState<ReadonlyMap<string, string>>(new Map());
  const [picked, setPicked] = useState<string>();
  const pairWith = (id: string) => {
    if (!picked) return;
    stageSounds.play("paper");
    setPairs(new Map([...[...pairs].filter(([own, other]) => own !== picked && other !== id), [picked, id]]));
    setPicked(undefined);
  };
  return (
    <>
      <p className="lmuted">{texts.matchText}</p>
      <div className="lmatch">
        <div>
          {left.map((item) => {
            const partner = pairs.get(item.id);
            return (
              <button
                key={item.id}
                type="button"
                className={`lml${picked === item.id ? " sel" : ""}${partner ? " paired" : ""}`}
                data-ml={item.id}
                onClick={() => {
                  click();
                  setPicked(item.id);
                }}
              >
                <German text={item} />
                {partner && <em>→ {partner.toUpperCase()}</em>}
              </button>
            );
          })}
        </div>
        <div>
          {right.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`lmr${[...pairs.values()].includes(item.id) ? " paired" : ""}`}
              data-mr={item.id}
              onClick={() => pairWith(item.id)}
            >
              <b>{item.id.toUpperCase()}</b> <German text={item} />
            </button>
          ))}
        </div>
      </div>
      <Bar
        hint={hint}
        label={texts.check}
        isReady={pairs.size === left.length}
        onClick={() => submit([...pairs].map((pair) => pair.join("=")).join(","))}
      />
    </>
  );
}

/** The questions of an interview; enough of them have to be asked before it can end. */
export function InterviewBox({
  step: { qs, need = qs.length },
  asked,
  onAsk,
}: {
  step: Interview;
  asked: readonly string[];
  /** Undefined while an answer is spoken. */
  onAsk: ((question: string | "end") => void) | undefined;
}) {
  const texts = useTexts(STAGE_TEXTS);
  return (
    <div className={`lbox lint${onAsk ? "" : " dim"}`}>
      <div className="lqs">
        {qs.map(({ id, q }) => (
          <button
            key={id}
            type="button"
            className={`lq${asked.includes(id) ? " done" : ""}`}
            data-q={id}
            onClick={() => onAsk?.(id)}
          >
            <German text={q} />
          </button>
        ))}
      </div>
      <div className="lbar">
        <span className="lmuted">
          {texts.askAtLeast(need)} · {asked.length}/{qs.length}
        </span>
        <button type="button" className="abtn" data-end disabled={asked.length < need} onClick={() => onAsk?.("end")}>
          {texts.endInterview} ▸
        </button>
      </div>
    </div>
  );
}

export function Panel({
  title,
  action,
  onClose,
  children,
}: {
  title: string;
  action?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}) {
  const texts = useTexts(STAGE_TEXTS);
  return (
    <Overlay label={title} onClose={onClose}>
      <div className="solve lpanel">
        <h2>{title}</h2>
        {children}
        <div className="ovbar">
          {action}
          <button type="button" className="abtn" data-x data-first onClick={onClose}>
            {texts.close}
          </button>
        </div>
      </div>
    </Overlay>
  );
}

export function Why({ text }: { text: Translated }) {
  const texts = useTexts(STAGE_TEXTS);
  return (
    <div className="lwhy">
      <b>{texts.why}</b>
      <GermanParagraph text={text} />
    </div>
  );
}

export function WordList({ items }: { items: Translated[] }) {
  const { meaning } = useStoryText();
  return items.map((item) => (
    <Fragment key={item.de}>
      <li>
        <b lang="de">{item.de}</b> <small>{meaning(item)}</small>
      </li>
    </Fragment>
  ));
}
