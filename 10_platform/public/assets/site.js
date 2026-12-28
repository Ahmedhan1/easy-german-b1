// Shared site code: config, header/footer, language switcher, WhatsApp, countdown, forms, AI rendering, coach widget.
// Errors never fail silently: the visitor sees a short note, and the error is reported to the server
// (admin panel → overview → "أخطاء عند المستخدمين"), so problems on someone's own browser can be fixed.
(() => {
  let sent = 0, shown = 0;
  const L = (document.documentElement.lang || "ar").slice(0, 2);
  const TXT = { ar: "حصلت مشكلة صغيرة. جرّب مرة أخرى، وإذا تكرّرت حدّث الصفحة.", en: "Something went wrong. Please try again, or reload the page.", de: "Etwas ist schiefgelaufen. Bitte erneut versuchen oder die Seite neu laden." };
  const show = () => {
    if (Date.now() - shown < 4000) return; shown = Date.now();
    const el = document.createElement("div"); el.setAttribute("role", "alert");
    el.style.cssText = "position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99999;background:#B42318;color:#fff;padding:10px 16px;border-radius:10px;font:600 14px 'IBM Plex Sans Arabic',Inter,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:92vw;text-align:center";
    el.textContent = TXT[L] || TXT.ar; document.body && document.body.appendChild(el); setTimeout(() => el.remove(), 6000);
  };
  const report = (msg) => {
    if (sent++ >= 5) return;
    try { navigator.sendBeacon("/api/client-error", new Blob([JSON.stringify({ path: location.pathname + location.hash, msg: String(msg).slice(0, 600), ua: navigator.userAgent.slice(0, 200) })], { type: "application/json" })); } catch (e) {}
  };
  const ignore = (m) => !m || /ResizeObserver|^Script error|AbortError|^login$|^page left|turnstile|challenges\.cloudflare|googleusercontent|accounts\.google|extension:\/\/|Load failed|NetworkError|Failed to fetch/i.test(m);
  window.DDERR = (m, quiet) => { m = String(m && (m.message || m) || ""); if (ignore(m)) return; report(m); if (!quiet) show(); };
  addEventListener("error", (e) => { if (!e.filename || e.filename.startsWith(location.origin)) window.DDERR((e.message || "") + " @" + String(e.filename || "").split("/").pop() + ":" + e.lineno + (e.error && e.error.stack ? " | " + String(e.error.stack).split("\n").slice(1, 3).join(" ") : "")); });
  addEventListener("unhandledrejection", (e) => { const r = e.reason; window.DDERR(r && r.stack ? r.message + " | " + String(r.stack).split("\n").slice(1, 3).join(" ") : r); });
})();
window.DD = (() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const { t, L, lang } = window.I18N;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fmt = (n) => Number(n || 0).toLocaleString(lang === "de" ? "de-DE" : "en-US");
  const intl = (num) => { const d = String(num).replace(/\D/g, "").replace(/^00/, ""); return /^05\d{8}$/.test(d) ? "966" + d.slice(1) : d.startsWith("0") ? "20" + d.slice(1) : d; };
  const wa = (num, text) => `https://wa.me/${intl(num)}?text=${encodeURIComponent(text || "")}`;
  // the visitor's question with what sales needs to answer it at once: the page they wrote from and, after the placement
  // test, their result (the greeting itself is the approved wording from the settings, wa_ask)
  const askText = (c) => {
    const page = (document.querySelector("h1") || {}).textContent || document.title.split("|")[0];
    let lv = ""; try { lv = localStorage.getItem("dd_level") || ""; } catch {}
    const lab = { ar: ["الصفحة", "نتيجة اختبار المستوى"], en: ["Page", "Placement test result"], de: ["Seite", "Ergebnis Einstufungstest"] }[lang] || ["Page", "Level"];
    return [L(c.wa_ask), "", `${lab[0]}: ${String(page).replace(/\s+/g, " ").trim().slice(0, 90)}`, location.origin + location.pathname, lv ? `${lab[1]}: ${lv}` : ""].filter((x, i) => x || i === 1).join("\n").trim();
  };
  const icon = (n, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="/assets/icons.svg#i-${n}"/></svg>`;
  // One aggregate visit per tab and UTC day. No persistent visitor ID. Search engines are not visitors (and cost no request).
  let visitT = 0;
  if (!I18N.crawler) try {
    const day = new Date().toISOString().slice(0,10);
    if (!location.pathname.startsWith("/admin/") && sessionStorage.getItem("dd_visit_day") !== day) {
      sessionStorage.setItem("dd_visit_day",day);
      // counted together with the settings of the page where they are asked for anyway; alone only when nothing else is asked within 5 s
      const post = () => { if (visitT) { clearTimeout(visitT); visitT = 0; fetch("/api/activity",{method:"POST",headers:{"Content-Type":"application/json"},body:'{"stage":"visit"}',keepalive:true}).catch(()=>{}); } };
      visitT = setTimeout(post, 5000); addEventListener("pagehide", post);
      if (window.__cfg) window.__cfg.then((x) => { if (x && x.v) { clearTimeout(visitT); visitT = 0; } });
    }
  } catch {}
  let CFG = null;
  // /api/config is the same for every page of a visit: kept 10 minutes in this tab (one Worker call instead of one per
  // page). Prices shown from it are only a display: checkout re-checks the price on the server (409 when it changed).
  async function config() {
    if (CFG) return CFG;
    try { const s = JSON.parse(sessionStorage.getItem("dd_cfg_s") || "null"); if (s && Date.now() - s.at < 600e3 && s.cfg && s.cfg.ok !== false) return (CFG = s.cfg); } catch {}
    // Pages written as static text (grammar, exams, guides, courses) show no prices, only the phone numbers and the offer bar:
    // a copy up to 6 hours old is enough there, and a search engine needs no request at all (its numbers are in the page data).
    const still = I18N.forced && !document.querySelector("[data-live-config]");
    if (still && I18N.crawler) return (CFG = { phones: { sales: [{ number: "01011876425", whatsapp: true }], support: [{ number: "01228275295", whatsapp: true }] } });
    if (still) try { const s = JSON.parse(localStorage.getItem("dd_cfg_l") || "null"); if (s && Date.now() - s.at < 216e5 && s.cfg && s.cfg.phones) return (CFG = s.cfg); } catch {}
    const seen = visitT && !window.__cfg; if (seen) { clearTimeout(visitT); visitT = 0; }
    const came = window.__cfg ? await window.__cfg : null; if (CFG) return CFG;   // on the student's page the settings come along with the account
    try { CFG = came && came.c ? came.c : await fetch("/api/config" + (seen ? "?visit=1" : "")).then((r) => r.json()); try { sessionStorage.setItem("dd_cfg_s", JSON.stringify({ at: Date.now(), cfg: CFG })); } catch {} } catch { CFG = cached() || {}; }
    try { localStorage.setItem("dd_cfg", JSON.stringify({ flash: CFG.flash || null })); if (CFG.phones) localStorage.setItem("dd_cfg_l", JSON.stringify({ at: Date.now(), cfg: { phones: CFG.phones, wa_ask: CFG.wa_ask, flash: CFG.flash, links: CFG.links } })); } catch {}
    return CFG;
  }
  const cached = () => { try { return JSON.parse(localStorage.getItem("dd_cfg") || "null"); } catch { return null; } };
  const salesNumber = (c) => ((c.phones?.sales || []).find((p) => p.whatsapp) || (c.phones?.sales || [])[0] || {}).number || "";
  const fill = (tpl, vars) => String(L(tpl) || "").replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  const cur = (c) => L(c.currency) || "EGP";

  function header(active) {
    const links = [["/#features", "nav_features"], ["/#tour", "nav_tour"], ["/#levels", "nav_levels"], ["/#packages", "nav_packages"], ["/test/", "nav_test"], ["/aussprache/", "nav_phon"], ["/shop/", "nav_shop"], ["/contact", "nav_contact"]];
    const names = { ar: "العربية", en: "English", de: "Deutsch" };
    return `<div class="flash hide" id="flash"></div><header class="top"><div class="wrap"><a class="logo" href="/" aria-label="dabei Deutsch"><img src="/assets/logo.svg" alt="dabei Deutsch" width="190" height="42"></a>
      <nav id="mainnav">${links.map(([h, k]) => `<a href="${h}"${active === h ? ' class="on"' : ""}>${t(k)}</a>`).join("")}</nav>
      <div class="end"><div class="langsw" id="langsw"><button type="button" aria-label="${lang.toUpperCase()} – Language">${icon("world")}<span>${lang.toUpperCase()}</span></button><ul>${I18N.langs.map((l) => `<li><a href="#" data-l="${l}"${l === lang ? ' class="on"' : ""}>${names[l]}</a></li>`).join("")}</ul></div>
      <a class="btn soft sm" href="/app/" aria-label="${t("nav_login")}">${icon("user-check")}<span class="hide-sm">${t("nav_login")}</span></a><a class="btn gold sm cta" href="/test/">${t("cta_trial")}</a><button class="burger" aria-label="Menu" onclick="document.getElementById('mainnav').classList.toggle('open')">${icon("menu-2")}</button></div></div></header>`;
  }
  // social pages from the admin (links.facebook …); only https links to these sites are shown
  function soc(c) {
    const L0 = c.links || {}, ok = { facebook: /^https:\/\/(www\.|m\.)?(facebook|fb)\.com\//, instagram: /^https:\/\/(www\.)?instagram\.com\//, tiktok: /^https:\/\/(www\.)?tiktok\.com\/@/, youtube: /^https:\/\/(www\.)?youtube\.com\// };
    const N = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" };
    const a = Object.keys(ok).filter((k) => typeof L0[k] === "string" && ok[k].test(L0[k])).map((k) => `<a class="de" href="${esc(L0[k])}" target="_blank" rel="noopener me">${N[k]}</a>`);
    return a.length ? `<p class="fh" style="margin-top:14px">${t("f_follow")}</p>` + a.join("") : "";
  }
  function footer(c) {
    const ph = (list) => (list || []).map((p) => `<a class="de" href="${p.whatsapp ? wa(p.number, askText(c)) : "tel:" + esc(p.number)}" target="_blank" rel="noopener">${esc(p.number)}</a>`).join("");
    return `<footer><div class="wrap"><div class="cols"><div><img src="/assets/logo-dark.svg" alt="dabei Deutsch"><p>${t("footer_tag")}</p></div>
      <div><p class="fh">${t("f_platform")}</p><a href="/#features">${t("nav_features")}</a><a href="/#packages">${t("nav_packages")}</a><a href="/test/">${t("nav_test")}</a><a href="/aussprache/">${t("nav_phon")}</a><a href="/shop/">${t("nav_shop")}</a><a href="/#levels">${t("nav_levels")}</a><a href="/courses/a1/">Deutsch A1</a><a href="/courses/a2/">Deutsch A2</a><a href="/courses/b1/">Deutsch B1</a><a href="/courses/b2/">Deutsch B2</a><a href="/courses/c1/">Deutsch C1</a><a href="/german-for-kids/" lang="de">Deutsch für Kinder</a><a href="/goethe-telc/">Goethe · telc · ÖSD</a><a href="/german-for-work/">Ziel Deutschland</a><a href="/train-to-hire/">Train to Hire · Call Center</a></div>
      <div><p class="fh">${t("f_learn")}</p><a href="/grammar/">${t("f_gram")}</a><a href="/exam/">${t("f_exam")}</a><a href="/magazin/">${t("f_mag")}</a><a href="/guide/german-questions/">${t("f_qa")}</a><a href="/guide/german-courses-for-arabic-speakers/">${t("f_cmp")}</a><a href="/german-online-egypt/">${lang === "ar" ? "ألماني أونلاين في مصر" : lang === "de" ? "Online in Ägypten" : "Online in Egypt"}</a><a href="/german-online-gulf/">${t("f_gulf")}</a><a href="/about/">${t("f_about")}</a></div>
      <div><p class="fh">${t("g_sales")}</p>${ph(c.phones?.sales)}<p class="fh" style="margin-top:14px">${t("g_trainer")}</p>${ph(c.phones?.trainer)}</div>
      <div><p class="fh">${t("g_support")}</p>${ph(c.phones?.support)}<p class="fh" style="margin-top:14px">${t("f_help")}</p><a href="/contact">${t("nav_contact")}</a><a href="/privacy">${({ ar: "الخصوصية", en: "Privacy", de: "Datenschutz" })[(document.documentElement.lang || "ar").slice(0, 2)] || "Privacy"}</a>${soc(c)}</div></div>
      <div class="bottom"><span>© ${new Date().getFullYear()} dabei Deutsch · ${t("rights")}</span><span class="de">Ich bin dabei.</span></div></div></footer>
      <a class="fab" href="${wa(salesNumber(c), askText(c))}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("brand-whatsapp")}</a>`;
  }
  function countdown(el, endsAt) {
    const end = Date.parse(endsAt); if (!end || !el) return false;
    const tick = () => {
      let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
      el.innerHTML = [[d, "d"], [h, "h"], [m, "m"], [s, "s"]].map(([v, k]) => `<span>${String(v).padStart(2, "0")}<small>${t(k)}</small></span>`).join("");
    };
    tick(); setInterval(tick, 1000); return true;
  }
  async function mount(active) {
    document.body.insertAdjacentHTML("afterbegin", header(active));
    // pages without a <main>: their content becomes the main landmark (screen readers jump to it; axe landmark-one-main, QA-A11Y-03).
    // A div with role=main, so the page-level `body>main` rule (min-height) does not change the layout of these pages.
    if (!document.querySelector("main, [role=main]")) {
      const m = document.createElement("div"), hd = $("header.top"); m.setAttribute("role", "main"); m.id = "main";
      [...document.body.children].filter((el) => el !== hd && el.id !== "flash" && !/^(SCRIPT|NOSCRIPT|TEMPLATE|FOOTER|IFRAME)$/.test(el.tagName)).forEach((el) => m.appendChild(el));
      hd.after(m);
    }
    if (I18N.forced && I18N.pref !== I18N.forced && !I18N.twin(I18N.pref)) {   // only when this page has no version in the visitor's language
      const N = { en: ["This page is in Arabic.", "Open the English site"], de: ["Diese Seite ist auf Arabisch.", "Zur deutschen Website"] }[I18N.pref];
      const sum = document.getElementById("english");   // a page with its own English summary links to it instead of the home page
      if (N) $("header.top").insertAdjacentHTML("afterend", `<div class="langnote" dir="ltr" lang="${I18N.pref}">${icon("world")} <span>${N[0]}</span> <a href="${sum ? "#english" : "/"}">${sum ? { en: "Read the English summary", de: "Englische Zusammenfassung lesen" }[I18N.pref] : N[1]} ${sum ? "↓" : "→"}</a></div>`);
    }
    // pages written in Arabic only (SEO guides): in English / German every link to them says so before the click (audit #53)
    if (I18N.pref !== "ar") {
      // these have an English version under /en/: links go straight there; pages still only in Arabic get a tag
      const HAS_EN = /^\/(ausbildung-germany|courses\/(a1|a2|b1|b2|c1)|german-for-kids|grammar(\/[a-z0-9-]+)?|exam(\/[a-z0-9-]+)?|about|german-online-gulf|german-placement-test|german-family-reunion|german-for-nursing|german-for-work|german-online-egypt|goethe-telc|train-to-hire|guide\/[a-z-]+|learn-german-from-zero|aussprache)\/?$/;
      const AR_ONLY = /^\/privacy\.html$/;
      const tag = { en: "Arabic page", de: "Seite auf Arabisch" }[I18N.pref] || "العربية";
      const mark = () => document.querySelectorAll("a[href]:not([data-arpg])").forEach((a) => { let u; try { u = new URL(a.getAttribute("href"), location.href); } catch { return; }
        if (u.origin !== location.origin) return;
        if (HAS_EN.test(u.pathname)) { a.dataset.arpg = "en"; a.setAttribute("href", "/en" + u.pathname.replace(/\/?$/, "/") + u.hash); a.hreflang = "en"; return; }
        if (!AR_ONLY.test(u.pathname)) return; a.dataset.arpg = "1"; a.hreflang = "ar"; a.title = tag;
        a.insertAdjacentHTML("beforeend", ` <span class="arpg" lang="${I18N.pref}" style="font:600 11px/1.6 system-ui,sans-serif;background:#EEF2FF;color:#14213D;border-radius:999px;padding:1px 7px;white-space:nowrap">${tag}</span>`); });
      mark(); new MutationObserver(mark).observe(document.body, { childList: true, subtree: true });
    }
    $("#langsw > button").onclick = () => $("#langsw").classList.toggle("open");
    $("#langsw ul").onclick = (e) => { const a = e.target.closest("a[data-l]"); if (a) { e.preventDefault(); I18N.set(a.dataset.l); } };
    document.addEventListener("click", (e) => { if (!e.target.closest("#langsw")) $("#langsw")?.classList.remove("open"); });
    // offer bar: drawn at once from the last known settings (no page jump), then refreshed
    let cdOn = false;
    const flash = (f) => {
      const bar = $("#flash"), on = !!(f && f.active && (!f.ends_at || Date.parse(f.ends_at) > Date.now()));
      bar.classList.remove("pending"); bar.style.minHeight = "";
      bar.classList.toggle("hide", !on); if (!on) { bar.innerHTML = ""; return; }
      const html = `${icon("flame")} <span>${esc(L(f.label))} – ${esc(L(f.note))}</span>${f.ends_at ? '<span class="cd" id="cdTop"></span>' : ""}`;
      if (bar.dataset.h !== html) { bar.dataset.h = html; bar.innerHTML = html; cdOn = false; }
      if (f.ends_at && !cdOn) cdOn = countdown($("#cdTop"), f.ends_at);
    };
    // first visit (nothing cached yet): keep the bar's usual space free until /api/config says whether an offer runs, so
    // the page does not jump down when the bar arrives (layout shift, PERF-01/02/03). The heights are those of the bar with one
    // line (and two lines on a phone in English / German); the real bar replaces the placeholder.
    const c0 = cached();
    if (c0) flash(c0.flash);
    else { const bar = $("#flash"); bar.classList.remove("hide"); bar.classList.add("pending"); bar.style.minHeight = innerWidth < 600 && (document.documentElement.lang || "ar").slice(0, 2) !== "ar" ? "65px" : "41px"; }
    const c = await config();
    document.body.insertAdjacentHTML("beforeend", footer(c));
    flash(c.flash);
    I18N.apply();
    return c;
  }
  let challengeScript;
  function loadChallenge() {
    if (window.turnstile) return Promise.resolve(true);
    if (!challengeScript) challengeScript = new Promise(resolve => {
      const script = document.createElement("script");
      const timer = setTimeout(() => finish(false), 10000);
      function finish(ok) {
        clearTimeout(timer);
        script.onload = script.onerror = null;
        if (!ok) script.remove();
        resolve(ok);
      }
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.onload = () => finish(!!window.turnstile);
      script.onerror = () => finish(false);
      document.head.appendChild(script);
    });
    return challengeScript;
  }
  async function turnstile(el) {
    const c = await config(); if (!c.turnstile || !el) return () => "";
    let id;
    const start = async () => {
      el.replaceChildren();
      try {
        if (await loadChallenge()) {
          id = window.turnstile.render(el, { sitekey: c.turnstile, language: lang });
          return;
        }
      } catch {}
      const warning = document.createElement("p");
      warning.setAttribute("role","status");
      warning.textContent = {ar:"تعذّر تحميل التحقق الأمني.", en:"Security check could not load.", de:"Sicherheitsprüfung nicht geladen."}[lang];
      const retry = document.createElement("input");
      retry.type = "button"; retry.className = "btn soft sm";
      retry.value = {ar:"حاول مرة أخرى",en:"Try again",de:"Erneut versuchen"}[lang];
      retry.onclick = () => { challengeScript = null; start(); };
      el.append(warning, retry);
    };
    await start();
    return () => id == null ? "" : window.turnstile.getResponse(id) || "";
  }
  async function post(url, data) {
    const r = await fetch(url + (url.includes("?") ? "&" : "?") + "lang=" + lang, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, lang }) });
    try { dispatchEvent(new Event("dd:write")); } catch {} // pages that keep recent answers (the student app) drop them
    return r.json().catch(() => ({ ok: false, error: t("err") }));
  }
  // AI feedback rendering (writing / speaking)
  const AIL = {
    ar: { w: "تقييم الكتابة (تصحيح فوري)", s: "تقييم الكلام (تصحيح فوري)", score: "الدرجة", tf: "تنفيذ المهمة", g: "القواعد", v: "المفردات", c: "الترابط", fl: "الطلاقة", corr: "أخطاء تحتاج إلى تصحيح", pts: "المطلوب في الواجب", better: "نصك بعد التصحيح", cop: "غيّر الأسماء والأوقات والأسباب واكتب نصًا عن نفسك، ثم أرسله لتحصل على درجة.", tips: "نصائح", heard: "سمعناك تقول", nosp: "هذا التقييم مبني على كلامك بعد تحويله إلى نص، فلا يحكم على النطق ولا على الحوار مع شخص آخر. هذان يقيّمهما مدرّبك.", str: "نقاط قوتك", imp: "حسّن في" },
    en: { w: "Instant feedback – writing", s: "Instant feedback – speaking", score: "Score", tf: "Task", g: "Grammar", v: "Vocabulary", c: "Coherence", fl: "Fluency", corr: "Mistakes to correct", pts: "What the task asks", better: "Your text, corrected", cop: "Change the names, times and reasons, write a text about yourself and send it to get points.", tips: "Tips", heard: "We heard", nosp: "This feedback is based on your words turned into text. It does not judge pronunciation or a conversation with another person: your trainer does.", str: "Strengths", imp: "Work on" },
    de: { w: "Sofortkorrektur – Schreiben", s: "Sofortkorrektur – Sprechen", score: "Punkte", tf: "Aufgabe", g: "Grammatik", v: "Wortschatz", c: "Kohärenz", fl: "Flüssigkeit", corr: "Fehler zum Verbessern", pts: "Was die Aufgabe verlangt", better: "Dein Text, korrigiert", cop: "Ändere Namen, Zeiten und Gründe, schreib einen Text über dich und sende ihn, dann bekommst du Punkte.", tips: "Tipps", heard: "Wir haben gehört", nosp: "Diese Rückmeldung beruht auf dem Text deiner Aufnahme. Aussprache und Gespräch mit einer anderen Person bewertet sie nicht: Das macht dein Trainer.", str: "Stärken", imp: "Daran arbeiten" },
  }[lang];
  const meter = (k, v) => (v == null ? "" : `<div class="meter"><small>${k} · <b class="de">${v}</b></small><div class="bar"><i style="width:${Math.max(0, Math.min(100, v))}%"></i></div></div>`);
  const corrs = (list) => (list || []).map((c) => `<div class="corr"><div class="de" dir="ltr" lang="de" style="text-align:start"><span class="de x">${esc(c.original)}</span> → <span class="de v">${esc(c.corrected)}</span></div><small class="muted">${esc(c.explanation)}</small></div>`).join("");
  const ptsOf = (a) => ((a.points || []).length ? `<div class="mkpts"><b>${AIL.pts}</b><ul>${a.points.map((p) => `<li class="${p.ok ? "ok" : "no"}"><span aria-hidden="true">${p.ok ? "✓" : "✗"}</span> <bdi class="de" dir="ltr">${esc(p.t)}</bdi>${p.ok && p.q ? `<small class="muted de" dir="ltr" lang="de" style="display:block">„${esc(p.q)}“</small>` : ""}</li>`).join("")}</ul></div>` : "");
  function aiWriting(a) {
    if (!a || (a.score == null && !a.copied)) return "";
    return `<div class="aibox"><div class="h">${icon("sparkles")} ${AIL.w} · <span class="de">${esc(a.score == null ? "" : a.cefr || "")}</span></div><p class="mt0">${esc(a.summary || "")}</p>${a.copied ? `<p class="mt0">${AIL.cop}</p>` : ""}
      <div class="meters${a.score == null ? " hide" : ""}">${meter(AIL.score, a.score)}${meter(AIL.tf, a.task_fulfilment)}${meter(AIL.g, a.grammar)}${meter(AIL.v, a.vocabulary)}${meter(AIL.c, a.coherence)}</div>
      ${(a.strengths || []).length ? `<b>${AIL.str}:</b> ${a.strengths.map(esc).join(" · ")}<br>` : ""}${(a.improve || []).length ? `<b>${AIL.imp}:</b> ${a.improve.map(esc).join(" · ")}` : ""}
      ${ptsOf(a)}${(a.corrections || []).length ? `<h4 style="margin:12px 0 4px">${AIL.corr} (${a.corrections.length})</h4>${corrs(a.corrections)}` : ""}${a.improved_text ? `<h4 style="margin:12px 0 4px">${AIL.better}</h4><div class="de" dir="ltr" style="white-space:pre-wrap;background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px;text-align:left">${esc(a.improved_text)}</div>` : ""}</div>`;
  }
  function aiSpeaking(a) {
    if (!a || a.fluency == null) return "";
    return `<div class="aibox"><div class="h">${icon("microphone")} ${AIL.s} · <span class="de">${esc(a.cefr || "")}</span></div>${a.transcript ? `<small class="muted">${AIL.heard}:</small><div class="de" style="text-align:left;font-style:italic">„${esc(a.transcript)}“</div>` : ""}<p>${esc(a.summary || "")}</p>
      <div class="meters">${meter(AIL.fl, a.fluency)}${meter(AIL.g, a.grammar)}${meter(AIL.v, a.vocabulary)}${meter(AIL.tf, a.task)}</div><p class="small muted">${AIL.nosp}</p>${(a.tips || []).length ? `<b>${AIL.tips}:</b><ul>${a.tips.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${ptsOf(a)}${(a.corrections || []).length ? `<h4 style="margin:12px 0 4px">${AIL.corr} (${a.corrections.length})</h4>${corrs(a.corrections)}` : ""}</div>`;
  }
  // AI coach chat widget (styles in /assets/coach.css, loaded on demand)
  // kit (student area only): guide() = next lesson / weak point / due words from the device, sec = {section: label} that open.
  // «What now?», «My weak points» and «Where is …?» are answered here at once, without a request to the server.
  function coach(kit) {
    if ($("#coachBtn")) return;
    document.documentElement.classList.add("has-coach");
    if (!document.querySelector('link[href="/assets/coach.css"]')) document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="/assets/coach.css">');
    const CX = {
      ar: { sub: "أونلاين · يرد بالعربي والإنجليزي والألماني", foot: "ردود آلية فورية وقد تخطئ أحيانًا. مدرّبك يستطيع قراءة هذه المحادثة.", err: "حصلت مشكلة في الاتصال، جرّب مرة أخرى.",
        chips: ["صحّح لي: Ich habe gestern ins Kino gegangen.", "ما الفرق بين haben و sein في الماضي؟", "اشرحلي Akkusativ ببساطة", "كيف أقول «أريد أن أحجز موعدًا» بالألماني؟"] },
      en: { sub: "Online · replies in English, Arabic or German", foot: "Automated instant answers can make mistakes. Your trainer can read this chat.", err: "Connection problem – please try again.",
        chips: ["Correct me: Ich habe gestern ins Kino gegangen.", "haben or sein in the past tense?", "Explain the Akkusativ simply", "How do I say “I'd like to book an appointment”?"] },
      de: { sub: "Online · antwortet auf Deutsch, Englisch oder Arabisch", foot: "Automatische Sofortantworten können sich irren. Dein Trainer kann diesen Chat lesen.", err: "Verbindungsproblem – bitte nochmal.",
        chips: ["Korrigier mich: Ich habe gestern ins Kino gegangen.", "Perfekt mit haben oder sein?", "Erklär mir den Akkusativ einfach", "Wie sage ich „Ich möchte einen Termin buchen“?"] },
    }[lang] || {};
    const SEND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    // safe light formatting for coach replies: tables -> lines, headings -> bold, code fences / rules removed, lists -> bullets
    const fmtMsg = (raw) => {
      let t = String(raw || "").replace(/\r/g, "").replace(/```[a-zA-Z]*\n?/g, "").replace(/^\s*(-{3,}|\*{3,}|_{3,})\s*$/gm, "");
      t = t.split("\n").map((ln) => {
        if (/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(ln)) return null;            // table separator row
        if (/^\s*\|.*\|\s*$/.test(ln)) return "• " + ln.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()).filter(Boolean).join(" — ");
        const h = ln.match(/^\s*#{1,6}\s+(.*)$/); if (h) return "**" + h[1].replace(/\*\*/g, "") + "**";
        return ln.replace(/^\s*[-*]\s+/, "• ");
      }).filter((x) => x !== null).join("\n").replace(/\n{3,}/g, "\n\n").trim();
      return esc(t).replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<i>$2</i>").replace(/`([^`\n]+)`/g, "<code>$1</code>");
    };
    const row = (who, html, cls = "") => who === "a" ? `<div class="row a"><span class="mini">${icon("robot")}</span><div class="m a ${cls}" dir="auto">${html}</div></div>` : `<div class="row u"><div class="m u" dir="auto">${html}</div></div>`;
    const GX = {
      ar: { q: { now: "ماذا أتعلّم الآن؟", weak: "ما نقاط ضعفي؟", due: "راجع معي كلماتي", map: "أين أجد كل شيء؟" }, now: (g) => `أنت في مستوى **${g.lv}** وأنجزت **${g.pct}%**.\nخطوتك التالية: **${g.next.st}**\n${g.next.t}`, all: "أنهيت كل الدروس المفتوحة. ممتاز! جرّب امتحانًا تدريبيًا.", start: "ابدأ الآن", weak: "هذه أهم الأشياء التي تستحق وقتك اليوم:", noweak: "لا توجد نقطة ضعف واضحة حتى الآن. أكمل دروسك وسأخبرك.", due: (n) => n ? `عندك **${n}** كلمة تحتاج مراجعة اليوم. خمس دقائق تكفي.` : "لا توجد كلمات مستحقة اليوم. أضف كلمات من القراءة بالضغط عليها.", dueB: "راجع الكلمات", map: "اختر القسم الذي تريده:", here: "تفضّل، اضغط لفتح القسم:", place: "اسألني أو قل: أين أجد القواعد؟", more: "وبعدها:" },
      en: { q: { now: "What should I do now?", weak: "My weak points", due: "Review my words", map: "Where is everything?" }, now: (g) => `You are at **${g.lv}**, **${g.pct}%** done.\nYour next step: **${g.next.st}**\n${g.next.t}`, all: "You have finished every open lesson. Well done! Try a mock exam.", start: "Start now", weak: "These are worth your time today:", noweak: "No clear weak point yet. Keep going and I will tell you.", due: (n) => n ? `**${n}** words are due today. Five minutes are enough.` : "No words are due today. Tap words in the reading texts to add them.", dueB: "Review words", map: "Pick a section:", here: "Here you are, tap to open:", place: "Ask me, or say: where is the grammar?", more: "Then:" },
      de: { q: { now: "Was soll ich jetzt lernen?", weak: "Meine Schwächen", due: "Wörter wiederholen", map: "Wo finde ich was?" }, now: (g) => `Du bist auf **${g.lv}** und hast **${g.pct} %** geschafft.\nDein nächster Schritt: **${g.next.st}**\n${g.next.t}`, all: "Du hast alle offenen Lektionen geschafft. Super! Probier eine Probeprüfung.", start: "Jetzt starten", weak: "Das lohnt sich heute besonders:", noweak: "Noch keine klare Schwäche. Lern weiter, dann sage ich dir Bescheid.", due: (n) => n ? `Heute sind **${n}** Wörter dran. Fünf Minuten reichen.` : "Heute sind keine Wörter fällig. Tippe in den Lesetexten auf Wörter, um sie zu sammeln.", dueB: "Wörter üben", map: "Wähle einen Bereich:", here: "Bitte schön, tippe zum Öffnen:", place: "Frag mich oder sag: Wo ist die Grammatik?", more: "Danach:" },
    }[lang] || null;
    const SEC = kit && kit.sec || {};
    // «where is …» in three languages -> the section; anything else goes to the tutor
    const FIND = [["gram", /قواعد|جرامر|grammar|grammatik/i], ["read", /قراءة|قراية|نصوص|reading|lesen/i], ["hear", /استماع|سماع|listening|hören/i], ["words", /كلمات|مفردات|vocab|words|wörter|wortschatz/i], ["write", /كتابة|writing|schreib/i], ["speak", /محادثة|كلام|تحدث|شادو|speaking|shadow|sprechen/i], ["hw", /واجب|homework|hausaufgabe/i], ["exam", /امتحان المستوى|level exam|niveauprüfung/i], ["prep", /امتحان|اختبار|جوته|تيلك|exam|test|goethe|telc|prüfung/i], ["interview", /مقابل|انترفيو|إنترفيو|interview|vorstellungs/i], ["beruf", /مهن|اوسبيلدونج|أوسبيلدونج|ausbildung|beruf|job/i], ["hire", /كول ?سنتر|train to hire|call ?cent/i], ["sess", /جلس|حصة|موعد|session|termin|sitzung/i], ["msgs", /رسائل|رسالة|مدر[ّ]?ب|ترينر|trainer|message|nachricht/i], ["certs", /شهاد|certificate|zertifikat/i], ["files", /ملفات|مذكرات|files|dateien/i], ["watch", /فيديو|يوتيوب|video/i], ["fun", /مسلسل|ترفيه|fun|serien/i], ["germany", /فيزا|سفر|ألمانيا|المانيا|visa|visum|germany|deutschland/i], ["kids", /أطفال|اطفال|kids|kinder/i], ["shop", /باق|اشتراك|سعر|دفع|package|price|paket|preis/i], ["acct", /حسابي|كلمة السر|باسورد|account|password|konto|passwort/i], ["placement", /تحديد المستوى|placement|einstufung/i]];
    const WHERE = /(^|\s)(أين|اين|فين|وين|افتح|وديني|خذني|أريد فتح|عايز افتح)(\s|$)|\b(where|open|take me|go to|wo ist|wo sind|wo finde|öffne|zeig mir)\b/i;
    const acts = (L) => L.length ? `<div class="acts">${L.map(([g, n], i) => `<button type="button" class="${i ? "" : "p"}" data-act="${esc(JSON.stringify(g))}" dir="auto">${esc(n)}</button>`).join("")}</div>` : "";
    const local = async (k) => {
      if (k === "map") return [GX.map, Object.entries(SEC).filter(([x]) => x !== "home").map(([x, n]) => [[x], n])];
      if (k.startsWith("sec:")) return [GX.here, k.slice(4).split(",").map((x) => [[x], SEC[x]])];
      const g = await kit.guide();
      if (k === "due") return [GX.due(g.due), g.due ? [[["words"], GX.dueB]] : SEC.read ? [[["read"], SEC.read]] : []];
      if (k === "weak") return g.rec.length ? [GX.weak + "\n" + g.rec.map((x) => "• " + x.t).join("\n"), g.rec.map((x) => [x.go, x.l])] : [GX.noweak, g.next ? [[g.next.go, GX.start]] : []];
      return g.next ? [GX.now(g) + (g.due ? `\n\n${GX.more} ${GX.due(g.due)}` : ""), [[g.next.go, GX.start], ...(g.due ? [[["words"], GX.dueB]] : [])]] : [g.wait || GX.all, [...(g.wait && SEC.hw ? [[["hw"], SEC.hw]] : []), ...(SEC.prep ? [[["prep"], SEC.prep]] : [])]];
    };
    const intent = (v) => { if (!kit || !GX) return ""; const q = Object.entries(GX.q).find(([, x]) => x === v); if (q) return q[0];
      if (v.length > 70 || !WHERE.test(v)) return ""; const f = FIND.filter(([k, r]) => SEC[k] && r.test(v)).map((x) => x[0]).slice(0, 3); return f.length ? "sec:" + f.join(",") : ""; };
    // the tutor may end an answer with [[go:section]]: shown as buttons, only for sections this account can open
    const split = (t) => { const a = []; const x = String(t || "").replace(/\[\[\s*go:\s*([a-z]+)\s*\]\]/gi, (_, k) => { k = k.toLowerCase(); if (SEC[k] && !a.some((y) => y[0][0] === k)) a.push([[k], SEC[k]]); return ""; }); return [x.trim(), a.slice(0, 3)]; };
    const bub = (t, a) => { const [x, b] = split(t); return row("a", fmtMsg(x) + acts(a || b)); };
    const quick = kit && GX ? `<div class="chips quick" id="coachQ">${Object.values(GX.q).map((c) => `<button type="button" dir="auto">${esc(c)}</button>`).join("")}</div>` : "";
    // kit.log: the team looks at the platform as this student and reads the whole conversation; nothing can be sent
    const LOG = kit && kit.log, name = LOG ? "محادثات الطالب مع المساعد" : t("tr_coach");
    let hist = []; if (!LOG) try { hist = JSON.parse(sessionStorage.getItem("dd_coach") || "[]"); } catch {}
    document.body.insertAdjacentHTML("beforeend", `<button class="coach-btn" id="coachBtn" type="button" aria-label="${esc(name)}"><span class="av">${icon("robot")}</span><span class="lbl">${esc(name)}</span></button>
      <div class="coach${lang === "ar" ? " rtl" : ""}" id="coach" role="dialog" aria-label="${esc(t("coach_title"))}"><header><span class="av">${icon("robot")}</span><div class="tt"><b>${LOG ? esc(name) : t("coach_title")}</b><small>${LOG ? "للقراءة فقط" : `<i></i>${esc(CX.sub || "")}`}</small></div><button id="coachX" type="button" aria-label="Close">${icon("x")}</button></header>
      <div class="msgs" id="coachMsgs" aria-live="polite">${LOG ? "" : `${row("a", fmtMsg(t("coach_hello")))}<div class="chips" id="coachChips">${(CX.chips || []).map((c) => `<button type="button" dir="auto">${esc(c)}</button>`).join("")}</div>`}
      ${hist.map((m) => m.role === "user" ? row("u", fmtMsg(m.content)) : bub(m.content, m.a)).join("")}</div>${LOG ? "</div>" : `${quick}
      <form id="coachF"><textarea id="coachIn" rows="1" dir="auto" placeholder="${esc(kit && GX ? GX.place : t("coach_ph"))}" maxlength="1200" aria-label="${esc(t("coach_ph"))}"></textarea><button type="submit" aria-label="${esc(t("coach_send"))}">${SEND}</button></form><div class="foot">${esc(CX.foot || "")}</div></div>`}`);
    const box = $("#coachMsgs"), inp = $("#coachIn"), btn = $("#coachF button"), panel = $("#coach"), fab = $("#coachBtn");
    if (hist.length) $("#coachChips").remove();
    const open = (o) => { panel.classList.toggle("open", o); fab.classList.toggle("hide", o); if (o) { box.scrollTop = 1e6; setTimeout(() => (inp || $("#coachX")).focus(), 50); if (LOG && !box.childElementCount) older(); } };
    fab.onclick = () => open(true); $("#coachX").onclick = () => open(false);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("open")) open(false); });
    // one page of the conversation, older ones above it on demand; the time stands over every question (Cairo)
    let first = 0; const older = async () => {
      $("#coachOld")?.remove(); box.insertAdjacentHTML("afterbegin", `<p class="when" id="coachLd">جارٍ التحميل…</p>`);
      const r = await kit.log(first).catch(() => null), ok = r && r.ok, end = !first; $("#coachLd").remove(); const was = box.scrollHeight;
      const when = (x) => new Date(x).toLocaleString("ar-EG-u-nu-latn", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Cairo" });
      const L = ok ? r.items : []; if (L.length) first = L[0].id;
      box.insertAdjacentHTML("afterbegin", (!ok || r.more ? `<div class="chips" id="coachOld"><button type="button">${ok ? "رسائل أقدم" : "لم تُفتح المحادثة. جرّب مرة أخرى"}</button></div>` : "")
        + (ok && end && !L.length ? `<p class="when">لا توجد رسائل محفوظة من هذا الطالب للمساعد حتى الآن.</p>` : "")
        + L.map((m) => `<p class="when">${esc(when(m.at))}</p>` + row("u", fmtMsg(m.q)) + (m.a ? row("a", fmtMsg(split(m.a)[0])) : row("a", "لم يصله رد على هذا السؤال", "err"))).join(""));
      const b = $("#coachOld button"); if (b) b.onclick = older; box.scrollTo({ top: end ? 1e6 : box.scrollHeight - was, behavior: "instant" });
    };
    if (LOG) return;
    const grow = () => { inp.style.height = "auto"; inp.style.height = Math.min(120, inp.scrollHeight) + "px"; };
    inp.addEventListener("input", grow);
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("#coachF").requestSubmit(); } });
    // every question can go on to the trainer: one tap sends it as a message of the student
    const TT = { ar: ["أرسل هذا السؤال إلى مدرّبك أيضًا", "✓ وصل سؤالك إلى مدرّبك. يرد عليك في «مدرّبي»."], en: ["Send this question to your trainer too", "✓ Your trainer has your question and answers under “My trainer”."], de: ["Diese Frage auch an deinen Trainer schicken", "✓ Dein Trainer hat deine Frage und antwortet unter „Mein Trainer“."] }[lang] || [], toTr = (q) => (kit && kit.ask ? `<div class="chips"><button type="button" data-totr="${esc(q)}">✉ ${esc(TT[0])}</button></div>` : "");
    box.addEventListener("click", async (e) => { const b = e.target.closest("[data-totr]"); if (!b || b.disabled) return; b.disabled = true; const r = await kit.ask(b.dataset.totr).catch(() => null); if (r && r.ok) b.textContent = TT[1]; else b.disabled = false; });
    const send = async (v) => {
      $("#coachChips")?.remove();
      box.insertAdjacentHTML("beforeend", row("u", fmtMsg(v)) + `<div class="row a" id="typing"><span class="mini">${icon("robot")}</span><div class="m a typing"><i></i><i></i><i></i></div></div>`); box.scrollTop = 1e6;
      hist.push({ role: "user", content: v }); btn.disabled = true;
      const k = intent(v), own = k ? await local(k).catch(() => null) : null;
      const r = own ? {} : await (async () => { const g = kit ? await kit.guide().catch(() => null) : null;
        return post("/api/ai/chat", { messages: hist.slice(-12).map((m) => ({ role: m.role, content: m.content })), ctx: kit ? { sec: Object.keys(SEC), lv: g ? g.lv : "", next: g && g.next ? g.next.st + " – " + g.next.t : "", weak: g ? g.rec.map((x) => x.t).join("; ") : "", here: kit.here ? kit.here() : "" } : undefined }); })().catch(() => ({}));
      $("#typing")?.remove(); btn.disabled = false;
      if (own) { if (kit.keep) kit.keep(v, own[0]); hist.push({ role: "assistant", content: own[0], a: own[1] }); box.insertAdjacentHTML("beforeend", bub(own[0], own[1])); }
      else if (r.ok) { hist.push({ role: "assistant", content: r.reply }); box.insertAdjacentHTML("beforeend", bub(r.reply) + toTr(v)); }
      else { hist.pop(); box.insertAdjacentHTML("beforeend", row("a", esc(r.error || CX.err || t("coach_off")), "err") + toTr(v)); }
      try { sessionStorage.setItem("dd_coach", JSON.stringify(hist.slice(-20))); } catch {}
      box.scrollTop = 1e6;
    };
    box.addEventListener("click", (e) => { const b = e.target.closest(".chips button:not([data-totr])"); if (b && !btn.disabled) send(b.textContent.trim()); });
    if ($("#coachQ")) $("#coachQ").onclick = (e) => { const b = e.target.closest("button"); if (b && !btn.disabled) send(b.textContent.trim()); };
    // an action button leaves the chat and opens the section or lesson through the page's own links
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-act]"); if (!b) return; const g = JSON.parse(b.dataset.act), a = document.createElement("button"); a.type = "button"; a.hidden = true;
      if (g.length > 1) a.dataset.lgo = JSON.stringify(g); else a.dataset.go = g[0]; document.body.append(a); open(false); a.click(); a.remove(); });
    $("#coachF").onsubmit = (e) => { e.preventDefault(); const v = inp.value.trim(); if (!v || btn.disabled) return; inp.value = ""; grow(); send(v); };
  }
  // copy that always works: Clipboard API, then the old way, then select the text so the user can copy it
  async function copy(text, btn) {
    const done = { ar: "نُسخ ✓", en: "Copied ✓", de: "Kopiert ✓" }[lang] || "✓";
    let ok = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); ok = true; } } catch (e) {}
    if (!ok) try { const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(ta); ta.select(); ok = document.execCommand("copy"); ta.remove(); } catch (e) {}
    if (btn) { const old = btn.dataset.label || btn.textContent; btn.dataset.label = old; btn.textContent = ok ? done : text; setTimeout(() => { btn.textContent = old; }, ok ? 2000 : 8000); }
    if (!ok) window.prompt({ ar: "انسخ من هنا:", en: "Copy from here:", de: "Hier kopieren:" }[lang] || "", text);
    return ok;
  }
  return { $, $$, esc, fmt, wa, icon, config, mount, countdown, fill, salesNumber, cur, turnstile, post, aiWriting, aiSpeaking, coach, t, L, lang, copy };
})();
/* a counted thing in Arabic: one, two, 3 to 10, 11 and more («168 كلمة», «3 صفحات») */
// The banks keep the right answer at the same place, so every screen has to mix. optMix gives the order of the options for a whole list of questions
// ({ o, a }): the right answers are spread evenly over the places, the same seed gives the same order. Answers are kept by the number of the option in the
// bank, never by its place. Two options (Richtig / Falsch) stay as they are. «a» may be missing (the browser does not know it): then only mixed.
window.optRnd = function (s) { var h = 2166136261, i; s = String(s); for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = (h + 0x6D2B79F5) | 0; var t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
window.optMix = function (qs, seed) {
  var bag = {}, rnd = window.optRnd(seed), mix = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  return qs.map(function (q) { var n = (q.o || []).length, r = [], i; for (i = 0; i < n; i++) r.push(i); if (n < 3) return r;
    mix(r); if (!(q.a >= 0 && q.a < n)) return r;
    if (!bag[n] || !bag[n].length) { bag[n] = []; for (i = 0; i < n; i++) bag[n].push(i); mix(bag[n]); }
    var to = bag[n].pop(), at = r.indexOf(q.a); r[at] = r[to]; r[to] = q.a; return r; }); };
window.arN = function (n, one, two, few, many) { n = +n || 0; var r = n % 100; return n === 1 ? one : n === 2 ? two : n + " " + (r > 2 && r < 11 ? few : many); };
/* the same for a label out of a language table: cntW(4, "دقيقة") is «4 دقائق»; other languages and unknown words stay «4 word» */
(function () {
  var T = {}; [["كلمة واحدة", "كلمتان", "كلمات", "كلمة"], ["صفحة واحدة", "صفحتان", "صفحات", "صفحة"], ["سؤال واحد", "سؤالان", "أسئلة", "سؤالًا"], ["تمرين واحد", "تمرينان", "تمارين", "تمرينًا"], ["دقيقة واحدة", "دقيقتان", "دقائق", "دقيقة"], ["ساعة واحدة", "ساعتان", "ساعات", "ساعة"], ["جملة واحدة", "جملتان", "جمل", "جملة"], ["يوم واحد", "يومان", "أيام", "يومًا"], ["درس واحد", "درسان", "دروس", "درسًا"], ["خطوة واحدة", "خطوتان", "خطوات", "خطوة"], ["كتاب واحد", "كتابان", "كتب", "كتابًا"], ["واجب واحد", "واجبان", "واجبات", "واجبًا"], ["رسالة واحدة", "رسالتان", "رسائل", "رسالة"], ["مرة واحدة", "مرتان", "مرات", "مرة"]].forEach(function (f) { T[f[0].split(" ")[0]] = T[f[2]] = T[f[3]] = f; });
  window.cntW = function (n, w) { var f = T[w]; if (f && /^\/admin/.test(location.pathname)) f = [f[0], f[1].replace(/ان$/, "ين"), f[2], f[3].replace(/ًا$/, "")];   /* the team pages are in Egyptian */
    return f && /^\d+$/.test(String(n)) ? window.arN(n, f[0], f[1], f[2], f[3]) : n + " " + w; };
})();
/* German text says that it is German (a screen reader changes its voice), and a page drawn by script keeps one main heading. The app does the same for its lessons (app.js). */
(function () {
  if (document.getElementById("view") || /^\/admin/.test(location.pathname)) return; var due = 0;
  var mark = function () { due = 0; if (document.documentElement.lang !== "de") document.querySelectorAll(".de:not([lang])").forEach(function (e) { if (!/[\u0600-\u06FF]/.test(e.textContent)) e.lang = "de"; });
    if (!document.querySelector("h1")) { var h = document.querySelector("main h2"); if (h) h.setAttribute("aria-level", "1"); } };
  var on = function () { mark(); new MutationObserver(function () { if (!due) due = setTimeout(mark, 150); }).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", on); else on();
})();
