/**
 * Lets new React views take the place of views of the existing student app (10_platform/public/app/app.js), one at a time.
 * The code below is put into the built copy of app.js, right before the app wraps its views, so it can use the names of
 * that scope. When the new script cannot be loaded, the old view is shown. Accounts of children keep the old views.
 */
const ANCHOR = "  // one page at a time: views load in order and only the last one asked for is shown";
const HOOK = `
  let moved;
  {
    const locked = canLearn ? SECK.filter(secOff) : LOCKED;
    const host = {
      view: V, config: C, get user() { return ME.user; }, family: KIDS_OF, language: lang, get fullLevel() { return String(ME.level || ""); },
      preview: ME.user.role === "preview", subscribed: !!(active && ME.enrollment),
      level: String(ME.level || (ME.placement && ME.placement.level) || "").slice(0, 2),
      currentPackage: (active && ME.enrollment.package) || "",
      salesNumber: DD.salesNumber(C), salesMessage: subMsg(), catalog: async () => SHOPC || (SHOPC = await catalog()),
      load: (path) => DD.on(api(path)), get certificates() { return ME.certificates || []; }, trainer: ME.trainer || null,
      nextSession: ME.next_session ? ME.next_session.starts_at : null, hasSessions: !!(ME.enrollment && ME.enrollment.sessions_total),
      get nextLesson() { return ME.next_session || null; }, get unread() { return +ME.unread || 0; },
      subscriptionStart: ME.enrollment ? ME.enrollment.start : null, day: TD.keeper,
      hasDayPlan: !!DAY, assistant: !!C.ai, openPlace: (p) => place(p), takeQuestion: () => { const q = ASK; ASK = null; return q || null; },
      ask: (question) => { ASK = question; go("msgs"); }, loadFresh: (path) => { api.drop(); return DD.on(api(path)); },
      canLearn, access: ENT, get enrollment() { return active ? ME.enrollment : null; }, lastTrial: +ME.trial || null, trialLength: THT, placement: ME.placement || null,
      get standing() { return { points: +ME.points || 0, streak: +ME.streak || 0, rank: +ME.rank || 0 }; },
      get examHomework() { return { open: +(ME.exam || {}).open || 0, total: +(ME.exam || {}).total || 0 }; },
      hasBooks: !!ME.user.lic_key, hasMagazine: !!DR, sendsMail: !!C.mail, opens: (k) => !secOff(k), sectionName: (k) => String(lab(k) || k).replace(/<[^>]*>/g, ""),
      drawToday: async (place) => { const card = await DL.todayCard().catch(() => ""); if (place.isConnected) place.innerHTML = card || \`<button type="button" class="btn navy" data-go="learn">\${DL.labels.learn}</button>\`; },
      notices: NFX, plan: DP.keeper, bookInApp: async () => { await DL.kit.ready; return DDMyBooks.extra(); }, say: (german) => DL.kit.speak(german, 0.9),
      hasSection: (k) => k === "plan" ? DP.on : tabs.some((t) => t[0] === k && !t[2]) || (k === "book" && canLearn && !KID),
      messagesSeen: () => { NFX.msgsSeen(); ME.unread = 0; for (const id of ["#unread", "#unreadB"]) if ($(id)) $(id).textContent = ""; },
      refresh: async () => { ME = await api("/api/me"); }, speak: (lines, rate, onEnd) => DSpeak.speak(lines, rate, { onEnd }),
      opensLevel: (l) => !!(ENT.all || (ENT.levels || []).includes(l) || (ENT.trial && l === "A1")),
      setLanguage: (l) => I18N.set(l), showTour: () => { if (window.__ddWel) window.__ddWel.show(); },
      signOut: async (everywhere) => {
        leaving = true; forget();
        if (window.DRec && DRec.store) DRec.store("clear").catch(() => {});
        await bye(); await post(everywhere ? "/api/auth/logout-all" : "/api/auth/logout", {}); location.replace("/");
      },
      lockOf: (k) => ({
        section: k, level: lvOff(k), reason: !canLearn ? "account" : lvOff(k) ? "level" : active ? "plan" : "trial",
        name: k === "words" ? DL.labels.vocab : k === "speak" ? DL.labels.speakL : k === "watch" ? X.watch : DL.labels[k] || X[k] || k,
        about: DL.labels[(k === "watch" ? "kompass" : k) + "X"] || "", mayTry: !canLearn && !ENT.used,
      }),
    };
    moved = (k, old, isLocked = false) => async (...a) => {
      let app, draw;
      try { app = await import("__APP_VIEWS__"); draw = await app.open(k, isLocked); } catch { return old.apply(views, a); }
      return app.show(draw, host, a);
    };
    if (!CHILD) {
      for (const k of ["shop", "stats", "plan", "mybooks", "placement", "msgs", "files", "certs", "rank", "alerts", "fix", "hw", "exam", "sess", "germany", "watch", "acct"]) if (views[k]) views[k] = moved(k, views[k]);
      overview = views.stats;
      for (const k of locked) views[k] = moved(k, views[k], true);
    }
  }
`;

