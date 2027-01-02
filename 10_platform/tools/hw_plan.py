#!/usr/bin/env python3
"""Weekly homework plan per level, built only from the platform's own content (no new material is invented):
every week one reading text, one listening, one writing task (with its model answer) and one speaking task of that
level, in the order of the content files; the last week adds the mock exam. Run from 10_platform:

    python3 tools/hw_plan.py        -> public/learn/hwplan.json

The file is staff-only over HTTP (/learn/*.json is gated in _worker.js); the API reads it with env.ASSETS and adds the
items to the «assignments» table once per level (marked src='plan'), next to the assignments the team wrote. Writing and
speaking are «required» (they count for the level exam and the trainer reviews them); reading/listening are practice.
"""
import json, os, re
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'learn')
ld = lambda n: json.load(open(os.path.join(B, n + '.json'), encoding='utf-8'))
R, H, W, S = ld('reading')['texts'], ld('listening')['items'], ld('writing')['tasks'], ld('speaking')['units']
WEEKS = {'A1': 8, 'A2': 12, 'B1': 12, 'B2': 12, 'C1': 12}   # = package length (a1: 2 months, a2/b1/b2: 3 months)
def speak(de, ar):
    # a task that names its own length (a talk of 4 minutes) must not ask for 1–2 minutes as well
    own = re.search(r'Min\.|Minute|دقيقت|دقيقة|دقائق', de + ar)
    return de + ' Nehmen Sie Ihre Antwort auf' + ('' if own else ' (1–2 Minuten)') + '. / ' + ar + ' سجّل إجابتك' + ('' if own else ' (من دقيقة إلى دقيقتين)') + '.'
out = {}
for lv, n in WEEKS.items():
    own = lambda X: [x for x in X if x['lv'] == lv and not x.get('xt')]   # xt: extra practice, in no week
    r, h, w, s = own(R), own(H), own(W), [x for x in own(S) if x.get('t')]
    items = []
    for wk in range(1, n + 1):
        i = wk - 1
        if i < len(r):
            t = r[i]
            items.append({'week': wk, 'skill': 'lesen', 'kind': 'text', 'required': 0, 'ref': ['read', lv, t['id']],
                          'title': f"Lesen · {t['title']}",
                          'task': f"Lesen Sie den Text „{t['title']}“ (App → Lesen → {lv}) und beantworten Sie die Fragen dort. Schreiben Sie danach hier 3 Sätze: Worum geht es im Text? / اقرأ النص وأجب عن الأسئلة في التطبيق، ثم اكتب هنا 3 جمل عن النص."})
        if i < len(h):
            t = h[i]
            items.append({'week': wk, 'skill': 'hoeren', 'kind': 'text', 'required': 0, 'ref': ['hear', lv, t['id']],
                          'title': f"Hören · {t['t']}",
                          'task': f"Hören Sie „{t['t']}“ (App → Hören → {lv}) zuerst ohne Text und beantworten Sie die Fragen. Notieren Sie hier 3 Informationen, die Sie verstanden haben. / استمع دون قراءة النص، وأجب عن الأسئلة، ثم اكتب هنا 3 معلومات فهمتها."})
        if i < len(w):
            t = w[i]
            items.append({'week': wk, 'skill': 'schreiben', 'kind': 'text', 'required': 0 if t.get('optional') else 1, 'ref': ['write', lv, t['id']],
                          'title': f"Schreiben · {t['n']['de']}",
                          'task': t['t'] + '\n' + '\n'.join('– ' + p for p in t['points']) + f"\n({t['words'][0]}–{t['words'][1]} Wörter) / {t['ar']}",
                          'model': t['model']})
        if i < len(s):
            t = s[i]
            items.append({'week': wk, 'skill': 'sprechen', 'kind': 'audio', 'required': 1, 'ref': ['speak', lv, t['id']],
                          'title': f"Sprechen · {t['title']}",
                          'task': speak(t['t']['de'], t['t']['ar']),
                          'model': '\n'.join(f"{t['who'].get(a, a)}: {x}" for a, x in t.get('lines', []))})
        if wk == n:
            # An extra reading case, with automatic checking in the exam trainer.
            for case in ld('exams')['tests'][lv]:
                if not case.get('optional'): continue
                items.append({'week': wk, 'skill': 'lesen', 'kind': 'text', 'required': 0, 'ref': ['prep', lv, case['id']],
                              'title': case['t'], 'task': 'Bearbeiten Sie die fünf Fragen. Begründen Sie zwei Antworten mit je einer Textstelle. / أجب عن الأسئلة الخمسة، واكتب الدليل من النص لإجابتين.'})
            items.append({'week': wk, 'skill': 'pruefung', 'kind': 'text', 'required': 0, 'ref': ['prep', lv, 'mock'],
                          'title': f"Probeprüfung {lv}",
                          'task': f"Machen Sie die komplette Probeprüfung {lv} (App → Prüfungstraining) und schreiben Sie hier Ihr Ergebnis pro Modul und was Ihnen schwer gefallen ist. / حلّ الامتحان التجريبي الكامل، ثم اكتب هنا نتيجتك في كل جزء وما الذي كان صعبًا."})
    out[lv] = items
json.dump(out, open(os.path.join(B, 'hwplan.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
# short titles in the student's language for the homework page: {"a1-w1": ["…", "…"]} (Arabic, English)
json.dump({t['id']: [t['n']['ar'], t['n']['en']] for t in W}, open(os.path.join(B, '..', 'app', 'hwt.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print({lv: len(v) for lv, v in out.items()})
