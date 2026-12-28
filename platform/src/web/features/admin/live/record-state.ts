/** What the bar at the bottom of the page shows. It belongs to no view: a recording goes on while other pages are open. */
export type RecordState =
  | { step: "ready"; begin: () => void }
  | {
      step: "recording";
      since: number;
      hearsStudents: boolean;
      hearsTrainer: boolean;
      isKeptHere: boolean;
      stop: () => void;
    }
  | { step: "saving" }
  | { step: "uploading"; percent: number }
  | { step: "done"; sign: "✅" | "⚠️" | "❌"; text: string; link?: string };

let state: RecordState | undefined;
const listeners = new Set<() => void>();

export const recordState = () => state;
export function setRecordState(next: RecordState | undefined) {
  state = next;
  for (const listener of listeners) listener();
}
export function onRecordState(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}
