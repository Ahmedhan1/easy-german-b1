/**
 * Lets new React views take the place of views of the existing student app (10_platform/public/app/app.js), one at a time.
 * The code below is put into the built copy of app.js, right before the app wraps its views, so it can use the names of
 * that scope. When the new script cannot be loaded, the old view is shown. Accounts of children keep the old views, except the kids' course.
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
      notices: NFX, plan: DP.keeper, lessons: DL.kit.keeper, bookInApp: async () => { await DL.kit.ready; return DDMyBooks.extra(); }, say: (german) => DL.kit.speak(german, 0.9),
      hasSection: (k) => k === "plan" ? DP.on : tabs.some((t) => t[0] === k && !t[2]) || (k === "book" && canLearn && !KID),
      messagesSeen: () => { NFX.msgsSeen(); ME.unread = 0; for (const id of ["#unread", "#unreadB"]) if ($(id)) $(id).textContent = ""; },
      refresh: async () => { ME = await api("/api/me"); }, speak: (lines, rate, onEnd) => DSpeak.speak(lines, rate, { onEnd }),
      isRecorded: (german) => !!(window.DSpeak && DSpeak.has(german)), stopSpeaking: () => { if (window.DSpeak) DSpeak.stop(); },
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
    moved = (k, old, isLocked = false) => {
      let app, draw;
      return async (...a) => {
        // DD.on: a student who opens another page meanwhile does not wait for the script of this one
        if (!draw) draw = await DD.on(import("__APP_VIEWS__").then((m) => (app = m).open(k, isLocked)).catch(() => null));
        return draw ? app.show((...x) => DD.on(draw(...x)), host, a) : old.apply(views, a);
      };
    };
    childHome = views.kids = moved("kids", views.kids);
    if (!CHILD) {
      for (const k of ["shop", "stats", "plan", "mybooks", "placement", "msgs", "files", "certs", "rank", "alerts", "fix", "hw", "exam", "sess", "germany", "watch", "acct", "mag", "maga", "vocab", "book", "hire", "interview"]) if (views[k]) views[k] = moved(k, views[k]);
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
/** The welcome of a new account and the tour of the menu; the old one stands in when the new one cannot be loaded. */
const WELCOME = "window.__ddWel = WEL;";
const WELCOME_HOOK = `if (WEL) {
    const old = WEL.show;
    WEL.show = () => import("__APP_VIEWS__").then((m) => m.showTour({ account: ME.user.id, name: (ME.user.first_name || ME.user.name || "").split(" ")[0], open: (view) => go(view) })).catch(old);
  }
  window.__ddWel = WEL;`;
