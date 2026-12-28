import { timestamp } from "../../shared/values";
import { apply, applyIf, holds, surprises } from "./life";
import type { Beat, Episode, Life, Progress } from "./types";

export const ACTIONS = ["next", "inspect", "say", "decide", "finish", "answer", "hint"] as const;
type ActionName = (typeof ACTIONS)[number];

interface Action {
  name: ActionName;
  /** The place, answer or option the player chose. */
  id: string;
  /** The beat the player saw; empty: not sent. */
  at: string;
  /** timed: nothing was chosen before the time was over */
  late: boolean;
}

interface Scene {
  life: Life;
  episode: Episode;
  progress: Progress;
  beat: Beat;
  action: Action;
}
/** What the page learns besides the new life, or why the action does not fit. */
type Outcome = Record<string, unknown> | string;

const TASKS = ["quiz", "order", "type"];
const TRIES = 3;
/** Sent instead of an answer: after three tries the solution is shown and the story goes on. */
const REVEAL = "_reveal";
const WRONG = "wrong";

/** The next beat whose condition holds; beats with a condition are branches. */
function nextBeat(episode: Episode, life: Life, from: number): number {
  const at = episode.beats.findIndex((beat, index) => index >= from && holds(beat.when, life, episode.id));
  return at < 0 ? episode.beats.length - 1 : at;
}

const goOn = ({ episode, life, progress }: Scene) => {
  progress.i = nextBeat(episode, life, progress.i + 1);
};

/** Spelling that does not matter: case, spaces, punctuation and ä/ae, ö/oe, ü/ue, ß/ss. */
const spelling = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFC")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[.!?,;:„“"'«»]/g, "")
    .replace(/\s+/g, " ")
    .trim();

function question(progress: Progress, beat: Beat) {
  progress.q ??= {};
  progress.q[beat.id] ??= { tries: 0, hint: false };
  return progress.q[beat.id] as NonNullable<Progress["q"]>[string];
}

function next(scene: Scene): Outcome {
  const { life, episode, progress, beat } = scene;
  if (beat.kind === "explore") {
    const seen = progress.seen.filter((place) => place.startsWith(`${beat.id}:`)).length;
    if (seen < (beat.need ?? 0)) return "explore";
  } else if (beat.kind === "shot") {
    apply(life, beat.fx, episode.id);
    for (const more of beat.fx_if ?? []) applyIf(life, more, episode.id);
  } else return WRONG;
  goOn(scene);
  return {};
}

function inspect({ life, episode, progress, beat, action }: Scene): Outcome {
  const places = beat.kind === "explore" ? (beat.spots ?? []) : beat.hot ? [beat.hot] : [];
  const place = places.find(({ id }) => id === action.id);
  if (!place) return WRONG;
  const name = `${beat.id}:${place.id}`;
  if (!progress.seen.includes(name)) {
    progress.seen.push(name);
    apply(life, place.fx, episode.id);
  }
  return {};
}

function say(scene: Scene): Outcome {
  const { life, episode, progress, beat, action } = scene;
  const options = beat.kind === "talk" ? (beat.opts ?? []) : [];
  const option = options.find(({ id, when }) => id === action.id && holds(when, life, episode.id));
  if (!option) return WRONG;
  progress.said[beat.id] ??= [];
  const said = progress.said[beat.id] ?? [];
  if (!said.includes(option.id)) {
    said.push(option.id);
    apply(life, option.fx, episode.id);
  }
  if (!option.keep) {
    progress.choice[beat.id] = option.id;
    if (option.goto)
      progress.i = Math.max(
        0,
        episode.beats.findIndex(({ id }) => id === option.goto),
      );
    else goOn(scene);
  }
  return { said: option.id };
}

/** Whether the answer to a language task is right; null when it is none of the options. */
function isRight(beat: Beat, answer: string): boolean | null {
  if (beat.kind === "order") return answer === (beat.answer ?? []).join(",");
  if (beat.kind === "type") return (beat.accept ?? []).some((accepted) => spelling(accepted) === spelling(answer));
  const option = (beat.opts ?? []).find(({ id }) => id === answer);
  return option ? Boolean(option.ok) : null;
}

/** A language task, judged with the episode file only the server holds. */
function answer(scene: Scene): Outcome {
  const { life, episode, progress, beat, action } = scene;
  if (!TASKS.includes(beat.kind)) return WRONG;
  const task = question(progress, beat);
  const reveals = action.id === REVEAL;
  const right = reveals ? false : isRight(beat, action.id);
  if (right === null) return WRONG;
  if (reveals) {
    if (task.tries < TRIES) return WRONG;
    task.revealed = true;
  }
  if (right || task.revealed) {
    task.ok = right;
    task.pts = task.revealed ? 0 : Math.max(1, TRIES - task.tries - (task.hint ? 1 : 0));
    progress.pts = (progress.pts ?? 0) + task.pts;
    life.pts = (life.pts || 0) + task.pts;
    apply(life, beat.fx, episode.id);
    goOn(scene);
  } else {
    task.tries++;
    task.last = action.id.slice(0, 40);
    if (beat.tag) progress.review = [...new Set([...(progress.review ?? []), beat.tag])];
    apply(life, beat.fx_wrong ?? { stress: 1 }, episode.id);
  }
  return { right, tries: task.tries };
}

function hint({ progress, beat }: Scene): Outcome {
  if (!TASKS.includes(beat.kind) || !beat.hint) return WRONG;
  question(progress, beat).hint = true;
  return {};
}

function decide(scene: Scene): Outcome {
  const { life, episode, progress, beat, action } = scene;
  const options = beat.kind === "decide" || beat.kind === "timed" ? (beat.opts ?? []) : [];
  const option = options.find(({ id }) => id === action.id);
  if (!option) return WRONG;
  if (option.need?.money && life.money < option.need.money) return "money";
  if (beat.kind === "timed" && action.late && option.id === beat.timeout) {
    progress.late = [...new Set([...(progress.late ?? []), beat.id])];
  }
  apply(life, option.fx, episode.id);
  applyIf(life, option.plus, episode.id);
  progress.choice[beat.id] = option.id;
  goOn(scene);
  return {};
}

function finish({ progress, beat }: Scene): Outcome {
  if (beat.kind !== "recap") return WRONG;
  progress.done = true;
  progress.finished = timestamp();
  return {};
}

const PLAY: Record<ActionName, (scene: Scene) => Outcome> = { next, inspect, say, decide, finish, answer, hint };

/** Plays one action. The life is changed in place; a refused action may leave it half changed, so it is not saved. */
export function play(life: Life, episode: Episode, action: Action) {
  life.ev[episode.id] ??= surprises(life, episode);
  life.ep[episode.id] ??= {
    i: nextBeat(episode, life, 0),
    seen: [],
    said: {},
    choice: {},
    done: false,
    started: timestamp(),
  };
  const progress = life.ep[episode.id] as Progress;
  if (progress.done) return { refused: "done" };
  const beat = episode.beats[progress.i];
  if (!beat) return { refused: WRONG };
  // the action belongs to the beat the player saw: a second tab or a double tap may come after the story moved on
  const outcome =
    action.at && action.at !== beat.id ? "moved" : PLAY[action.name]({ life, episode, progress, beat, action });
  return typeof outcome === "string" ? { refused: outcome, beat: beat.id } : { beat: beat.id, outcome };
}
