import { useState } from "react";

/** Copies a text; `done` is true for a moment afterwards. */
export function useCopy() {
  const [done, setDone] = useState(false);
  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      // no permission: the text is offered for copying by hand
      prompt(label, value);
    }
  };
  return { copy, done };
}
