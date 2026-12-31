#!/usr/bin/env python3
"""The trainer's book: for every package and level a complete manual of each live session (prepare, the 60 minutes, the week's
homework with model answers, how to explain the grammar, exercises with solutions, words, role play, a light activity, what to
send afterwards) and, with the same numbers, the student's screen (16:9 pages to share and explain from).
Sessions and weeks are those of the student's daily plan (daily.py): a session covers the days since the one before.
  python3 tools/milestones/trainer_book.py OUT [book …] [--lang ar|en] [--only guide|screen]
Books: guide-<package>-<volume>.<lang>.pdf, screen-<volume>.<lang>.pdf; index.json has the page of every session."""
import html, json, os, re, subprocess, sys, tempfile, zlib
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import plans as P, daily as DY, render as RD, pikepdf
from daily_pdf import IC
from plans import COURSE, GOAL, IDX, KIDS, APP
E = lambda s: html.escape(str(s or ""), quote=True); ADM = "https://dabeideutsch.com/admin/"; ROOT = DY.ROOT
PK = {"pro": ["a1-90-12", "a2-90-12", "b1-90-12", "b2-90-12", "c1-90-12"], "ziel": ["a1-60-8", "a2-90-12", "b1-90-12", "career"], "komplett": ["a1-60-8", "a2-75-10", "b1-75-10", "b2-75-10", "c1-75-10"], "exam": ["exam-b1", "exam-b2"],
      "club": ["club-a1", "club-a2", "club-b1", "club-b2", "club-c1"], "private": ["a1-90-10p", "a2-90-10p", "b1-90-10p", "b2-90-10p", "c1-90-10p"], "kids_pro": ["kids-pro"]}
NAME = {"pro": "Pro + Trainer", "ziel": "Ziel Deutschland", "komplett": "Komplett A1 → C1", "exam": "Prüfungstraining", "club": "Speaking Club", "private": "1:1 Privat", "kids_pro": "Kinder + Trainer"}
# who the student is and how this package works (shown in front of the book)
ABOUT = {
 "pro": (("طالب اشترى مستوى واحدًا ومعك 12 حصة في 90 يومًا: حصة كل أسبوع تقريبًا.", "دورك أن ينهي المستوى ويتكلم: تصحّح واجب الكتابة والكلام كل أسبوع، وتشرح ما لم يفهمه، وتجعله يتكلم أكثر من نصف وقت الحصة.", "الحصة الأخيرة: جزء الكلام في امتحان المستوى كاملًا، مهمتان متتاليتان بالوقت، ثم مراجعة نتيجة الامتحان التجريبي."), ("The student bought one level with 12 sessions in 90 days: about one a week.", "Your job: they finish the level and speak. Mark writing and speaking every week, explain what was unclear, and let them talk for more than half of the session.", "The last session is the complete speaking part of the level exam: two timed tasks in a row, then the result of the mock exam.")),
 "ziel": (("طالب يبدأ من الصفر ويريد السفر إلى ألمانيا: A1 ثم A2 ثم B1 في 270 يومًا، و36 حصة معك.", "التوزيع: 8 حصص في A1، و12 في A2، و12 في B1، و4 في الشهر الأخير (امتحان رسمي، سيرة ذاتية، مقابلة، أوراق).", "اربط كل موضوع بهدفه: العمل أو الأوسبيلدونج أو الدراسة. واسأله كل شهر: ما الخطوة القادمة في أوراقك؟"), ("A beginner who wants to go to Germany: A1, A2 and B1 in 270 days with 36 sessions.", "8 sessions in A1, 12 in A2, 12 in B1 and 4 in the last month (official exam, CV, interview, papers).", "Tie every topic to the goal: a job, an Ausbildung or studies. Ask once a month: what is the next step with your papers?")),
 "komplett": (("أكبر باقة: من A1 إلى C1 في 360 يومًا، و48 حصة معك.", "التوزيع: 8 حصص في A1، ثم 10 في كل مستوى بعده. بعض الحصص تغطي أسبوعين من الكورس، وهذا مكتوب في أول كل حصة.", "هذا الطالب دفع في سنة كاملة: أرسل له رسالة قصيرة كل أسبوع حتى لو لم تكن هناك حصة، وراجع معه الخطة عند بداية كل مستوى."), ("The largest package: A1 to C1 in 360 days with 48 sessions.", "8 sessions in A1, then 10 in each level. Some sessions cover two course weeks; the first line of the session says so.", "This student paid for a whole year: send a short message every week, even without a session, and go through the plan together at the start of each level.")),
 "exam": (("طالب عنده موعد امتحان قريب: 60 يومًا و4 حصص، حصة كل أسبوعين.", "لا تشرح المنهج من البداية. اشتغل على شكل الامتحان والوقت وأضعف جزء عنده.", "اكتب درجته في كل جزء بعد كل حصة، وقارنها بالحصة السابقة أمامه."), ("A student with an exam date: 60 days, 4 sessions, one every two weeks.", "Do not teach the course from the start. Work on the exam format, the time and the weakest part.", "Note the score of every part after each session and compare it with the last one together.")),
 "club": (("مجموعة صغيرة (من 3 إلى 6) تتكلم فقط: 4 حصص في 30 يومًا.", "كل شخص يتكلم 5 دقائق على الأقل. أنت تدير الوقت ولا تحاضر.", "لا توقف أحدًا في وسط الكلام: اكتب الأخطاء، واعرضها في آخر 8 دقائق بدون أسماء."), ("A small group (3 to 6) that only talks: 4 sessions in 30 days.", "Everyone speaks for at least 5 minutes. You run the clock, you do not lecture.", "Never stop someone mid-sentence: collect the mistakes and show them in the last 8 minutes, without names.")),
 "private": (("طالب واحد وهدف واحد: 10 حصص في 90 يومًا، بمواعيد مرنة.", "في الحصة الأولى حدّد الهدف: مستوى، أو عمل، أو امتحان، أو مقابلة، واكتبه في ملاحظات الطالب.", "الكتاب يمشي مع كورس المستوى. إذا كان الهدف عملًا أو مقابلة، استبدل جزء «التدريب على الكلام» بموقف من قسم «ألماني للعمل» أو محاكي المقابلات."), ("One student, one goal: 10 sessions in 90 days at flexible times.", "Fix the goal in the first session (level, work, exam or interview) and write it in the student's notes.", "The book follows the level course. If the goal is work or an interview, replace the speaking part with a situation from “German for work” or the interview simulator.")),
 "kids_pro": (("طفل من 5 إلى 12 سنة: 12 حصة في 6 أشهر، كل حصة 30 دقيقة فقط.", "غيّر النشاط كل 5 دقائق. لا تقل «غلط»: قل الجملة صحيحة وابتسم.", "كل التواصل مع ولي الأمر. لا صور ولا تسجيل بدون موافقة مكتوبة."), ("A child aged 5 to 12: 12 sessions in 6 months, only 30 minutes each.", "Change the activity every 5 minutes. Never say “wrong”: say the sentence correctly and smile.", "All messages go to the parent. No photos or recordings without written consent."))}
GAMES = [("صح أم كذب؟", "True or false?", "Sag drei Sätze über dich. Einer ist falsch. Ich rate!", "قل أنت أولًا 3 جمل عن نفسك، واحدة منها كذب، والطالب يخمّن ويسأل. ثم الدور عليه.", "You start: three sentences about you, one is a lie; the student asks and guesses. Then swap."),
 ("خمّن الكلمة", "Guess the word", "Ich erkläre ein Wort. Was ist es?", "اشرح كلمة من كلمات اليوم بالألمانية بدون أن تقولها. بعد 3 كلمات يشرح الطالب وأنت تخمّن.", "Explain a word of the day in German without saying it. After three words the student explains and you guess."),
 ("سلسلة الجمل", "Sentence chain", "Ich fange an, du machst weiter!", "ابدأ قصة بجملة واحدة، والطالب يضيف جملة، ثم أنت. الهدف 10 جمل، وفي كل جملة كلمة من كلمات اليوم.", "Start a story with one sentence, the student adds one, then you. Aim for ten, each with a word of the day."),
 ("20 سؤالًا", "Twenty questions", "Ich denke an etwas. Frag mich! Nur ja oder nein.", "فكّر في شيء أو مكان أو مهنة، والطالب يسأل أسئلة إجابتها نعم أو لا. تدريب ممتاز على ترتيب السؤال.", "Think of a thing, place or job; the student may only ask yes/no questions. Great practice for question order."),
 ("ترجمة عكسية", "Back translation", "Ich sage es in deiner Sprache, du sagst es auf Deutsch.", "قل 5 جمل قصيرة بلغة الطالب من درس اليوم، والطالب يقولها بالألمانية في أقل من 5 ثوانٍ.", "Say five short sentences from today's lesson in the student's language; they say them in German within five seconds."),
 ("صف الصورة", "Picture race", "Was siehst du? Du hast eine Minute!", "اعرض صورة الحصة دقيقة كاملة. عُدّ الجمل الصحيحة، ثم أعد المحاولة ليكسر الرقم.", "Show the picture for one minute. Count the correct sentences, then try to beat the number."),
 ("المحقق", "The detective", "Wo warst du gestern um acht? Und dann?", "الطالب مشتبه به، وأنت المحقق: اسأله عن يوم أمس بالتفصيل. ثم تبادلا الأدوار.", "The student is the suspect, you the detective: ask about yesterday in detail. Then swap."),
 ("كلمة ممنوعة", "Forbidden word", "Du darfst nicht „gut“ sagen!", "يتكلم الطالب دقيقتين عن يومه بدون كلمة gut. كل مرة يقولها تبدأ الدقيقة من جديد.", "Two minutes about the day without the word “gut”. Say it, and the minute starts again.")]
