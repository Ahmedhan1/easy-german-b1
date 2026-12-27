/**
 * Where a visitor goes after signing in. `next` comes from the address bar, so only paths of this site are accepted:
 * anything that a browser could read as another address falls back to the student area.
 */
const HOME = "/app/";
const PLAN = /^[a-z0-9_-]{1,40}$/i;
const ORDER = /^\/shop\/orders\/\?id=DD[A-Z2-9]{6}(?:&new=1)?$/;
const PATH = /^\/(?!\/)[\w/-]*$/;

export function destinationAfterSignIn(search: string, family?: string): string {
  const query = new URLSearchParams(search);
  const plan = query.get("plan");
  const next = query.get("next");
  if (plan && PLAN.test(plan)) {
    return `/app/?plan=${encodeURIComponent(plan)}&level=${encodeURIComponent(query.get("level") ?? "")}#shop`;
  }
  if (next && next !== HOME && (ORDER.test(next) || PATH.test(next))) return next;
  return family === "parent" ? "/parent/" : HOME;
}
