export type GameId = "last60" | "lieordie" | "germanlife";
export type RunStatus = "active" | "paused" | "completed" | "abandoned";

export interface Run<State = Record<string, unknown>, Judged = unknown> {
  id: string;
  game: GameId;
  chapter: string;
  status: RunStatus;
  ver: number;
  state: State | null;
  srv: Judged | null;
}

/** What every overview says about today's sessions. */
export interface Allowance {
  staff: boolean;
  mission: { done: boolean; n: number; goal: number } | null;
  left: number;
  daily: number;
}
/** A refusal can bring the current state along (another device was faster). */
export type Refusal<Extra = object> = { ok: false; error?: string; status: number } & Partial<Extra>;
export type Answer<T, Extra = object> = (T & { ok: true }) | Refusal<Extra>;
