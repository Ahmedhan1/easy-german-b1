// Recording a live lesson from the trainer's own computer, kept outside the platform: the picture and sound of the meeting
// tab (plus the trainer's microphone) go piece by piece straight from this browser into the trainer's own Google Drive
// (folder-free, scope drive.file: only files made here). Our server never gets the video – it stores the link and nothing
// else. Without Drive the same recording is written to a file on the computer. Needs Chrome or Edge on a computer.
window.DDLiveRec = (() => {
  const SCOPE = "https://www.googleapis.com/auth/drive.file", PART = 256 * 1024 * 8, UP = "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,webViewLink", API = "https://www.googleapis.com/drive/v3/files/";
  const can = () => !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia && window.MediaRecorder);
  let token = "", until = 0, run = null;
  const script = () => window.google && google.accounts && google.accounts.oauth2 ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.onload = () => ok(); s.onerror = () => no(new Error("مقدرناش نفتح صفحة جوجل. جرّب تاني.")); document.head.appendChild(s); });
  const auth = async () => { if (token && until > Date.now() + 6e4) return token;
    const id = (await (await fetch("/api/config")).json()).google; if (!id) throw new Error("ربط جوجل مش متفعّل على الموقع. استخدم «احفظ على الجهاز».");
    await script(); return new Promise((ok, no) => { google.accounts.oauth2.initTokenClient({ client_id: id, scope: SCOPE, callback: (r) => { if (!r.access_token || !google.accounts.oauth2.hasGrantedAllScopes(r, SCOPE)) return no(new Error("لازم توافق على حفظ الملف في Google Drive بتاعك.")); token = r.access_token; until = Date.now() + (+r.expires_in || 3000) * 1000; ok(token); }, error_callback: () => no(new Error("نافذة جوجل اتقفلت قبل الموافقة.")) }).requestAccessToken({ prompt: "" }); }); };
  const why = async (r) => { let m = ""; try { m = (await r.json()).error.errors[0].reason; } catch {} return new Error(m === "accessNotConfigured" ? "خدمة Google Drive API لسه مش مفعّلة في حساب جوجل بتاع الموقع. الأدمن يفعّلها مرة واحدة." : m === "storageQuotaExceeded" ? "مساحة Google Drive بتاعتك مليانة. فضّي مكان وجرّب تاني." : `جوجل درايف رفض الرفع (${r.status}).`); };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // one upload: pieces are sent one after another, a lost connection is picked up where Google stopped
  const drive = async (name, type) => { const r = await fetch(UP, { method: "POST", headers: { Authorization: "Bearer " + await auth(), "Content-Type": "application/json", "X-Upload-Content-Type": type }, body: JSON.stringify({ name, mimeType: type, description: "dabei Deutsch" }) });
    if (!r.ok) throw await why(r); const url = r.headers.get("location"); let sent = 0;
    const put = async (blob, total) => { let from = 0; for (let n = 0; ;) { const piece = blob.slice(from), end = sent + piece.size, range = piece.size ? `bytes ${sent}-${end - 1}/${total || "*"}` : `bytes */${total || "*"}`; let q;
      try { q = await fetch(url, { method: "PUT", headers: { "Content-Range": range }, body: piece }); } catch { q = null; }
      if (q && (q.status === 200 || q.status === 201)) { sent = end; return q.json(); }
      if (q && q.status === 308) { const got = +((q.headers.get("range") || "").split("-")[1] || -1) + 1 || (q.headers.get("range") ? 0 : end); if (got >= end) { sent = end; return null; } from += got - sent; sent = got; n = 0; continue; }
      if (q && q.status < 500 && q.status !== 429 && q.status !== 408) throw await why(q);
      if (++n > 40) throw new Error("الإنترنت فصل فترة طويلة."); await wait(Math.min(30, 2 ** n) * 1000);
      try { const s = await fetch(url, { method: "PUT", headers: { "Content-Range": `bytes */${total || "*"}` } }); if (s.status === 200 || s.status === 201) return s.json(); if (s.status === 308) { const got = (s.headers.get("range") ? +s.headers.get("range").split("-")[1] + 1 : 0); if (got > sent) { from += got - sent; sent = got; } } } catch {} } };
    return { put, sent: () => sent }; };
  // everybody with the link may watch; the link itself is only shown to students who booked the lesson
  const share = async (f) => { const r = await fetch(`${API}${f.id}/permissions`, { method: "POST", headers: { Authorization: "Bearer " + await auth(), "Content-Type": "application/json" }, body: JSON.stringify({ role: "reader", type: "anyone" }) }); if (!r.ok) throw new Error("اتحفظ في Drive، بس لازم تفتح الملف وتختار «أي شخص لديه الرابط»."); return f.webViewLink || `https://drive.google.com/file/d/${f.id}/view`; };
  const bar = () => { let b = document.getElementById("recBar"); if (!b) { b = document.createElement("div"); b.id = "recBar"; b.setAttribute("role", "status"); b.style.cssText = "position:fixed;inset-inline:12px;bottom:12px;z-index:9999;background:#0B1222;color:#fff;border-radius:16px;padding:12px 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;box-shadow:0 8px 30px rgba(0,0,0,.35)"; document.body.appendChild(b); } return b; };
  const show = (html, btn, act) => { const b = bar(); b.innerHTML = `<span style="flex:1;min-width:180px">${html}</span>${btn ? `<button type="button" class="btn gold sm">${btn}</button>` : ""}`; if (btn) b.querySelector("button").onclick = act; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const leave = (e) => { e.preventDefault(); e.returnValue = ""; };
  const done = (msg) => { run = null; removeEventListener("beforeunload", leave); show(msg, "تمام", () => bar().remove()); };
  const clock = (ms) => { const s = Math.floor(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
  // the browser opens the «share this tab» question only right after a click; the Google window may have used that click up
  const click = () => !navigator.userActivation || navigator.userActivation.isActive ? Promise.resolve() : new Promise((ok, no) => { show("✅ جاهز. اضغط واختار تاب Google Meet.", "ابدأ التسجيل", () => ok()); const x = setTimeout(() => { bar().remove(); no(new Error("محصلش ضغط على «ابدأ التسجيل».")); }, 3e5); bar().querySelector("button").addEventListener("click", () => clearTimeout(x)); });
  // to: "drive" | "file"; save(link) stores the link with the lesson
  const start = async (name, to, save) => { if (run) throw new Error("فيه تسجيل شغال بالفعل."); if (!can()) throw new Error("التسجيل محتاج كمبيوتر ومتصفح Chrome أو Edge."); run = { on: 1 };
    let tab, mic, ac;
    try {
      const type = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"].find((t) => MediaRecorder.isTypeSupported(t)) || "video/webm", ext = name.replace(/[\\/:*?"<>|]+/g, "-") + ".webm";
      let out, file = null; const parts = [];
      if (to === "drive") await auth(); else if (window.showSaveFilePicker) file = await (await showSaveFilePicker({ suggestedName: ext, types: [{ description: "Video", accept: { "video/webm": [".webm"] } }] })).createWritable();
      await click(); tab = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 10, width: { max: 1280 }, height: { max: 720 } }, audio: { suppressLocalAudioPlayback: false }, preferCurrentTab: false, selfBrowserSurface: "exclude", systemAudio: "include" });
      const heard = tab.getAudioTracks().length > 0; try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch { mic = null; }
      if (!heard && !mic) throw new Error("مفيش صوت: اختار تاب Google Meet وعلّم على «مشاركة صوت علامة التبويب».");
      ac = new AudioContext(); const mix = ac.createMediaStreamDestination(); if (heard) ac.createMediaStreamSource(new MediaStream(tab.getAudioTracks())).connect(mix); if (mic) ac.createMediaStreamSource(mic).connect(mix);
      if (to === "drive") out = await drive(ext, "video/webm");
      const rec = new MediaRecorder(new MediaStream([...tab.getVideoTracks(), ...mix.stream.getAudioTracks()]), { mimeType: type, videoBitsPerSecond: 7e5, audioBitsPerSecond: 64e3 });
      let hold = [], held = 0, all = 0, bad = null, chain = Promise.resolve(); const t0 = Date.now();
      // whole pieces of 2 MB while the lesson runs, the rest at the end
      const flush = (last) => { const b = new Blob(hold, { type: "video/webm" }), n = last ? b.size : b.size - b.size % PART; if (!last && !n) return; hold = last || b.size === n ? [] : [b.slice(n)]; held = b.size - n; const p = b.slice(0, n);
        chain = chain.then(async () => { if (bad) { parts.push(p); return; } try { const f = await out.put(p, last ? all : 0); if (f) run.file = f; } catch (e) { bad = e; parts.push(p); } }); };
      rec.ondataavailable = (e) => { if (!e.data.size) return; all += e.data.size; if (to === "drive") { hold.push(e.data); held += e.data.size; if (held >= PART) flush(false); } else if (file) chain = chain.then(() => file.write(e.data)).catch((x) => { bad = x; }); else parts.push(e.data); };
      const tick = setInterval(() => { const s = document.getElementById("recT"); if (s) s.textContent = clock(Date.now() - t0) + (bad ? " · النسخة بتتحفظ على الجهاز" : ""); }, 1000);
      const stop = () => { if (rec.state !== "inactive") rec.stop(); };
      const local = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(parts, { type: "video/webm" })); a.download = ext; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e5); };
      rec.onstop = async () => { clearInterval(tick); [tab, mic].forEach((s) => s && s.getTracks().forEach((t) => t.stop())); ac.close(); show("⏳ بنخلّص حفظ التسجيل… متقفلش الصفحة.");
        try { if (to === "drive") { flush(true); await chain; if (bad) throw bad; let link; try { link = await share(run.file); } catch (e) { link = run.file.webViewLink || `https://drive.google.com/file/d/${run.file.id}/view`; await save(link); return done("⚠️ " + esc(e.message) + ` <a style="color:#F2B705" target="_blank" rel="noopener" href="${esc(link)}">افتح الملف</a>`); }
            await save(link); done(`✅ التسجيل اتحفظ في Google Drive بتاعك واللينك ظهر للطلاب الحاجزين. <a style="color:#F2B705" target="_blank" rel="noopener" href="${esc(link)}">افتحه</a>`); }
          else { await chain; if (bad) throw bad; if (file) await file.close(); else local(); done("✅ التسجيل اتحفظ على جهازك. ارفعه من «ارفع ملف تسجيل على Drive» لو عايز الطلاب يشوفوه."); } }
        catch (e) { if (parts.length && to === "drive" && !(run.file)) { const got = out ? out.sent() : 0; if (!got) local(); done(`❌ ${esc(e.message)} ${got ? "جزء من التسجيل بس اتحفظ." : "نزّلنا التسجيل على جهازك بدل Drive."}`); } else done("❌ " + esc(e.message)); } };
      tab.getVideoTracks()[0].addEventListener("ended", stop); rec.start(4000); addEventListener("beforeunload", leave);
      show(`🔴 <b>بيسجّل</b> <span id="recT" dir="ltr">00:00</span>${heard ? "" : " · ⚠️ صوت الطلاب مش واصل: ابدأ تاني وعلّم على «مشاركة صوت علامة التبويب»"}${mic ? "" : " · ⚠️ ميكروفونك مش داخل في التسجيل"}<br><small>سيب صفحة الأدمن دي مفتوحة.</small>`, "أوقف واحفظ", stop);
      return stop;
    } catch (e) { run = null; [tab, mic].forEach((s) => s && s.getTracks().forEach((t) => t.stop())); if (ac) ac.close(); const b = document.getElementById("recBar"); if (b) b.remove(); throw e.name === "NotAllowedError" ? new Error("المشاركة اتلغت قبل ما التسجيل يبدأ.") : e.name === "AbortError" ? new Error("اختيار مكان الحفظ اتلغى.") : e; } };
  // a finished file (Teams, Zoom, phone) into the same Drive
  const upload = async (f, save) => { if (run) throw new Error("فيه تسجيل أو رفع شغال بالفعل."); run = { on: 1 }; addEventListener("beforeunload", leave);
    try { const d = await drive(f.name, f.type || "video/mp4"); let r = null; for (let a = 0; a < f.size; a += PART * 4) { show(`⬆️ بيترفع على Google Drive بتاعك <span dir="ltr">${Math.round(a / f.size * 100)}%</span>`); r = await d.put(f.slice(a, a + PART * 4), f.size); } const link = await share(r); await save(link); done("✅ الملف اترفع واللينك ظهر للطلاب الحاجزين."); }
    catch (e) { done("❌ " + esc(e.message)); throw e; } };
  return { can, start, upload, busy: () => !!run };
})();
