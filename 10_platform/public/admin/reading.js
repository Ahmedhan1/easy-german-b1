// Admin: daily reading (docs/social_reading). Articles (list by state, editor with word analysis, publish / republish /
// archive), briefs and the pipeline runs, word reports and the module settings. Loaded by admin/index.html, which passes
// its helpers; returns the view «reading». Everything is checked again on the server (admin only).
window.DDAdminReading = (X) => {
  const { $, esc, api, notify, ask, V, dt } = X;
  const LV = ["A1", "A2", "B1", "B2", "C1"], ST = { "": "الكل", active: "منشورة الآن", expired: "انتهت (أكتر من 7 أيام)", draft: "مسودات", archived: "مؤرشفة" };
  const stName = (a) => (a.status === "published" ? (a.active ? "منشورة" : "انتهت") : a.status === "draft" ? "مسودة" : "مؤرشفة");
  let tab = "mag", filt = "", cats = [];
  const bar = () => `<div role="tablist" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">${[["mag", "موضوع كل يوم"], ["list", "كل المقالات"], ["edit", "مقال جديد"], ["briefs", "مقال من مصدر"], ["reports", "بلاغات الكلمات"], ["set", "الإعدادات"]]
    .map(([k, n]) => `<button type="button" class="btn ${tab === k ? "navy" : "soft"} sm" data-rt="${k}" role="tab" aria-selected="${tab === k}">${n}</button>`).join("")}</div>`;
  const srcFields = (s = {}) => `<div class="row2"><div><label>اسم المصدر</label><input id="rsN" value="${esc(s.name || "")}" placeholder="Wikipedia: …"></div><div><label>رابط المصدر</label><input id="rsU" dir="ltr" value="${esc(s.url || "")}" placeholder="https://…"></div>
    <div><label>الرخصة</label><input id="rsL" dir="ltr" value="${esc(s.lic || "")}" placeholder="CC BY-SA 4.0"></div><div><label>رابط الرخصة</label><input id="rsLU" dir="ltr" value="${esc(s.lic_url || "")}" placeholder="https://creativecommons.org/…"></div></div>`;
  const srcVal = () => ({ name: $("#rsN").value.trim(), url: $("#rsU").value.trim(), lic: $("#rsL").value.trim(), lic_url: $("#rsLU").value.trim() });
  const catSel = (id, v) => `<select id="${id}">${cats.map((c) => `<option ${c === v ? "selected" : ""}>${esc(c)}</option>`).join("")}</select>`;
  const lvSel = (id, v) => `<select id="${id}">${LV.map((l) => `<option ${l === v ? "selected" : ""}>${l}</option>`).join("")}</select>`;
  const issues = (c) => (c && c.issues && c.issues.length ? `<div class="small" style="color:#9a3412">${c.issues.map(esc).join("<br>")}</div>` : "");

  // one click turns the module on (keeps every other reading setting as it is)
  if (!V.dataset.rdOn) V.dataset.rdOn = "1", V.addEventListener("click", async (e) => { if (!e.target.closest || !e.target.closest("#rdOn")) return;
    const S = await api("settings"), reading = { ...(S.reading || {}), enabled: true };
    const r = await api("settings", { method: "PUT", body: { reading } }); notify(r && r.ok !== false ? "القراءة اليومية اتشغّلت للطلاب ✓" : "✗ مااتحفظش", r && r.ok !== false); if (r && r.ok !== false) list(); });
  async function list() {
    const D = await api("reading" + (filt ? "?status=" + filt : "")); cats = D.cats || cats;
    V.innerHTML = `<h2>📰 القراءة اليومية</h2>${bar()}
      ${D.enabled ? "" : `<div class="card" id="rdOff" role="alert" style="border:2px solid #dc2626;background:#fef2f2;margin-bottom:12px"><b>⛔ القراءة اليومية مقفولة لكل الطلاب دلوقتي</b><p class="small" style="margin:6px 0">عشان كده الطالب مش بيشوف لا مقالات ولا نقاط ولا التمرين اليومي. أول ما تشغّلها، المشتركين (حسب أقسام باقتهم) بيلاقوا قسم «القراءة اليومية» بالنقاط، ولو مفيش مقال منشور بيظهر لهم تمرين اليوم تلقائيًا.</p><button type="button" class="btn gold" id="rdOn">▶️ شغّل القراءة اليومية للطلاب</button></div>`}
      <p class="small muted">المقالة بتفضل منشورة ${D.days} أيام وبعدها بتنتهي لوحدها (ولا حاجة بتتمسح: الطلاب اللي فتحوها بيلاقوها في السجل). الوحدة ${D.enabled ? "<b>شغالة</b> للطلاب" : "<b>مقفولة</b> للطلاب (الأدمن والمعاينة بس)"} · منشور دلوقتي: <b>${D.active}</b></p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${Object.entries(ST).map(([k, n]) => `<button type="button" class="btn ${filt === k ? "navy" : "soft"} sm" data-rf="${k}">${n}</button>`).join("")}</div>
      ${D.items.length ? `<table class="t" id="rdT"><tr><th>العنوان</th><th>المستوى</th><th>القسم</th><th>الحالة</th><th>اتنشرت</th><th></th></tr>${D.items.map((a) => `<tr data-id="${a.id}"><td><bdi lang="de">${esc(a.title)}</bdi></td><td>${a.lv}</td><td>${esc(a.cat || "")}</td><td>${stName(a)}</td><td>${a.published_at ? dt(a.published_at) : "—"}</td>
        <td><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn soft sm" data-ed="${a.id}">تعديل</button>${a.status === "draft" ? `<button type="button" class="btn navy sm" data-ra="publish" data-id="${a.id}">انشر</button>` : ""}${a.status !== "draft" && !a.active ? `<button type="button" class="btn navy sm" data-ra="republish" data-id="${a.id}">انشر تاني (7 أيام جديدة)</button>` : ""}${a.status !== "archived" ? `<button type="button" class="btn soft sm" data-ra="archive" data-id="${a.id}">أرشيف</button>` : ""}</div></td></tr>`).join("")}</table>`
        : `<p class="muted">مفيش مقالات هنا.</p>`}`;
  }

  // the magazine: what is on today, what comes next, what the automation is writing, how many students read
  async function mag() {
    const D = await api("reading?mag=1"); if (!cats.length) cats = (await api("reading?status=draft")).cats || [];
    const day = new Date().toISOString().slice(0, 10), now = D.days[0] && D.days[0].day === day ? D.days[0].key : "", T = (k) => D.rows.find((x) => x.key === k) || { ar: k, title: k };
    const next = D.rows.filter((x) => !x.used && x.n === 5), old = D.rows.filter((x) => x.used).sort((a, b) => (a.used < b.used ? 1 : -1));
    const row = (x, up) => `<tr><td><b>${esc(x.ar || "")}</b><br><bdi lang="de" class="small muted">${esc(x.title || x.key)}</bdi></td><td>${esc(x.cat || "")}</td><td>${x.by === "ai" ? "آلي" : "مكتوب بالإيد"}</td><td>${x.au ? "🎧 صوت" : "—"}</td><td>${x.used ? dt(x.used) : x.ok ? "جاهز" : "موقوف"}</td>
      <td><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn soft sm" data-mv="${esc(x.key)}">اقرأه</button>${x.key !== now ? `<button type="button" class="btn navy sm" data-mo="today" data-k="${esc(x.key)}">خليه موضوع النهارده</button>` : ""}${up ? `<button type="button" class="btn soft sm" data-mo="${x.ok ? "hold" : "ready"}" data-k="${esc(x.key)}">${x.ok ? "وقّفه" : "رجّعه"}</button>` : ""}</div></td></tr>`;
    const tbl = (a, up) => `<div style="overflow:auto"><table class="t"><tr><th>الموضوع</th><th>القسم</th><th>اتكتب</th><th>الصوت</th><th>الحالة</th><th></th></tr>${a.map((x) => row(x, up)).join("")}</table></div>`;
    const late = !D.tick || Date.now() - Date.parse(D.tick.at) > 3600e3;
    V.innerHTML = `<h2>📰 القراءة اليومية</h2>${bar()}<div class="card" id="mgNow" style="padding:16px;margin-bottom:14px"><small class="muted">موضوع النهارده</small><h3 style="margin:4px 0">${now ? esc(T(now).ar) : "لسه"}</h3><p class="small" style="margin:0">موضوع واحد كل يوم بخمس مستويات (A1 لحد C1): نص، صوت، كلمات، قاعدة، أسئلة، وسؤال الطالب بيجاوبه ويتصحّح. كله بيتنشر لوحده.</p>
      <p style="margin:10px 0 0"><b>${next.filter((x) => x.ok).length}</b> موضوع جاهز للأيام الجاية · التشغيل الآلي: ${late ? `<b style="color:#b91c1c">ما اشتغلش من ساعة</b> (الموضوع بيتنشر برضه مع أول طالب يفتح)` : `<b style="color:#166534">شغال</b>، آخر مرة ${dt(D.tick.at)}`}</p></div>
      <h3>الأيام الجاية بالترتيب</h3>${next.length ? tbl(next, 1) : `<p class="muted">الاحتياطي خلص. الكتابة الآلية بتجهّز مواضيع جديدة، ولحد ما تخلص بيرجع أقدم موضوع.</p>`}
      ${D.topics.length ? `<h3>بيتكتب دلوقتي</h3><table class="t"><tr><th>الموضوع</th><th>الحالة</th><th>محاولات</th><th>آخر ملاحظة من الفحص</th><th></th></tr>${D.topics.map((t) => `<tr><td><bdi lang="de">${esc(t.title)}</bdi></td><td>${t.status === "writing" ? "بيتكتب" : "اتوقف"}</td><td>${t.tries}</td><td class="small" dir="ltr">${esc(t.reason || "")}</td><td>${t.status === "writing" ? `<button type="button" class="btn soft sm" data-mo="drop" data-k="${esc(t.key)}">إلغاء</button>` : ""}</td></tr>`).join("")}</table>` : ""}
      <details class="card" style="padding:12px;margin:14px 0"><summary><b>+ اطلب موضوع</b></summary><p class="small muted">اكتب اسم صفحة من ويكيبيديا الألمانية. البرنامج بياخد منها المعلومات ويكتب الموضوع بخمس مستويات ويفحصه.</p><label>اسم الصفحة بالألماني</label><input id="mtT" lang="de" dir="ltr" placeholder="Fahrrad"><label>العنوان بالعربي</label><input id="mtA"><label>القسم</label>${catSel("mtC", "Gesellschaft")}<button type="button" class="btn navy" id="mtGo" style="margin-top:8px">ضيفه</button></details>
      <h3>الطلاب بيقروا قد إيه</h3>${D.reads.length ? `<table class="t"><tr><th>اليوم</th><th>طلاب</th><th>مقالات اتفتحت</th><th>خلصوها</th></tr>${D.reads.map((r) => `<tr><td>${r.day}</td><td>${r.readers}</td><td>${r.opened}</td><td>${r.done}</td></tr>`).join("")}</table>` : `<p class="muted">لسه محدش قرا في آخر 14 يوم.</p>`}
      ${old.length ? `<h3>اتنشر قبل كده</h3>${tbl(old, 0)}` : ""}`;
    $("#mtGo").onclick = async () => { const r = await api("reading", { method: "POST", body: { action: "mag", op: "topic", title: $("#mtT").value, ar: $("#mtA").value, cat: $("#mtC").value } }); notify(r.ok ? "اتضاف، والكتابة هتبدأ لوحدها ✓" : "✗ " + (r.error || ""), r.ok); if (r.ok) mag(); };
  }
  async function magText(k) {
    const D = await api("reading?magtext=" + encodeURIComponent(k));
    V.innerHTML = `<h2>📰 ${esc((D.items[0] || {}).ar || k)}</h2><p><button type="button" class="btn soft sm" data-rt="mag">رجوع</button></p>${D.items.map((a) => `<div class="card" style="padding:16px;margin-bottom:12px"><b>${a.lv}</b><div lang="de" dir="ltr" style="text-align:left"><h3>${esc(a.title)}</h3><p><i>${esc(a.summary || "")}</i></p>${a.paras.map((x) => `<p style="line-height:1.7">${esc(x)}</p>`).join("")}<ol>${a.quiz.map((q) => `<li>${esc(q.q)} <b>${esc(q.o[q.a])}</b></li>`).join("")}</ol></div><p class="small">${(a.gloss || []).map((g) => `<bdi lang="de">${esc((g.g ? g.g + " " : "") + g.l)}</bdi> = ${esc(g.ar)}`).join(" · ")}</p></div>`).join("")}`;
  }

  async function edit(id) {
    if (!cats.length) cats = (await api("reading")).cats || [];
    const a = id ? (await api("reading?id=" + id)).a : { lv: "A2", cat: "Gesellschaft", title: "", summary: "", paras: [], quiz: [], src: {}, img: "", alt: "" };
    const text = (a.paras || []).map((row) => row.map((x) => (Array.isArray(x) ? x[0] : x)).join("")).join("\n\n");
    const qRow = (q = { q: "", o: ["", "", ""], a: 0, x: "" }, i = 0) => `<fieldset class="card rq" style="padding:10px;margin:8px 0"><legend>سؤال ${i + 1}</legend><label>السؤال (بالألماني)</label><input class="qq" lang="de" dir="ltr" value="${esc(q.q)}">
      ${[0, 1, 2].map((k) => `<div style="display:flex;gap:6px;align-items:center"><input type="radio" name="qa${i}" class="qa" value="${k}" ${+q.a === k ? "checked" : ""} aria-label="الإجابة الصح ${k + 1}"><input class="qo" lang="de" dir="ltr" value="${esc((q.o || [])[k] || "")}" aria-label="اختيار ${k + 1}"></div>`).join("")}
      <label>الشرح (اختياري)</label><input class="qx" lang="de" dir="ltr" value="${esc(q.x || "")}"></fieldset>`;
    V.innerHTML = `<h2>📰 ${id ? "تعديل مقال" : "مقال جديد"}</h2>${bar()}
      <div class="card" style="padding:14px"><div class="row2"><div><label>المستوى</label>${lvSel("reL", a.lv)}</div><div><label>القسم</label>${catSel("reC", a.cat)}</div></div>
      <label>العنوان (بالألماني)</label><input id="reT" lang="de" dir="ltr" value="${esc(a.title)}"><label>ملخص قصير</label><input id="reS" lang="de" dir="ltr" value="${esc(a.summary || "")}">
      <label>النص (فقرة فاضية بين كل فقرة والتانية)</label><textarea id="reX" lang="de" dir="ltr" rows="12">${esc(text)}</textarea>
      <h3>المصدر والرخصة</h3>${srcFields(a.src)}
      <div class="row2"><div><label>رابط الصورة (اختياري)</label><input id="reI" dir="ltr" value="${esc(a.img || "")}"></div><div><label>وصف الصورة (alt)</label><input id="reA" lang="de" dir="ltr" value="${esc(a.alt || "")}"></div></div>
      <h3>أسئلة الفهم</h3><div id="reQ">${(a.quiz.length ? a.quiz : [undefined, undefined, undefined]).map((q, i) => qRow(q, i)).join("")}</div><button type="button" class="btn soft sm" id="reQA">+ سؤال</button>
      ${id ? `<p class="small muted">التحليل: ${a.checks && a.checks.words ? `${a.checks.known} من ${a.checks.words} كلمة ليها معنى من القاموس` : ""}</p>${issues(a.checks)}` : ""}
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button type="button" class="btn navy" id="reSave">احفظ (مسودة)</button>${id && a.status === "draft" ? `<button type="button" class="btn gold" data-ra="publish" data-id="${id}">انشر</button>` : ""}</div><p id="reM" role="status" class="small"></p></div>`;
    $("#reQA").onclick = () => { const n = V.querySelectorAll(".rq").length; $("#reQ").insertAdjacentHTML("beforeend", qRow(undefined, n)); };
    $("#reSave").onclick = async () => {
      const quiz = [...V.querySelectorAll(".rq")].map((f) => ({ q: f.querySelector(".qq").value.trim(), o: [...f.querySelectorAll(".qo")].map((x) => x.value.trim()), a: +((f.querySelector(".qa:checked") || {}).value || 0), x: f.querySelector(".qx").value.trim() })).filter((q) => q.q);
      const r = await api("reading", { method: "POST", body: { action: "save", id: id || undefined, lv: $("#reL").value, cat: $("#reC").value, title: $("#reT").value, summary: $("#reS").value, text: $("#reX").value, src: srcVal(), img: $("#reI").value.trim(), alt: $("#reA").value, quiz } });
      if (!r.ok) return notify("✗ " + (r.error || "مااتحفظش"), false);
      notify(`اتحفظ ✓ — ${r.stats.known} من ${r.stats.words} كلمة ليها معنى`); views.reading("edit", r.id);
    };
  }

  async function briefs() {
    if (!cats.length) cats = (await api("reading")).cats || [];
    const D = await api("reading?briefs=1"), stB = { new: "جديد", used: "اتعمل منه مقال", failed: "فشل", skipped: "اتساب" };
    V.innerHTML = `<h2>📰 الملخصات والتشغيل اليومي</h2>${bar()}
      <p class="small muted">حط الحقائق ورابط المقال نفسه (‎/wiki/…‎) واسم المصدر ورخصته (Wikipedia الألمانية برخصة CC BY-SA 4.0 أو Wikinews الألمانية برخصة CC BY 2.5). البرنامج بيكتب منه مقال بكلامه هو على المستوى المطلوب، ويفحصه (الطول، النسخ من المصدر، الحقائق، التكرار). ${D.auto ? "النشر التلقائي <b>شغال</b>: المقال اللي يعدّي كل الفحوصات بيتنشر." : "النشر التلقائي <b>مقفول</b>: كل المقالات بتطلع مسودات."} ${D.daily ? "التشغيل اليومي شغال (أول زيارة في اليوم)." : "التشغيل اليومي مقفول (بالزرار بس)."} الهدف: ${D.target} في اليوم.</p>
      <div style="display:flex;gap:8px;margin-bottom:12px;align-items:center;flex-wrap:wrap"><button type="button" class="btn navy" id="rbRun">شغّل دلوقتي</button><span id="rbM" role="status" class="small"></span></div>
      <details class="card" style="padding:12px"><summary><b>+ ملخص جديد</b></summary><div class="row2"><div><label>المستوى</label>${lvSel("rbL", "A2")}</div><div><label>القسم</label>${catSel("rbC", "Gesellschaft")}</div></div>
        <label>الموضوع</label><input id="rbT" lang="de" dir="ltr"><label>الحقائق من المصدر (200 حرف على الأقل)</label><textarea id="rbF" lang="de" dir="ltr" rows="7"></textarea>${srcFields()}
        <button type="button" class="btn navy" id="rbAdd" style="margin-top:8px">احفظ الملخص</button></details>
      <h3>الملخصات</h3>${D.briefs.length ? `<table class="t"><tr><th>الموضوع</th><th>المستوى</th><th>القسم</th><th>الحالة</th><th>السبب / الفحوصات</th><th></th></tr>${D.briefs.map((b) => `<tr><td><bdi lang="de">${esc(b.topic)}</bdi></td><td>${b.lv}</td><td>${esc(b.cat || "")}</td><td>${stB[b.status] || b.status}</td><td class="small">${esc(b.reason || "")}</td>
        <td>${b.article_id ? `<button type="button" class="btn soft sm" data-ed="${b.article_id}">المقال</button>` : ""}${b.status === "new" ? `<button type="button" class="btn soft sm" data-skip="${b.id}">سيبه</button>` : ""}</td></tr>`).join("")}</table>` : `<p class="muted">مفيش ملخصات.</p>`}
      <h3>آخر التشغيلات</h3>${D.runs.length ? `<table class="t"><tr><th>اليوم</th><th>اتعمل</th><th>اتنشر</th><th>مسودات</th><th>ناقص</th></tr>${D.runs.map((r) => `<tr><td>${r.day}</td><td>${r.state.made ?? "…"}</td><td>${r.state.published ?? ""}</td><td>${r.state.drafts ?? ""}</td><td>${r.state.short ? `${r.state.short} (${esc(r.state.why_short || "")})` : "0"}</td></tr>`).join("")}</table>` : `<p class="muted">لسه مفيش.</p>`}`;
    $("#rbAdd").onclick = async () => {
      const r = await api("reading", { method: "POST", body: { action: "brief", lv: $("#rbL").value, cat: $("#rbC").value, topic: $("#rbT").value, facts: $("#rbF").value, src: srcVal() } });
      if (!r.ok) return notify("✗ " + (r.error || "مااتحفظش"), false); notify("الملخص اتحفظ ✓"); views.reading("briefs"); };
    $("#rbRun").onclick = async () => { $("#rbRun").disabled = true; $("#rbM").textContent = "بيشتغل…";
      const r = await api("reading", { method: "POST", body: { action: "run" } }); $("#rbRun").disabled = false;
      $("#rbM").textContent = r.ok ? `اتعمل ${r.made} (اتنشر ${r.published}، مسودات ${r.drafts})${r.short ? ` · ناقص ${r.short}: ${r.why_short}` : ""}` : "✗ " + (r.error || ""); setTimeout(() => views.reading("briefs"), 1500); };
  }

  async function reports() {
    const D = await api("reading?reports=1");
    V.innerHTML = `<h2>📰 بلاغات الكلمات</h2>${bar()}<p class="small muted">الطلاب بيبلغوا لما معنى كلمة يبان غلط. صحّح المعنى من تعديل المقال (التحليل بيتعمل تاني عند الحفظ) وبعدين اقفل البلاغ.</p>
      ${D.reports.length ? `<table class="t"><tr><th>الطالب</th><th>المقال / مكان الكلمة</th><th>الملاحظة</th><th>التاريخ</th><th></th></tr>${D.reports.map((r) => `<tr><td>${esc(r.name || "")}</td><td><button type="button" class="btn soft sm" data-ed="${+String(r.ref).split(":")[0]}">مقال ${esc(String(r.ref).split(":")[0])}</button> <span class="small muted" dir="ltr">${esc(r.ref)}</span></td><td><bdi lang="de">${esc(r.note || "")}</bdi></td><td>${dt(r.created)}</td><td><button type="button" class="btn navy sm" data-rdone="${r.id}">اتحل</button></td></tr>`).join("")}</table>` : `<p class="muted">مفيش بلاغات مفتوحة.</p>`}`;
  }

  async function settings() {
    const S = await api("settings"), R = { enabled: true, who: "enrolled", days: 7, pass: 60, auto: false, daily: false, target: 5, ...(S.reading || {}) };
    const chk = (id, v, t) => `<label style="display:flex;gap:8px;align-items:center;min-height:44px"><input type="checkbox" id="${id}" ${v ? "checked" : ""}> ${t}</label>`;
    V.innerHTML = `<h2>📰 إعدادات القراءة اليومية</h2>${bar()}<div class="card" style="padding:14px">
      ${chk("rsE", R.enabled, "الوحدة شغالة للطلاب")}${chk("rsMag", R.mag !== false, "موضوع جديد كل يوم بخمس مستويات")}${chk("rsMagAi", R.mag_ai !== false, "الكتابة الآلية تجهّز مواضيع جديدة لما الاحتياطي يقل (كل نص لازم يعدّي الفحوصات)")}${chk("rsPractice", R.practice !== false, "تمرين يومي بنقاط لو مفيش مقال منشور")}<p class="small">الأخبار محتاجة مصادر وملخصات معتمدة في قسم النشر. التمرين مستقل عن الأخبار ولا يستخدم رصيد الذكاء الاصطناعي.</p><label>مين يقرا</label><select id="rsW"><option value="enrolled" ${R.who === "enrolled" ? "selected" : ""}>الطلاب المشتركين في مستوى</option><option value="all" ${R.who === "all" ? "selected" : ""}>كل الطلاب المسجلين</option></select>
      <div class="row2"><div><label>المقال يفضل منشور (أيام)</label><input id="rsD" type="number" min="1" max="30" value="${+R.days}"></div><div><label>درجة النجاح في الأسئلة %</label><input id="rsP" type="number" min="30" max="100" value="${+R.pass}"></div></div>
      ${chk("rsA", R.auto, "انشر لوحده المقال اللي يعدّي كل الفحوصات (من غير مراجعة)")}${chk("rsY", R.daily, "التشغيل اليومي (أول زيارة في اليوم بتشغّله)")}
      <label>عدد المقالات في اليوم</label><input id="rsG" type="number" min="1" max="10" value="${+R.target}">
      <button type="button" class="btn navy" id="rsSave" style="margin-top:10px">احفظ</button></div>`;
    $("#rsSave").onclick = async () => {
      if ($("#rsA").checked && !R.auto && !(await ask("النشر التلقائي معناه إن مقالات هتوصل للطلاب من غير ما حد يقراها. متأكد؟"))) return;
      const reading = { ...R, enabled: $("#rsE").checked, mag: $("#rsMag").checked, mag_ai: $("#rsMagAi").checked, practice: $("#rsPractice").checked, who: $("#rsW").value, days: Math.max(1, Math.min(30, +$("#rsD").value || 7)), pass: Math.max(30, Math.min(100, +$("#rsP").value || 60)), auto: $("#rsA").checked, daily: $("#rsY").checked, target: Math.max(1, Math.min(10, +$("#rsG").value || 5)) };
      const r = await api("settings", { method: "PUT", body: { reading } }); notify(r && r.ok !== false ? "اتحفظ ✓" : "✗ مااتحفظش", r && r.ok !== false); };
  }

  const views = { async reading(t, id) {
    if (typeof t === "string") tab = t;
    if (tab === "mag") await mag(); else if (tab === "edit") await edit(id); else if (tab === "briefs") await briefs(); else if (tab === "reports") await reports(); else if (tab === "set") await settings(); else await list();
    V.onclick = async (e) => {
      const b = /** @type {HTMLElement} */ (e.target).closest("button"); if (!b) return; const d = b.dataset;
      if (d.rt) return views.reading(d.rt);
      if (d.mv) return magText(d.mv);
      if (d.mo) { if (d.mo === "today" && !(await ask("الموضوع ده يبقى موضوع النهارده لكل الطلاب؟ (موضوع النهارده الحالي بيفضل موجود تحته)"))) return; const r = await api("reading", { method: "POST", body: { action: "mag", op: d.mo, key: d.k } }); notify(r.ok ? "تم ✓" : "✗ " + (r.error || ""), r.ok); return mag(); }
      if (d.rf !== undefined) { filt = d.rf; return views.reading("list"); }
      if (d.ed) return views.reading("edit", +d.ed);
      if (d.ra) { if (d.ra === "archive" && !(await ask("أرشفة المقال؟ مش هيظهر للطلاب الجداد، واللي فتحوه هيلاقوه في السجل."))) return;
        const r = await api("reading", { method: "POST", body: { action: d.ra, id: +d.id } }); notify(r.ok ? "تم ✓" : "✗ " + (r.error || ""), r.ok); return views.reading(tab === "edit" ? "list" : tab); }
      if (d.skip) { await api("reading", { method: "POST", body: { action: "skip", id: +d.skip } }); return views.reading("briefs"); }
      if (d.rdone) { await api("reading", { method: "POST", body: { action: "report", id: +d.rdone } }); return views.reading("reports"); }
    };
  } };
  return views;
};
