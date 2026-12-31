import type { Env } from "../api/context";
import { ownTick } from "../upkeep/cron";
import { answerPreflight, readableForBooks } from "./books-origin";
import { keptBuildFile } from "./build-files";
import { answerAtDesk } from "./desk";
import { answerFailure } from "./failures";
import { keepSettings, keptSettings } from "./kept-settings";
import { serveMedia } from "./media";
import { isMediaPath } from "./media-paths";

export { Desk } from "./desk";

const site = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const maxAge = Number(env.SETTINGS_MAX_AGE_MS ?? 0);
    const settings = keptSettings(request, url, maxAge);
    if (settings) return settings;
    // recorded voices are public; a PDF of the media library goes through the Worker, which checks the subscription
    if (pathname.startsWith("/voice/") && isMediaPath(pathname)) return serveMedia(request, env.MEDIA);
    const kept = await keptBuildFile(request, env.UPLOADS);
    if (kept) return kept;

    if (request.method === "OPTIONS" && pathname.startsWith("/api/")) return answerPreflight(request);

    const response = await answerAtDesk(request, env, ctx);
    await keepSettings(request, url, response, maxAge);
    return response;
  },
} satisfies ExportedHandler<Env>;

/** Without this, a moment without the database would answer the scripts with Cloudflare's own error page in HTML. */
export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    const response = await site.fetch(request, env, ctx).catch((error) => answerFailure(error, pathname, env.DB, ctx));
    return readableForBooks(request, response);
  },
  async scheduled(_event, env, ctx) {
    const request = await ownTick(env);
    if (!request) return;
    const response = await answerAtDesk(request, env, ctx);
    if (!response.ok) throw new Error(`the regular work was refused: ${response.status} ${await response.text()}`);
  },
} satisfies ExportedHandler<Env>;
