#!/usr/bin/env python3
"""Train to Hire course: content/hire/course.txt + units/*.txt + video/*.json -> public/learn/lv/paid/hire.json.
Also writes public/learn/lv/teaser/hire.json (titles only, for the locked preview). Run from 10_platform:

    python3 tools/hire_build.py          # build (stops with a list of problems)
    python3 tools/hire_build.py --check  # check only

Format: content/hire/README.md. The right option of each question is written first; the app shuffles.
"""
import json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'content', 'hire')
OUT = os.path.join(ROOT, 'public', 'learn', 'lv', 'paid', 'hire.json')
TEASE = os.path.join(ROOT, 'public', 'learn', 'lv', 'teaser', 'hire.json')
LEVELS = ('B1', 'B2', 'C1')
# the minimum a unit needs (the course promises «lots of exercises»: these are floors, not targets)
NEED = {'goal': 3, 'warm': 2, 'vq': 4, 'w': 18, 'r': 8, 'lines': 12, 'gr': 2, 'gx': 2, 'gq': 8, 'mist': 2, 'q': 4, 'rf': 3,
        'tr': 6, 'role': 2, 'model': 3, 'plan': 8}


def fields(v, n=None):
    f = [x.strip() for x in v.split('|')]
    if n and len(f) < n:
        raise ValueError(f'expected {n} fields, got {len(f)}')
    return f


def opts(v):
    o = [x.strip() for x in v.split(' ; ')]
    if len(o) < 2 or any(not x for x in o):
        raise ValueError('options need «right ; wrong ; …»')
    if len(set(o)) != len(o):
        raise ValueError('two options are the same')
    return o


def nums(v):
    return [int(x) for x in re.split(r'[,\s]+', v.strip()) if x]


def read_lines(path):
    for i, raw in enumerate(open(path, encoding='utf-8'), 1):
        line = raw.rstrip('\n')
        if not line.strip() or line.lstrip().startswith('#'):
            continue
        m = re.match(r'^(@unit|[A-D]:|[a-z]+:)\s*(.*)$', line)
        if not m:
            raise ValueError(f'{os.path.basename(path)}:{i}: cannot read «{line[:60]}»')
        yield i, m.group(1).rstrip(':'), m.group(2)


def parse_course():
    c = {'facts': [], 'honest': [], 'phases': [], 'week': [], 'rules': [], 'assess': [], 'refer': [], 'listen': []}
    for i, k, v in read_lines(os.path.join(SRC, 'course.txt')):
        if k == 'title': c['title'] = dict(zip(('de', 'ar', 'en'), fields(v, 3)))
        elif k == 'sub': c['sub'] = dict(zip(('de', 'ar', 'en'), fields(v, 3)))
        elif k == 'fact': c['facts'].append(fields(v, 3))
        elif k == 'honest': c['honest'].append(fields(v, 2))
        elif k == 'phase':
            f = fields(v, 7); c['phases'].append({'id': f[0], 'lv': f[1], 'units': f[2], 'de': f[3], 'ar': f[4], 'goal': {'de': f[5], 'ar': f[6]}})
        elif k == 'week': f = fields(v, 4); c['week'].append({'s': f[0], 'min': int(f[1]), 'de': f[2], 'ar': f[3]})
        elif k == 'rule': c['rules'].append(fields(v, 2))
        elif k == 'assess': c['assess'].append(fields(v, 3))
        elif k == 'pass': c['pass'] = fields(v, 2)
        elif k == 'refer': c['refer'].append(fields(v, 2))
        elif k == 'listen': c['listen'].append(fields(v, 3))
        else: raise ValueError(f'course.txt:{i}: unknown key {k}')
    return c


