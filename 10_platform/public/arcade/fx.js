/* DABEI ARCADE – game feel (juice) shared by the three games: one feedback(tier) call per event keeps them proportional.
   Visual only: nothing here changes the game state, the answers or what is saved. Everything is skipped when the player
   asked for less motion (system setting or the game's own "picture motion" switch); colours and sounds still tell the result.
   Tiers (small / medium / large) follow the usual game-feel table: a tick for a tap, a burst for a right answer, confetti
   and a big pop for a solved case. Flashes stay far below three a second (WCAG 2.3.1). */
(() => {
  const RMQ = matchMedia("(prefers-reduced-motion: reduce)");
  let motionOff = false;   // the game's own setting (life.js "picture motion")
  const calm = () => motionOff || RMQ.matches;
  let layer = null;
  const L = () => {
    if (layer && document.body.contains(layer)) return layer;
    layer = document.createElement("div"); layer.className = "afx-layer"; layer.setAttribute("aria-hidden", "true"); document.body.append(layer); return layer;
  };
  const center = (el) => { if (!el || !el.getBoundingClientRect) return { x: innerWidth / 2, y: innerHeight / 2 }; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const COL = { ok: ["#34D399", "#A7F3D0", "#FACC15", "#FFFFFF"], gold: ["#FACC15", "#FDE68A", "#F59E0B", "#FFFFFF"], party: ["#F87171", "#FACC15", "#34D399", "#60A5FA", "#C084FC", "#FFFFFF"], find: ["#FDE68A", "#FFFFFF", "#93C5FD"] };

  // particles: small DOM pieces thrown out with ease-out and gravity, removed when done (no leftover nodes)
  function burst(el, n = 10, pal = "ok", spread = 1) {
    if (calm()) return; const { x, y } = center(el), cols = COL[pal] || COL.ok, host = L();
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i"), a = Math.random() * Math.PI * 2, d = (40 + Math.random() * 70) * spread, s = 5 + Math.random() * 6;
      p.className = "afx-p" + (pal === "party" && i % 3 ? " sq" : ""); p.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${cols[i % cols.length]}`;
      host.append(p);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d, fall = pal === "party" ? 140 + Math.random() * 120 : 30;
      p.animate([{ transform: "translate(-50%,-50%) scale(1) rotate(0deg)", opacity: 1 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.9) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(calc(-50% + ${dx * 1.25}px), calc(-50% + ${dy + fall}px)) scale(.4) rotate(${Math.random() * 720}deg)`, opacity: 0 }], { duration: 700 + Math.random() * (pal === "party" ? 900 : 300), easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }
  // a number or word that pops up from the element with overshoot and fades (e.g. "+3", "🔥 ×3")
  function pop(el, text, cls = "") {
    const { x, y } = center(el), t = document.createElement("b"); t.className = "afx-pop " + cls; t.dir = "ltr"; t.textContent = text; t.style.cssText = `left:${x}px;top:${y}px`; L().append(t);
    const k = calm() ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }] : [{ transform: "translate(-50%,-30%) scale(.4)", opacity: 0 }, { transform: "translate(-50%,-90%) scale(1.25)", opacity: 1, offset: 0.25 },
      { transform: "translate(-50%,-110%) scale(1)", opacity: 1, offset: 0.6 }, { transform: "translate(-50%,-170%) scale(.95)", opacity: 0 }];
    t.animate(k, { duration: 1100, easing: "ease-out" }).onfinish = () => t.remove();
  }
  // shake: decaying sideways motion of a panel (never the page layout); ends exactly at rest
  const shaking = new WeakSet();
  function shake(el, strength = 1) {
    if (!el || calm() || shaking.has(el)) return; shaking.add(el); const a = 9 * strength;
    el.animate([0, -1, 0.8, -0.6, 0.4, -0.2, 0].map((f) => ({ transform: `translateX(${f * a}px)` })), { duration: 380, easing: "linear" }).onfinish = () => shaking.delete(el);
  }
  // squash on a pressed button: down, overshoot, rest
  function press(el) { if (!el || calm()) return; el.animate([{ transform: "scale(1)" }, { transform: "scale(.93)" }, { transform: "scale(1.04)" }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" }); }
  // a soft coloured edge glow over the screen: green for right, red for wrong (one at a time, never strobing)
  let lastFlash = 0;
  function flash(kind) {
    const now = performance.now(); if (now - lastFlash < 400) return; lastFlash = now;
    const f = document.createElement("div"); f.className = "afx-flash " + kind; L().append(f);
    f.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0 }], { duration: calm() ? 500 : 650, easing: "ease-out" }).onfinish = () => f.remove();
  }
  const buzz = (ms) => { try { if (!calm() && navigator.vibrate) navigator.vibrate(ms); } catch {} };

  // one call per event: the whole arcade stays proportional
  function feedback(tier, el, opt = {}) {
    if (tier === "tap") { press(el); return; }
    if (tier === "find") { burst(el, 8, "find", 0.7); return; }
    if (tier === "good") { press(el); burst(el, 12, "ok"); flash("ok"); if (opt.pts) pop(el, opt.pts); buzz(18); return; }
    if (tier === "bad") { shake(opt.shake || el); flash("bad"); buzz([30, 40, 30]); return; }
    if (tier === "streak") { pop(el, opt.text || "🔥", "hot"); burst(el, 16, "gold", 1.2); return; }
    if (tier === "win") { flash("ok"); confetti(); if (opt.pts) pop(el, opt.pts, "big"); buzz([20, 60, 40]); }
  }
  // confetti from the top corners for a solved case or a finished episode
  function confetti(n = 60) {
    if (calm()) return; const host = L(), cols = COL.party;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i"), fromL = i % 2 === 0, x0 = fromL ? -10 : innerWidth + 10, s = 6 + Math.random() * 6;
      p.className = "afx-p sq"; p.style.cssText = `left:${x0}px;top:${innerHeight * 0.35}px;width:${s}px;height:${s * 0.6}px;background:${cols[i % cols.length]}`; host.append(p);
      const dx = (fromL ? 1 : -1) * (innerWidth * (0.25 + Math.random() * 0.45)), up = innerHeight * (0.25 + Math.random() * 0.3), down = innerHeight * (0.5 + Math.random() * 0.4);
      p.animate([{ transform: "translate(0,0) rotate(0deg)", opacity: 1 }, { transform: `translate(${dx * 0.6}px,${-up}px) rotate(${Math.random() * 540}deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${dx}px,${down}px) rotate(${Math.random() * 1080}deg)`, opacity: 0 }], { duration: 1800 + Math.random() * 1200, easing: "cubic-bezier(.15,.6,.35,1)", delay: Math.random() * 250 }).onfinish = () => p.remove();
    }
  }
  // count a number up with ease-out (score screens)
  function countUp(el, to, ms = 1200) {
    if (!el) return; if (calm()) { el.textContent = to; return; } const t0 = performance.now();
    const f = (n) => { const k = Math.min(1, (n - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
  }
  window.AFX = { feedback, burst, pop, shake, press, flash, confetti, countUp, setMotion: (on) => { motionOff = !on; }, calm };
})();
/* PQ-21: where a toast goes. A toast is a passing note and must never sit over a control the player needs: it takes the
   first horizontal strip, from the top down, that has no button, link or field under it (e.g. just below the game's top
   bar, or between the question and its answer buttons). It never catches a tap either (CSS: pointer-events:none). */
window.DDToastPlace = (t) => {
  const vh = innerHeight, h = t.offsetHeight, a = t.getBoundingClientRect(), gap = 8;
  const ctl = [...document.querySelectorAll("button, a[href], [role=button], input, select, textarea")].filter((e) => {
    if (t.contains(e)) return false; const cs = getComputedStyle(e); return cs.visibility !== "hidden" && +cs.opacity !== 0;
  }).map((e) => e.getBoundingClientRect()).filter((r) => r.width && r.height && r.bottom > 0 && r.top < vh && r.left < a.right && a.left < r.right);
  const free = (y) => !ctl.some((r) => y < r.bottom && r.top < y + h);
  const ys = [10, ...ctl.map((r) => Math.ceil(r.bottom + gap)).sort((x, y) => x - y)].filter((y) => y + h <= vh - 4);
  const y = ys.find(free); t.style.top = (y === undefined ? 10 : y) + "px";
};
