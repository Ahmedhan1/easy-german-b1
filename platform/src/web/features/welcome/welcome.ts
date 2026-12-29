import { readText } from "../../lib/storage";

/** Remembers in this browser that the account has seen the welcome. */
export const welcomeKey = (account: number) => `dd_welc_u${account}`;
export const wasWelcomed = (account: number) => readText(() => localStorage, welcomeKey(account)) !== null;