def parse_unit(path):
    u = {'goal': [], 'warm': [], 'vq': [], 'more': [], 'listen': [], 'w': [], 'r': [], 'who': {}, 'lines': [], 'gr': [], 'gt': [], 'gx': [],
         'gq': [], 'mist': [], 'q': [], 'rf': [], 'tr': [], 'role': [], 'model': [], 'hw': [], 'plan': [], 'tip': [], 'key': []}
    for i, k, v in read_lines(path):
        try:
            if k == '@unit':
                f = fields(v, 6); u.update(id=f[0], lv=f[1], icon=f[2], t={'de': f[3], 'ar': f[4], 'en': f[5]})
            elif k in ('goal', 'warm', 'hw'): f = fields(v, 2); u[k].append({'de': f[0], 'ar': f[1]})
            elif k == 'video':
                f = fields(v, 5); u['video'] = {'id': f[0], 'a': int(f[1]), 'b': int(f[2]), 'ch': f[3], 't': f[4]}
            elif k == 'vpre': f = fields(v, 2); u['vpre'] = {'de': f[0], 'ar': f[1]}
            elif k in ('vq', 'gq', 'q'): f = fields(v, 3); u[k].append({'q': f[0], 'o': opts(f[1]), 'x': f[2]})
            elif k == 'rf':
                f = fields(v, 3)
                if f[1] not in ('r', 'f'): raise ValueError('rf needs r or f')
                u['rf'].append({'q': f[0], 'a': 0 if f[1] == 'r' else 1, 'x': f[2]})
            elif k == 'more': f = fields(v, 4); u['more'].append({'id': f[0], 'ch': f[1], 't': f[2], 'ar': f[3]})
            elif k == 'listen': f = fields(v, 3); u['listen'].append({'n': f[0], 'url': f[1], 'ar': f[2]})
            elif k == 'w': f = fields(v, 4); u['w'].append(f[:4])
            elif k == 'r': f = fields(v, 3); u['r'].append(f[:3])
            elif k == 'who': f = fields(v, 3); u['who'][f[0]] = {'de': f[1], 'ar': f[2]}
            elif k == 'sit': f = fields(v, 2); u['sit'] = {'de': f[0], 'ar': f[1]}
            elif k in 'ABCD': f = fields(v, 2); u['lines'].append([k, f[0], f[1]])
            elif k == 'g': f = fields(v, 3); u['g'] = {'de': f[0], 'ar': f[1], 'en': f[2]}
            elif k == 'gr': f = fields(v, 2); u['gr'].append({'ar': f[0], 'en': f[1]})
            elif k == 'gt': u['gt'].append(fields(v))
            elif k == 'gx': f = fields(v, 2); u['gx'].append(f[:2])
            elif k == 'mist': f = fields(v, 3); u['mist'].append(f[:3])
            elif k == 'tr': f = fields(v, 2); u['tr'].append({'ar': f[0], 'de': f[1]})
            elif k in ('shadow', 'dict'): u[k] = nums(v)
            elif k == 'role':
                f = fields(v, 4)
                if f[0] not in ('A', 'B'): raise ValueError('role needs A or B')
                u['role'].append({'r': f[0], 't': f[1], 'de': f[2], 'ar': f[3]})
            elif k == 'write': f = fields(v, 4); u['write'] = {'de': f[0], 'ar': f[1], 'min': int(f[2]), 'max': int(f[3])}
            elif k == 'model': u['model'].append(v.strip())
            elif k == 'speak': f = fields(v, 3); u['speak'] = {'de': f[0], 'ar': f[1], 'sec': int(f[2])}
            elif k == 'plan':
                f = fields(v, 4)
                if f[0] not in ('S1', 'S2'): raise ValueError('plan needs S1 or S2')
                u['plan'].append({'s': f[0], 'min': int(f[1]), 'ph': f[2], 'de': f[3]})
            elif k in ('tip', 'key'): u[k].append(v.strip())
            else: raise ValueError(f'unknown key {k}')
        except ValueError as e:
            raise ValueError(f'{os.path.basename(path)}:{i}: {e}')
    return u


