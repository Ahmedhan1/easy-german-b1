// Pages of the books site around the books (gate, level choice, library, Grammar Compass, account, errors):
// one design system, one language at a time (EN / ع / DE, chosen in the header and remembered in the cookie "bl"),
// right-to-left for Arabic. The book pages themselves are styled by /_dabei/reader.css.
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const LANGS = ["en", "ar", "de"];

// language: ?lang= (also stored), then the cookie, then the browser
export function shellLang(req, u) {
  const q = u.searchParams.get("lang");
  if (LANGS.includes(q)) return { lang: q, set: `bl=${q}; Path=/; Max-Age=31536000; SameSite=Lax; Secure` };
  const c = (req.headers.get("Cookie") || "").match(/(?:^|;\s*)bl=(en|ar|de)\b/);
  if (c) return { lang: c[1] };
  const a = (req.headers.get("Accept-Language") || "").toLowerCase();
  return { lang: /^ar|,\s*ar/.test(a) ? "ar" : /^de/.test(a) ? "de" : "en" };
}

export const T = {
  en: {
    errMany: "Too many attempts. Please try again later.", errLink: "This link has expired. Please open your books again from your account.", errKey: "This licence key is not valid. Please check it and try again.", keyAcct: "Your books are linked to your dabei Deutsch account. On another device, sign in to dabeideutsch.com with the same account and open the books from there.", errAcct: "This code belongs to a dabei Deutsch account. Use the button above and sign in with that account.", errExp: "This licence has expired.", errFull: (n) => `Your books are already open on ${n} devices. Remove a device under «Account & devices» on a device where you are signed in, or contact us.`, 
    books: "Books", lib: "Library", main: "dabeideutsch.com", acct: "Account", out: "Sign out", lang: "Language",
    gateK: "Interactive textbooks", gateH: "Learn German with your interactive books", gateP: "Real video chapters with transcripts, vocabulary, grammar, exercises and speaking practice – from A1 to B2.",
    feats: ["Video chapters with transcript", "Grammar Compass for every level", "Progress on all your devices"],
    ssoH: "Already a subscriber?", sso: "Sign in with your dabei Deutsch account", ssoX: "Subscribers open their books with one click.", or: "or use a licence key",
    keyL: "Licence key", keyX: (n) => `One key works on up to ${n} of your devices.`, act: "Activate", wait: "Checking …",
    hi: (n) => `Hello, ${n}`, hiX: "Choose a level to open your books and the Grammar Compass.", choose: "Choose your level",
    unl: (a, b) => `${a} of ${b} books unlocked`, notUnl: "Not unlocked", openLv: "Open",
    kompass: "Grammar Compass", kompassX: "All the grammar of this level, step by step in the order of the exam.",
    yourBooks: "Your books", nBooks: (n) => `${n} books`, more: "More books", moreOpen: "Original pages with the publisher's audio, notes and progress.", moreLock: "Unlocked with any book of this level.",
    locked: "Not in your licence", open: "Open book", band: "Book",
    key: "Your licence key", keyUse: "Use it to sign in on your other devices.", copy: "Copy", copied: "Copied", show: "Show", licFor: "Licensed to", valid: "Valid until", forever: "No end date",
    devices: "Devices", devN: (a, b) => `${a} of ${b} devices in use`, thisDev: "This device", lastUsed: "Last used", remove: "Remove", rmQ: "Remove this device? It will have to be activated again.",
    devX: (d) => `Devices that are not used for ${d} days are replaced automatically.`, manage: "Account & devices",
    noBooks: "No books at this level yet.", expired: "This link has expired. Please open your books again from your account.", opening: "Opening your books …", noConn: "No connection – please try again.",
    forbidden: "This book is not part of your licence.", forbX: "Your licence opens the books listed in your library. If you think this is a mistake, contact us from your account.",
    notFound: "Page not found", notFoundX: "The page you were looking for does not exist.", back: "Back to the library", lv: "Level", steps: "steps", toc: "Contents",
  },
  de: {
    errMany: "Zu viele Versuche. Bitte versuche es später noch einmal.", errLink: "Der Link ist abgelaufen. Öffne deine Bücher bitte noch einmal aus deinem Konto.", errKey: "Dieser Lizenzschlüssel ist ungültig. Bitte prüfe ihn und versuche es noch einmal.", keyAcct: "Deine Bücher sind mit deinem dabei-Deutsch-Konto verbunden. Auf einem anderen Gerät meldest du dich mit demselben Konto auf dabeideutsch.com an und öffnest die Bücher dort.", errAcct: "Dieser Code gehört zu einem dabei-Deutsch-Konto. Nutze den Button oben und melde dich mit diesem Konto an.", errExp: "Diese Lizenz ist abgelaufen.", errFull: (n) => `Deine Bücher sind schon auf ${n} Geräten geöffnet. Entferne ein Gerät unter «Konto & Geräte» auf einem angemeldeten Gerät oder schreib uns.`, 
    books: "Bücher", lib: "Bibliothek", main: "dabeideutsch.com", acct: "Konto", out: "Abmelden", lang: "Sprache",
    gateK: "Interaktive Lehrbücher", gateH: "Deutsch lernen mit deinen interaktiven Büchern", gateP: "Echte Video-Kapitel mit Transkript, Wortschatz, Grammatik, Übungen und Sprechtraining – von A1 bis B2.",
    feats: ["Video-Kapitel mit Transkript", "Grammatik-Kompass für jedes Niveau", "Fortschritt auf allen Geräten"],
    ssoH: "Schon Abonnent?", sso: "Mit deinem dabei-Deutsch-Konto anmelden", ssoX: "Abonnenten öffnen ihre Bücher mit einem Klick.", or: "oder mit Lizenzschlüssel",
    keyL: "Lizenzschlüssel", keyX: (n) => `Ein Schlüssel gilt für bis zu ${n} deiner Geräte.`, act: "Aktivieren", wait: "Wird geprüft …",
    hi: (n) => `Hallo, ${n}`, hiX: "Wähle ein Niveau, um deine Bücher und den Grammatik-Kompass zu öffnen.", choose: "Wähle dein Niveau",
    unl: (a, b) => `${a} von ${b} Bänden freigeschaltet`, notUnl: "Nicht freigeschaltet", openLv: "Öffnen",
    kompass: "Grammatik-Kompass", kompassX: "Die ganze Grammatik dieses Niveaus, Schritt für Schritt in der Reihenfolge der Prüfung.",
    yourBooks: "Deine Bücher", nBooks: (n) => `${n} Bände`, more: "Weitere Bücher", moreOpen: "Originalseiten mit den Audios des Verlags, Notizen und Fortschritt.", moreLock: "Mit einem Band dieses Niveaus freigeschaltet.",
    locked: "Nicht in deiner Lizenz", open: "Buch öffnen", band: "Band",
    key: "Dein Lizenzschlüssel", keyUse: "Damit meldest du dich auf deinen anderen Geräten an.", copy: "Kopieren", copied: "Kopiert", show: "Anzeigen", licFor: "Lizenziert für", valid: "Gültig bis", forever: "Unbefristet",
    devices: "Geräte", devN: (a, b) => `${a} von ${b} Geräten belegt`, thisDev: "Dieses Gerät", lastUsed: "Zuletzt benutzt", remove: "Entfernen", rmQ: "Dieses Gerät entfernen? Es muss danach neu aktiviert werden.",
    devX: (d) => `Geräte, die ${d} Tage nicht benutzt werden, werden automatisch ersetzt.`, manage: "Konto & Geräte",
    noBooks: "Auf diesem Niveau gibt es noch keine Bände.", expired: "Der Link ist abgelaufen. Öffne deine Bücher bitte noch einmal aus deinem Konto.", opening: "Deine Bücher werden geöffnet …", noConn: "Keine Verbindung – bitte versuche es noch einmal.",
    forbidden: "Dieses Buch ist nicht in deiner Lizenz enthalten.", forbX: "Deine Lizenz öffnet die Bücher in deiner Bibliothek. Wenn das ein Fehler ist, schreib uns aus deinem Konto.",
    notFound: "Seite nicht gefunden", notFoundX: "Diese Seite gibt es nicht.", back: "Zurück zur Bibliothek", lv: "Niveau", steps: "Schritte", toc: "Inhalt",
  },
  ar: {
    errMany: "محاولات كثيرة. حاول مرة أخرى بعد قليل.", errLink: "انتهت صلاحية الرابط. افتح كتبك مرة أخرى من حسابك.", errKey: "كود الكتب غير صحيح. راجعه وحاول مرة أخرى.", keyAcct: "كتبك مرتبطة بحسابك على dabei Deutsch. على أي جهاز آخر سجّل الدخول في dabeideutsch.com بنفس الحساب وافتح الكتب من هناك.", errAcct: "هذا الكود مرتبط بحساب على dabei Deutsch. سجّل الدخول بالزر في الأعلى بنفس الحساب.", errExp: "انتهى هذا الاشتراك.", errFull: (n) => `كتبك مفتوحة بالفعل على ${n} أجهزة. أزل جهازًا من «الحساب والأجهزة» على جهاز مسجّل، أو راسلنا.`, 
    books: "الكتب", lib: "المكتبة", main: "dabeideutsch.com", acct: "حسابي", out: "خروج", lang: "اللغة",
    gateK: "كتب تفاعلية", gateH: "تعلّم الألمانية بكتبك التفاعلية", gateP: "فصول فيديو حقيقية مع النص والمفردات والقواعد والتمارين وتدريب الكلام – من A1 حتى B2.",
    feats: ["فصول فيديو مع النص", "بوصلة القواعد لكل مستوى", "تقدّمك على كل أجهزتك"],
    ssoH: "مشترك بالفعل؟", sso: "سجّل الدخول بحسابك على dabei Deutsch", ssoX: "المشتركون يفتحون كتبهم بضغطة واحدة.", or: "أو بكود الكتب",
    keyL: "كود الكتب", keyX: (n) => `الكود الواحد يعمل على ${n} من أجهزتك.`, act: "تفعيل", wait: "جارٍ التحقق …",
    hi: (n) => `أهلًا ${n}`, hiX: "اختر المستوى لتفتح كتبك وبوصلة القواعد.", choose: "اختر مستواك",
    unl: (a, b) => `${a} من ${b} كتب مفعّلة`, notUnl: "غير مفعّل", openLv: "افتح",
    kompass: "بوصلة القواعد", kompassX: "كل قواعد هذا المستوى خطوة بخطوة بترتيب منهج الامتحان.",
    yourBooks: "كتبك", nBooks: (n) => `${n} كتب`, more: "كتب إضافية", moreOpen: "الصفحات الأصلية مع صوتيات دار النشر والملاحظات والتقدّم.", moreLock: "تُفتح مع أي كتاب من نفس المستوى.",
    locked: "ليس في اشتراكك", open: "افتح الكتاب", band: "كتاب",
    key: "كود كتبك", keyUse: "استخدمه للدخول من أجهزتك الأخرى.", copy: "نسخ", copied: "تم النسخ", show: "إظهار", licFor: "الاشتراك باسم", valid: "صالح حتى", forever: "بدون تاريخ انتهاء",
    devices: "الأجهزة", devN: (a, b) => `${a} من ${b} أجهزة مستخدمة`, thisDev: "هذا الجهاز", lastUsed: "آخر استخدام", remove: "إزالة", rmQ: "هل تريد إزالة هذا الجهاز؟ ستحتاج إلى تفعيله مرة أخرى.",
    devX: (d) => `الأجهزة التي لا تُستخدم لمدة ${d} يوم تُستبدل تلقائيًا.`, manage: "الحساب والأجهزة",
    noBooks: "لا توجد كتب في هذا المستوى بعد.", expired: "انتهت صلاحية الرابط. افتح كتبك مرة أخرى من حسابك.", opening: "جارٍ فتح كتبك …", noConn: "لا يوجد اتصال – حاول مرة أخرى.",
    forbidden: "هذا الكتاب ليس ضمن اشتراكك.", forbX: "اشتراكك يفتح الكتب الموجودة في مكتبتك. إن كان هناك خطأ، راسلنا من حسابك.",
    notFound: "الصفحة غير موجودة", notFoundX: "الصفحة التي تبحث عنها غير موجودة.", back: "العودة إلى المكتبة", lv: "المستوى", steps: "خطوة", toc: "المحتوى",
  },
};

