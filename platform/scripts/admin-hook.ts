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
  "desk",
  "student",
  "studentFile",
  "follow",
  "followOne",
  "books",
  "tbook",
  "groups",
  "reading",
];
/** Their old code (follow.js, desk.js …) is not loaded any more. */
const WITHOUT_OLD_VIEW = [
  "times.js",
  "desk.js",
  "notes.js",
  "book.js",
  "follow.js",
  "live.js",
  "liverec.js",
  "reading.js",
  "/app/mybooks.js",
];
/** The student whose page is open is part of the address: a reload and the Back button return to the same tab. */
const OLD_DESK = /^ {2}const DK = window\.DDDesk \?.*$/m;
const DESK = `
  const DK = {
    leave() {},
    route() {
      const [, id, tab] = /^#st\\/(\\d+)(?:\\/(\\w+))?/.exec(location.hash) || [];
      if (!id && location.hash !== "#desk") return false;
      void (id ? views.student(id, tab) : views.desk()).catch(() => {});
      return true;
    },
  };
  addEventListener("popstate", () => {
    if (DK.route() || !$("#dkH")) return;
    const open = $(".side button.on");
    if (open) open.click();
  });
`;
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
        if (!draw && old) return old.apply(views, a);
        if (!draw) return void (V.innerHTML = '<p class="msg err">✗ الصفحة دي محمّلتش. <a href="">حدّث الصفحة</a></p>');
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
  if (end < 0 || code.split(ANCHOR).length !== 2 || !OLD_DESK.test(code))
    throw new Error("admin/index.html: the place for the new views was not found");
  let html = `${before}<script src="main.js">${script.slice(end)}`;
  for (const file of WITHOUT_OLD_VIEW) {
    const without = html.replace(new RegExp(`<script src="${file}[^"]*"></script>\\n?`), "");
    if (without === html) throw new Error(`admin/index.html: ${file} was not found`);
    html = without;
  }
  return { html, code: code.replace(OLD_DESK, () => DESK.trim()).replace(ANCHOR, () => HOOK + ANCHOR) };
}

export function setAdminViews(code: string, file: string): string {
  if (!code.includes("__ADMIN_VIEWS__")) throw new Error("The hook for the new admin views is missing");
  return code.replaceAll("__ADMIN_VIEWS__", `/${file}`);
}
