import type { SubmitEvent } from "react";

/** Runs a form's action with its text fields instead of loading a new page. */
export const onSubmit =
  (action: (fields: Record<string, string>) => Promise<void>) => (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = [...new FormData(event.currentTarget)].map(([name, value]) => [name, String(value)]);
    void action(Object.fromEntries(fields) as Record<string, string>);
  };