export const LV_COL = { A1: ["#2F6B26", "#0E3909", "#B9E07A"], A2: ["#1F4E8C", "#0B2545", "#FFC94D"], B1: ["#5B3A8E", "#2E1A4D", "#D9C2FF"], B2: ["#8E2B2B", "#3E0D10", "#F2A08C"] };

// shelves whose books are PDF files on the platform (its own access check applies): C1 and the children's books
export const EXTRA = {
  C1: { path: "/c1", col: ["#0F5C6E", "#06303B", "#8FE0D8"], big: "C1", nm: { en: "Advanced", ar: "متقدّم", de: "Fachkundige Sprachkenntnisse" }, app: "/app/#read/C1",
    x: { en: "Three illustrated books, 16 chapters: reading, vocabulary, grammar, listening, speaking and writing, with answers and transcripts.", ar: "3 كتب مصوّرة فيها 16 فصلًا: قراءة ومفردات وقواعد واستماع ومحادثة وكتابة، مع الحلول ونصوص الاستماع.", de: "Drei illustrierte Bücher mit 16 Kapiteln: Lesen, Wortschatz, Grammatik, Hören, Sprechen und Schreiben, mit Lösungen und Hörtexten." },
    books: [{ code: "C1.1", t: "Arbeit, Stadt & Gesellschaft", img: "c1-1", pdf: [["", "/learn/lv/C1/book-c1-1.pdf"]], ch: ["Wenn der Kollege ein Algorithmus ist", "Der lange Weg zur Anerkennung", "Die Stadt als Schwamm", "Zwei Sprachen, ein Gehirn", "Wahr oder falsch? Leben mit Desinformation", "Ohne Ehrenamt geht es nicht"] },
      { code: "C1.2", t: "Umwelt, Gesundheit & Bildung", img: "c1-2", from: 7, pdf: [["", "/learn/lv/C1/book-c1-2.pdf"]], ch: ["Zu gut für die Tonne", "Die unterschätzte Kraft des Schlafs", "Reparieren statt wegwerfen", "Ohne Auto aufgeschmissen?", "Wenn Antibiotika nicht mehr wirken", "Nie zu alt zum Lernen"] },
      { code: "C1.3", t: "Zusammenleben, Mobilität & Lernen", img: "c1-3", from: 13, pdf: [["", "/learn/lv/C1/book-c1-3.pdf"]], ch: ["Pflege mit Zukunft: Wer kümmert sich morgen?", "Zwischen zwei Heimaten", "Die Straße neu verteilen", "Stift oder Tastatur?"] }] },
  KIDS: { path: "/kids", col: ["#1A72A6", "#0D4469", "#FFD34D"], big: "Kinder", nm: { en: "Children’s books", ar: "كتب الأطفال", de: "Kinderbücher" }, app: "/app/#kids",
    x: { en: "For children from 5 to 15: picture words, stories, puzzles, colouring and exercises with answers.", ar: "للأطفال من 5 إلى 15 سنة: كلمات بالصور وقصص وألغاز وتلوين وتمارين مع الحلول.", de: "Für Kinder von 5 bis 15: Bildwörter, Geschichten, Rätsel, Malseiten und Übungen mit Lösungen." },
    books: [{ code: "A1", t: "Deutsch für Kinder 1", img: "kids-a1", pdf: ["", "-en", "-de"].map((e, i) => [i, `/learn/lv/paid/kids-a1${e}.pdf`]), ch: ["Hallo! Ich bin …", "Meine Familie", "Zahlen und Farben", "In der Schule", "Mein Körper", "Tiere", "Essen und Trinken", "Meine Kleidung", "Wetter und Jahreszeiten", "Mein Zimmer", "Spielen und Hobbys", "Mein Geburtstag"] },
      { code: "A2", t: "Deutsch für Kinder 2", img: "kids-a2", pdf: ["", "-en", "-de"].map((e, i) => [i, `/learn/lv/paid/kids-a2${e}.pdf`]), ch: ["Mein Tag", "In meiner Stadt", "Einkaufen", "Beim Kinderarzt", "Sport und Freizeit", "Ferien und Reisen", "Natur und Umwelt", "Freunde und Gefühle", "Berufe", "Feste im Jahr", "Computer und Medien", "Die Klassenfahrt"] }] },
};
const EXT = { en: { ed: ["German + Arabic", "German + English", "German only"], open: "Open the book (PDF)", les: "Lessons with audio and exercises", ch: "Chapters", note: "These books open with your platform account if your plan includes them.", nb: (n) => `${n} books` },
  ar: { ed: ["ألماني + عربي", "ألماني + إنجليزي", "ألماني فقط"], open: "افتح الكتاب (PDF)", les: "الدروس بالصوت والتمارين", ch: "الفصول", note: "تُفتح هذه الكتب بحسابك على المنصة إذا كانت ضمن باقتك.", nb: (n) => (n === 2 ? "كتابان" : `${n} كتب`) },
  de: { ed: ["Deutsch + Arabisch", "Deutsch + Englisch", "Nur Deutsch"], open: "Buch öffnen (PDF)", les: "Lektionen mit Ton und Übungen", ch: "Kapitel", note: "Diese Bücher öffnen sich mit deinem Plattform-Konto, wenn dein Paket sie enthält.", nb: (n) => `${n} Bücher` } };