FIXC = [("V", "مكان الفعل", "verb position"), ("E", "نهاية الكلمة", "ending"), ("K", "Kasus: der/den/dem", "case"), ("W", "كلمة غير مناسبة", "wrong word"), ("R", "إملاء", "spelling"), ("Z", "الزمن", "tense")]
CSS0 = "".join(RD.font("Plex", w, f"IBMPlexSansArabic-{w}") for w in (400, 500, 600, 700)) + "*{box-sizing:border-box}body{margin:0;font:400 10.4pt/1.55 Plex,'Noto Color Emoji',sans-serif;color:#22304A;-webkit-print-color-adjust:exact}a{color:#1D4ED8;text-decoration:none}bdi.de,.de{font-weight:600;unicode-bidi:isolate}.bad{color:#B42318;text-decoration:line-through}.good{color:#0A7A3D;font-weight:700}.mu{color:#5A667C}"
CSS_G = CSS0 + """@page{size:A4;margin:13mm 12mm 14mm}h1{font-size:21pt;line-height:1.3;margin:0}h2{font-size:13.5pt;margin:5mm 0 2mm;color:#1E2A44;break-after:avoid;border-inline-start:1.6mm solid #F2B705;padding-inline-start:3mm}h3{font-size:11.4pt;margin:3mm 0 1mm;break-after:avoid}p{margin:0 0 1.6mm}ul,ol{margin:0 0 2mm;padding-inline-start:6mm}li{margin-bottom:.7mm}
.S{break-before:page}.hd{position:relative;overflow:hidden;border-radius:5mm;background:#1E2A44;color:#fff;min-height:43mm;padding:6mm 7mm;margin-bottom:3mm}.hd img{position:absolute;inset-inline-end:0;top:0;width:52%;height:100%;object-fit:cover}.hd:after{content:"";position:absolute;inset:0;background:linear-gradient(to left,#1E2A44 48%,rgba(30,42,68,.35))}html[dir=ltr] .hd:after{background:linear-gradient(to right,#1E2A44 48%,rgba(30,42,68,.35))}.hd>div{position:relative;z-index:2;max-width:68%}.hd .n{color:#F2B705;font-weight:700;font-size:12pt}
table{width:100%;border-collapse:collapse;margin:1mm 0 3mm;font-size:9.8pt}th{background:#1E2A44;color:#fff;text-align:start;padding:1.6mm 2.4mm;font-weight:600}td{border-bottom:.25mm solid #D5DDEA;padding:1.5mm 2.4mm;vertical-align:top}tr{break-inside:avoid}tr:nth-child(even) td{background:#F6F8FC}.tm{white-space:nowrap;font-weight:700}
.b{border:.3mm solid #D5DDEA;border-radius:3.5mm;padding:2.6mm 4mm;margin:0 0 2.6mm;break-inside:avoid}.say{background:#EFF5FF;border-color:#BBD0F5}.tip{background:#FFF8E1;border-color:#F2B705}.ok{background:#EDFAF2;border-color:#A9DDBD}.g2{display:grid;grid-template-columns:1fr 1fr;gap:3mm}.ln{border-bottom:.25mm dashed #9AA8C2;height:8mm}.pill{display:inline-block;border:.3mm solid #C9D3E4;border-radius:99px;padding:.4mm 3mm;margin:0 0 1mm 1mm;font-size:9pt}
.cv{height:268mm;border-radius:6mm;background:#1E2A44;color:#fff;position:relative;overflow:hidden}.cv img.p{position:absolute;inset:0;width:100%;height:58%;object-fit:cover}.cv:after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(30,42,68,0) 25%,#1E2A44 57%)}.cv>div{position:absolute;z-index:2;inset:auto 12mm 14mm}.cv h1{font-size:34pt}.cv .lg{position:absolute;z-index:3;top:9mm;bottom:auto;inset-inline:auto;inset-inline-start:9mm;background:#fff;border-radius:4mm;padding:3mm 5mm}.fa{display:flex;gap:4mm;margin-top:6mm}.fa div{border:.4mm solid #4B5B7E;border-radius:4mm;padding:2mm 5mm}.fa b{display:block;color:#F2B705;font-size:20pt;line-height:1.25}.toc td:first-child{width:12mm;font-weight:700}"""
CSS_S = CSS0 + """@page{size:297mm 167mm;margin:0}body{font-size:19pt;line-height:1.5}.s{width:297mm;height:167mm;break-after:page;position:relative;overflow:hidden;background:#fff}.fx{height:167mm;padding:12mm 14mm;align-items:center}.fx .ph{height:142mm}.s>.in{padding:11mm 14mm 12mm;transform-origin:top right}[dir=ltr] .s>.in{transform-origin:top left}h2{margin:0 0 5mm;font-size:29pt;line-height:1.25;color:#1E2A44}h2 small{font-size:15pt;color:#5A667C;font-weight:500}.nr{position:absolute;bottom:4mm;inset-inline-end:7mm;font-size:11pt;color:#8592AB;z-index:3}.s:before{content:"";position:absolute;top:0;bottom:0;inset-inline-start:0;width:4mm;background:#F2B705}
.big{font-size:23pt;line-height:1.65}.big li{margin-bottom:2.5mm}ul,ol{margin:0;padding-inline-start:12mm}table{width:100%;border-collapse:collapse;font-size:18pt}th{background:#1E2A44;color:#fff;text-align:start;padding:2.5mm 4mm}td{padding:2.5mm 4mm;border-bottom:.4mm solid #D5DDEA}tr:nth-child(even) td{background:#F4F7FC}.hint{background:#FFF6D8;border:.6mm solid #F2B705;border-radius:5mm;padding:4mm 7mm;font-size:18pt;margin-bottom:5mm}.g2{display:grid;grid-template-columns:1fr 1fr;gap:9mm;align-items:start}.ph{width:100%;height:118mm;object-fit:cover;border-radius:6mm}.cd{border:.7mm solid #BBD0F5;background:#EFF5FF;border-radius:6mm;padding:5mm 8mm}.op{display:flex;gap:5mm;flex-wrap:wrap;margin:1mm 0 5mm}.op span{border:.6mm solid #C9D3E4;border-radius:4mm;padding:.5mm 7mm;font-weight:600}.op .y{background:#1B7353;border-color:#1B7353;color:#fff}
.t{background:#1E2A44;color:#fff}.t img{position:absolute;inset-inline-end:0;top:0;height:100%;width:55%;object-fit:cover}.t:after{content:"";position:absolute;inset:0;background:linear-gradient(to left,#1E2A44 47%,rgba(30,42,68,.2))}.t:not([dir=rtl]):after{background:linear-gradient(to right,#1E2A44 47%,rgba(30,42,68,.2))}.t>div:not(.lg2){position:absolute;z-index:2;inset:0;padding:22mm 18mm;width:62%;display:flex;flex-direction:column;justify-content:center}.t h1{font-size:44pt;line-height:1.2;margin:0 0 5mm}.t .n{color:#F2B705;font-size:21pt;font-weight:700}.t p{font-size:21pt;margin:0}.lg2{position:absolute;z-index:3;top:9mm;inset-inline-start:18mm;background:#fff;border-radius:4mm;padding:2.5mm 5mm}.lg2 img{position:static;height:10mm;width:auto;display:block}.mu[dir=rtl]{text-align:left}span.mu[dir=rtl]{display:inline-block}.pi{margin-top:14mm;display:grid;grid-template-columns:repeat(5,1fr);gap:6mm;text-align:center}.pi img{width:100%;aspect-ratio:1;object-fit:contain;border-radius:5mm}.pi b{font-size:20pt;line-height:1.3;display:block}"""

cut = lambda t, n=60: t if len(t) <= n else t[:n].rsplit(" ", 1)[0] + " …"
negs = lambda g: any(re.search(r"\b(nicht|kein\w*|nie|nichts|niemand\w*|weder|ohne|noch)\b", r[1]) for r in g["f"])   # C1 topics show two styles of a sentence instead of its negative
def bank():
    """content/trainer_questions.txt: personal questions with a good answer, by level and week"""
    o = {}
    for l in (ROOT / "content/trainer_questions.txt").read_text(encoding="utf-8").splitlines():
        if l.startswith("@ "): k = o.setdefault(tuple(l[2:].split()), [])
        elif l.strip() and l[0] != "#": k.append([x.strip() for x in l.split(" | ")])
    return o
QB = bank()
GR = {}
def faq():
    """content/seo/grammar_*.txt: direct answer, table and second question of every topic"""
    if GR: return GR
    for n in (1, 2):
        cur = None
        for l in (ROOT / f"content/seo/grammar_{n}.txt").read_text(encoding="utf-8").splitlines():
            if l.startswith("@ "): cur = GR.setdefault(l[2:].strip(), {"T": [], "P": []})
            elif cur is None or not l.strip() or l.startswith("#"): continue
            elif l[0] in "QA" and l[1] == " ": cur[l[0]] = [x.strip() for x in l[2:].split(" | ")]
            elif l[0] == "T": cur["T"].append([x.strip() for x in l[2:].split(" | ")])
            elif l[0] == "-": cur["T"].append([x.strip() for x in l[2:].split(" | ")])
            elif l[0] == "P": cur["P"].append([x.strip() for x in l[2:].split(" | ")])
    return GR

class X:
    """texts in the language of the help (ar or en); German always stays German"""
    def __init__(s, l): s.l = l
    def __call__(s, ar, en): return ar if s.l == "ar" else en
    def two(s, x):   # "ar~en"
        a = str(x).split("~"); return a[0] if s.l == "ar" or len(a) < 2 else a[1]
    def c(s, x):     # a table cell: help in both languages inside brackets is reduced to one
        return re.sub(r"\(([^()~]*)~([^()]*)\)", lambda m: f"({m[1] if s.l == 'ar' else m[2]})", str(x)) if "(" in str(x) and "~" in str(x) else s.two(x)
de = lambda s: f'<bdi class="de" lang="de">{E(s)}</bdi>'
UN = lambda lv: [v for (k, l, _), v in IDX.items() if k == "speak" and l == lv]

ASK = {}
def asked():
    """question of a grammar topic -> its topics; the quick checks of the plan are taken from these questions"""
    if not ASK:
        for (k, l, i), v in IDX.items():
            for q in [x for x in v.get("q") or [] if k == "gram" and "q" in x]: ASK.setdefault(q["q"], []).append((l, i))
    return ASK

