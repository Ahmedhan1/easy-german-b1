import { ChapterVoices } from "../chapter-voices";
import { Checkpoint } from "../checkpoint";
import { feedback } from "../effects";
import { Script, Stopped } from "../script";
import { ask, mediaFolder } from "../server";
import type { Run } from "../server-types";
import { Voice } from "../voice";
import { type Chapter, type ClueId, judge, NEW_PROGRESS, type Progress, type Question, type Step } from "./chapter";
import { DepartureBoard, DocumentPaper } from "./documents";
import {
  ClueBar,
  Debrief,
  Investigation,
  LastMinute,
  LevelChoice,
  QuestionChoice,
  Solution,
  SpokenLine,
  type StationPreferences,
  Window,
} from "./parts";
import { StationSounds } from "./sounds";

/** What the story asks of the page around it. */
export interface StageHands {
  scene: (picture: string) => void;
  clock: (time: string) => void;
  lightning: () => void;
  notSaved: () => void;
  /** The box the lines appear in. */
  box: () => Element | null;
  end: () => void;
}

const QUESTIONS: { id: Question; ask: string; answer: string }[] = [
  { id: "who", ask: "p_who", answer: "m_look" },
  { id: "again", ask: "p_again", answer: "m_again" },
  { id: "where", ask: "p_where", answer: "m_where" },
];

/** The first chapter of THE LAST 60 SECONDS, from the choice of the level to the debrief. */
export class StationStory {
  readonly script = new Script();
  readonly progress: Progress;
  readonly #voice = new Voice();
  #recordings: ChapterVoices | undefined;
  readonly #sounds: StationSounds;
  readonly #checkpoint: Checkpoint<Progress>;
  readonly #folder: string;
  readonly #unsubscribe: () => void;