export const extraTiles = (lang, main) => Object.values(EXTRA).map((X) => `<a class="lv" href="${X.path}" style="--c:${X.col[0]};--d:${X.col[1]};--a:${X.col[2]}"><span class="big"${X.big.length > 3 ? ' style="font-size:44px;line-height:64px"' : ""}>${X.big}</span><span class="nm">${X.nm[lang] || X.nm.en}</span><span class="st">${(EXT[lang] || EXT.en).nb(X.books.length)} · PDF</span><span class="stack"><img src="${main}/learn/img/books/${X.books[0].img}.webp" alt="" loading="lazy" onerror="this.parentNode.remove()"></span></a>`).join("");
export const extraShelf = (k, lang, main) => { const X = EXTRA[k], t = EXT[lang] || EXT.en;
  return `<div class="hero" style="--c:${X.col[0]};--d:${X.col[1]};--a:${X.col[2]}"><span class="big">${X.big}</span><div><h1>${X.nm[lang] || X.nm.en}</h1><p>${X.x[lang] || X.x.en}</p></div></div><p class="muted">${t.note} <a href="${main}${X.app}" style="font-weight:700">${t.les}</a></p>
  <div class="cols">${X.books.map((b) => `<section class="card" style="display:flex;gap:18px;flex-wrap:wrap"><img src="${main}/learn/img/books/${b.img}.webp" alt="" width="170" height="240" loading="lazy" style="border-radius:8px;box-shadow:var(--sh2);object-fit:cover;flex:none"><div style="flex:1;min-width:200px"><span class="pill" style="--c:${X.col[0]}">${b.code}</span><h2 lang="de" style="font-size:20px;margin:8px 0"><bdi>${esc(b.t)}</bdi></h2>
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px">${b.pdf.map(([e, h], i) => `<a class="btn${i ? " ghost" : ""} sm" style="min-height:44px" href="${main}${h}" target="_blank" rel="noopener">${e === "" ? t.open : `PDF · ${t.ed[e]}`}</a>`).join("")}</div>
  <details open><summary style="cursor:pointer;font-weight:700">${t.ch}</summary><ol start="${b.from || 1}" lang="de" dir="ltr" style="margin:8px 0 0;padding-left:26px;text-align:left">${b.ch.map((c) => `<li>${esc(c)}</li>`).join("")}</ol></details></div></section>`).join("")}</div>`; };

