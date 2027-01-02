import { forget, read, write } from "../../lib/storage";

/** What was typed into the form for a new account, without the password, until the tab is closed or the account is there. */
const KEY = "dd_register";
const KEPT = ["first_name", "last_name", "phone", "email"];

export function keepDraft(form: HTMLFormElement) {
  const fields = new FormData(form);
  write(() => sessionStorage, KEY, Object.fromEntries(KEPT.map((name) => [name, String(fields.get(name) ?? "")])));
}
export function restoreDraft(form: HTMLFormElement) {
  const draft = read<Record<string, string>>(() => sessionStorage, KEY);
  for (const name of KEPT) {
    const input = form.elements.namedItem(name);
    // what stands there already is newer: typed before the script of the page arrived, or filled in by the browser
    if (input instanceof HTMLInputElement && !input.value && draft?.[name]) input.value = draft[name];
  }
}
export const forgetDraft = () => forget(() => sessionStorage, KEY);
