import { ChapterVoices, recordingsIn } from "../chapter-voices";
import type { Messages } from "../messages";
import { hasQuickTasks } from "../quick-task";
import { type Gap, gapIn } from "../quick-task-words";
import { ask, askOnce, mediaFolder, NoConnection, newKey } from "../server";
import { Store } from "../store";
import { Voice } from "../voice";
import {
  type Beat,
  type Change,
  holds,
  type Life,
  picturesOf,
  progressIn,
  type ShotBeat,
  type Spot,
  type StoryLine,
  speedFor,
} from "./episode";
import type { OpenEpisode } from "./life-context";
import { lifeSounds } from "./life-sounds";

type Action = "next" | "inspect" | "say" | "decide" | "answer" | "hint" | "finish";

/** What is on the screen. A new visit starts its view afresh, also when the beat is the same. */
export interface Visit {
  count: number;
  beat: Beat;
  /** "intro": the title before the first action. */
  kind: Beat["kind"] | "intro";
  /** A spoken line whose missing word is asked for. */
  gap?: { line: StoryLine; gap: Gap };
}
export interface EpisodeStatus {
  life: Life | null;
  visit: Visit;
  save: "saved" | "saving" | "offline";
  /** What the last action changed. */
  change?: { count: number; change: Change };
  /** Something that is looked at from close up. */
  closeUp?: Spot;
}

const LAST_ATTEMPT = 5;
const MAX_WAIT_MS = 8000;
const PREPARED_BEATS = 3;
const SOUND_AFTER_MS = 400;
/** Every second film scene asks for a missing word; the chapters of the case have tasks of their own. */
const SCENES_PER_GAP = { germanlife: 2, last60: 4 };
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** An episode being played. The server decides what an action changes and which beat comes next. */
export class EpisodeStory {
  readonly status: Store<EpisodeStatus>;
  readonly #voice = new Voice();
  readonly #recordings: ChapterVoices;
  readonly #germanLines: string[];
  readonly #prepared = new Set<string>();
  readonly #stopVolume: () => void;
  #scenes = 0;
  #streak = 0;
  #isBusy = false;
  #isLeft = false;

  constructor(
    private readonly open: OpenEpisode,
    life: Life | null,
    private readonly tell: { notify: Messages["notify"]; error: string; onSessionOver: () => void },
  ) {
    const { beats } = open.episode;
    this.#recordings = new ChapterVoices(mediaFolder(open.game, open.episode.id), recordingsIn(beats));
    this.#germanLines = beats.flatMap((beat) => ("lines" in beat ? beat.lines.map(({ de }) => de) : []));
    this.status = new Store<EpisodeStatus>({
      life,
      save: "saved",
      visit: { count: 0, beat: beats[0] as Beat, kind: "intro" },
    });
    const setVolumes = () => {
      const { vol } = open.preferences.value;
      this.#voice.volume = vol + 0.2;
      lifeSounds.volume = vol;
    };
    setVolumes();
    this.#stopVolume = open.preferences.subscribe(setVolumes);
    if (life?.ep[open.episode.id]) this.goOn();
    else this.#enter(this.status.value.visit);
  }
  leave() {
    this.#isLeft = true;
    this.#stopVolume();
    this.#voice.stop();
    this.#recordings.close();
    lifeSounds.ambience(undefined);
  }

  speak(audio: string | undefined) {
    if (audio) void this.#voice.play(this.#recordings.address(audio), speedFor(this.status.value.life));
  }
  silence() {
    this.#voice.stop();
  }

