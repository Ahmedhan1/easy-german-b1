import type { Language } from "../../../shared/languages";
import { ChapterVoices, recordingsIn } from "../chapter-voices";
import { Checkpoint } from "../checkpoint";
import type { Messages } from "../messages";
import { GapTask, HearingTask, hasQuickTasks } from "../quick-task";
import { gapIn, meaningsFor } from "../quick-task-words";
import { Script } from "../script";
import { ask, askOnce } from "../server";
import type { Run } from "../server-types";
import { Store } from "../store";
import type { Line } from "../story";
import { Taps } from "../taps";
import { Voice } from "../voice";
import { atmosphereOf, type DepthView } from "./depth-view";
import { DebriefBox, Result } from "./results";
import { Banner, Chip, Intro, SkipButton } from "./scenes";
import {
  type Cinema,
  type Debrief,
  type Interview,
  type JudgedTask,
  type Judgement,
  type Note,
  type Rhythm,
  type StageJudged,
  type StageProgress,
  type StageResult,
  type StageStep,
  spokenLines,
} from "./stage";
import { stageSounds } from "./stage-sounds";
import { type OpenStage, Subtitle } from "./stage-text";
import { InterviewBox, TaskBox } from "./tasks";
import type { STAGE_TEXTS } from "./texts";
import { TorchSearch } from "./torch-search";
import { type GivenVerdict, LostRound, StatementCard } from "./verdict-round";

/** What the bar at the top and the scene show. */
export interface StageStatus {
  isLoading: boolean;
  score: number;
  step: number;
  notes: Note[];
  focus: number;
  /** The scene glows or shakes with every answer. */
  hit: { count: number; isRight: boolean };
  isLost: boolean;
  /** A quick question covers the task. */
  isAsking: boolean;
  isSpeaking: boolean;
}
export const NOT_STARTED = new Store<StageStatus>({
  isLoading: true,
  score: 0,
  step: 0,
  notes: [],
  focus: 0,
  hit: { count: 0, isRight: true },
  isLost: false,
  isAsking: false,
  isSpeaking: false,
});

const LONG_MS = 60_000;
const CREDIBILITY = 3;
const MAX_FOCUS = 10;
const MAX_SEARCHED = 5;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

/** One stage of LIE OR DIE, from the first scene to the debrief. */
export class StageStory {
  readonly script = new Script();
  readonly status: Store<StageStatus>;
  readonly progress: StageProgress;
  result: StageResult | undefined;
  /** The stage was finished or restarted elsewhere: no answer counts here any more. */
  isClosed = false;
  readonly #judged: NonNullable<StageJudged["steps"]>;
  readonly #voice = new Voice();
  readonly #recordings: ChapterVoices;
  readonly #taps = new Taps();
  readonly #checkpoint: Checkpoint<StageProgress>;
  readonly #lines: Line[];
  readonly #germanLines: string[];
  readonly #end = new AbortController();
  #isSkipping = false;

  constructor(
    private readonly open: OpenStage,
    private readonly run: Run<StageProgress, StageJudged>,
    private readonly view: DepthView,
    private readonly notify: Messages["notify"],
    private readonly texts: (typeof STAGE_TEXTS)[Language],
    private readonly language: Language,
  ) {
    this.progress = { i: 0, notes: [], ver: 0, ...run.state };
    this.progress.ver = Math.max(this.progress.ver, run.ver);
    this.#judged = run.srv?.steps ?? {};
    this.result = run.srv?.final;
    this.#recordings = new ChapterVoices(open.folder, recordingsIn(open.stage));
    this.#lines = spokenLines(open.stage);
    this.#germanLines = this.#lines.map(({ de }) => de);
    this.status = new Store<StageStatus>({
      ...NOT_STARTED.value,
      score: Object.values(this.#judged).reduce((sum, { pts = 0 }) => sum + pts, 0),
      step: this.progress.i,
      notes: this.progress.notes,
      focus: this.progress.focus ?? 0,
    });
    this.#checkpoint = new Checkpoint({
      run: run.id,
      state: this.progress,
      send: (save) => ask("/api/me/arcade/save", save),
    });
    const { signal } = this.#end;
    signal.addEventListener("abort", () => this.#recordings.close());
    const { preferences } = open;
    const setVolumes = () => {
      const { vol, mus } = preferences.value;
      this.#voice.volume = vol;
      stageSounds.volumes = { music: mus, effects: vol };
    };
    setVolumes();
    signal.addEventListener("abort", preferences.subscribe(setVolumes));
    const onVisibility = () => {
      if (!document.hidden) return stageSounds.resume();
      this.#voice.stop();
      stageSounds.pause();
    };
    document.addEventListener("visibilitychange", onVisibility, { signal });
  }

