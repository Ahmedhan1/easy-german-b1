const LAST = "dd_qv";

/** The questions were improved while the page was open: loads the new ones, but not twice in a minute. */
export function reloadOnce(): boolean {
  let last = 0;
  try {
    last = Number(sessionStorage.getItem(LAST)) || 0;
    sessionStorage.setItem(LAST, String(Date.now()));
  } catch {
    // private mode: it is loaded again without the limit
  }
  if (Date.now() - last <= 60_000) return false;
  setTimeout(() => location.reload(), 1800);
  return true;
}