def sessions(vol):
    """every session of a volume: course weeks since the last one, content, the days of the student's plan"""
    m = re.match(r"([abc][12])-(\d+)-(\d+)(p?)$", vol); days = DY.pages(vol, "en"); out = []
    def pack(lv, items, **k):
        g = lambda kd, opt=False: [IDX[kd, lv, i["id"]] for i in items if i["k"] == kd and (kd, lv, i["id"]) in IDX and bool(i.get("opt")) == opt]
        return {"lv": lv, "gram": g("gram"), "write": g("write") or g("write", True), "speak": g("speak"), "read": g("read"), "hear": g("hear"), "tests": [i["k"] for i in items if i["k"] in ("test", "mock")], **k}
    if m:
        lv, S = m[1].upper(), int(m[3]); W = COURSE[lv]; prev = 0
        for x in [x for x in days if x.get("live")]:
            n = x["live"]["n"]; part = [y for y in days if prev < y["n"] <= x["n"]]; prev = x["n"]; key = {tuple(t["p"][1:]) for y in part for t in y["tasks"] if t.get("p") and not t.get("e")}; wks = sorted({y["w"] for y in part if y["kind"] == "study"} or {x["w"]}); w = wks[-1]
            items = [i for c in W for i in c["items"] if (i["k"], i["id"]) in key]; after = {tuple(t["p"][1:]) for y in days if prev < y["n"] <= prev + 7 and y["kind"] == "study" for t in y["tasks"] if t.get("p") and not t.get("e")}; nx = [i for c in W for i in c["items"] if (i["k"], i["id"]) in after][:4]
            s = pack(lv, items, n=n, of=S, weeks=wks, second=False, goal=GOAL[lv, w], days=(part[0]["n"], prev), next=nx)
            # what the plan brings back in these days: tasks done a second time, and old grammar in the quick checks
            s["round2"] = [IDX[tuple([t["p"][1], t["p"][0], t["p"][2]])] for y in part for t in y["tasks"] if t.get("r") and t.get("p")]
            new = {g["id"] for g in s["gram"]}; s["old"] = [k for k in dict.fromkeys(g for y in part for q in y.get("quiz") or [] for g in asked().get(q["q"], [])[:1]) if k[1] not in new][:4]
            if not s["gram"]: s["gram"] = [IDX["gram", lv, i["id"]] for c in W[:w] for i in c["items"] if i["k"] == "gram"][-1:]
            if n == S:   # the last session is the spoken part of the exam: two tasks, one after the other
                s["again"] = 0 if s["speak"] else 1; U = [x for x in UN(lv) if x not in s["speak"]]; s["speak"] = (s["speak"] + U[-2:])[:2]; s["last"] = 1
            if not s["speak"]: U = UN(lv); s["speak"] = [U[(w * 3) % len(U)]]; s["again"] = 1
            out.append(s)
        return out
    if vol.startswith("exam-"):
        lv = vol[5:].upper(); it = lambda k: [i for w in COURSE[lv] for i in w["items"] if i["k"] == k]; K = {k: it(k) for k in ("gram", "read", "hear", "write", "speak")}
        TH = [("أعرف شكل الامتحان وأنهي القراءة في وقتها.", "know the exam format and finish the reading part in time.", ""), ("أكتب كل النقاط في الوقت، وأفهم الاستماع من المرة الثانية.", "cover every point in writing on time and understand the listening the second time.", ""), ("أقدّم موضوعًا وأناقش وأتفق مع شريك.", "present a topic, discuss and agree with a partner.", ""), ("أدخل الامتحان وأنا أعرف كل خطوة.", "walk into the exam knowing every step.", "")]
        for n in range(1, 5):
            a = lambda k, c: [K[k][((n - 1) * c + j) % len(K[k])] for j in range(c)]; d = [x["n"] for x in days if x["w"] in (2 * n - 1, 2 * n) and x["kind"] != "final"]
            out.append(pack(lv, a("gram", 3) + a("read", 1) + a("hear", 1) + a("write", 1) + a("speak", 2), n=n, of=4, weeks=[2 * n - 1, 2 * n], second=False, goal=TH[n - 1], days=(d[0], d[-1]), next=[], exam=1))
        return out
    if vol.startswith("club-"):
        lv = vol[5:].upper(); U = UN(lv); H = [v for (k, l, _), v in IDX.items() if k == "hear" and l == lv]; G = [v for (k, l, _), v in IDX.items() if k == "gram" and l == lv]
        for n in range(1, 5): d = [x["n"] for x in days if x["w"] == n and x["kind"] != "final"]; t = DY.TOPIC[n - 1]; out.append({"lv": lv, "gram": [G[(n * 3) % len(G)]], "write": [], "speak": [U[(2 * n - 2) % len(U)], U[(2 * n - 1) % len(U)]], "read": [], "hear": [H[(n * 3) % len(H)]], "tests": [], "n": n, "of": 4, "weeks": [n], "second": False, "goal": (f"أتكلم 5 دقائق عن: {t[0]}.", f"talk for 5 minutes about {t[1].lower()}.", t[2]), "topic": t, "days": (d[0], d[-1]), "next": [], "club": 1})
        return out
    if vol == "career":
        IV = {t["id"]: t for t in json.loads((ROOT / "public/learn/lv/paid/interview.json").read_text(encoding="utf-8"))["tracks"]}; W = COURSE["B1"]; g = [IDX["gram", "B1", i["id"]] for w in W for i in w["items"] if i["k"] == "gram"]; U = UN("B1")
        TT = [("الامتحان الرسمي", "The official exam"), ("السيرة الذاتية وخطاب الدافع", "CV and cover letter"), ("مقابلة العمل أو الأوسبيلدونج", "Job or Ausbildung interview"), ("السفارة والأوراق والأيام الأولى", "Embassy, papers and first days")]; GG = [("أنهي أجزاء الكلام في امتحان B1 في وقتها.", "finish the B1 speaking parts in time."), ("أشرح سيرتي الذاتية ولماذا أريد هذه المهنة.", "explain my CV and why I want this job."), ("أجيب عن 10 أسئلة مقابلة بثقة.", "answer ten interview questions with confidence."), ("أجيب عن أسئلة السفارة وأعرف خطواتي القادمة.", "answer the embassy's questions and know my next steps.")]
        iv = [[], IV["ausbildung"]["q"][:6], IV["ausbildung"]["q"][6:] + IV["callcenter"]["q"][:4], IV["visum"]["q"]]
        for n in range(1, 5): d = [x["n"] for x in days if x["w"] == n and x["kind"] != "final"]; out.append({"lv": "B1", "gram": [g[(n * 4) % len(g)], g[(n * 4 + 1) % len(g)]], "write": [], "speak": [U[(n - 1) % len(U)], U[n % len(U)]] if n == 1 else [U[n + 1]], "read": [], "hear": [], "tests": [], "n": n, "of": 4, "weeks": [n], "second": False, "goal": (*GG[n - 1], ""), "topic": TT[n - 1], "days": (d[0], d[-1]), "next": [], "iv": iv[n - 1]})
        return out
    n12 = [round(30 * (j + 1) / 12) for j in range(12)]; prev = 0
    for n, w in enumerate(n12, 1): out.append({"kids": KIDS[prev:w], "n": n, "of": 12, "weeks": list(range(prev + 1, w + 1)), "days": (prev * 6 + 1, w * 6), "lv": KIDS[w - 1]["lv"]}); prev = w
    return out

def words_of(s, n=10):
    o, seen = [], set()
    for x in s["read"] + s["hear"] + s["speak"]:
        for w in (x.get("vw") or []) + (x.get("words") if isinstance(x.get("words"), list) else []):
            if isinstance(w, list) and len(w) > 2 and w[0] not in seen and len(w[0]) < 44: seen.add(w[0]); o.append(w)
    return o[:n]
def quests(s, n=5):
    """personal questions (with a good answer) for the weeks of the session"""
    kind = "exam" if s.get("exam") else "club" if s.get("club") else "career" if s.get("iv") is not None else s["lv"]; W = [s["n"]] if kind != s["lv"] else s["weeks"]
    L = [QB[kind, str(w)] for w in W]; o = [x[i] for i in range(6) for x in L if i < len(x)]
    if s.get("second"): o = [q for w in range(max(1, W[0] - 2), W[0]) for q in QB[kind, str(w)][2:4]] or o
    return o[:n]
def drill(g, n=6): return [(q["q"], q["o"], q["o"][q["a"]], q["x"]) for q in [x for x in g["q"] if x.get("t") != "order"][:n]]
def control(s):
    o = []
    for r in s["read"][:2]:
        for q in r["q"]:
            if q["t"] == "mc": o.append(("📖", r["title"], q["q"], q["o"][q["a"]]))
            elif q["t"] == "rf": o.append(("📖", r["title"], q["q"], "richtig" if q["a"] == 0 else "falsch"))
        o = o[:4]
    for h in s["hear"][:1]: o += [("🎧", h["t"], q[0], q[1][q[2]]) for q in h["q"][:3]]
    return o
JOB = {"rollenspiel": ("Darf ich noch etwas fragen?", "Das geht leider nicht. Was machen wir jetzt?", "Können Sie das bitte wiederholen?"), "bild": ("Was ist im Hintergrund?", "Wie fühlen sich die Personen? Warum?", "Was passiert wahrscheinlich danach?"), "praesentieren": ("Warum haben Sie dieses Thema gewählt?", "Wie ist das in Ihrem Heimatland?", "Was würden Sie anders machen?"), "diskutieren": ("Da bin ich anderer Meinung. Was sagen Sie dazu?", "Können Sie ein Beispiel geben?", "Und wer soll das bezahlen?"), "planen": ("An dem Tag kann ich nicht. Hast du eine andere Idee?", "Wer macht was?", "Und wenn es regnet?")}
def extra_q(u, lv):
    if lv == "A1": return ("Und du? Erzähl mehr!", "Warum? Sag es mit „denn“ oder „weil“ – ganz kurz.", "Kannst du das buchstabieren?") if u.get("kind") != "bild" else ("Wer ist das?", "Wo sind die Leute?", "Was machen sie?")
    return JOB.get(u.get("kind"), ("Können Sie das genauer erklären?", "Warum ist das wichtig für Sie?", "Was wäre die Alternative?"))
def gtable(T, g):
    t = faq().get(g["id"], {}).get("T") or []
    if not t: return ""
    return "<table><tr>" + "".join(f"<th>{E(T.two(x))}</th>" for x in t[0]) + "</tr>" + "".join("<tr>" + "".join(f"<td><bdi>{E(T.c(x))}</bdi></td>" for x in r) + "</tr>" for r in t[1:]) + "</table>"
def answer(T, g): a = faq().get(g["id"], {}).get("A") or ["", ""]; return a[0] if T.l == "ar" else a[-1]
def gtitle(T, g): return g["ar"] if T.l == "ar" else g["en"]
def img(p, w): p = p.lstrip("/"); return RD.U(p if (ROOT / "public" / p).exists() else "assets/photo/home.webp", w)
def pic_of(s):
    for x in s.get("speak", []) + s.get("read", []) + s.get("write", []):
        if x.get("img"): return "learn/img/" + x["img"]
    return P.PH.get(s["lv"], "assets/photo/home.webp") if s["lv"] in P.PH else "assets/photo/home.webp"
def lk(t, go): return f'<a href="{APP}#{"/".join(go)}">{E(t)}</a>'