  /** Resolves with true when the stage was played to its end. */
  async play(): Promise<boolean> {
    let isFinished = false;
    await this.script.run(async () => {
      const { steps } = this.open.stage;
      const [firstScene] = steps.flatMap((step) => (step.type === "cine" ? step.shots : []));
      if (firstScene) await this.script.until(this.view.load(firstScene.img).catch(() => undefined));
      this.status.set({ isLoading: false });
      stageSounds.start(0, 78);
      if (!this.progress.i) {
        if (firstScene) void this.view.show(firstScene.img, "pull", 20_000, { dust: 1 });
        stageSounds.play("riser");
        await this.script.show("window", (done) => <Intro onStart={done} />);
        this.script.clear("window");
      }
      for (const [i, step] of steps.entries()) {
        if (i < this.progress.i) continue;
        if (i > this.progress.i) {
          this.progress.i = i;
          void this.#checkpoint.save();
        }
        this.status.set({ step: i });
        await this.#play(i, step);
      }
      isFinished = true;
    });
    return isFinished;
  }
  /** Ends what is spoken and goes on. */
  readonly tap = () => {
    this.#voice.stop();
    this.#taps.tap();
  };
  async leave() {
    this.stop();
    if (!this.result) await this.#checkpoint.save("paused");
  }
  stop() {
    this.script.stop();
    this.#end.abort();
    this.#voice.stop();
    stageSounds.stop();
  }

