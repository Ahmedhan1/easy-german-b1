// Our own photo interviewer: a portrait of a person who does not exist (tools/avatar_build.py), one per track. Only the
// triangles around the mouth and eyes are warped: the jaw opens with the loudness of the voice, the eyes blink, the head
// moves a little while talking and nods while listening. Used by the interview simulator (app/interview.js, recorded
// voices: loudness from env.json) and the live-interview lab (a voice made in the browser: opts.level gives its loudness).
//   const av = await DDPhotoAvatar(stage, "A", "callcenter", { level: () => 0.4 }); av.talk(true); av.listen(true); av.stop();
window.DDPhotoAvatar = (() => {
  let ENV = null;   // loudness of every interviewer recording, 40 ms steps ("0"-"9"): tools/avatar_build.py
  /** @param {HTMLElement} stage @param {string} who @param {string} face @param {{ level?: () => number }} [opts] */
  return async (stage, who, face, opts = {}) => {
    const [D, env] = await Promise.all([fetch(`/app/avatar/${face}.json`).then((r) => { if (!r.ok) throw new Error("avatar"); return r.json(); }),
      ENV || (ENV = fetch("/app/avatar/env.json").then((r) => (r.ok ? r.json() : {})).catch(() => ({})))]);
    const img = new Image(); img.src = `/app/avatar/${face}.webp`; await img.decode();
    const cv = document.createElement("canvas"); cv.className = "ivPhoto"; cv.width = D.w; cv.height = D.h; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", who === "A" ? "Interviewerin" : "Interviewer");
    stage.classList.add("photo"); stage.prepend(cv);
    const x = cv.getContext("2d"), P = D.p, N = P.length, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cx = P.reduce((a, p) => a + p[0], 0) / N, cy = P.reduce((a, p) => a + p[1], 0) / N;
    const moves = (i) => D.jaw[i] !== 0 || D.eye[i] != null, dyn = D.t.filter((t) => t.some(moves));
    const Q = P.map((p) => [p[0], p[1]]);
    let talking = false, listening = false, key = "", o = 0, run = true, nextBlink = performance.now() + 1500, blinkAt = -1, last = 0;
    const tri = (s, d) => {   // draw the source triangle s of the picture onto the destination triangle d
      const [[x0, y0], [x1, y1], [x2, y2]] = s, [[u0, v0], [u1, v1], [u2, v2]] = d, den = x0 * (y1 - y2) + x1 * (y2 - y0) + x2 * (y0 - y1);
      if (!den) return;
      const a = (u0 * (y1 - y2) + u1 * (y2 - y0) + u2 * (y0 - y1)) / den, c = (u0 * (x2 - x1) + u1 * (x0 - x2) + u2 * (x1 - x0)) / den, e = (u0 * (x1 * y2 - x2 * y1) + u1 * (x2 * y0 - x0 * y2) + u2 * (x0 * y1 - x1 * y0)) / den;
      const b = (v0 * (y1 - y2) + v1 * (y2 - y0) + v2 * (y0 - y1)) / den, dd = (v0 * (x2 - x1) + v1 * (x0 - x2) + v2 * (x1 - x0)) / den, f = (v0 * (x1 * y2 - x2 * y1) + v1 * (x2 * y0 - x0 * y2) + v2 * (x0 * y1 - x1 * y0)) / den;
      const mx = (u0 + u1 + u2) / 3, my = (v0 + v1 + v2) / 3, g = (px, py) => [px + (px - mx) * 0.04 + Math.sign(px - mx) * 0.4, py + (py - my) * 0.04 + Math.sign(py - my) * 0.4];   // a hair larger: no seams
      x.save(); x.beginPath(); x.moveTo(...g(u0, v0)); x.lineTo(...g(u1, v1)); x.lineTo(...g(u2, v2)); x.closePath(); x.clip(); x.transform(a, b, c, dd, e, f); x.drawImage(img, 0, 0); x.restore();
    };
    // smooth value noise (no per-frame jitter): the head and the camera drift like a person sitting still, never a
    // rotation of the whole picture, which moved the background with the face and looked like a puppet
    const NZ = Array.from({ length: 64 }, () => Math.random() * 2 - 1), nz = (v) => { const i = Math.floor(v), f = v - i, s = f * f * (3 - 2 * f); return NZ[i & 63] * (1 - s) + NZ[(i + 1) & 63] * s; };
    let ov = 0;   // the jaw is a damped spring: it opens quickly, closes a little slower, never flaps faster than speech
    const frame = (now) => {
      if (!run) return; requestAnimationFrame(frame);
      if (now - last < 33) return; const dt = Math.min(0.1, (now - (last || now)) / 1000) || 0.033; last = now; const t = now / 1000;
      // mouth: the loudness of the recording at this moment, averaged over ~80 ms (a soft syllable rhythm for a line without recording)
      let target = 0; const el = window.DSpeak && DSpeak.el;
      if (talking && opts.level) target = opts.level();   // a live voice: its loudness right now (0–1)
      else if (talking) {
        const e = ENV_V && ENV_V[key];
        if (e && el && !el.paused) { const i = Math.floor(el.currentTime / 0.04); const at = (k) => (k >= 0 && k < e.length ? +e[k] / 9 : 0); target = i < e.length ? (at(i - 1) + 2 * at(i) + at(i + 1)) / 4 : 0; }
        else if (!e) target = 0.3 + 0.25 * Math.max(0, nz(t * 6) + 0.3);
      }
      target = Math.pow(Math.min(1, target), 0.8) * 0.78;   // speech rarely opens the jaw fully
      const k = target > o ? 70 : 45, c = 2 * Math.sqrt(k) * 0.9;   // spring stiffness, slightly under-damped: lively but no wobble
      ov += (k * (target - o) - c * ov) * dt; o = Math.max(0, Math.min(1, o + ov * dt));
      if (now > nextBlink) { blinkAt = now; nextBlink = now + (Math.random() < 0.15 ? 350 : 2600 + Math.random() * 3600); }   // now and then a double blink
      const bt = (now - blinkAt) / 1000, b = bt < 0 ? 0 : bt < 0.07 ? bt / 0.07 : bt < 0.2 ? 1 - (bt - 0.07) / 0.13 : 0;   // a blink closes fast and opens slower
      // the camera: a slow drift of one or two pixels and a breath; a small nod while listening
      const nod = listening && !still ? Math.pow(Math.max(0, Math.sin(t * 1.6)), 8) * 2.5 : 0;
      const tx = still ? 0 : nz(t * 0.25) * 1.6, ty = still ? 0 : nz(t * 0.21 + 17) * 1.2 + nod + Math.sin(t * 1.3) * 0.5 + (talking ? o * 0.8 : 0);
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, D.w, D.h);
      x.translate(cx + tx, cy + ty); x.scale(1.03, 1.03); x.translate(-cx, -cy);
      x.drawImage(img, 0, 0);
      if (o < 0.02 && b < 0.02) return;
      const drop = D.drop * Math.min(1, o);
      for (let i = 0; i < N; i++) { Q[i][0] = P[i][0]; Q[i][1] = P[i][1] + D.jaw[i] * drop + (D.eye[i] != null ? D.eye[i] * b : 0); }
      for (const [i, j, k2] of dyn) tri([P[i], P[j], P[k2]], [Q[i], Q[j], Q[k2]]);
      if (drop > 0.8) mouth(drop / D.drop);
    };
    // inside of the open mouth, drawn over the warped lips: dark depth, a tongue low down, upper teeth that read as
    // teeth (light, separated, shaded into the corners and under the lip) and, on wide vowels, the edge of the lower teeth
    const mouth = (open) => {
      const up = D.inUp.map((i) => Q[i]), lo = D.inLo.map((i) => Q[i]), poly = [...up, ...lo.slice(1, -1)], n = poly.length;
      const path = () => { x.beginPath(); const m0 = poly[n - 1], m1 = poly[0]; x.moveTo((m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2);
        for (let q = 0; q < n; q++) { const a = poly[q], d = poly[(q + 1) % n]; x.quadraticCurveTo(a[0], a[1], (a[0] + d[0]) / 2, (a[1] + d[1]) / 2); } x.closePath(); };
      const L = Math.min(up[0][0], up[up.length - 1][0]), R = Math.max(up[0][0], up[up.length - 1][0]), tc = (L + R) / 2, hw = (R - L) / 2;
      const top = Math.min(...up.map((q) => q[1])), bot = Math.max(...lo.map((q) => q[1])), gap = Math.max(1, bot - top);
      const upY = (px) => { let a = up[0], d = up[up.length - 1]; for (let q = 0; q < up.length - 1; q++) { const u = up[q], v = up[q + 1]; if ((px - u[0]) * (px - v[0]) <= 0) { a = u; d = v; break; } } const f = d[0] === a[0] ? 0 : (px - a[0]) / (d[0] - a[0]); return a[1] + (d[1] - a[1]) * f; };
      const loY = (px) => { let a = lo[0], d = lo[lo.length - 1]; for (let q = 0; q < lo.length - 1; q++) { const u = lo[q], v = lo[q + 1]; if ((px - u[0]) * (px - v[0]) <= 0) { a = u; d = v; break; } } const f = d[0] === a[0] ? 0 : (px - a[0]) / (d[0] - a[0]); return a[1] + (d[1] - a[1]) * f; };
      const soft = "filter" in x ? `blur(${(D.w / 1400).toFixed(2)}px)` : "none";
      x.save(); path();
      const gr = x.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, "#160707"); gr.addColorStop(0.55, "#2a0d0d"); gr.addColorStop(1, "#4a1c1c");
      x.fillStyle = gr; x.filter = soft; x.fill(); x.filter = "none"; x.clip();
      // tongue: a soft rounded shape resting low in the mouth
      if (open > 0.35) { const ty0 = bot - gap * 0.32, tg = x.createRadialGradient(tc, ty0 + gap * 0.25, 1, tc, ty0 + gap * 0.25, hw * 0.7);
        tg.addColorStop(0, "rgba(150,70,68,.9)"); tg.addColorStop(1, "rgba(90,34,34,0)"); x.fillStyle = tg; x.beginPath(); x.ellipse(tc, ty0 + gap * 0.3, hw * 0.62, gap * 0.38, 0, 0, Math.PI * 2); x.fill(); }
      // upper teeth, one by one from the middle out: the front teeth are the widest and longest, each has rounded
      // lower corners and its own shade, and a hair of darkness between them (a uniform white strip reads as dentures)
      const th = Math.min(gap * 0.5, D.mw * 0.1), span = hw * 0.8, gapW = 0, STEP = Math.max(1, span / 24);
      const hAt = (px) => { const r = Math.min(1, Math.abs(px - tc) / span); return th * (1 - 0.6 * r * r); };
      const tooth = (a, d, tone) => {
        const m = (a + d) / 2, h = hAt(m), rr = Math.min((d - a) * 0.32, h * 0.35), y0 = Math.max(upY(a), upY(d)) + h;
        x.beginPath(); x.moveTo(a, upY(a) - 2); x.lineTo(d, upY(d) - 2); x.lineTo(d, y0 - rr); x.quadraticCurveTo(d, y0, d - rr, y0 + rr * 0.15);
        x.lineTo(a + rr, y0 + rr * 0.15); x.quadraticCurveTo(a, y0, a, y0 - rr); x.closePath();
        const g = x.createLinearGradient(0, upY(m) - 2, 0, y0); g.addColorStop(0, `rgb(${196 + tone},${188 + tone},${176 + tone})`); g.addColorStop(0.45, `rgb(${226 + tone},${219 + tone},${207 + tone})`); g.addColorStop(1, `rgb(${206 + tone},${197 + tone},${184 + tone})`);
        x.fillStyle = g; x.fill();
      };
      x.filter = "filter" in x ? `blur(${(D.w / 950).toFixed(2)}px)` : "none";   // as soft as the photo around it
      for (const sgn of [-1, 1]) { let px = tc; [0.11, 0.088, 0.08, 0.072, 0.066, 0.062].forEach((w, q) => { const d = px + sgn * w * D.mw; if (Math.abs(d - tc) > span * 1.05) return; tooth(Math.min(px, d) + gapW / 2, Math.max(px, d) - gapW / 2, [0, -4, -10, -18, -26, -32][q]); px = d; }); }
      // where two teeth meet: a faint line from the lip down, the rounded corners make the small notch at the edge
      x.strokeStyle = "rgba(110,90,78,.22)"; x.lineWidth = Math.max(0.5, D.w / 1600);
      for (const sgn of [-1, 1]) { let px = tc; for (const w of [0, 0.11, 0.088, 0.08, 0.072, 0.066]) { px += sgn * w * D.mw; if (Math.abs(px - tc) > span) break; x.beginPath(); x.moveTo(px, upY(px)); x.lineTo(px, upY(px) + hAt(px) * 0.8); x.stroke(); } }
      x.filter = "none";
      // lower teeth: only their top edge, close to the lower lip, only on wide openings
      if (open > 0.55) { const lh = Math.min(gap * 0.14, D.mw * 0.035) * Math.min(1, (open - 0.55) / 0.25), ls = span * 0.55;
        x.beginPath(); x.moveTo(tc - ls, loY(tc - ls) + 4); for (let px = tc - ls; px <= tc + ls; px += STEP) x.lineTo(px, loY(px) + 4);
        for (let px = tc + ls; px >= tc - ls; px -= STEP) { const r = (px - tc) / ls; x.lineTo(px, loY(px) + 2 - lh * (1 - 0.7 * r * r)); } x.closePath();
        x.fillStyle = "rgba(186,175,162,.42)"; x.filter = soft; x.fill(); x.filter = "none"; }
      // shade: the corners are in shadow (the teeth turn away), and the upper lip throws a soft shadow on the teeth
      const sh = x.createLinearGradient(L, 0, R, 0); sh.addColorStop(0, "rgba(20,6,6,.97)"); sh.addColorStop(0.16, "rgba(20,6,6,.6)"); sh.addColorStop(0.32, "rgba(20,6,6,.12)"); sh.addColorStop(0.42, "rgba(20,6,6,0)");
      sh.addColorStop(0.58, "rgba(20,6,6,0)"); sh.addColorStop(0.68, "rgba(20,6,6,.12)"); sh.addColorStop(0.84, "rgba(20,6,6,.6)"); sh.addColorStop(1, "rgba(20,6,6,.97)"); x.fillStyle = sh; x.fillRect(L - 4, top - 4, R - L + 8, gap + 8);
      const ls2 = x.createLinearGradient(0, top - 2, 0, top + th * 0.45); ls2.addColorStop(0, "rgba(40,14,12,.55)"); ls2.addColorStop(1, "rgba(40,14,12,0)"); x.fillStyle = ls2; x.fillRect(L - 4, top - 4, R - L + 8, th * 0.6);
      x.restore();
      x.save(); path(); x.strokeStyle = "rgba(110,52,50,.4)"; x.lineWidth = D.w / 650; x.filter = soft; x.stroke(); x.restore();   // soft lip edge, no hard cut
    };
    let ENV_V = await env; requestAnimationFrame(frame);
    const VO = { A: "f", B: "h", C: "s", D: "n", N: "h" };
    return {
      say: (text, rate) => new Promise((res) => { listening = false; talking = true; key = ""; const fin = () => { talking = false; res(); };
        if (window.DSpeak) DSpeak.speak([[who, text]], rate || 1, { onPart: (i, part) => (key = DSpeak.key(VO[who], part)), onEnd: fin }); else setTimeout(fin, 1500); }),
      listen: (on) => { listening = !!on; },
      talk: (on) => { talking = !!on; if (on) listening = false; },   // a live voice (opts.level) starts or stops
      stop: () => { run = false; talking = false; if (window.DSpeak) DSpeak.stop(); },
      hush: () => { talking = false; if (window.DSpeak) DSpeak.stop(); },   // the student interrupts: stops this line, the picture stays alive
    };
  };
})();