# ------------------------------------------------------------------ the guide
def guide_session(T, s, pk):
    lv, u = s["lv"], s["speak"][0]; g = s["gram"][:1 if s.get("club") or s.get("last") else 2]; rest = s["gram"][2:4] if not s.get("club") else []; w0 = (s["write"] or [None])[0]; ws = words_of(s); gm = GAMES[(s["n"] + zlib.crc32(lv.encode())) % len(GAMES)]; h = []; A = lambda *a: h.append("".join(a)); club, exam, iv = s.get("club"), s.get("exam"), s.get("iv") or []
    wk = "، ".join(map(str, s["weeks"])) if T.l == "ar" else ", ".join(map(str, s["weeks"])); goal = s["goal"][0 if T.l == "ar" else 1]
    A(f'<section class="S" id="s{s["n"]}"><div class="hd"><img src="{img(pic_of(s), 800)}"><div><div class="n">{T("الحصة", "Session")} {s["n"]} {T("من", "of")} {s["of"]} · {lv}</div><h1>{E(s["topic"][0 if T.l == "ar" else 1] if s.get("topic") else (T("محاكاة شفهية وعلاج نقاط الضعف", "Spoken simulation and weak points") if s["second"] else gtitle(T, g[0]) if g else u["title"]))}</h1><p>🎯 {T("في نهاية الحصة يستطيع الطالب أن يقول: ", "At the end the student can say: I can ")}«{E(goal)}»</p></div></div>')
    A(f'<p><span class="pill">📅 {T("أيام الخطة", "Plan days")} {s["days"][0]}–{s["days"][1]}</span><span class="pill">📚 {T("أسبوع" if len(s["weeks"]) == 1 else "أسابيع", "Week" if len(s["weeks"]) == 1 else "Weeks")} {wk}</span><span class="pill">⏱️ {T("60 دقيقة (أو 45: اترك الأجزاء التي عليها ✂)", "60 minutes (or 45: leave out the parts marked ✂)")}</span></p>')
    # preparation
    prep = [T(f'افتح <a href="{ADM}">ملف الطالب</a>: ماذا أنهى من أيام {s["days"][0]}–{s["days"][1]}؟ وما أقل درجة عنده؟', f'Open the <a href="{ADM}">student file</a>: what is done of days {s["days"][0]}–{s["days"][1]}, and what is the lowest score?'),
            T("صحّح ما في قائمة التصحيح: اضغط على الكلمة الغلط نفسها واكتب الصح والسبب، أو سجّل صوتك على الثانية نفسها.", "Mark what is in the queue: tap the wrong word itself and write the correct form and the reason, or record your voice on that second."),
            T("اختر 3 أخطاء تكررت عنده واكتبها في آخر الحصة هنا.", "Pick 3 repeated mistakes and write them at the end of this session."),
            T(f"افتح ملف «شاشة الطالب» على الحصة {s['n']}، وجرّب مشاركة الشاشة.", f"Open the “student screen” file at session {s['n']} and test screen sharing."),
            T("اقرأ جزء القواعد بصوت عالٍ مرة، واحفظ مثالين.", "Read the grammar part aloud once and learn two examples by heart.")]
    A(f'<h2>{T("قبل الحصة: 15 دقيقة تحضير", "Before the session: 15 minutes of preparation")}</h2><div class="b tip"><ul style="list-style:none;padding:0;margin:0">' + "".join(f"<li>☐ {x}</li>" for x in prep) + "</ul></div>")
    done = [lk(x.get("title") or x.get("de") or x.get("t"), [k, lv, x["id"]]) for k in ("gram", "read", "hear", "speak") for x in s[k][:3] if isinstance(x.get("title") or x.get("de") or x.get("t"), str)]
    if done and not iv: A(f'<p><b>{T("دروس الطالب منذ آخر حصة", "The student’s lessons since the last session")}:</b> ' + " · ".join(done) + "</p>")
    if s.get("old"): A(f'<p><b>{T("قواعد قديمة عادت في أسئلة خطته هذه الأيام", "Old grammar that came back in the plan’s quick checks")}:</b> ' + " · ".join(lk(gtitle(T, IDX["gram", l, i]), ["gram", l, i]) for l, i in s["old"]) + f'<br>{T("اطلب جملة واحدة من عنده لكل قاعدة، بدون شرح أولًا.", "Ask for one sentence of their own with each, without explaining first.")}</p>')
    if s.get("round2"): A(f'<p><b>{T("مهام يعيدها للمرة الثانية", "Tasks done for the second time")}:</b> ' + " · ".join(lk(x.get("title") or cut(P.first(x["t"])), [k, lv, x["id"]]) for x in s["round2"] for k in ("speak" if x in UN(lv) else "write" if x.get("points") else "hear",)) + f'<br>{T("قارن بالمرة الأولى: ما الذي أصبح أفضل؟ قل له مثالًا واحدًا محددًا.", "Compare with the first time: what has improved? Name one specific example.")}</p>')
    if s["tests"]: A(f'<div class="b">📈 {T("في هذه الفترة اختبار: افتح نتيجته أولًا، وخذ الأخطاء منها.", "There is a test in this period: open its result first and take the mistakes from there.")}</div>')
    # the hour
    R = [("0–5", "0–4", T("ترحيب: اسأل عن أسبوعه، وافتح معه خطته اليومية وامدح شيئًا محددًا أنجزه.", "Welcome: ask about the week, open the daily plan together and praise one specific thing."), "Hallo! Wie war deine Woche? Was hast du auf Deutsch gemacht?" if lv in ("A1", "A2") else "Schön, Sie zu sehen! Was haben Sie diese Woche auf Deutsch gemacht?")]
    if club: R += [("5–12", "4–9", T("تسخين: كل شخص يجيب عن سؤال واحد بجملتين.", "Warm-up: everyone answers one question in two sentences."), "Jede und jeder sagt zwei Sätze, bitte."), ("12–20", "9–15", T("كلمات الموضوع: اعرضها، ثم يستخدم كل شخص كلمة في جملة.", "Topic words: show them; everyone uses one in a sentence."), "Wer bildet einen Satz mit diesem Wort?"), ("20–35", "15–26", T("الجولة الأولى: أزواج، كل زوج 4 دقائق، والباقون يسمعون ويسألون.", "Round 1: pairs, 4 minutes each; the others listen and ask."), "Ihr zwei fangt an. Die anderen hören zu und stellen eine Frage."), ("35–48", "26–37", T("الجولة الثانية: نقاش للجميع، ومن تكلم أقل يبدأ.", "Round 2: open discussion; whoever spoke least begins."), "Was meinst du dazu? Bist du einverstanden?"), ("48–52", "✂", T("✂ نشاط خفيف.", "✂ Light activity."), gm[2]), ("52–60", "37–45", T("التصحيح: 5 جمل من ورقتك بدون أسماء، والمجموعة تصحّحها. ثم الموعد القادم.", "Feedback: 5 sentences from your notes without names; the group corrects them. Then the next date."), "Was ist hier falsch? Wer findet den Fehler?")]
    elif iv: R += [("5–15", "4–11", T("مراجعة ما أرسله: السيرة أو الخطاب أو نتيجة المحاكي.", "Go over what they sent: CV, letter or simulator result."), "Zeigen Sie mir bitte Ihren Text."), ("15–25", "11–18", T("شرح: كيف نبني إجابة قوية؟ (جواب، سبب، مثال).", "Explain how to build a strong answer: answer, reason, example."), "Antwort – Grund – Beispiel. So klingt es sicher."), ("25–45", "18–36", T("مقابلة كاملة: اسأل الأسئلة بالترتيب بدون مقاطعة، واكتب ملاحظاتك.", "A full interview: ask in order without interrupting and take notes."), iv[0]["de"]), ("45–52", "✂", T("✂ إعادة أضعف إجابتين.", "✂ Repeat the two weakest answers."), "Diese Antwort machen wir noch einmal."), ("52–60", "36–45", T("تقييم مكتوب، والخطوة القادمة بتاريخ.", "Written feedback and the next step with a date."), "Was ist Ihr nächster Schritt? Bis wann?")]
    else: R += [("5–15", "4–12", T("مراجعة واجب الأسبوع: الكتابة أولًا، ثم الكلام، ثم سؤالان عن النص.", "The week’s homework: writing first, then speaking, then two questions on the text."), "Schauen wir uns deinen Text an. Was würdest du verbessern?" if lv in ("A1", "A2") else "Schauen wir uns Ihren Text an. Was würden Sie verbessern?"), ("15–28", "12–22", T("شرح القاعدة من شاشة الطالب، خطوة خطوة كما في الصفحات التالية.", "Explain the grammar from the student screen, step by step as on the next pages."), "Schau mal: Was ist hier anders?" if lv in ("A1", "A2") else "Schauen Sie: Was fällt Ihnen auf?"), ("28–33", "22–25", T("تدريب سريع: الطالب يجيب بصوت عالٍ ويقول السبب.", "Quick drill: the student answers out loud and says why."), "Welche Antwort ist richtig? Warum?"), ("33–43", "25–32", T("الكلام، الجولة الأولى: مع الجمل المفيدة أمامه.", "Speaking, round 1: with the phrases in view."), "Lies die Aufgabe. Du hast eine Minute." if lv in ("A1", "A2") else "Bitte lesen Sie die Aufgabe. Sie haben zwei Minuten."), ("43–50", "32–38", T("الجولة الثانية: بدون ورقة، مع سؤال مفاجئ أو تبديل الأدوار.", "Round 2: no notes, with a surprise question or roles swapped."), "Jetzt noch einmal – ohne Zettel!"), ("50–54", "✂", T(f"✂ نشاط خفيف: {gm[0]}", f"✂ Light activity: {gm[1]}"), gm[2]), ("54–60", "38–45", T("تصحيح أهم خطأين، والواجب، والموعد القادم.", "Correct the two main mistakes; homework; next date."), "Das war gut! Zwei Sätze machen wir noch besser.")]
    if s.get("last"): A(f'<div class="b say">🏁 {T("الحصة الأخيرة: شغّل المؤقت وكن ممتحنًا فقط. الجولة الأولى هي المهمة الأولى، والثانية هي المهمة الثانية، بدون مساعدة. ثم أعطه درجة من 100 وافتح معه نتيجة الامتحان التجريبي.", "Last session: start the timer and be the examiner only. Round 1 is task one, round 2 is task two, without help. Then give a score out of 100 and open the mock exam result together.")}</div>')
    A(f'<h2>{T("الحصة دقيقة بدقيقة", "The session minute by minute")}</h2><table><tr><th>60</th><th>45</th><th>{T("ماذا تفعل", "What you do")}</th><th>{T("ماذا تقول", "What you say")}</th></tr>' + "".join(f'<tr><td class="tm"><bdi dir="ltr">{a}</bdi></td><td class="tm"><bdi dir="ltr">{b}</bdi></td><td>{E(c)}</td><td>{de(d)}</td></tr>' for a, b, c, d in R) + "</table>")
    # warm-up questions
    q = quests(s); A(f'<h3>{T("أسئلة تسأله إياها، وإجابة جيدة لكل سؤال", "Questions to ask, with a good answer for each")}</h3><table>' + "".join(f"<tr><td>{de(a)}</td><td><bdi lang=de class=mu>{E(b)}</bdi></td></tr>" for a, b in q) + "</table>")
    # homework
    if w0 or control(s):
        A(f'<h2>{T("مراجعة واجبات الأسبوع مع الطالب", "Going over the week’s homework")}</h2>')
        if w0:
            A(f'<h3>✍️ {T("الكتابة", "Writing")}: {lk(cut(P.first(w0["t"]), 70), ["write", lv, w0["id"]])}</h3><p>{de(w0["t"])}</p><div class="g2"><div class="b"><b>{T("تأكد أنه كتب كل نقطة", "Check that every point is there")}</b><br>' + "<br>".join("☐ " + de(x) for x in w0["points"]) + f'</div><div class="b"><b>{T("وراقب", "And look at")}</b><br>' + "<br>".join("☐ " + de(x) for x in w0["check"]) + "</div></div>")
            A(f'<div class="b ok"{" style=break-inside:auto" if len(w0["model"]) > 700 else ""}><b>{T("نموذج إجابة تقارن به", "Model answer to compare with")}</b><br><span dir="ltr" lang="de" style="display:block;text-align:start">{E(w0["model"]).replace(chr(10), "<br>")}</span></div>')
            A(f'<p><b>{T("كيف تصحّح معه (6 دقائق)", "How to correct together (6 minutes)")}</b>: {T("1) يقرأ نصه بصوت عالٍ. 2) اقرأ الجملة التي فيها الخطأ وتوقف قبله: يجد الخطأ بنفسه. 3) يقول الجملة صحيحة كاملة. 4) اكتب التصحيح على الكلمة نفسها في المنصة ليراجعه وحده.", "1) They read their text aloud. 2) Read the sentence with the mistake and stop just before it: they find it. 3) They say the whole correct sentence. 4) Put the correction on that very word on the platform so they can review it alone.")}</p><p>' + " ".join(f'<span class="pill"><b>{a}</b> = {E(b if T.l == "ar" else c)}</span>' for a, b, c in FIXC) + f'</p><p class="mu">{T("الدرجة من 100: كل النقاط 40 · القواعد 30 · الكلمات 20 · الشكل (تحية وختام وربط) 10. أقل من 80 = نسخة جديدة.", "Grade out of 100: all points 40 · grammar 30 · words 20 · form (greeting, closing, linking) 10. Below 80 = a new version.")}</p>')
        us = (s["speak"] if not s.get("again") else [])[:1]
        if us and not s["second"]: A(f'<h3>🎙️ {T("واجب الكلام", "Speaking homework")}: {lk(us[0]["title"], ["speak", lv, us[0]["id"]])}</h3><p>{T("اسمع أول 30 ثانية معه، ثم اسأله: ما الجملة التي تريد أن تحسّنها؟ وراقب:", "Listen to the first 30 seconds together and ask: which sentence would you improve? Listen for:")} ' + " · ".join("☐ " + de(x) for x in us[0]["check"]) + "</p>")
        c = control(s)
        if c: A(f'<h3>{T("أسئلة سريعة تتأكد بها أنه قرأ وسمع", "Quick questions to see that they read and listened")}</h3><table><tr><th></th><th>{T("اسأل", "Ask")}</th><th>{T("الإجابة", "Answer")}</th></tr>' + "".join(f"<tr><td>{a} {de(b)}</td><td>{de(q_)}</td><td>{de(r)}</td></tr>" for a, b, q_, r in c) + "</table>")
    # grammar
    for i, x in enumerate(g, 1):
        f = faq().get(x["id"], {}); a = answer(T, x); pq = f.get("P") or []
        if club or iv:
            if i == 1: A(f'<h2>📘 {T("أخطاء متوقعة وكيف تصحّحها", "Mistakes to expect and how to correct them")}</h2>')
            A(f'<p><b>{E(gtitle(T, x))} · {de(x["de"])}</b><br>{E(a)}</p><table><tr><th>{T("سيقول", "They say")}</th><th>{T("الصح", "Correct")}</th><th>{T("اشرح له", "Tell them")}</th></tr>' + "".join(f'<tr><td><bdi lang="de" class="bad">{E(m[0])}</bdi></td><td><bdi lang="de" class="good">{E(m[1])}</bdi></td><td>{E(m[2] if T.l == "ar" else m[3])}</td></tr>' for m in x["x"]) + "</table>"); continue
        A(f'<h2>📘 {T("اشرح القاعدة", "Explain the grammar")}{" " + str(i) if len(g) > 1 else ""}: {E(gtitle(T, x))} · {de(x["de"])}</h2>')
        A(f'<div class="b say"><b>{T("الخطوة 1: ابدأ بمثال وسؤال (دقيقة)", "Step 1: start with an example and a question (1 minute)")}</b><br>{T("اعرض", "Show")}: {de(x["f"][0][0])}  /  {de(x["f"][1][0])}<br>{T("اسأل", "Ask")}: {de("Was ist hier gleich? Was ist anders?")} {T("انتظر حتى يلاحظ هو، ولا تشرح قبله.", "Wait until they notice it; do not explain first.")}</div>')
        if a: A(f'<div class="b"><b>{T("الخطوة 2: اشرح بهذه الكلمات (دقيقتان)", "Step 2: explain it in these words (2 minutes)")}</b><br>{E(a)}</div>', gtable(T, x))
        A(f'<h3>{T("الخطوة 3: ثلاث صور لكل جملة (3 دقائق)", "Step 3: every sentence in three forms (3 minutes)")}</h3><p>{T("قل أنت الأولى، والطالب ينفيها ثم يسأل بها.", "You say the first one; the student negates it and turns it into a question.") if negs(x) else T("قل أنت الأولى، والطالب يحوّلها إلى الصيغة الثانية، ثم يجيب عن السؤال.", "You say the first one; the student changes it into the second form and then answers the question.")}</p><table><tr><th>{T("الجملة", "Statement")}</th><th>{T("النفي", "Negative") if negs(x) else T("الصيغة الثانية", "Second form")}</th><th>{T("السؤال", "Question")}</th></tr>' + "".join("<tr>" + "".join(f"<td>{de(c_)}</td>" for c_ in r) + "</tr>" for r in x["f"]) + "</table>")
        A(f'<h3>{T("الخطوة 4: الأخطاء التي سيقع فيها", "Step 4: the mistakes they will make")}</h3><table><tr><th>{T("سيقول", "They say")}</th><th>{T("الصح", "Correct")}</th><th>{T("اشرح له", "Tell them")}</th></tr>' + "".join(f'<tr><td><bdi lang="de" class="bad">{E(m[0])}</bdi></td><td><bdi lang="de" class="good">{E(m[1])}</bdi></td><td>{E(m[2] if T.l == "ar" else m[3])}</td></tr>' for m in x["x"]) + "</table>")
        for p in pq[:1]:
            if len(p) >= 4: A(f'<div class="b"><b>{T("سؤال سيسأله الطالب", "A question they will ask")}: {E(p[0] if T.l == "ar" else p[2])}</b><br>{E(p[1] if T.l == "ar" else p[3])}</div>')
        A(f'<h3>{T("الخطوة 5: تدريب مع الحل", "Step 5: practice with answers")}</h3><table><tr><th>{T("السؤال", "Question")}</th><th>{T("الاختيارات", "Options")}</th><th>{T("الحل", "Answer")}</th><th>{T("لماذا", "Why")}</th></tr>' + "".join(f'<tr><td>{de(a_)}</td><td><bdi lang="de" dir="ltr">{E(" / ".join(b_))}</bdi></td><td><bdi lang="de" class="good">{E(c_)}</bdi></td><td>{E(d_.get(T.l, "") if isinstance(d_, dict) else "")}</td></tr>' for a_, b_, c_, d_ in drill(x)) + "</table>")
        A(f'<div class="b ok"><b>{T("تأكد أنه فهم", "Check that they got it")}</b>: {T("يقول جملتين عن حياته بهذه القاعدة. إذا أخطأ مرتين، ارجع إلى الجدول ولا تنتقل.", "They say two sentences about their own life with this rule. If they get it wrong twice, go back to the table before moving on.")}</div>')
    if rest: A(f'<p>{T("قواعد أخرى في هذه الفترة، اسأل عنها فقط", "Other topics of this period, just ask about them")}: ' + " · ".join(f'{lk(x["de"], ["gram", lv, x["id"]])} ({de(x["x"][0][1])})' for x in rest) + "</p>")
    # interview
    if iv:
        A(f'<h2>🎤 {T("أسئلة المقابلة: السؤال، ماذا يريدون، ونموذج إجابة", "Interview questions: what they want to hear and a model answer")}</h2>')
        for i, x in enumerate(iv, 1): A(f'<div class="b"><b>{i}. {de(x["de"])}</b> <span class="mu">{E(x["t"][T.l])}</span><br><b>{T("ماذا يريدون", "What they want")}:</b> {E(x["why"][T.l])}<br><b>{T("انصحه", "Advise")}:</b> {E(x["tip"][T.l])}<br><span class="de" lang="de" dir="ltr" style="display:block;text-align:start;font-weight:500;color:#1F5C41">{E(x["model"])}</span></div>')
    # words
    if ws: A(f'<h2>🔤 {T("كلمات تستخدمها في الحصة", "Words to use in the session")}</h2><table>' + "".join("<tr>" + "".join(f"<td>{de(w[0])}</td><td>{E(w[1] if T.l == 'ar' else w[2])}</td>" for w in ws[i:i + 2]) + ("<td></td><td></td>" if len(ws[i:i + 2]) < 2 else "") + "</tr>" for i in range(0, len(ws), 2)) + f'</table><p class="mu">{T("لا تترجم فورًا: مثّل الكلمة أو أعطِ مثالًا، ثم اسأل عن المعنى.", "Do not translate at once: act it out or give an example, then ask for the meaning.")}</p>')
    # speaking
    for u in s["speak"][:2 if club or exam or s.get("last") or s["n"] == 1 and iv == [] and s.get("topic") else 1]:
        solo = len(u["who"]) < 2; me = u["who"].get(u["lines"][0][0], "")
        A(f'<h2>🗣️ {T("التدريب على الكلام", "Speaking practice")}: {lk(u["title"], ["speak", lv, u["id"]])}</h2><p>{de(u["t"]["de"])}</p><p class="mu">{E(u["t"][T.l])}</p>')
        if not solo: A(f'<p><b>{T("أنت", "You are")}:</b> {de(me)}. {T("ابدأ بجملة", "Start with")}: {de(u["lines"][0][1])}</p>')
        A("<table>" + "".join("<tr>" + "".join(f"<td>{de(p_[0])}</td><td>{E(p_[1] if T.l == 'ar' else p_[2])}</td>" for p_ in u["phr"][i:i + 2]) + ("<td></td><td></td>" if len(u["phr"][i:i + 2]) < 2 else "") + "</tr>" for i in range(0, len(u["phr"]), 2)) + "</table>")
        A(f'<div class="b"><b>{T("نموذج كامل: اقرآه معًا إذا توقف الطالب", "A full model: read it together if the student gets stuck")}</b><div dir="ltr" lang="de">' + "".join(f"<div><b>{E(u['who'].get(l[0], ''))}:</b> {E(l[1])}</div>" for l in u["lines"]) + "</div></div>")
        A(f'<p><b>{T("أسئلة مفاجئة في الجولة الثانية", "Surprise questions for round 2")}:</b> ' + " · ".join(de(x) for x in extra_q(u, lv)) + f'</p><p><b>{T("راقب", "Listen for")}:</b> ' + " · ".join("☐ " + de(x) for x in u["check"]) + "</p>")
    A(f'<div class="b tip"><b>🎲 {T("نشاط خفيف", "Light activity")} ✂ {E(gm[0] if T.l == "ar" else gm[1])}</b><br>{E(gm[3] if T.l == "ar" else gm[4])}<br>{de(gm[2])}' + (f'<br><span class="mu">{T("كلمات تنفع هنا", "Useful words")}: </span>' + " · ".join(de(w[0]) for w in ws[:6]) if ws else "") + "</div>")
    # closing
    nx = [lk(i["t"] if i["k"] not in ("mock", "exam") else i["k"], i["go"]) for i in {x["t"]: x for x in s["next"]}.values()][:3]; hw = lk(cut(P.first(w0["t"])), ["write", lv, w0["id"]]) if w0 else lk(u["title"], ["speak", lv, u["id"]])
    A(f'<h2>{T("آخر 5 دقائق وبعد الحصة", "The last 5 minutes and afterwards")}</h2><ol><li>{T("امدح شيئًا واحدًا محددًا، ثم اعرض أهم خطأين، ويعيد الجملتين صحيحتين.", "Praise one specific thing, show the two main mistakes, and have both sentences repeated correctly.")}</li><li>{T("الواجب", "Homework")}: {T("نسخة محسّنة من", "an improved version of")} {hw}' + (f' · {T("ثم", "then")} ' + " · ".join(nx) if nx else "") + f'</li><li>{T("اتفقا على الموعد القادم قبل أن تغلق.", "Agree on the next date before you hang up.")}</li><li>{T("خلال ساعة: اكتب ملاحظة الحصة في ملف الطالب وأرسل له هذه الرسالة:", "Within an hour: write the session note in the student file and send this message:")}</li></ol>')
    ask = de(q[-1][0]) if q else ""
    A(f'<div class="b say">{T(f"أحسنت اليوم! ✅ أفضل شيء: …  ✏️ ركّز على: 1) … 2) …  🎯 حتى الحصة القادمة: كمّل أيام الخطة من {s["days"][1] + 1}، وأرسل الواجب المحسّن. وسؤال صغير أجبني عنه بتسجيل صوتي:", f"Great work today! ✅ Best thing: …  ✏️ Focus on: 1) … 2) …  🎯 Until next time: go on with your plan from day {s["days"][1] + 1} and send the improved homework. One small question, answer with a voice message:") if s["days"][1] < 400 and s["n"] < s["of"] else T("أحسنت! ✅ وصلت إلى نهاية الخطة. أفضل شيء تحسّن عندك: …  🎯 الخطوة القادمة: …", "Well done! ✅ You have reached the end of the plan. What improved most: …  🎯 Your next step: …")} {ask if s["n"] < s["of"] else ""}</div>')
    A(f'<h3>{T("ملاحظاتي عن هذا الطالب", "My notes on this student")}</h3><div class="g2"><div>{T("أخطاء تكررت", "Repeated mistakes")}<div class="ln"></div><div class="ln"></div><div class="ln"></div></div><div>{T("المرة القادمة", "Next time")}<div class="ln"></div><div class="ln"></div><div class="ln"></div></div></div></section>')
    return "".join(h)