  #play(index: number, step: StageStep): Promise<void> {
    switch (step.type) {
      case "cine":
        return this.#cinema(step);
      case "interview":
        return this.#interview(index, step);
      case "rhythm":
        return this.#rhythm(index, step);
      case "debrief":
        return this.#debrief(step);
      default:
        return this.#task(index, step);
    }
  }

  // ---- speaking ----
  async #speak(file: string | undefined) {
    if (!file) return;
    stageSounds.isSpeaking = true;
    await this.#voice.play(this.#recordings.address(file));
    stageSounds.isSpeaking = false;
  }
  async #say(line: Line, pause: number) {
    this.script.put("subtitle", <Subtitle line={line} />);
    this.status.set({ isSpeaking: true });
    await this.script.until(this.#speak(line.audio));
    if (!this.#isSkipping) await this.script.until(this.#taps.wait(pause));
  }
  /** Time to read the translation. */
  #pause(withTranslation: number, without: number) {
    return this.open.preferences.value.tr ? withTranslation : without;
  }
  #endSubtitle() {
    this.status.set({ isSpeaking: false });
    this.script.clear("subtitle");
  }
  async #sayAll(lines: readonly Line[]) {
    for (const line of lines) await this.#say(line, this.#pause(1300, 700));
    this.#endSubtitle();
  }

  // ---- quick questions: a right answer earns a second for the round against the clock ----
  async #quickTask(line: Line, kind: "gap" | "heard"): Promise<boolean> {
    if (!hasQuickTasks()) return false;
    const gap = kind === "gap" ? gapIn(line, this.#germanLines, this.open.glossary) : undefined;
    const meanings = kind === "heard" ? meaningsFor(line, this.#lines, this.language) : undefined;
    if (!gap && !meanings) return false;
    this.#endSubtitle();
    this.status.set({ isAsking: true });
    const speak = () => void this.#speak(line.audio);
    speak();
    await this.script.show("quick", (done) => {
      const task = { line, onReplay: speak, onAnswer: this.#countFocus, onDone: done };
      return gap ? <GapTask gap={gap} {...task} /> : meanings && <HearingTask meanings={meanings} {...task} />;
    });
    this.#voice.stop();
    this.script.clear("quick");
    this.status.set({ isAsking: false });
    return true;
  }
  readonly #countFocus = (isRight: boolean) => {
    stageSounds.play(isRight ? "ok" : "bad");
    if (!isRight) return;
    this.progress.focus = Math.min(MAX_FOCUS, (this.progress.focus ?? 0) + 1);
    this.status.set({ focus: this.progress.focus });
  };

  // ---- answers ----
  async #answer(step: number, answer: object): Promise<Judgement | undefined> {
    const judgement = await askOnce<Judgement>("/api/me/arcade/answer", { id: this.run.id, step, ...answer });
    if (!judgement.ok) {
      this.isClosed = judgement.error === "closed";
      this.notify(this.isClosed ? this.texts.elsewhere : this.texts.error, true);
      if (this.isClosed) this.script.stop();
      return undefined;
    }
    if (judgement.final) this.result = judgement.final;
    this.status.set({ score: judgement.final?.earned ?? judgement.score ?? this.status.value.score });
    return judgement;
  }
  #hit(isRight: boolean) {
    this.status.set({ hit: { count: this.status.value.hit.count + 1, isRight } });
  }
  async #banner(title: string, german: string) {
    this.script.put("banner", <Banner title={title} german={german} />);
    stageSounds.play("whoosh");
    await this.script.pause(reducedMotion.matches ? 600 : 1500);
    this.script.clear("banner");
  }
  #note(...notes: Note[]) {
    this.progress.notes = [...this.progress.notes, ...notes];
    this.status.set({ notes: this.progress.notes });
  }

  // ---- the steps ----
  async #cinema({ shots }: Cinema) {
    stageSounds.tension(0, 78);
    this.script.put(
      "box",
      <SkipButton
        onSkip={() => {
          this.#isSkipping = true;
          this.tap();
        }}
      />,
    );
    const lines = shots.flatMap((shot) => shot.lines);
    const longest = hasQuickTasks()
      ? lines
          .slice(1)
          .filter((line) => gapIn(line, this.#germanLines, this.open.glossary))
          .sort((a, b) => b.de.length - a.de.length)[0]
      : undefined;
    scenes: for (const shot of shots) {
      if (this.#isSkipping) break;
      const atmosphere = atmosphereOf(shot);
      void this.view.show(shot.img, shot.cam, Math.max(5000, shot.lines.length * 4200), atmosphere);
      stageSounds.play("whoosh");
      if (atmosphere.pulse) stageSounds.play("beat");
      await this.script.pause(reducedMotion.matches ? 200 : 700);
      if (!shot.lines.length) await this.script.until(this.#taps.wait(2500));
      for (const line of shot.lines) {
        if (this.#isSkipping) break scenes;
        if (line === longest && (await this.#quickTask(line, "gap"))) continue;
        await this.#say(line, this.#pause(1500, 900));
      }
    }
    this.#isSkipping = false;
    this.script.clear("box");
    this.#endSubtitle();
  }

  async #task(index: number, step: JudgedTask) {
    const { texts, view } = this;
    const before = this.#judged[index];
    const [title, german] = (
      {
        inspect: [texts.inspect, "Spurensuche"],
        compare: [texts.compare, "Vergleich"],
        choice: [texts.choice, "Urteil"],
        order: [texts.order, "Zeitleiste"],
        match: [texts.match, "Zuordnen"],
      } as const
    )[step.type];
    if (step.type === "choice") {
      void view.show(step.img, "push", LONG_MS / 2, { pulse: 1, tempo: 70 });
      stageSounds.tension(1, 70);
      stageSounds.play("riser");
    } else {
      void view.show(step.img, "still", LONG_MS, { dust: step.type === "inspect" ? 1 : 0.6 });
      stageSounds.tension(1, step.type === "inspect" ? 88 : 90);
    }
    await this.#banner(title, german);
    if (before?.done) return;
    if (step.type === "inspect" && !before?.tries && hasQuickTasks() && step.cards.length <= MAX_SEARCHED) {
      const items = step.cards.map((card) => ({
        id: card.id,
        label: card.title.de,
        picture: `${this.open.folder}${card.img}.webp`,
      }));
      await this.script.show("window", (done) => (
        <TorchSearch items={items} onFind={() => stageSounds.play("note")} onDone={done} />
      ));
      this.script.clear("window");
    }
    await this.script.show("box", (done) => (
      <TaskBox
        step={step}
        onSubmit={async (answer, hints) => {
          const judgement = await this.#answer(index, { answer, hints });
          if (!judgement || this.script.stopped) return;
          await this.#showResult(judgement).catch(() => undefined); // left while it was shown
          if (!judgement.done) return;
          if (judgement.correct && judgement.why) this.#note(judgement.why);
          done();
        }}
      />
    ));
    this.script.clear("box");
  }
  async #showResult(judgement: Judgement) {
    stageSounds.play(judgement.correct ? "ok" : "bad");
    this.#hit(judgement.correct);
    if (judgement.done) {
      await this.script.show("result", (done) => <Result judgement={judgement} onNext={done} />);
    } else {
      this.script.put("result", <Result judgement={judgement} />);
      await this.script.pause(1300);
    }
    this.script.clear("result");
  }

  async #interview(index: number, step: Interview) {
    void this.view.show(step.bg, "push", 9000, { flicker: 0.3 });
    stageSounds.tension(0, 80);
    await this.#banner(this.texts.interview, `Verhör · ${this.open.stage.cast[step.who]?.name ?? ""}`);
    void this.view.show(step.img, "still", LONG_MS);
    await this.#sayAll(step.intro);
    if (this.#judged[index]?.done) return;
    this.progress.asked ??= {};
    let asked = this.progress.asked[index] ?? [];
    for (;;) {
      const picked = await this.script.show<string>("box", (done) => (
        <InterviewBox step={step} asked={asked} onAsk={done} />
      ));
      if (picked === "end") {
        if (!(await this.script.until(this.#answer(index, { answer: asked.join(",") })))) continue;
        stageSounds.play("ok");
        this.script.clear("box");
        return;
      }
      const question = step.qs.find(({ id }) => id === picked);
      if (!question) continue;
      stageSounds.play("click");
      this.script.put("box", <InterviewBox step={step} asked={asked} onAsk={undefined} />);
      const isNew = !asked.includes(question.id);
      const last = question.lines.at(-1);
      await this.#say({ ...question.q, who: "ME" }, 1400);
      const isAsked = isNew && hasQuickTasks() && last && meaningsFor(last, this.#lines, this.language) !== undefined;
      await this.#sayAll(isAsked ? question.lines.slice(0, -1) : question.lines);
      if (isAsked) await this.#quickTask(last, "heard");
      if (!isNew) continue;
      asked = [...asked, question.id];
      this.progress.asked[index] = asked;
      const notes = step.notes.filter(({ after }) => after === question.id);
      if (notes.length) {
        this.#note(...notes);
        stageSounds.play("note");
        this.script.put("chip", <Chip text={`📓 ${this.texts.noted}`} />);
      }
      void this.#checkpoint.save();
    }
  }

  async #rhythm(index: number, step: Rhythm) {
    const before = this.#judged[index];
    if (before?.done) return;
    const tempo = Number(step.bpm);
    const seconds = Number(step.sec) + (this.progress.focus ?? 0);
    void this.view.show(step.img, "push", 90_000, { pulse: 1, tempo, flicker: 0.4 });
    stageSounds.tension(2, tempo);
    await this.#banner(this.texts.rhythm, "Lüge oder Wahrheit");
    let answered = new Set(Object.keys(before?.st ?? {}));
    let credibility = CREDIBILITY;
    let streak = 0;
    for (;;) {
      const position = step.stmts.findIndex(({ id }) => !answered.has(id));
      const statement = step.stmts[position];
      if (!statement) break;
      stageSounds.play("beat");
      const heard = this.#speak(statement.audio);
      const judgement = await this.script.show<Judgement | undefined>("box", (done) => (
        <StatementCard
          statement={statement}
          position={`${position + 1} / ${step.stmts.length}`}
          credibility={credibility}
          streak={streak}
          seconds={seconds}
          heard={heard}
          onVerdict={async (verdict: GivenVerdict) => {
            const judged = await this.#answer(index, { stmt: statement.id, answer: verdict });
            done(judged);
            if (!judged) return undefined;
            streak = judged.correct ? streak + 1 : 0;
            if (!judged.correct) credibility -= 1;
            this.#reactTo(judged.correct, streak);
            return { judgement: judged, streak };
          }}
        />
      ));
      if (!judgement) {
        await this.script.pause(1500);
        continue;
      }
      answered.add(statement.id);
      await this.script.until(this.#taps.wait(judgement.correct ? 2600 : 4500));
      if (judgement.done) break;
      if (credibility > 0) continue;
      await this.#loseRound(index);
      answered = new Set();
      credibility = CREDIBILITY;
      streak = 0;
    }
    this.script.clear("box");
  }
  #reactTo(isRight: boolean, streak: number) {
    stageSounds.play(!isRight ? "bad" : streak >= 2 ? "combo" : "ok");
    this.#hit(isRight);
    if (isRight) return;
    this.view.change({ shake: 1 });
    setTimeout(() => this.view.change({ shake: 0 }), 500);
  }
  async #loseRound(index: number) {
    stageSounds.play("die");
    this.status.set({ isLost: true });
    this.view.change({ night: 1, flicker: 1 });
    await this.script.show("window", (done) => <LostRound onRetry={done} />);
    this.script.clear("window");
    this.status.set({ isLost: false });
    this.view.change({ night: 0, flicker: 0.4 });
    await this.script.until(this.#answer(index, { reset: true }));
  }

  async #debrief(step: Debrief) {
    stageSounds.tension(0, 70);
    const last = this.open.stage.steps.flatMap((other) => (other.type === "cine" ? other.shots : [])).at(-1);
    if (last) void this.view.show(last.img, "pull", 20_000, { dust: 1 });
    await this.script.show("box", (done) => <DebriefBox step={step} onNext={done} />);
    this.script.clear("box");
  }
}
