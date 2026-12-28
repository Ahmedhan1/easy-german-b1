import type { Answer, Run, RunStatus } from "./server-types";

interface Save<State> {
  id: string;
  ver: number;
  state: State;
  status: RunStatus;
}
type Send<State> = (save: Save<State>) => Promise<Answer<object, { run: Run<State> }>>;

const SOON_MS = 2500;
const MAX_FAILURES = 8;

/**
 * Stores where the player is. The newest state wins; what was refused or lost on the way is sent again, so that no
 * progress is dropped. Small changes are sent together.
 */
export class Checkpoint<State extends { ver: number }> {
  #queue = Promise.resolve();
  #timer: ReturnType<typeof setTimeout> | undefined;
  #status: RunStatus | undefined;
  #failures = 0;

  constructor(
    private readonly options: {
      run: string;
      state: State;
      send: Send<State>;
      /** Fills in what changes all the time, like the minutes played. */
      update?: () => void;
      onTrouble?: () => void;
    },
  ) {}

  saveSoon() {
    this.#timer ??= setTimeout(() => void this.save(), SOON_MS);
  }

  save(status?: RunStatus): Promise<void> {
    const { send, onTrouble } = this.options;
    const save = this.#next(status ?? this.#status ?? "active");
    this.#queue = this.#queue.then(async () => {
      let answer = await send(save).catch(() => undefined);
      if (answer && !answer.ok && answer.error === "stale" && answer.run) {
        save.ver = this.options.state.ver = answer.run.ver + 1;
        answer = await send(save).catch(() => undefined);
      }
      if (answer?.ok || answer?.error === "closed") {
        this.#failures = 0;
        return;
      }
      onTrouble?.();
      if (++this.#failures > MAX_FAILURES) return;
      this.#status ??= save.status;
      clearTimeout(this.#timer);
      this.#timer = setTimeout(() => void this.save(), Math.min(30_000, 3000 * this.#failures));
    });
    return this.#queue;
  }

  /** What is still waiting when the page is closed; undefined when everything was sent. */
  rest(): Save<State> | undefined {
    return this.#timer === undefined ? undefined : this.#next(this.#status ?? "paused");
  }

  #next(status: RunStatus): Save<State> {
    const { run, state, update } = this.options;
    clearTimeout(this.#timer);
    this.#timer = undefined;
    this.#status = undefined;
    update?.();
    state.ver += 1;
    return { id: run, ver: state.ver, state: structuredClone(state), status };
  }
}
