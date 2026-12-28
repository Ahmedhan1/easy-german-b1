import legacy from "../../../10_platform/public/_worker.js";
import { forgetAssignments } from "../course/assignments";
import { withMedia } from "../edge/media";
import type { Env } from "./context";

/** What is not moved yet answers as before. */
export const existingWorker = (request: Request, env: Env, ctx: Pick<ExecutionContext, "waitUntil">) => {
  if (request.method !== "GET" && new URL(request.url).pathname.startsWith("/api/admin/")) forgetAssignments();
  return legacy.fetch(request, { ...env, ASSETS: withMedia(env.ASSETS, env.MEDIA) }, ctx as ExecutionContext);
};