const CSS = `:root{--ink:#14171F;--ink2:#3A4150;--muted:#5D6675;--bg:#F4F5F7;--card:#fff;--line:#E3E6EB;--brand:#111;--r:14px;--sh:0 1px 2px rgba(16,24,40,.06),0 4px 14px rgba(16,24,40,.06);--sh2:0 10px 30px rgba(16,24,40,.14);--f:"Inter","Segoe UI",Roboto,system-ui,-apple-system,sans-serif;--fa:"Noto Naskh Arabic","Segoe UI","Tahoma",system-ui,sans-serif}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;font:16px/1.6 var(--f);background:var(--bg);color:var(--ink);overflow-wrap:break-word}html[lang=ar] body{font-family:var(--fa);font-size:17px}
a{color:inherit}img{max-width:100%}h1,h2,h3{line-height:1.25;margin:0;text-wrap:balance}p{margin:0 0 .6em}
.skip{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.skip:focus{width:auto;height:auto;clip-path:none;inset-inline-start:12px;top:8px;z-index:99;background:#fff;color:#111;padding:8px 12px;border-radius:8px}
.top{background:var(--brand);color:#fff;position:sticky;top:0;z-index:20;box-shadow:0 1px 0 rgba(255,255,255,.06)}
.top .in{max-width:1180px;margin:0 auto;padding:0 20px;height:60px;display:flex;align-items:center;gap:18px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:#fff;flex:none}.logo b{font:900 20px/1 Impact,"Arial Narrow",sans-serif;letter-spacing:.04em;white-space:nowrap}
.logo span{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;background:rgba(255,255,255,.12);border-radius:20px;padding:3px 9px;white-space:nowrap}
.lvnav{display:flex;gap:4px;flex:1;min-width:0}.lvnav a{text-decoration:none;font-weight:800;font-size:14px;padding:6px 11px;border-radius:9px;color:var(--c);letter-spacing:.02em}.lvnav a:hover{background:rgba(255,255,255,.09)}.lvnav a[aria-current]{background:rgba(255,255,255,.16)}
.tools{display:flex;align-items:center;gap:10px;margin-inline-start:auto;flex:none}
.seg{display:inline-flex;background:rgba(255,255,255,.1);border-radius:10px;padding:3px}.seg a{color:#fff;text-decoration:none;font-size:13px;font-weight:700;min-width:34px;text-align:center;padding:4px 8px;border-radius:7px;opacity:.75}.seg a[aria-current]{background:#fff;color:#111;opacity:1}
.tl{color:#fff;opacity:.8;text-decoration:none;font-size:14px;white-space:nowrap}.tl:hover{opacity:1;text-decoration:underline}
.ac{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;text-decoration:none;font-weight:800}
main{max-width:1180px;margin:0 auto;padding:26px 20px 56px}
.crumbs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:14px;color:var(--muted);margin:0 0 16px}.crumbs a{text-decoration:none;color:var(--ink2);font-weight:600}.crumbs a:hover{text-decoration:underline}.crumbs i{font-style:normal;opacity:.5}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh);padding:22px}
.muted{color:var(--muted);font-size:14px}.err{color:#B3261E;font-weight:600}.ok{color:#1E7A4F;font-weight:600}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;font-weight:700;font-size:15px;line-height:1.2;background:#111;color:#fff;border:1px solid #111;border-radius:10px;padding:12px 18px;cursor:pointer;text-decoration:none;min-height:46px;transition:transform .1s,box-shadow .15s}.btn:hover{box-shadow:0 4px 14px rgba(0,0,0,.18)}.btn:active{transform:translateY(1px)}
.btn.ghost{background:#fff;color:var(--ink);border-color:var(--line)}.btn.sm{min-height:34px;padding:6px 12px;font-size:13px;border-radius:8px}.btn.full{width:100%}.btn.danger{background:#fff;color:#B3261E;border-color:#F0C8C4}
input.in{font:inherit;width:100%;padding:12px 14px;border:1.5px solid #C9CED6;border-radius:10px;letter-spacing:.08em;text-transform:uppercase;background:#fff;min-height:48px}input.in:focus{outline:3px solid rgba(17,17,17,.12);border-color:#111}
:focus-visible{outline:3px solid #F2B705;outline-offset:2px}
.gate{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;min-height:calc(100vh - 200px)}
.kick{display:inline-block;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:10px}
.gate h1{font-size:clamp(30px,4.2vw,46px);letter-spacing:-.01em}.gate .lead{font-size:18px;color:var(--ink2);margin:14px 0 20px;max-width:560px}
.feats{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:8px}.feats li{display:flex;gap:10px;align-items:center;font-weight:600}.feats li::before{content:"✓";display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#E8F5E4;color:#2F6B26;font-weight:900;font-size:13px;flex:none}
.pills{display:flex;gap:8px;flex-wrap:wrap}.pill{display:inline-flex;align-items:center;font-weight:800;font-size:13px;border-radius:20px;padding:4px 12px;color:#fff;background:var(--c)}
.or{display:flex;align-items:center;gap:12px;color:var(--muted);font-size:13px;margin:20px 0 14px}.or::before,.or::after{content:"";flex:1;height:1px;background:var(--line)}
.hello{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;align-items:flex-end;margin-bottom:22px}.hello h1{font-size:clamp(26px,3.4vw,34px)}
.lvgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px}
.lv{position:relative;display:flex;flex-direction:column;min-height:210px;text-decoration:none;color:#fff;border-radius:18px;padding:22px;overflow:hidden;background:linear-gradient(140deg,var(--c),var(--d));box-shadow:var(--sh);transition:transform .15s,box-shadow .15s;isolation:isolate}
.lv:hover{transform:translateY(-3px);box-shadow:var(--sh2)}.lv .big{font:900 64px/1 Impact,"Arial Narrow",sans-serif;letter-spacing:.02em;color:var(--a)}.lv .nm{font-size:18px;font-weight:800;margin-top:8px;max-width:calc(100% - 90px)}.lv .sub{opacity:.85;font-size:14px;max-width:calc(100% - 90px)}
.lv .st{margin-top:auto;padding-top:14px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700}.lv .bar{flex:1;max-width:140px;height:6px;border-radius:6px;background:rgba(255,255,255,.22);overflow:hidden}.lv .bar i{display:block;height:100%;background:var(--a)}
.lv .stack{position:absolute;inset-inline-end:18px;top:20px;width:74px;z-index:-1}.lv .stack img{width:100%;aspect-ratio:210/297;object-fit:cover;border-radius:5px;box-shadow:0 8px 20px rgba(0,0,0,.35);transform:rotate(4deg)}html[dir=rtl] .lv .stack img{transform:rotate(-4deg)}
.lv.off{filter:saturate(.35);opacity:.75}
.acc{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;font-size:14px;color:var(--ink2)}.acc code,.key{font:600 15px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.06em;background:#F1F3F6;border:1px solid var(--line);border-radius:8px;padding:8px 10px;direction:ltr;unicode-bidi:isolate}
.hero{border-radius:20px;color:#fff;padding:26px 26px;background:linear-gradient(140deg,var(--c),var(--d));display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;margin-bottom:22px;box-shadow:var(--sh)}
.hero .big{font:900 56px/1 Impact,"Arial Narrow",sans-serif;color:var(--a)}.hero h1{font-size:24px}.hero p{margin:4px 0 0;opacity:.88}
.kcard{display:flex;align-items:center;gap:16px;text-decoration:none;background:#fff;border:1px solid var(--line);border-inline-start:6px solid var(--c);border-radius:var(--r);padding:16px 20px;box-shadow:var(--sh);margin-bottom:28px;transition:box-shadow .15s}.kcard:hover{box-shadow:var(--sh2)}
.kcard .ic{font-size:30px;flex:none}.kcard b{font-size:18px;display:block}.kcard .go{margin-inline-start:auto;font-weight:800;color:var(--c);flex:none;font-size:20px}html[dir=rtl] .kcard .go{transform:scaleX(-1)}
.sec{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin:0 0 14px}.sec h2{font-size:22px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:20px}
.bk{position:relative;display:flex;flex-direction:column;text-decoration:none;color:inherit;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;box-shadow:var(--sh);transition:transform .15s,box-shadow .15s}.bk:hover{transform:translateY(-3px);box-shadow:var(--sh2)}
.bk .cvw{position:relative;aspect-ratio:210/297;background:#EEF0F3}.bk .cvw.real{display:block;background:#E9ECF1}.bk .cvw.real img{object-fit:contain;padding:10px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.18))}.pubgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}.pub{display:flex;flex-direction:column;gap:4px;background:#fff;border:1px solid #E3E6EC;border-radius:16px;padding:14px;text-decoration:none;color:inherit;transition:box-shadow .15s,transform .15s}.pub:hover{box-shadow:0 10px 26px rgba(0,0,0,.1);transform:translateY(-2px)}.pub b{font-size:17px;margin-top:6px}.pub .covs{display:flex;gap:6px;height:108px;direction:ltr}.pub .covs img{border:1px solid #E3E6EC;height:108px;width:auto;max-width:25%;object-fit:contain;border-radius:3px;box-shadow:0 4px 10px rgba(0,0,0,.18)}.bookhead{display:flex;gap:20px;align-items:center;margin:0 0 22px}.bookhead img{width:150px;height:auto;border-radius:6px;box-shadow:0 10px 24px rgba(0,0,0,.2)}.units{list-style:none;margin:0;padding:0;display:grid;gap:4px}.units a,.units span{display:block;padding:9px 12px;border-radius:10px;text-decoration:none;color:inherit}.units a:hover{background:#F2F4F8}.units .muted{display:inline;padding:0}@media(max-width:560px){.bookhead{flex-direction:column;align-items:flex-start}.bookhead img{width:120px}.pub .covs{height:84px}.pub .covs img{height:84px}}.bk .cvw img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cv{position:absolute;inset:0;display:flex;flex-direction:column;padding:16px;color:#fff;background:linear-gradient(160deg,var(--c),var(--d));overflow:hidden}.cv::after{content:"";position:absolute;inset-inline-end:-30%;top:-10%;width:90%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.07)}
.cv .w{font:900 13px/1.05 Impact,"Arial Narrow",sans-serif;letter-spacing:.06em}.cv .c{font:900 38px/1 Impact,"Arial Narrow",sans-serif;color:var(--a);margin-top:auto}.cv .t{font-weight:800;font-size:16px;line-height:1.25;margin-top:6px}.cv .p{font-size:12px;opacity:.8;margin-top:4px}
.bk .meta{padding:12px 14px 14px}.bk .meta b{display:block;font-size:15px;line-height:1.3}.bk .meta span{display:block;color:var(--muted);font-size:13px;margin-top:2px}
.bk.lock{pointer-events:none}.bk.lock .cvw{filter:grayscale(.85);opacity:.55}.bk.lock .meta{opacity:.7}.bk .lk{position:absolute;top:10px;inset-inline-start:10px;z-index:2;background:rgba(255,255,255,.95);color:#111;border-radius:20px;padding:3px 10px;font-size:12px;font-weight:800;box-shadow:0 2px 6px rgba(0,0,0,.12)}
.devs{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:10px}.devs li{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;border:1px solid var(--line);border-radius:12px;padding:12px 14px}.devs li .n{font-weight:700}.devs li .btn{margin-inline-start:auto}.tag{font-size:12px;font-weight:800;background:#E8F5E4;color:#2F6B26;border-radius:20px;padding:2px 9px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.foot{max-width:1180px;margin:0 auto;padding:0 20px 30px;color:var(--muted);font-size:13px;display:flex;flex-wrap:wrap;gap:6px 16px}.foot a{color:var(--muted)}
.msg{max-width:560px;margin:40px auto;text-align:center}.msg .ic{font-size:44px}.msg h1{font-size:26px;margin:10px 0}
.de{unicode-bidi:isolate}
@media (max-width:860px){.gate{grid-template-columns:1fr;gap:26px;min-height:0}.tl.hm{display:none}}
@media (max-width:640px){.top .in{height:auto;flex-wrap:wrap;padding:10px 14px;gap:8px 10px}.logo b{font-size:18px}.logo span{display:none}.lvnav{order:3;flex-basis:100%;overflow-x:auto;scrollbar-width:none;margin:0 -4px}.lvnav a{padding:5px 12px}
main{padding:18px 14px 44px}.card{padding:18px}.lv{min-height:180px}.lv .big{font-size:54px}.hero{padding:20px}.hero .big{font-size:46px}.grid{grid-template-columns:repeat(2,1fr);gap:12px}.cv .c{font-size:30px}.cv .t{font-size:14px}.bk .meta{padding:10px 12px}.kcard{padding:14px 16px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}`;

