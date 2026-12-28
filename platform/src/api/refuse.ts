import { HTTPException } from "hono/http-exception";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { failure } from "../shared/http";

/** Ends the request with this answer, from wherever a rule is checked. */
export const refuse = (error: string, status: ContentfulStatusCode): never => {
  throw new HTTPException(status, { res: failure(error, status) });
};
