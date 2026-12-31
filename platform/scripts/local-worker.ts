/**
 * The Worker on this computer, with a door to its database for the test suites. They used to write into the database file
 * from a process of their own while the server had it open; now and then the server then went on with the state from
 * before («database is locked: SQLITE_BUSY_SNAPSHOT»), and what a suite had written or deleted was lost. It is no part of a
 * deployment: only scripts/start-local.ts uses this file, on 127.0.0.1.
 */
import type { Env } from "../src/api/context";
import worker from "../src/edge/index";
import metered from "./metered-worker";

export { Desk } from "../src/edge/index";

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname !== "/__local/sql") {
      return ("D1_METER" in env ? metered : worker).fetch(request, env, ctx);
    }
    try {
      const statements = (await request.json()) as string[];
      return Response.json(await env.DB.batch(statements.map((query) => env.DB.prepare(query))));
    } catch (error) {
      return new Response(String(error), { status: 400 });
    }
  },
} satisfies ExportedHandler<Env>;