const LOGO = `<b>DABEI DEUTSCH</b>`;
// one page: header (logo, levels, language, account), breadcrumbs, content, footer
export function page(o) {
  const { title, body, lang = "en", s = null, lv = null, crumbs = null, path = "/", main = "https://dabeideutsch.com" } = o, t = T[lang] || T.en;
  const q = (l) => `${esc(path)}${path.includes("?") ? "&" : "?"}lang=${l}`;
  const seg = `<nav class="seg" aria-label="${t.lang}">${[["en", "EN"], ["ar", "ع"], ["de", "DE"]].map(([l, n]) => `<a href="${q(l)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${n}</a>`).join("")}</nav>`;
  const lvn = s ? `<nav class="lvnav" aria-label="${t.lv}">${Object.entries(LV_COL).map(([k, c]) => `<a href="/${k.toLowerCase()}" style="--c:${c[2]}"${lv === k ? ' aria-current="page"' : ""}>${k}</a>`).join("")}${Object.entries(EXTRA).map(([k, X]) => `<a href="${X.path}" style="--c:${X.col[2]}"${lv === k ? ' aria-current="page"' : ""}>${k === "KIDS" ? { en: "Kids", ar: "الأطفال", de: "Kinder" }[lang] || "Kids" : k}</a>`).join("")}</nav>` : `<span style="flex:1"></span>`;
  const acct = s ? `<a class="ac" href="/account" title="${t.acct}" aria-label="${t.acct}">${esc((s.lic.name || "?").trim().charAt(0).toUpperCase() || "?")}</a>` : "";
  const cr = crumbs ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([h, l], i) => (i ? `<i aria-hidden="true">${lang === "ar" ? "‹" : "›"}</i>` : "") + (h ? `<a href="${h}">${l}</a>` : `<span aria-current="page">${l}</span>`)).join("")}</nav>` : "";
  return `<!DOCTYPE html><html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#111111"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><title>${esc(title)}</title><meta name="description" content="${esc({ ar: "كتب dabei Deutsch التفاعلية لتعلّم الألمانية من A1 إلى C1: دروس وتمارين وتسجيلات تتابع معك على كل أجهزتك.", en: "The interactive dabei Deutsch books, A1 to C1: lessons, exercises and recordings that follow you on every device.", de: "Die interaktiven Bücher von dabei Deutsch, A1 bis C1: Lektionen, Übungen und Aufnahmen auf allen deinen Geräten." }[lang] || "")}"><style>${CSS}</style></head>