def check(u, problems):
    p = lambda m: problems.append(f"{u.get('id', '?')}: {m}")
    for k in ('id', 'lv', 'video', 'vpre', 'sit', 'g', 'write', 'speak', 'shadow', 'dict'):
        if k not in u: p(f'missing {k}')
    if u.get('lv') not in LEVELS: p(f"level {u.get('lv')} is not one of {LEVELS}")
    for k, n in NEED.items():
        if len(u.get(k, [])) < n: p(f'{k}: {len(u.get(k, []))} < {n}')
    used = {l[0] for l in u['lines']}
    if used - set(u['who']): p(f'speakers without «who»: {sorted(used - set(u["who"]))}')
    n = len(u['lines'])
    for k in ('shadow', 'dict'):
        bad = [x for x in u.get(k, []) if not 1 <= x <= n]
        if bad: p(f'{k}: line numbers out of range {bad}')
        if len(u.get(k, [])) < 5: p(f'{k}: fewer than 5 lines')
    if u['gt'] and len({len(r) for r in u['gt']}) != 1: p('grammar table rows have different lengths')
    for q in u['gq']:
        if '___' not in q['q']: p(f'gq without ___: {q["q"][:40]}')
    s1 = sum(x['min'] for x in u['plan'] if x['s'] == 'S1'); s2 = sum(x['min'] for x in u['plan'] if x['s'] == 'S2')
    if s1 != 120 or s2 != 120: p(f'session plans must fill 120 minutes (S1 {s1}, S2 {s2})')
    seen = set()
    for w in u['w']:
        if w[0] in seen: p(f'word twice: {w[0]}')
        seen.add(w[0])
    v = u.get('video')
    if v:
        f = os.path.join(SRC, 'video', v['id'] + '.json')
        if not os.path.exists(f): p(f'no transcript content/hire/video/{v["id"]}.json (run hire_video.py)')
        elif not (0 <= v['a'] < v['b']): p('video start/end')
    wc = len(' '.join(u['model']).split())
    if 'write' in u and not (u['write']['min'] <= wc <= u['write']['max'] * 1.3): p(f'model answer has {wc} words for {u["write"]["min"]}–{u["write"]["max"]}')


def main():
    only_check = '--check' in sys.argv
    problems = []
    course = parse_course()
    files = sorted(f for f in os.listdir(os.path.join(SRC, 'units')) if f.endswith('.txt'))
    units = []
    for f in files:
        try:
            u = parse_unit(os.path.join(SRC, 'units', f))
        except ValueError as e:
            problems.append(str(e)); continue
        if u.get('id') + '.txt' != f: problems.append(f'{f}: id {u.get("id")} does not match the file name')
        check(u, problems)
        v = u.get('video')
        if v and os.path.exists(os.path.join(SRC, 'video', v['id'] + '.json')):
            tx = json.load(open(os.path.join(SRC, 'video', v['id'] + '.json'), encoding='utf-8'))
            seg = [x for x in tx['lines'] if v['a'] <= x['t'] < v['b']]
            if len(seg) < 5: problems.append(f"{u['id']}: only {len(seg)} transcript lines in {v['a']}–{v['b']} s")
            v['auto'] = tx.get('auto', False); v['tx'] = seg
        units.append(u)
    order = {lv: i for i, lv in enumerate(LEVELS)}
    units.sort(key=lambda u: (order.get(u.get('lv'), 9), u.get('id', '')))
    ids = [u.get('id') for u in units]
    if len(set(ids)) != len(ids): problems.append('two units with the same id')
    if problems:
        print('hire_build: problems\n  ' + '\n  '.join(problems)); sys.exit(1)
    for n, u in enumerate(units, 1): u['n'] = n
    out = {'v': 1, 'course': course, 'units': units}
    stats = {k: sum(len(u[k]) for u in units) for k in ('w', 'r', 'lines', 'gq', 'q', 'rf', 'vq', 'tr')}
    print(f'hire_build: {len(units)} units ·', ' · '.join(f'{k} {v}' for k, v in stats.items()))
    if '--online' in sys.argv:   # every video must allow embedding (YouTube oembed answers 401 when the creator turned it off)
        import urllib.request
        ids = sorted({u['video']['id'] for u in units} | {m['id'] for u in units for m in u['more']})
        bad = []
        for i in ids:
            try: urllib.request.urlopen(f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={i}&format=json', timeout=20).read()
            except Exception as e: bad.append(f'{i} ({getattr(e, "code", e)})')
        print(f'hire_build: {len(ids)} videos, {len(bad)} not embeddable', *bad)
        if bad: sys.exit(1)
    if only_check: return
    os.makedirs(os.path.dirname(OUT), exist_ok=True); os.makedirs(os.path.dirname(TEASE), exist_ok=True)
    json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    tease = {'units': [{'id': u['id'], 'lv': u['lv'], 'n': u['n'], 't': u['t'], 'icon': u['icon']} for u in units],
             'course': {k: course[k] for k in ('title', 'sub', 'facts', 'phases', 'rules', 'honest')}}
    json.dump(tease, open(TEASE, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('wrote', os.path.relpath(OUT, ROOT), os.path.getsize(OUT) // 1024, 'KB')


if __name__ == '__main__':
    main()