def guide_kids(T, s):
    h = []; A = lambda *a: h.append("".join(a)); U = s["kids"]; ttl = " + ".join(u["t"][T.l] for u in U); a, b = U[0], U[-1]; W = [w for u in U for w in u["w"][:5 if len(U) > 1 else 10]][:12]; S = [x for u in U for x in u["s"][:3]][:6]; t = 1 if T.l == "ar" else 2
    A(f'<section class="S" id="s{s["n"]}"><div class="hd"><img src="{img((a.get("c") or [a["img"]])[0], 800)}"><div><div class="n">{T("الحصة", "Session")} {s["n"]} {T("من", "of")} 12 · {T("الوحدات" if len(U) > 1 else "الوحدة", "Units" if len(U) > 1 else "Unit")} {s["weeks"][0]}{"–" + str(s["weeks"][-1]) if len(U) > 1 else ""}</div><h1>{E(ttl)}</h1><p>🎯 {T("الطفل يقول 10 كلمات و3 جمل بصوته وهو سعيد.", "The child says 10 words and 3 sentences, happily.")}</p></div></div>')
    A(f'<h2>{T("قبل الحصة: 10 دقائق", "Before the session: 10 minutes")}</h2><div class="b tip">☐ {T("افتح شاشة الطفل على هذه الحصة وجرّب الصوت.", "Open the child’s screen at this session and test the sound.")}<br>☐ {T("جهّز لعبة أو دمية، وورقة، وألوانًا.", "Have a toy or puppet, paper and colours ready.")}<br>☐ {T("انظر في ملف الطفل: أي وحدة فتح؟ وكم نجمة معه؟", "Look at the child’s file: which units are open, how many stars?")}<br>☐ {T("ذكّر ولي الأمر بالموعد.", "Remind the parent of the time.")}</div>')
    R = [("0–3", T("ابتسم، ولوّح بيدك، ونفس الأغنية أو الحركة في كل مرة.", "Smile, wave, the same song or gesture every time."), "Hallo! Wie geht's? Super, gut oder müde?"), ("3–8", T("ارفع الصورة، والطفل يقول الكلمة. ثم أخفِ صورة: ما الناقصة؟", "Show a picture, the child says the word. Then hide one: what is missing?"), f"Was ist das? Zeig mir: {W[2][0]}!"), ("8–13", T("الجمل: قل الجملة بصوت عالٍ، ثم همسًا، ثم مثل الروبوت.", "Sentences: loud, whispering, like a robot."), S[0][0]), ("13–18", T("مثّلا الحوار بالدمية، ثم بدّلا الأدوار.", "Act the dialogue with the puppet, then swap."), a["d"][0][1]), ("18–23", T("لعبة حركة: يقفز عند الجملة الصحيحة، ويجلس عند الجملة الغريبة.", "Movement game: jump for a true sentence, sit for a silly one."), S[-1][0]), ("23–27", T("الطفل يعرض شيئًا من غرفته ويقول عنه جملتين.", "The child shows something from the room and says two sentences."), "Was ist das? Welche Farbe hat es?"), ("27–30", T("نجمة، وتحية، وكلمة لولي الأمر.", "A star, goodbye, a word to the parent."), "Super gemacht! Tschüss, bis bald!")]
    A(f'<h2>{T("30 دقيقة، نشاط جديد كل 5 دقائق", "30 minutes, a new activity every 5 minutes")}</h2><table><tr><th>{T("الدقيقة", "Minute")}</th><th>{T("ماذا تفعل", "What you do")}</th><th>{T("ماذا تقول", "What you say")}</th></tr>' + "".join(f'<tr><td class="tm"><bdi dir="ltr">{x}</bdi></td><td>{E(y)}</td><td>{de(z)}</td></tr>' for x, y, z in R) + "</table>")
    A(f'<h2>🔤 {T("الكلمات", "Words")}</h2><table>' + "".join("<tr>" + "".join(f"<td>{de(w[0])}</td><td>{E(w[t])}</td>" for w in W[i:i + 3]) + "</tr>" for i in range(0, len(W) - len(W) % 3, 3)) + f'</table><h2>💬 {T("الجمل", "Sentences")}</h2><table>' + "".join(f"<tr><td>{de(x[0])}</td><td>{E(x[t])}</td></tr>" for x in S) + "</table>")
    for u in U: A(f'<div class="b"><b>🎭 {T("حوار", "Dialogue")}: {lk(u["t"]["de"], ["kids", u["id"]])}</b><table>' + "".join(f'<tr><td><b>{d[0]}</b></td><td>{de(d[1])}</td><td>{E(d[2 if T.l == "ar" else 3])}</td></tr>' for d in u["d"]) + "</table></div>")
    if a.get("g"): A(f'<div class="b say"><b>{T("إذا سأل الطفل «لماذا؟»", "If the child asks “why?”")}</b> {E(a["g"].get(T.l) or "")}</div>')
    A(f'<h3>{T("أسئلة سهلة", "Easy questions")}</h3><p>' + " · ".join(f'{de(q[0])} → {de(q[1])}' for u in U for q in u["q"][:2]) + "</p>")
    A(f'<h2>{T("بعد الحصة: رسالة لولي الأمر", "Afterwards: a message to the parent")}</h2><div class="b say">{T(f"تعلّم طفلكم اليوم كلمات جديدة مثل: {W[0][0]}، {W[1][0]}. اطلبوا منه أن يقول: {S[0][0]} والمهمة العائلية: {a['m']['ar']}", f"Today your child learned new words such as {W[0][0]} and {W[1][0]}. Ask them to say: {S[0][0]} Family task: {a['m']['en']}")}</div><h3>{T("ملاحظاتي", "My notes")}</h3><div class="ln"></div><div class="ln"></div><div class="ln"></div></section>')
    return "".join(h)

