// The trainer's book: for every package and level the manual of each live session (prepare, the 60 minutes, homework with
// model answers, the grammar explained, role play, message afterwards) and the slides the student sees on the shared screen.
// Files and index come from the private bucket (staff/book/, tools/milestones/trainer_book.py) through /api/admin.
// From a student's page the book opens on that student's next session.
window.DDTrainerBook = ({ $, esc, api, V }) => {
  let ix = null, l = localStorage.getItem("tbL") === "en" ? "en" : "ar", pk = "pro", vol = "";
  const PK = { pro: "Pro + ترينر", ziel: "Ziel Deutschland", komplett: "Komplett A1 → C1", private: "خاص 1:1", exam: "تدريب امتحان", club: "Speaking Club", kids_pro: "أطفال + ترينر" };
  const load = async () => (ix = ix || (await api("trainer-book"))), url = (f, n) => `/api/admin/staff-file?f=${encodeURIComponent("book/" + f + "." + l + ".pdf")}${n ? "#page=" + n : ""}`;
  const vn = (v) => (v === "career" ? "الشهر الأخير: الشغل والمقابلات" : v === "kids-pro" ? "الأطفال" : (v.match(/[abc][12]/) || [""])[0].toUpperCase());
  const a = (h, t, c) => `<a class="btn ${c} sm" target="_blank" rel="noopener" href="${h}">${t}</a>`;
  const both = (g, v, n) => { const G = (ix.g[g + "/" + v] || {})[l] || {}, S = (ix.s[v] || {})[l] || {}; return `${a(url(`guide-${g}-${v}`, G[n]), "📕 شرح الحصة", "navy")} ${a(url(`screen-${v}`, S[n]), "🖥️ شاشة الطالب", "soft")}`; };
  // which book fits the subscription: the volumes come from the server (dailyVols), the package from its name
  const pkOf = (p, v) => { const L = Object.keys(ix.g).filter((k) => k.split("/")[1] === v).map((k) => k.split("/")[0]), q = String(p || "").toLowerCase(); return L.find((k) => q.replace("kids_pro", "").startsWith(k)) || L[0]; };
  /** the card on a student's page: the next session, by the number of sessions already held */
  const card = async (D, box) => { try { await load(); } catch { return; } if (!ix.ok || !box.isConnected) return; const vs = (D.vols || []).filter((v) => ix.v[v]); if (!vs.length) return;
    let n = (D.sessions_used || 0) + 1, v = vs[0]; for (const x of vs) { v = x; if (n <= ix.v[x].length) break; if (x !== vs[vs.length - 1]) n -= ix.v[x].length; } if (D.at && ix.v[D.at[0]]) { [v, n] = D.at; if (!n) n = ix.v[v].findIndex((x) => D.day <= x.d[1]) + 1 || 1; } n = Math.min(n, ix.v[v].length);   // without a closed session yet: the one of the student's day
    const s = ix.v[v][n - 1], g = pkOf(D.pkg, v);
    box.innerHTML = `<h3 class="mt0">📕 حصته الجاية: ${n} من ${ix.v[v].length}${vs.length > 1 || /^[abc]/.test(v) ? ` · ${vn(v)}` : ""}</h3><p style="margin:0 0 8px">🎯 ${esc(s.t[l])} <span class="muted small">· أيام الخطة <bdi dir="ltr">${s.d[0]}–${s.d[1]}</bdi></span></p><div style="display:flex;gap:6px;flex-wrap:wrap">${both(g, v, n)} ${a(`/api/admin/plan-pdf?v=${encodeURIComponent(v)}&l=ar`, "🗓️ خطته اليومية PDF", "soft")} <button type="button" class="btn soft sm" id="tbAll">كل الحصص</button></div>`; box.hidden = false;
    box.querySelector("#tbAll").onclick = () => { pk = g; vol = v; view(); }; return { v, n, N: ix.v[v].length, d: s.d }; };
  async function view() {
    await load(); if (!ix.ok) { V.innerHTML = `<h2>📕 كتاب المدرّب</h2><p class="card">الكتاب لسه بيترفع. جرّب بعد شوية.</p>`; return; }
    const vs = Object.keys(ix.g).filter((k) => k.startsWith(pk + "/")).map((k) => k.split("/")[1]); if (!vs.includes(vol)) vol = vs[0];
    V.innerHTML = `<h2>📕 كتاب المدرّب</h2><p class="muted">لكل حصة: تحضير، والساعة دقيقة بدقيقة، ومراجعة الواجب بالحل، وشرح القاعدة، وأسئلة وكلام ونشاط، ورسالة بعد الحصة. و«شاشة الطالب» هي اللي تعرضها له وانت بتشرح.</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px" role="group" aria-label="الباقة">${Object.keys(PK).map((k) => `<button type="button" class="btn ${k === pk ? "navy" : "soft"} sm" aria-pressed="${k === pk}" data-tp="${k}">${PK[k]}</button>`).join("")}</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px" role="group" aria-label="المستوى واللغة">${vs.length > 1 ? vs.map((v) => `<button type="button" class="btn ${v === vol ? "gold" : "soft"} sm" aria-pressed="${v === vol}" data-tv="${v}">${vn(v)}</button>`).join("") : ""}<span style="flex:1"></span>${[["ar", "شرح بالعربي"], ["en", "Explained in English"]].map(([k, t]) => `<button type="button" class="btn ${k === l ? "navy" : "soft"} sm" aria-pressed="${k === l}" data-tl="${k}">${t}</button>`).join("")}</div>
      <div class="card" style="margin-bottom:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><b>الكتاب كامل:</b> ${both(pk, vol)} ${a(`/api/admin/plan-pdf?v=${encodeURIComponent(vol)}&l=ar`, "🗓️ خطة الطالب اليومية", "soft")}</div>
      <table class="t"><tr><th>الحصة</th><th>الهدف</th><th>القواعد</th><th>أيام خطة الطالب</th><th></th></tr>${ix.v[vol].map((s) => `<tr><td><b>${s.n}</b></td><td>${esc(s.t[l])}</td><td lang="de"><bdi>${esc(s.g || "—")}</bdi></td><td><bdi dir="ltr">${s.d[0]}–${s.d[1]}</bdi></td><td>${both(pk, vol, s.n)}</td></tr>`).join("")}</table>`;
    V.querySelectorAll("[data-tp]").forEach((b) => (b.onclick = () => { pk = b.dataset.tp; vol = ""; view(); }));
    V.querySelectorAll("[data-tv]").forEach((b) => (b.onclick = () => { vol = b.dataset.tv; view(); }));
    V.querySelectorAll("[data-tl]").forEach((b) => (b.onclick = () => { l = b.dataset.tl; localStorage.setItem("tbL", l); view(); }));
  }
  return { view, card };
};
