/** Says that the student has opened another view; it is no fault and reported nowhere. */
export class ViewLeft extends Error {
  constructor() {
    super("page left");
  }
}

const waiting = new Set<() => void>();
let number = 0;

/** Another view opens: whatever still waits for an answer ends at once and never writes over the new one. */
export function leaveView() {
  number++;
  const ended = [...waiting];
  waiting.clear();
  for (const end of ended) end();
}

/** Waits for an answer the open view needs. */
export function whileOpen<T>(answer: T | Promise<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const end = () => reject(new ViewLeft());
    waiting.add(end);
    Promise.resolve(answer).then(
      (value) => {
        if (waiting.delete(end)) resolve(value);
      },
      (error) => {
        if (waiting.delete(end)) reject(error);
      },
    );
  });
}

/** Asks later whether the view of this moment is still the open one. */
export function rememberView(): () => boolean {
  const mine = number;
  return () => mine === number;
}