def front(T, pk, vol, S, idx):
    ab = ABOUT[pk][0 if T.l == "ar" else 1]; kid = pk == "kids_pro"
    WEEK = [(T("بعد الحصة بساعة", "One hour after the session"), T("ملاحظة الحصة + الرسالة الجاهزة.", "Session note + the ready message.")), (T("خلال 24 ساعة من أي تسليم", "Within 24 hours of a hand-in"), T("صحّح الكتابة والكلام على الكلمة أو الثانية نفسها. الطالب يصله إشعار ويفتح المكان مباشرة.", "Correct writing and speaking on the exact word or second. The student gets a notification that opens that place.")), (T("في منتصف الأسبوع", "Mid-week"), T("نظرة على ملف الطفل: لم يدخل 3 أيام؟ أرسل لولي الأمر رسالة لطيفة بفكرة لعبة.", "Look at the child’s file: three days without a login? Send the parent a friendly message with a game idea.") if kid else T("نظرة على ملف الطالب: لم يدخل 3 أيام؟ أرسل سؤالًا قصيرًا بالألمانية.", "Look at the student file: three days without a login? Send one short question in German.")), (T("قبل الحصة بـ15 دقيقة", "15 minutes before"), T("صفحة التحضير في أول كل حصة.", "The preparation box of the session."))]
    IFS = [(T("لم يحل الواجب", "Homework not done"), T("لا تلُمه. اكتبا أول جملتين معًا الآن، ويكمل الباقي اليوم.", "No blame. Write the first two sentences together now; the rest today.")), (T("متأخر عن الخطة", "Behind the plan"), T("ابقَ على قاعدة واحدة فقط، وأعطه «يوم المراجعة» لتعويض ما فات.", "Stay with one grammar topic and use the review day to catch up.")), (T("أسرع من الخطة", "Ahead of the plan"), T("اترك التدريب السريع، وابدأ بالجولة الثانية مباشرة مع أسئلة أصعب.", "Skip the drill, start with round 2 and harder questions.")), (T("ساكت أو خجول", "Quiet or shy"), T("اسأل أسئلة باختيارين (Tee oder Kaffee?)، ثم كمّل الجملة معه.", "Ask either-or questions (Tee oder Kaffee?), then complete the sentence together.")), (T("لم يحضر", "Did not show up"), T("انتظر 10 دقائق، وأرسل رسالة، وسجّل الغياب في المنصة.", "Wait 10 minutes, send a message, record it on the platform.")), (T("النت ضعيف", "Bad connection"), T("أغلق الكاميرا، وأكملا بالصوت، وأرسل شاشة الطالب كملف.", "Cameras off, go on with sound, send the student screen as a file."))]
    LAW = [T("الطالب يتكلم 60% من الوقت على الأقل.", "The student speaks at least 60 % of the time."), T("لا تقاطع في الجولة الأولى: اكتب الخطأ، وصحّح في آخرها.", "Never interrupt round 1: note the mistake, correct at the end."), T("أهم خطأين فقط في كل مرة، لا عشرة.", "Two main mistakes each time, not ten."), T("تكلّم ألمانية بسيطة أولًا، ثم اشرح بالعربية إذا احتاج.", "Simple German first, then explain in the student’s language if needed."), T("لا تعطِ رقمك أو تأخذ أي مبلغ خارج المنصة.", "Never share your number or take money outside the platform.")]
    if kid: LAW[:3] = [T("نشاط جديد كل 5 دقائق، والطفل يتحرك ويضحك.", "A new activity every 5 minutes; the child moves and laughs."), T("لا تقل «غلط»: قل الجملة صحيحة، ويكررها الطفل.", "Never say “wrong”: say it correctly and let the child repeat."), T("ثلاث كلمات يتذكرها أفضل من عشر ينساها.", "Three words remembered beat ten forgotten.")]
    h = f'<section class="cv"><img class="p" src="{img(DY.cover(vol, T.l)["img"], 1200)}"><div class="lg"><img src="{(ROOT / "public/assets/logo.svg").as_uri()}" style="height:11mm;display:block"></div><div><h1>{T("كتاب المدرّب", "The trainer’s book")}</h1><p style="font-size:17pt;margin:2mm 0 0"><bdi>{E(NAME[pk])}</bdi> · <bdi>{E(DY.cover(vol, T.l)["t"].split("·")[-1].strip() if "·" in DY.cover(vol, T.l)["t"] else DY.cover(vol, T.l)["t"])}</bdi></p><div class="fa"><div><b>{len(S)}</b>{T("حصة كاملة", "full sessions")}</div><div><b>{30 if kid else 60}</b>{T("دقيقة لكل حصة", "minutes each")}</div><div><b>{DY.cover(vol, T.l)["days"]}</b>{T("يومًا في خطة الطالب", "days in the student’s plan")}</div></div></div></section>'
    h += f'<section class="S"><h2 style="margin-top:0">{T("هذه الباقة", "This package")}</h2>' + "".join(f"<p>{E(x)}</p>" for x in ab) + f'<h2>{T("أسبوعك مع كل طالب", "Your week with each student")}</h2><table>' + "".join(f"<tr><td><b>{E(a)}</b></td><td>{E(b)}</td></tr>" for a, b in WEEK) + f'</table><h2>{T("خمس قواعد لكل حصة", "Five rules for every session")}</h2><ol>' + "".join(f"<li>{E(x)}</li>" for x in LAW) + f'</ol><h2>{T("ماذا تفعل إذا…", "What to do if …")}</h2><table>' + "".join(f"<tr><td><b>{E(a)}</b></td><td>{E(b)}</td></tr>" for a, b in IFS) + "</table></section>"
    tt = lambda s: " + ".join(u["t"][T.l] for u in s["kids"]) if s.get("kids") else (s["topic"][0 if T.l == "ar" else 1] if s.get("topic") else s["goal"][0 if T.l == "ar" else 1])
    h += f'<section class="S"><h2 style="margin-top:0">{T("كل الحصص", "All sessions")}</h2><table class="toc"><tr><th>#</th><th>{T("الموضوع", "Topic")}</th><th>{T("القواعد", "Grammar")}</th><th>{T("أيام الخطة", "Plan days")}</th><th>{T("صفحة", "Page")}</th></tr>' + "".join(f'<tr><td>{s["n"]}</td><td><a href="#s{s["n"]}">{E(tt(s))}</a></td><td>{" · ".join(de(g["de"]) for g in s.get("gram", [])[:3])}</td><td><bdi dir="ltr">{s["days"][0]}–{s["days"][1]}</bdi></td><td>{idx.get(s["n"], "")}</td></tr>' for s in S) + "</table></section>"
    return h

