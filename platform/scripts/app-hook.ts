/**
 * Lets new React views take the place of views of the existing student app (10_platform/public/app/app.js), one at a time.
 * The code below is put into the built copy of app.js, right before the app wraps its views, so it can use the names of
 * that scope. When the new script cannot be loaded, the old view is shown. Accounts of children keep the old views.
 */
const ANCHOR = "  // one page at a time: views load in order and only the last one asked for is shown";
const HOOK = `
  {
    const locked = canLearn ? SECK.filter(secOff) : LOCKED;
    const host = {
      view: V, config: C, user: ME.user, family: KIDS_OF,
      level: String(ME.level || (ME.placement && ME.placement.level) || "").slice(0, 2),
      currentPackage: (active && ME.enrollment.package) || "",
      salesNumber: DD.salesNumber(C), salesMessage: subMsg(), catalog: async () => SHOPC || (SHOPC = await catalog()),
      lockOf: (k) => ({
        section: k, level: lvOff(k), reason: !canLearn ? "account" : lvOff(k) ? "level" : active ? "plan" : "trial",
        name: k === "words" ? DL.labels.vocab : k === "speak" ? DL.labels.speakL : k === "watch" ? X.watch : DL.labels[k] || X[k] || k,
        about: DL.labels[(k === "watch" ? "kompass" : k) + "X"] || "", mayTry: !canLearn && !ENT.used,
      }),
    };
    for (const k of CHILD ? [] : ["shop", ...locked]) {
      const old = views[k];
      views[k] = async (...a) => {
        let app;
        try { app = await import("__APP_VIEWS__"); } catch { return old.apply(views, a); }
        return app.show(k, host);
      };
    }
  }
`;

export function withAppHook(code: string): string {
  const parts = code.split(ANCHOR);
  if (parts.length !== 2) throw new Error("app.js: the place for the new views was not found");
  return parts.join(HOOK + ANCHOR);
}

export const setAppViews = (code: string, file: string): string => {
  if (!code.includes("__APP_VIEWS__")) throw new Error("app.js: the hook is missing");
  return code.replace("__APP_VIEWS__", `/${file}`);
};
