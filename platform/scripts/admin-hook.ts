/**
 * Lets new React views take the place of views of the existing admin page (10_platform/public/admin/index.html), one at a
 * time, like app-hook.ts for the student app. When the new script cannot be loaded, the old view is shown.
 */
const MOVED = [
  "overview",
  "questions",
  "slots",
  "packages",
  "builder",
  "settings",
  "placements",
  "ai",
  "videos",
  "signature",
  "inbox",
  "assign",
  "files",
  "keys",
  "trainers",
  "account",
  "students",
  "queue",
  "shop",
  "times",
];
const ANCHOR = "  { let q = Promise.resolve(), last = 0;";
const HOOK = `
  {
    let app;
    const host = {
      view: V, notify, ask, askText, may: CAN, get isAdmin() { return ROLE === "admin"; },
      load: (path) => api(path), send: (path, body, method = "POST") => api(path, { method, body }).catch(() => ({ ok: false })),
      open: (k, ...a) => void views[k](...a).catch(() => {}),
      count: (id, n) => { if ($("#" + id)) $("#" + id).textContent = n || ""; },
    };
    for (const k of ${JSON.stringify(MOVED)}) {
      const old = views[k];
      let draw;
      views[k] = async (...a) => {
        if (!draw) draw = await import("__ADMIN_VIEWS__").then((m) => (app = m).open(k)).catch(() => null);
        if (!draw) return old.apply(views, a);
        V.onclick = V.onchange = V.oninput = null;
        await app.show(draw, host, a);
      };
    }
  }
`;

/** Takes the script out of the page. */
export function withAdminHook(page: string) {
  const [before = "", script = ""] = page.split(/<script>\n?(?=\(\(\) => \{)/);
  const end = script.indexOf("</script>");
  const code = script.slice(0, end);
  if (end < 0 || code.split(ANCHOR).length !== 2)
    throw new Error("admin/index.html: the place for the new views was not found");
  return {
    html: `${before}<script src="main.js">${script.slice(end)}`,
    code: code.replace(ANCHOR, () => HOOK + ANCHOR),
  };
}

export function setAdminViews(code: string, file: string): string {
  if (!code.includes("__ADMIN_VIEWS__")) throw new Error("The hook for the new admin views is missing");
  return code.replaceAll("__ADMIN_VIEWS__", `/${file}`);
}