  /** Shows the beat the server is at. */
  goOn() {
    if (this.#isLeft) return;
    this.silence();
    const { episode } = this.open;
    const { life, visit } = this.status.value;
    const { i, done } = progressIn(life, episode.id);
    const beat = (done ? episode.beats.at(-1) : episode.beats[i]) as Beat;
    const next: Visit = { count: visit.count + 1, beat, kind: beat.kind };
    if (beat.kind === "shot") next.gap = this.#gapFor(beat, life);
    this.#enter(next);
  }
  #enter(visit: Visit) {
    const { beat, kind } = visit;
    this.status.set({ visit, closeUp: undefined });
    lifeSounds.ambience(kind === "recap" ? "night" : beat.amb);
    if (beat.kind === "shot" && beat.sfx && kind !== "intro") {
      const { sfx } = beat;
      setTimeout(() => this.#isLeft || lifeSounds.play(sfx), SOUND_AFTER_MS);
    }
    const { beats } = this.open.episode;
    const at = beats.indexOf(beat);
    for (const picture of beats.slice(at, at + PREPARED_BEATS).flatMap(picturesOf)) {
      if (this.#prepared.has(picture)) continue;
      this.#prepared.add(picture);
      new Image().src = this.open.picture(picture);
    }
  }
  #gapFor({ lines }: ShotBeat, life: Life | null): Visit["gap"] {
    this.#scenes++;
    if (this.#scenes % SCENES_PER_GAP[this.open.game] || !hasQuickTasks()) return undefined;
    const spoken = lines.filter(({ who, when }) => who !== "DU" && holds(when, life, this.open.episode.id));
    for (const line of spoken.sort((a, b) => b.de.length - a.de.length)) {
      const gap = gapIn(line, this.#germanLines);
      if (gap) return { line, gap };
    }
    return undefined;
  }

  /** Something in the picture is opened; the first look at it counts. */
  async look(spot: Spot): Promise<boolean> {
    const { life, visit } = this.status.value;
    const isKnown = progressIn(life, this.open.episode.id).seen.includes(`${visit.beat.id}:${spot.id}`);
    if (!isKnown && !(await this.act("inspect", spot.id))) return false;
    if (this.status.value.visit !== visit) return false;
    lifeSounds.play("find");
    this.status.set({ closeUp: spot });
    return true;
  }
  closeCloseUp() {
    this.silence();
    this.status.set({ closeUp: undefined });
  }
  /** Tells the server and shows the beat that follows. */
  async advance(action: Action, id?: string, extra?: { late: true }): Promise<boolean> {
    const isDone = Boolean(await this.act(action, id, extra));
    if (isDone) this.goOn();
    return isDone;
  }
  /** Right answers in a row, each at the first attempt. */
  countRight(isFirstAttempt: boolean): number {
    this.#streak = isFirstAttempt ? this.#streak + 1 : 0;
    return this.#streak;
  }

  /**
   * One action at a time. It is repeated with the same key until the server answers, and carried out once.
   * Undefined: it did not count.
   */
  async act(action: Action, id = "", extra?: { late: true }): Promise<{ right?: boolean } | undefined> {
    if (this.#isBusy) return undefined;
    this.#isBusy = true;
    this.status.set({ save: "saving" });
    try {
      return await this.#send({ act: action, id, idem: newKey(), ...extra });
    } finally {
      this.#isBusy = false;
      this.status.set({ save: "saved" });
    }
  }
  async #send(action: { act: Action; id: string; idem: string; late?: true }) {
    const { game, episode } = this.open;
    const { life } = this.status.value;
    const at = episode.beats[progressIn(life, episode.id).i]?.id;
    const body = { game, ep: episode.id, level: life?.level ?? "A1.1", at, ...action };
    for (let attempt = 1; ; attempt++) {
      try {
        const answer = await ask<{ state: Life; delta?: Change; right?: boolean }, { state: Life }>(
          "/api/me/arcade/life/act",
          body,
        );
        if (answer.ok) {
          this.#take(answer.state, answer.delta);
          return answer;
        }
        if (answer.status >= 500 && attempt <= LAST_ATTEMPT) {
          await wait(800 * attempt);
          continue;
        }
        // the story went on in another tab
        if (answer.status === 409 && answer.state) {
          this.status.set({ life: answer.state });
          this.goOn();
          return undefined;
        }
        if (!this.#isLeft) this.tell.notify(this.tell.error, true);
        if (answer.error === "session" && !this.#isLeft) this.tell.onSessionOver();
        return undefined;
      } catch (error) {
        if (!(error instanceof NoConnection)) throw error;
        this.status.set({ save: "offline" });
        await wait(Math.min(MAX_WAIT_MS, 1000 * attempt));
      }
    }
  }
  #take(life: Life, change: Change | undefined) {
    const count = (this.status.value.change?.count ?? 0) + 1;
    this.status.set(change ? { life, change: { count, change } } : { life });
  }
  /** Level, translation and speed are kept with the life on the server. */
  async setPreference(preference: { level: string } | { tr: boolean } | { speed: number }) {
    const answer = await askOnce<{ state: Life }>("/api/me/arcade/life/prefs", {
      game: this.open.game,
      ...preference,
    });
    if (answer.ok) this.status.set({ life: answer.state });
    else this.tell.notify(this.tell.error, true);
  }
}