/** The form with the name and the phone also stands before the app when an account has none yet (`block`). */
const PROFILE = "  const profileForm = (block) => {\n";
const PROFILE_HOOK = `  const profileForm = (block) => {
    if (block) for (const q of ["#nav .navtabs", "#bnav"]) if ($(q)) $(q).style.display = "none";
    return moved("profile", async () => oldProfileForm(block))(block ? "first" : "");
  };
  const oldProfileForm = (block) => {
`;

/** The start page of a student with a plan of the day. */
const HOME = "await TD.home();";
const HOME_HOOK = `await (CHILD ? TD.home() : moved("home", () => TD.home())());`;
/** Without a plan of the day the overview is the start page. It is called directly: the app shows one view at a time, and a view that waits for another one would never end. */
const START = "views.home = stats;";
const START_HOOK = "let overview = stats; views.home = (...a) => overview(...a);";
/** The day itself stays in today.js, because the bar above every lesson works with the same steps. */
const DAY = "  return { home, bar, nextBtn,";
const DAY_HOOK = `  const openLeftOver = (t) => { const u = at(t); if (u) location.href = u; else if (t.go.length > 1) X.lgo(...t.go); else X.go(t.go[0]); };
  const keeper = { load: () => X.on(load()), tick, open: goto, openLeftOver, cameBack: () => { const b = back; back = false; return b; } };
  return { keeper, home, bar, nextBtn,`;

/** What is ticked in the plan stays in daily.js, because it depends on what the lessons know. */
const PLAN = "  return { view, today, label: T.plan, on:";
const PLAN_HOOK = `  const state = (v, D, n) => ({ volume: v, n, days: D.d, finished: D.d.map((x) => dayDone(v, x)), pos: posOf(v, D), steps: D.d[n - 1].tasks.map((_, i) => ({ ok: tickOf(v, D.d[n - 1], i), byHand: hand(v, D.d[n - 1], i) })) });
  const keeper = {
    volumes: vols, started: X.start || null,
    load: async (v, n) => {
      if (!vols.includes(v)) { const now = await current(); return state(now.v, now.D, now.n); }
      const D = await load(v);
      if (!(await srv(v, n))) await learnt(D);
      return state(v, D, Math.max(1, Math.min(D.d.length, n || posOf(v, D) || 1)));
    },
    tick: async (v, n, i, on) => {
      const D = await load(v), d = D.d[n - 1];
      // a day that was closed as a whole before the steps were kept one by one
      if (!on && !course(v) && st()[v + "/" + n]) { d.tasks.forEach((_, j) => { if (j !== i && hand(v, d, j)) st()[key(v, d, j)] = 1; }); st()[v + "/" + n] = 0; }
      st()[key(v, d, i)] = on ? 1 : 0; kit.save();
      if (!on || !d.tasks.every((t, j) => t.o || tickOf(v, d, j))) return state(v, D, n);
      kit.tick(); if (SV) await kit.flush();
      return keeper.load(v, n);
    },
    reopen: async (v, n) => {
      const D = await load(v), d = D.d[n - 1];
      d.tasks.forEach((_, j) => { if (hand(v, d, j)) st()[key(v, d, j)] = 0; }); if (!course(v)) st()[v + "/" + n] = 0;
      kit.save(); if (SV) await kit.flush();
      return keeper.load(v, n);
    },
  };
  return { keeper, view, today, label: T.plan, on:`;

/** The bell above every page stays in notes.js; the new page of notifications reads and changes the same list. */
const BELL = "  return { msgsSeen, alerts, fix,";
const BELL_HOOK = "  return { list: () => N, refresh, seen, msgsSeen, alerts, fix,";

function replaceOnce(code: string, place: string, by: string): string {
  const parts = code.split(place);
  if (parts.length !== 2) throw new Error(`This place for the new views was not found: ${place}`);
  return parts.join(by);
}

export const withAppHook = (code: string): string =>
  [
    [ANCHOR, HOOK + ANCHOR],
    [PROFILE, PROFILE_HOOK],
    [HOME, HOME_HOOK],
    [START, START_HOOK],
  ].reduce((done, [place = "", by = ""]) => replaceOnce(done, place, by), code);

export const withBellHook = (code: string): string => replaceOnce(code, BELL, BELL_HOOK);

export const withPlanHook = (code: string): string => replaceOnce(code, PLAN, PLAN_HOOK);

export const withDayHook = (code: string): string => replaceOnce(code, DAY, DAY_HOOK);

export const setAppViews = (code: string, file: string): string => {
  if (!code.includes("__APP_VIEWS__")) throw new Error("app.js: the hook is missing");
  return code.replace("__APP_VIEWS__", `/${file}`);
};