# ------------------------------------------------------------------ the student's screen
def screen_session(T, s):
    o = []; lv = s["lv"]; n = s["n"]
    def sl(t, body, small=""): o.append(f'<section class="s"><div class="in"><h2><bdi>{t}</bdi>{f" <small>{E(small)}</small>" if small else ""}</h2>{body}</div><div class="nr">{n}</div></section>')
    if s.get("kids"):
        U = s["kids"]; t = 1 if T.l == "ar" else 2
        o.append(f'<section class="s t" id="s{n}"><img src="{img((U[0].get("c") or [U[0]["img"]])[0], 1100)}"><div class="lg2"><img src="{(ROOT / "public/assets/logo.svg").as_uri()}"></div><div><div class="n">⭐ <bdi dir="ltr">{n} / 12</bdi></div><h1><bdi>{E(U[0]["t"]["de"])}</bdi></h1><p><bdi>{E(" + ".join(u["t"][T.l] for u in U))}</bdi></p></div></section>')
        for u in U:
            for part in (u["w"][:5], u["w"][5:10]):
                if part: sl(E(u["t"]["de"]), '<div class="pi">' + "".join(f'<div>{f"<img src={img(w[4], 420)}>" if len(w) > 4 and w[4] else ""}<b>{de(w[0])}</b><span class="mu">{E(w[t])}</span></div>' for w in part) + "</div>")
            for x in u["s"][:3]: o.append(f'<section class="s"><div class="fx g2"><img class="ph" src="{img(x[3] if len(x) > 3 else u["img"], 900)}"><div><p style="font-size:38pt;line-height:1.35;font-weight:700;margin:0">{de(x[0])}</p><p class="mu" style="font-size:22pt">{E(x[t])}</p></div></div><div class="nr">{n}</div></section>')
            sl("🎭 " + E(u["t"]["de"]), '<div class="big">' + "".join(f'<p style="margin:0 0 3mm"><b style="color:{dict(A="#B7791F", B="#1B7353").get(d[0], "#1D4ED8")}">{d[0]}:</b> {de(d[1])}</p>' for d in u["d"][:6]) + "</div>")
        sl("Was fehlt? 👀", '<div class="pi">' + "".join(f'<div><img src="{img(w[4], 420)}"></div>' if i != 2 else '<div style="font-size:90pt;line-height:1.2">❓</div>' for i, w in enumerate(U[0]["w"][:5]) if len(w) > 4) + "</div>")
        sl("Super gemacht! ⭐⭐⭐", f'<div class="hint">🏠 {E(U[0]["m"][T.l])}</div><p style="font-size:60pt;text-align:center;margin:10mm">Tschüss! 👋</p>'); return "".join(o)
    u = s["speak"][0]; g = s["gram"][:1 if s.get("last") else 2]; q = quests(s); ws = words_of(s, 8); M = [m for x in s["gram"][:3] for m in x["x"][:2]][:5]; goal = s["goal"][0 if T.l == "ar" else 1]; gm = GAMES[(s["n"] + zlib.crc32(lv.encode())) % len(GAMES)]; du = lv in ("A1", "A2")
    ttl = s["topic"][0 if T.l == "ar" else 1] if s.get("topic") else (g[0]["de"] if g else u["title"])
    o.append(f'<section class="s t" id="s{n}"><img src="{img(pic_of(s), 1100)}"><div class="lg2"><img src="{(ROOT / "public/assets/logo.svg").as_uri()}"></div><div><div class="n">{lv} · {n} / {s["of"]}</div><h1><bdi>{E(ttl)}</bdi></h1><p>🎯 {T("", "I can ") if not s.get("topic") or T.l == "en" else ""}{E(goal)}</p></div></section>')
    sl("Erzähl mal!" if du or s.get("club") else "Erzählen Sie mal!", '<div class="big"><ul>' + "".join(f"<li>{de(x[0])}</li>" for x in q[:5]) + "</ul></div>", T("أجب بجمل كاملة", "answer in full sentences"))
    if M:
        sl("Finde den Fehler 🔍" if du else "Finden Sie den Fehler 🔍", '<div class="big"><ol>' + "".join(f"<li>{de(m[0])}</li>" for m in M) + "</ol></div>", T("في كل جملة خطأ واحد", "one mistake in each sentence"))
        sl("Richtig ✓", '<div class="big"><ol>' + "".join(f'<li><bdi lang="de" class="good">{E(m[1])}</bdi><br><span class="mu" style="font-size:15pt">{E(m[2] if T.l == "ar" else m[3])}</span></li>' for m in M) + "</ol></div>")
    if not s.get("club"):
        for x in g:
            sl("Was ist hier gleich? Was ist anders?", '<div class="big">' + "".join(f"<p>{de(r[0])}</p>" for r in x["f"]) + "</div>", T("انظر وفكّر", "look and think"))
            sl(E(x["de"]), f'<div class="hint">{E(answer(T, x))}</div>' + gtable(T, x), gtitle(T, x))
            sl(E(x["de"]) + (" · + – ?" if negs(x) else ""), f"<table><tr><th>{'+' if negs(x) else 'A'}</th><th>{'–' if negs(x) else 'B'}</th><th>?</th></tr>" + "".join("<tr>" + "".join(f"<td>{de(c)}</td>" for c in r) + "</tr>" for r in x["f"]) + "</table>")
            D = drill(x, 4); sl("Übung", "".join(f'<div><div class="big">{i}. {de(a)}</div><div class="op" dir="ltr">' + "".join(f"<span>{E(z)}</span>" for z in b) + "</div></div>" for i, (a, b, c, d) in enumerate(D, 1)))
            sl("Lösung ✓", "".join(f'<div><div class="big">{i}. {de(a)}</div><div class="op" dir="ltr">' + "".join(f'<span class="{"y" if z == c else ""}">{E(z)}</span>' for z in b) + "</div></div>" for i, (a, b, c, d) in enumerate(D, 1)))
    if ws: sl("Wörter", "<table>" + "".join("<tr>" + "".join(f"<td>{de(w[0])}</td><td class=mu>{E(w[1] if T.l == 'ar' else w[2])}</td>" for w in ws[i:i + 2]) + "</tr>" for i in range(0, len(ws) - len(ws) % 2, 2)) + "</table>")
    for x in (s["read"] or [])[:1]:
        if x.get("img"): sl(E(x["title"]), f'<div class="g2"><img class="ph" src="{img("learn/img/" + x["img"], 1000)}"><div class="big"><p>{"Erzähl den Text in 4 Sätzen:" if du else "Fassen Sie den Text zusammen:"}</p><ul><li>{de("Im Text geht es um …")}</li><li>{de("Zuerst …")}</li><li>{de("Dann …")}</li><li>{de("Am Ende …")}</li></ul></div></div>')
    if s.get("iv"):
        for i in range(0, len(s["iv"]), 3): sl("Im Gespräch", '<div class="big"><ul>' + "".join(f'<li>{de(x["de"])}<br><span class="mu" style="font-size:15pt">{E(x["t"][T.l])}</span></li>' for x in s["iv"][i:i + 3]) + "</ul></div>", T("جواب، سبب، مثال", "answer, reason, example"))
    for u in s["speak"][:2 if s.get("club") or s.get("exam") or s.get("last") else 1]:
        pts = [p if isinstance(p, str) else p[0] for p in (u.get("prep") or [])][:7]
        sl(E(u["title"]), f'<div class="g2">' + (f'<img class="ph" src="{img("learn/img/" + u["img"], 1000)}">' if u.get("img") else "") + f'<div><div class="cd"><b>{de(u["t"]["de"])}</b><br><span class="mu" style="font-size:15pt">{E(u["t"][T.l])}</span></div><ul class="big" style="margin-top:5mm;font-size:19pt">' + "".join(f"<li>{de(p)}</li>" for p in pts) + "</ul></div></div>")
        sl("Diese Sätze helfen", "<table>" + "".join(f"<tr><td>{de(p[0])}</td><td class=mu>{E(p[1] if T.l == 'ar' else p[2])}</td></tr>" for p in u["phr"][:8]) + "</table>")
        if len(u["who"]) > 1: sl("Beispiel", '<div style="font-size:18pt;line-height:1.55">' + "".join(f'<p style="margin:0 0 2mm"><b>{E(u["who"].get(l[0], ""))}:</b> {de(l[1])}</p>' for l in u["lines"][:7]) + "</div>")
        sl("Noch einmal – ohne Zettel!", '<div class="big"><ul>' + "".join(f"<li>{de(x)}</li>" for x in extra_q(u, lv)) + "</ul></div>", T("أسئلة مفاجئة", "surprise questions"))
    sl("🎲 " + E(gm[2]), f'<div class="hint">{E(gm[0] if T.l == "ar" else gm[1])}</div>' + (f'<div class="op" dir="ltr">' + "".join(f"<span>{E(w[0])}</span>" for w in ws[:8]) + "</div>" if ws else ""))
    w0 = (s["write"] or [None])[0]
    sl("Heute kann ich …", f'<div class="hint">✅ {E(goal)}</div><div class="big"><p style="margin:0 0 3mm"><b>{T("الواجب", "Homework")}</b></p><ul>' + (f"<li>{de(P.first(w0['t']))}</li>" if w0 else f"<li>{de(u['title'])}</li>") + f'<li>{T("كمّل خطتك اليومية من يوم", "Go on with your daily plan from day")} {s["days"][1] + 1}</li></ul></div>' if n < s["of"] else f'<div class="hint">🏆 {E(goal)}</div><p style="font-size:52pt;text-align:center;margin:12mm 0">Herzlichen Glückwunsch! 🎉</p>')
    return "".join(o)

