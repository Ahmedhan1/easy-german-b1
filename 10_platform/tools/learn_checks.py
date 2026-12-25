"""Check lists and titles of the writing and speaking tasks in the student's language (called by learn_build.py).

content/learn/checks.tsv        German check item, Arabic, English  -> ck: {ar, en} next to «check»
content/learn/write_titles.tsv  id, German, Arabic, English title   -> n: {de, ar, en} of a writing task
Stops when an item has no translation, so no list can be half German, half Arabic again. It also stops when a model answer
breaks our own rules (number of words, an unfinished phrase): what we show as right must be right."""
import pathlib, re, sys
C = pathlib.Path(__file__).resolve().parent.parent / 'content/learn'
rows = lambda f: [x.split('\t') for x in (C / f).read_text(encoding='utf-8').splitlines() if x.strip()]


def apply(name, D):
    CK = {d: (a, e) for d, a, e in rows('checks.tsv')}; N = {i: dict(zip(('de', 'ar', 'en'), x)) for i, *x in rows('write_titles.tsv')}; bad = []
    for t in D['tasks' if name == 'writing' else 'units']:
        c = t.get('check', []); bad += [f'no translation: {x}' for x in c if x not in CK]
        t['ck'] = {'ar': [CK.get(x, (x, x))[0] for x in c], 'en': [CK.get(x, (x, x))[1] for x in c]}
        if name != 'writing': continue
        if t['id'] not in N: bad.append(f'no title: {t["id"]}')
        t['n'] = N.get(t['id']); n = len(re.findall(r'[A-Za-zÄÖÜäöüß0-9-]+', t['model']))
        if not t['words'][0] <= n <= t['words'][1]: bad.append(f'{t["id"]}: model has {n} words, asked are {t["words"]}')
        if '…' in t['model']: bad.append(f'{t["id"]}: model is unfinished')
        bad += [f'{t["id"]}: two phrases in one: {x}' for x in t['red'] if ' / ' in x or re.search(r'\w/\w', x)]
    if bad: sys.exit('\n'.join(bad))