  constructor(
    private readonly chapter: Chapter,
    run: Run<Progress>,
    private readonly preferences: StationPreferences,
    private readonly hands: StageHands,
  ) {
    this.#folder = mediaFolder(run.game, run.chapter);
    this.progress = { ...structuredClone(NEW_PROGRESS), ...run.state };
    this.progress.ver = Math.max(this.progress.ver, run.ver);
    const startedAt = Date.now() - this.progress.ms;
    this.#checkpoint = new Checkpoint({
      run: run.id,
      state: this.progress,
      send: (save) => ask("/api/me/arcade/save", save),
      update: () => {
        this.progress.ms = Date.now() - startedAt;
      },
      onTrouble: hands.notSaved,
    });
    this.#sounds = new StationSounds(this.#folder, chapter.sfx);
    const setVolume = () => {
      this.#voice.volume = this.#sounds.volume = preferences.value.vol;
    };
    setVolume();
    this.#unsubscribe = preferences.subscribe(setVolume);
    addEventListener("pagehide", this.#onPageHide);
  }

  play(): Promise<void> {
    return this.script.run(async () => {
      if (this.progress.step !== "level") this.#sounds.background("amb_rain", "amb_station");
      let step: Step | undefined = this.progress.step;
      while (step) {
        if (step !== this.progress.step) {
          this.progress.step = step;
          if (step !== "debrief") void this.#checkpoint.save();
        }
        step = await this.#steps[step]();
      }
      this.hands.end();
    });
  }
  leave() {
    this.stop();
    return this.#checkpoint.save("paused");
  }
  stop() {
    this.script.stop();
    this.#voice.stop();
    this.#recordings?.close();
    this.#sounds.stop();
    this.#unsubscribe();
    removeEventListener("pagehide", this.#onPageHide);
  }

  readonly #onPageHide = () => {
    const rest = this.#checkpoint.rest();
    if (rest)
      navigator.sendBeacon("/api/me/arcade/save", new Blob([JSON.stringify(rest)], { type: "application/json" }));
  };
  get #level() {
    return this.progress.lv ?? "a";
  }

  /** Every level has recordings of its own, and the level is chosen at the beginning. */
  #address(file: string) {
    this.#recordings ??= new ChapterVoices(
      this.#folder,
      Object.entries(this.chapter.audio).flatMap(([id, { file: name }]) =>
        id.endsWith(`:${this.#level}`) ? name : [],
      ),
    );
    return this.#recordings.address(file);
  }

  /** Shows a line with its voice, until the player goes on or (`isAuto`) until it was heard. */
  async #say(id: string, isAuto = false) {
    const line = this.chapter.lines[id];
    if (!line) throw new Error(`the chapter has no line ${id}`);
    const file = this.chapter.audio[`${id}:${this.#level}`]?.file;
    const speak = () => (file ? this.#voice.play(this.#address(file)) : this.script.pause(1400));
    const heard = speak();
    await this.script.show("box", (done) => {
      if (isAuto) void heard.then(() => setTimeout(done, 350), done);
      const onNext = () => {
        this.#voice.stop();
        done();
      };
      return (
        <SpokenLine
          chapter={this.chapter}
          who={line.who}
          text={line[this.#level]}
          onReplay={file ? speak : undefined}
          onNext={isAuto ? undefined : onNext}
          preferences={this.preferences}
        />
      );
    });
  }
  #storm() {
    this.#sounds.effect("sfx_thunder");
    this.hands.lightning();
  }

  readonly #steps: Record<Step, () => Promise<Step | undefined>> = {
    level: async () => {
      this.hands.scene("platform");
      this.progress.lv = await this.script.show("box", (done) => (
        <LevelChoice teaser={this.chapter.teaser} onChoose={done} />
      ));
      return "intro";
    },
    intro: async () => {
      this.hands.scene("platform");
      this.hands.clock("23:41");
      this.#sounds.background("amb_rain", "amb_station");
      this.#storm();
      await this.#say("m_hello");
      await this.#say("m_missing");
      return "ask";
    },
    ask: async () => {
      const { asked } = this.progress;
      this.hands.scene("desk");
      for (;;) {
        const open = QUESTIONS.filter(({ id }) => !asked[id]);
        const isFirst = open.length === QUESTIONS.length;
        if (!open.length) break;
        const chosen = await this.script.show<Question | "go">("box", (done) => (
          <QuestionChoice
            chapter={this.chapter}
            questions={open.map((question) => ({
              id: question.id,
              text: this.#lineText(question.ask),
            }))}
            mayGoOn={!isFirst}
            preferences={this.preferences}
            onChoose={done}
          />
        ));
        const question = open.find(({ id }) => id === chosen);
        if (!question) break;
        asked[question.id] = 1;
        await this.#say(question.ask, true);
        await this.#say(question.answer);
        if (isFirst) await this.#say("m_first_ask");
        this.#checkpoint.saveSoon();
      }
      return "investigate";
    },
    investigate: () => this.#investigate(),
    solve: async () => {
      const { puzzle, canon } = this.chapter;
      this.#showInvestigation(() => {});
      for (;;) {
        const given = await this.script.show<{ train: string; platform: number } | undefined>("window", (done) => (
          <Solution
            chapter={this.chapter}
            level={this.#level}
            usedHints={this.progress.hints}
            preferences={this.preferences}
            onHint={() => {
              this.progress.hints += 1;
              this.#checkpoint.saveSoon();
            }}
            onCheck={(train, platform) => done({ train, platform })}
            onClose={() => done(undefined)}
          />
        ));
        this.script.clear("window");
        if (!given) return "investigate";
        this.progress.tries += 1;
        const verdict = judge({ canon, puzzle }, given.train, given.platform);
        const answered = this.#say(puzzle.feedback[verdict]);
        // the answer appears in the box: that glows or shakes
        if (verdict === "right") feedback.right(this.hands.box(), "✓");
        else feedback.wrong(this.hands.box());
        await answered;
        if (verdict === "right") return "sixty";
        this.#checkpoint.saveSoon();
      }
    },
    sixty: async () => {
      this.hands.scene("underpass");
      this.hands.clock("23:57");
      this.script.clear("clues");
      this.#sounds.background("amb_roof", "amb_station");
      this.#storm();
      await this.#say("m_60");
      const endPulse = this.preferences.value.timer ? this.#sounds.pulse() : undefined;
      await this.script
        .show("box", (done) => (
          <LastMinute
            decision={this.chapter.decision}
            preferences={this.preferences}
            onTick={(left) => this.hands.clock(`23:57:${String(60 - left).padStart(2, "0")}`)}
            onDecide={(option, isLate) => {
              this.progress.choice = option;
              this.progress.timedOut = isLate;
              done();
            }}
          />
        ))
        .finally(endPulse);
      return "after";
    },
    after: async () => {
      const { options, timeout } = this.chapter.decision;
      const chosen = options.find(({ id }) => id === this.progress.choice) ?? options.find(({ id }) => id === timeout);
      this.hands.clock("23:58");
      for (const id of chosen?.then ?? []) {
        const isDeparture = id === "pa_depart";
        if (isDeparture) {
          this.#sounds.effect("sfx_chime");
          this.hands.scene("platform");
        }
        await this.#say(id);
        if (isDeparture) this.#sounds.effect("sfx_depart");
      }
      await this.#say("m_null");
      this.#storm();
      this.hands.clock("23:59");
      this.#sounds.background("amb_hum", "amb_rain");
      await this.#say("pa_glitch");
      await this.#say("m_end");
      return "debrief";
    },
    debrief: async () => {
      this.#sounds.quieter();
      await this.script.until(this.#checkpoint.save("completed"));
      await this.script.show("window", (done) => (
        <Debrief chapter={this.chapter} progress={this.progress} onClose={done} />
      ));
      return undefined;
    },
  };

  #lineText(id: string) {
    const line = this.chapter.lines[id];
    if (!line) throw new Error(`the chapter has no line ${id}`);
    return line[this.#level];
  }
  #showInvestigation(onPick: (action: ClueId | "solve") => void) {
    this.script.put("clues", <ClueBar seen={{ ...this.progress.seen }} onOpen={onPick} />);
    this.script.put(
      "box",
      <Investigation
        chapter={this.chapter}
        level={this.#level}
        seen={this.progress.seen}
        preferences={this.preferences}
        onSolve={() => onPick("solve")}
      />,
    );
  }

  /** The clues can be opened in any order, also while somebody is still speaking. */
  async #investigate(): Promise<Step> {
    const { progress } = this;
    this.hands.scene("notice");
    this.hands.clock("23:49");
    this.#sounds.background("amb_hum", "amb_rain");
    let pick: (action: ClueId | "solve") => void = () => {};
    const nextAction = () => new Promise<ClueId | "solve">((resolve) => (pick = resolve));
    let action = nextAction();
    const tell = async (...lines: string[]) => {
      for (const line of lines) {
        const isInterrupted = await Promise.race([this.#say(line).then(() => false), action.then(() => true)]);
        if (isInterrupted) return;
      }
    };
    const showClues = () =>
      this.script.put("clues", <ClueBar seen={{ ...progress.seen }} onOpen={(clue) => pick(clue)} />);
    showClues();
    if (!progress.taskSaid) {
      progress.taskSaid = 1;
      await tell("m_task");
    }
    for (;;) {
      if (this.script.stopped) throw new Stopped();
      this.#showInvestigation((chosen) => pick(chosen));
      const chosen = await this.script.until(action);
      action = nextAction();
      if (chosen === "solve") return "solve";
      const isNew = !progress.seen[chosen];
      const isFirstPaper = !Object.keys(progress.seen).some((clue) => clue !== "vm");
      progress.seen[chosen] = 1;
      showClues();
      this.#checkpoint.saveSoon();
      if (chosen === "vm") {
        await tell("m_voicemail", "e_voicemail", ...(isNew ? ["m_first_listen"] : []));
        continue;
      }
      await this.#open(chosen);
      if (isNew && isFirstPaper && chosen !== "board") await tell("m_first_docs");
    }
  }
  async #open(clue: Exclude<ClueId, "vm">) {
    await this.script.show("window", (done) => (
      <Window label={this.#titleOf(clue)} onClose={done}>
        {clue === "board" ? (
          <DepartureBoard chapter={this.chapter} level={this.#level} time="23:41" />
        ) : (
          <DocumentPaper
            id={clue}
            chapter={this.chapter}
            level={this.#level}
            isTranslated={this.preferences.value.tr}
          />
        )}
      </Window>
    ));
    this.script.clear("window");
  }
  #titleOf(clue: Exclude<ClueId, "vm">) {
    return clue === "board" ? "Abfahrt" : this.chapter.docs[clue].title.de;
  }
}
