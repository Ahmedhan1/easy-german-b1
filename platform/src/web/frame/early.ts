/**
 * Stands in the head of /app/ (scripts/prerender.ts puts it there): the account, the day and the settings are asked for at
 * once, while the scripts of the app are still loading.
 */
import { freshConfig, newVisit } from "../lib/config-request";
import { startLanguage } from "../lib/first-language";
import { accountPath } from "./account-path";

const language = startLanguage();
window.__me = { language, answer: fetch(accountPath(language, !freshConfig(), newVisit())) };