<body><a class="skip" href="#main">${lang === "ar" ? "تخطّي للمحتوى" : lang === "de" ? "Zum Inhalt" : "Skip to content"}</a><header class="top"><div class="in"><a class="logo" href="/" aria-label="DABEI DEUTSCH – ${t.lib}">${LOGO}<span>${t.books}</span></a>${lvn}<div class="tools">${seg}<a class="tl hm" href="${main}/app/#back">${lang === "ar" ? "→" : "←"} ${t.main}</a>${acct}</div></div></header>
<main id="main">${cr}${body}</main><footer class="foot"><span>© dabei Deutsch</span><a href="${main}/app/#back">${t.main}</a>${s ? `<a href="/account">${t.manage}</a><a href="/logout">${t.out}</a>` : ""}</footer>${s && o.day ? `<script src="${o.day}" data-main="${esc(main)}" defer></script>` : ""}</body></html>`;
}

export const cover = (L, code, title, sub, img) => {
  const c = LV_COL[L] || LV_COL.A1;
  return `<div class="cvw" style="--c:${c[0]};--d:${c[1]};--a:${c[2]}"><div class="cv" aria-hidden="true"><span class="w">DABEI<br>DEUTSCH</span><span class="c">${esc(code)}</span><span class="t" lang="de">${esc(title)}</span>${sub ? `<span class="p">${esc(sub)}</span>` : ""}</div>${img ? `<img src="${img}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ""}</div>`;
};