JS = r"""const {chromium}=require('playwright');(async()=>{const [,,src,out,kind,foot]=process.argv,b=await chromium.launch(),p=await b.newPage();await p.goto(src);await p.evaluate(()=>document.fonts.ready);
if(kind==='screen'){const r=await p.evaluate(()=>{let min=1,bad=0;for(const s of document.querySelectorAll('.s>.in')){const H=s.parentElement.offsetHeight-22;let z=1;const h=()=>s.getBoundingClientRect().height;while(h()>H&&z>.5){z-=.02;s.style.zoom=z}min=Math.min(min,z);if(h()>H+3||s.scrollWidth>s.clientWidth+4)bad++}return{slides:document.querySelectorAll('.s').length,min:min.toFixed(2),bad}});console.log(JSON.stringify(r));await p.pdf({path:out,preferCSSPageSize:true,printBackground:true,tagged:false})}
else await p.pdf({path:out,preferCSSPageSize:true,printBackground:true,tagged:false,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="width:100%;font-size:8px;color:#8592AB;padding:0 12mm;display:flex;justify-content:space-between"><span>'+foot+'</span><span class="pageNumber"></span></div>'});await b.close()})().catch(e=>{console.error(e);process.exit(1)})"""
def pages_of(f, S):
    """page number of every session: named destinations written by Chromium for #s<n>"""
    pdf = pikepdf.open(f); at = {p.obj.objgen: i + 1 for i, p in enumerate(pdf.pages)}; o = {}
    D = pdf.Root.get("/Dests")
    for s in S:
        d = D.get(f"/s{s['n']}") if D is not None else None
        if d is not None: o[s["n"]] = at.get(d[0].objgen)
    return o
def one(a):
    kind, pk, vol, l, out = a; T = X(l); S = sessions(vol); name = f"guide-{pk}-{vol}.{l}.pdf" if kind == "guide" else f"screen-{vol}.{l}.pdf"; f = Path(out) / name; css = CSS_G if kind == "guide" else CSS_S; idx = {}
    for turn in range(2 if kind == "guide" else 1):   # the second run writes the page numbers into the contents
        body = front(T, pk, vol, S, idx) + "".join(guide_kids(T, s) if s.get("kids") else guide_session(T, s, pk) for s in S) if kind == "guide" else f'<div style="position:absolute;opacity:0;font-size:1px">' + "".join(f'<a href="#s{s["n"]}">.</a>' for s in S) + "</div>" + "".join(screen_session(T, s) for s in S)
        ti = f'{"كتاب المدرّب" if l == "ar" else "Trainer book"} · {NAME.get(pk, "")} · {vol}' if kind == "guide" else f'{"شاشة الطالب" if l == "ar" else "Student screen"} · {vol}'
        rtl = l == "ar" and kind == "guide"   # the student's screen is a German page: left to right, only the Arabic help runs right to left
        if kind == "screen" and l == "ar": body = body.replace('class="hint"', 'class="hint" dir="rtl"').replace('class="mu"', 'class="mu" dir="rtl"').replace("class=mu", 'class="mu" dir="rtl"').replace('<section class="s t"', '<section dir="rtl" class="s t"')
        with tempfile.TemporaryDirectory() as t:
            p = Path(t) / "a.html"; p.write_text(f'<!doctype html><html lang="{l}" dir="{"rtl" if rtl else "ltr"}"><head><meta charset="utf-8"><title>{E(ti)}</title><style>{css}</style></head><body>{body}</body></html>', encoding="utf-8"); (Path(t) / "p.js").write_text(JS); raw = Path(t) / "o.pdf"
            m = subprocess.run(["node", str(Path(t) / "p.js"), p.as_uri(), str(raw), kind, "dabei Deutsch · " + NAME.get(pk, "") + " · " + vol], check=True, capture_output=True, text=True, env={**os.environ, "NODE_PATH": subprocess.check_output(["npm", "root", "-g"], text=True).strip()}).stdout.strip()
            idx = pages_of(raw, S)
            pdf = pikepdf.open(raw)
            with pdf.open_outline() as ol: ol.root.extend(pikepdf.OutlineItem(f'{"الحصة" if l == "ar" else "Session"} {s["n"]}', idx[s["n"]] - 1) for s in S if idx.get(s["n"]))
            pdf.docinfo["/Title"] = ti; pdf.save(f, compress_streams=True, object_stream_mode=pikepdf.ObjectStreamMode.generate); n = len(pdf.pages)
    return name, idx, f"{name} · {n} pages · {f.stat().st_size / 1e6:.1f} MB {m}"
def web(out):
    """what the trainer area shows (public/admin/book.js): the sessions of every volume and their pages in the files"""
    I = json.loads((out / "index.json").read_text()); g, s, v = {}, {}, {}
    for f, pages in I.items():
        k, l = f[:-4].rsplit(".", 1); kind, rest = k.split("-", 1)
        if kind == "guide": pk = next(p for p in sorted(PK, key=len, reverse=True) if rest.startswith(p + "-") and rest[len(p) + 1:] in PK[p]); g.setdefault(f"{pk}/{rest[len(pk) + 1:]}", {})[l] = pages
        else: s.setdefault(rest, {})[l] = pages
    for vol in dict.fromkeys(x for vs in PK.values() for x in vs):
        v[vol] = [{"n": x["n"], "d": x["days"], "w": x["weeks"], "g": " · ".join(y["de"] for y in x.get("gram", [])[:2]), "t": {l: " + ".join(u["t"][l] for u in x["kids"]) if x.get("kids") else (x["topic"][i] + ": " if x.get("topic") and not x.get("club") else "") + x["goal"][i] for i, l in enumerate(("ar", "en"))}} for x in sessions(vol)]
    (out / "web.json").write_text(json.dumps({"g": {f"{p}/{x}": g.get(f"{p}/{x}", {}) for p, vs in PK.items() for x in vs}, "s": s, "v": v}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
def main():
    a = sys.argv[1:]; opt = lambda k: a[a.index(k) + 1] if k in a else None; langs = [opt("--lang")] if opt("--lang") else ["ar", "en"]; only = opt("--only"); out = Path(a[0]); out.mkdir(parents=True, exist_ok=True); want = [x for x in a[1:] if not x.startswith("--") and x not in (opt("--lang"), only)]
    jobs = [("guide", pk, v, l, str(out)) for pk, vs in PK.items() for v in vs for l in langs if only != "screen" and (not want or pk in want or v in want)] + [("screen", "", v, l, str(out)) for v in dict.fromkeys(v for vs in PK.values() for v in vs) for l in langs if only != "guide" and (not want or v in want)]
    ix = out / "index.json"; I = json.loads(ix.read_text()) if ix.exists() else {}
    with ProcessPoolExecutor(int(os.environ.get("JOBS", 3))) as ex:
        for n, i, msg in ex.map(one, jobs): I[n] = i; print(msg, flush=True)
    ix.write_text(json.dumps(I, ensure_ascii=False, indent=0, sort_keys=True)); web(out)
if __name__ == "__main__": main()