/** Without a plan of the day the overview is the start page. It is called directly: the app shows one view at a time, and a view that waits for another one would never end. */
const START = "views.home = stats;";
const START_HOOK = "let overview = stats; views.home = (...a) => overview(...a);";
/** The day itself stays in today.js, because the bar above every lesson works with the same steps. */
const DAY = "  return { home, bar, nextBtn,";
const DAY_HOOK = `  const openLeftOver = (t) => { const u = at(t); if (u) location.href = u; else if (t.go.length > 1) X.lgo(...t.go); else X.go(t.go[0]); };
  const keeper = { load: () => X.on(load()), tick, open: goto, openLeftOver, cameBack: () => { const b = back; back = false; return b; } };
  nextBtn.data = (v, lv, id) => {
    if (!X.on0) return null;
    const t = find({ v, lv, id });
    if (!t || t.o) return { label: "day", go: async () => toDay() };
    return { label: must().some((z) => z !== t && !z.ok) ? "next" : "last", go: async () => { if (D && D.day) await next(D.day.tasks.find((z) => z.i === t.i)); } };
  };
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

/** The lessons: contents, progress and the course around them stay in learn.js, which shows the new pages in the place of its own. */
const LESSONS = "  // every lesson of a course level shows where it sits in the course";
const LESSONS_HOOK = `  const keeper = {
    learningPath: async (wanted) => {
      const level = myLv(wanted), c = canCourse(level) ? await DD.on(course(level, true).catch(() => null)) : null, g = P.goal || 3;
      const [p, hw, B] = await Promise.all([DD.on(plan(level)), c && DD.on(api("/api/me/assignments").catch(() => null)), DD.on(bookState(level).catch(() => null))]);
      return {
        level, previous: LV[LV.indexOf(level) - 1], skills: p.steps, percent: p.pct, next: p.next, advice: p.rec, homework: (hw && hw.items) || [],
        course: c && { weeks: c.M, percent: c.pct, current: c.cur, next: c.next, inOrder: !!c.gate, waiting: c.waiting || null },
        books: B && { map: B.M, states: B.items }, isTrial: !!(ENT.trial && !ENT.paid && !ENT.all),
        saved: Object.entries(P.bm || {}).filter(([k, v]) => v && k.startsWith(level + "|")).sort((a, b) => b[1].at - a[1].at).map(([, v]) => ({ t: v.t, go: v.go })),
        today: { goal: g, done: Math.min(g, (P.days || {})[today()] || 0), streak: streak(), due: deck().filter(isDue).length },
      };
    },
    contents: (n) => DD.on(data(n)), announce: ask, levelOf: myLv, best: (k, id) => (P[k] || {})[id], mark, say: (german, rate) => speak(german, rate),
    levels: () => LV.map((name) => ({ name, open: canSee(name) })), levelNote: (lv) => isOpen(lv) ? null : trialA1(lv) ? { kind: "sample" } : ENT.paid ? { kind: "level", open: ENT.levels || [] } : { kind: ENT.trial ? "trial" : "none" }, chooseLevel: (lv, view) => { views[view](lv); try { const s = history.state; if (s && s.v === view) history.replaceState({ ...s, lv: lv || null, id: null, p: null }, ""); } catch {} },
    bookChapters: (id, lv) => DD.on((async () => {
      const B = await bookState(lv).catch(() => null), all = (B && B.M.gram[id]) || [], list = (trialA1("A1") && !ENT.paid ? all.filter(([b, k]) => b === 1 && k <= 2) : all).slice(0, 4);
      const C = list.length && window.DDCh ? await DDCh().catch(() => null) : null;
      return list.map(([b, k]) => {
        const isDone = B.done(b, k), day = C ? C.c[b + "/" + k] : 0;
        return { title: B.M.ch[b][k - 1][0], code: B.M.b[b][0], chapter: k, isDone, ...(!isDone && C && day > C.pos ? { opensOn: day } : {}), ...(b === "C1" ? { href: "#book/" + k, place: ["book", k] } : { href: "/api/me/books?to=" + encodeURIComponent("/band" + b + "/#k" + k) }) };
      });
    })()), picture: (id) => "/learn/img/gen/" + (practiceArt[id] || id) + ".webp",
    orderOf: (questions, name) => optMix(questions, name), shuffled: (parts, name) => shuffle(parts, hash(name)), lockText,
    passed: (lv, r) => { if (r.course && ctx.pre) ctx.pre["/api/me/course?lv=" + encodeURIComponent(lv)] = r.course; cRefresh(lv); },
    keepAnswers: (p, score, q) => work(p.k, p.lv, p.id, score, { q }), keepText: (p, task, text) => work(p.k, p.lv, p.id, null, { task, text }),
    courseReady: (lv) => DD.on(cState(lv).catch(() => null)), homeworkOf: (p) => hwOf(p.lv, p.k, p.id) || undefined, isDone: (p) => doneU(p.lv, p.k, p.id), lessonAfter: (lv, it) => { const n = hwNext(lv, it); return n ? (n.k === "hw" ? "hw" : n.go) : null; },
    lockedTitles: async (view, lv) => (trialA1(myLv(lv)) && (await teaser())[view === "prep" ? "test" : view]) || [],
    workLocked: () => (!ENT.all && !ENT.paid && !(ENT.sec || []).includes("beruf") ? { kind: "work", mayTry: !ENT.trial } : null),
    bestMock: mockBest,
    mockDone: (lv, no, score, real, answers) => {
      P.mock = P.mock || {}; P.mock[lv + ":a"] = score; setBest(lv, no, score); P.mock[lv + ":n"] = +(P.mock[lv + ":n"] || 0) + 1; if (real && P.mock[lv] == null) P.mock[lv] = score;
      tick(); save(); flush(); if (real) dispatchEvent(new CustomEvent("dd:done", { detail: { k: "mock", id: lv, v: 1 } })); work("mock", lv, lv + "#" + no, score, answers);
    },
    corrects: !!C.ai, draftKey: dkey,
    bookProgress: () => ({ ...(P.book && typeof P.book === "object" ? P.book : {}) }),
    keepChapter: (n, chapter) => { P.book = keeper.bookProgress(); P.book[n] = chapter; tick(); save(); dispatchEvent(new CustomEvent("dd:done", { detail: { k: "book", id: n } })); },
    kidsProgress: () => ({ ...(P.kids && typeof P.kids === "object" ? P.kids : {}) }), dayStreak: () => streak(),
    keepUnit: (id, unit) => { P.kids = keeper.kidsProgress(); P.kids[id] = unit; tick(); save(); },
    hireProgress: () => ({ ...(P.hire && typeof P.hire === "object" ? P.hire : {}) }),
    keepHire: (id, unit, counts) => { P.hire = keeper.hireProgress(); P.hire[id] = unit; if (counts) tick(); save(); },
    recordingOf: (who, t) => (window.DSpeak ? DSpeak.key(DSpeak.VO[who] || "h", t) : ""),
    playedPart: () => { const a = window.DSpeak && DSpeak.el; return a && !a.paused && a.duration > 0 ? a.currentTime / a.duration : undefined; },
    handIn: async (p, it, job, onStep) => {
      job.job = job.job || uuid();
      if (job.blob && !job.key) {
        onStep("upload");
        const u = await fetch("/api/upload?kind=hw", { method: "POST", headers: { "Content-Type": job.type || job.blob.type || "audio/webm" }, body: job.blob }).then((x) => x.json()).catch(() => ({}));
        if (!u.key) return { ok: false, problem: ["unsupported", "size"].includes(u.error) ? "type" : "failed" };
        job.key = u.key;
      }
      onStep("marking");
      const res = await DD.post("/api/me/submit", { assignment_id: it.asg, text: job.text || "", audio_key: job.key || null, request_id: job.job }).catch(() => ({}));
      if (!res.ok) { const reason = /\\s/.test(res.error || "") ? res.error : res.error === "locked" ? lockText(res.lock) : ""; return { ok: false, problem: "failed", ...(reason && { reason }) }; }
      const S = await cRefresh(p.lv).catch(() => null), now = (S && hwOf(p.lv, p.k, it.id)) || { ...it, st: "wait" };
      mark(p.k, it.id, now.g || 1);
      return { ok: true, homework: now, feedback: res.ai || null };
    }, ready: () => DD.on(ready), sayParts: (parts, rate, on) => speak(parts, rate, on), stopSpeaking: hush, sentencesOf: split, practiceSentences: sents, voicesOf: cast,
    canSay: (s) => !!(window.DSpeak && DSpeak.has(s)) || (window.speechSynthesis ? speechSynthesis.getVoices() : []).some((v) => /^de/i.test(v.lang)),
    addWords: (words) => { P.words = P.words || {}; let n = 0; for (const [de, ...entry] of words) if (!P.words[de]) { P.words[de] = entry; n++; } if (n) save(); return n; },
    toggleWord: ([de, ar, en], g = "") => { P.words = P.words || {}; P.words[de] = P.words[de] ? 0 : [g, ar, en]; save(); return !!P.words[de]; }, deck,
    gradeWord: (de, ok) => { const s = { ...((P.srs = P.srs || {})[de] || {}) }; s.b = ok ? Math.min(6, (s.b || 0) + 1) : 0; s.d = Date.now() + IV[s.b]; s.t = Date.now(); P.srs[de] = s; save(); },
    wordsReviewed: (text) => { tick(); if (text && !got("voc", text)) mark("voc", text); save(); }, wordPicture: (de, en) => (/src="([^"]+)"/.exec(wpic(de, en)) || [])[1], runsCourse: (lv) => !!cOn(lv),
    wordsQuiz: async (lv, id) => {
      const S = await cState(lv, true).catch(() => null), x = S && courseItemC(S, "voc", id); if (!x || x.st === "pass" || x.lock) return null;
      const r = await fetch(\`/api/me/course/voc?lv=\${encodeURIComponent(lv)}&id=\${encodeURIComponent(id)}&lang=\${lang}\`).then((y) => y.json()).catch(() => ({}));
      return r.ok && (r.items || []).length ? { questions: r.items, place: { lv, k: "voc", id, version: r.quiz_version } } : null;
    },
    isSaved: (w) => !!(P.words || {})[w], saveWords: saveAll,
    explainLock: (lv, id) => { const x = cLock(["read", lv, id]); if (x) cAsk(x); }, nextStep: (p) => (p.k !== "hire" && window.DDNext && DDNext.data ? DDNext.data(p.k, p.lv, p.id) : null),
  };
  // the contents are asked for together with the script of the page, not after it
  for (const [k, ...files] of [["learn"], ["gram", "grammar", "reading"], ["read", "reading"], ["hear", "listening"], ["dict", "reading"], ["speak", "reading", "speaking"], ["write", "writing"], ["words"], ["fun", "fun"], ["prep", "exams"], ["beruf", "beruf"]]) {
    const old = views[k];
    let app, draw;
    views[k] = async (...a) => {
      if (k !== "beruf" || !keeper.workLocked()) ask(...files);
      if (!draw) draw = await DD.on(import("__APP_VIEWS__").then((m) => (app = m).openLesson(k)).catch(() => null));
      if (!draw) return old.apply(views, a);
      css(); V.onclick = null; return app.showLesson(k, (...x) => DD.on(draw(...x)), V, keeper, a);
    };
  }
`;

/** The views outside learn.js that work with lessons get the same keeper. */
const KIT = "guide, kit: { dkey,";
const KIT_HOOK = "guide, kit: { keeper, dkey,";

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
    [WELCOME, WELCOME_HOOK],
  ].reduce((done, [place = "", by = ""]) => replaceOnce(done, place, by), code);

export const withBellHook = (code: string): string => replaceOnce(code, BELL, BELL_HOOK);

export const withPlanHook = (code: string): string => replaceOnce(code, PLAN, PLAN_HOOK);

export const withLessonsHook = (code: string): string =>
  replaceOnce(replaceOnce(code, LESSONS, LESSONS_HOOK + LESSONS), KIT, KIT_HOOK);

export const withDayHook = (code: string): string => replaceOnce(code, DAY, DAY_HOOK);

export const setAppViews = (code: string, file: string): string => {
  if (!code.includes("__APP_VIEWS__")) throw new Error("The hook for the new views is missing");
  return code.replaceAll("__APP_VIEWS__", `/${file}`);
};
