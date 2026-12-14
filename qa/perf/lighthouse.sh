#!/usr/bin/env bash
# Lighthouse (mobile preset, 3 runs per route, median kept) on the important public routes.
#   BASE=https://dabeideutsch.com bash qa/perf/lighthouse.sh      (read-only: page loads only)
#   LH=<path to lighthouse cli>  (default: npx lighthouse@12)   CHROME_PATH=<chromium>  (default /opt/pw-browsers/chromium)
set -uo pipefail
BASE="${BASE:-https://dabeideutsch.com}"; LH="${LH:-npx --yes lighthouse@12}"; export CHROME_PATH="${CHROME_PATH:-/opt/pw-browsers/chromium}"
NAME=$([[ "$BASE" == *127.0.0.1* ]] && echo local || echo production)
OUT="$(cd "$(dirname "$0")/.." && pwd)/evidence/lighthouse_$NAME"; rm -rf "$OUT"; mkdir -p "$OUT"
ROUTES="${ROUTES:-/ /account/ /test/ /shop/ /courses/b1/ /en/german-for-work/ /contact /guide/german-job-ads/}"
for r in $ROUTES; do
  n=$(echo "$r" | sed 's#[^a-z0-9]#_#g; s#^_*##; s#_*$##'); n=${n:-home}
  for i in 1 2 3 4 5; do   # 3 good runs wanted; up to 2 retries when Lighthouse itself fails (e.g. NO_NAVSTART)
    [ "$(ls "$OUT/$n".*.json 2>/dev/null | xargs -r grep -L '"runtimeError"' 2>/dev/null | wc -l)" -ge 3 ] && break
    $LH "$BASE$r" --quiet --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$OUT/$n.$i.json" --only-categories=performance,accessibility,best-practices,seo >"$OUT/$n.$i.log" 2>&1 && rm -f "$OUT/$n.$i.log" || echo "lighthouse failed: $r run $i (see $n.$i.log)"
    sleep 2
  done
done
python3 - "$OUT" "$BASE" <<'PY'
import json, os, sys, glob, statistics
out, base = sys.argv[1], sys.argv[2]; rows = []
nv = lambda a, k: (a.get(k) or {}).get('numericValue', float('nan'))   # an audit can be missing when the page load had an error
for n in sorted({os.path.basename(f).split('.')[0] for f in glob.glob(out + '/*.json')}):
    runs = []
    for f in sorted(glob.glob(f'{out}/{n}.*.json')):
        try: j = json.load(open(f))
        except Exception: continue
        if not j.get('categories') or j.get('runtimeError') or j['categories']['performance']['score'] is None: continue   # a failed run (tool error) is not a result
        c, a = j['categories'], j['audits']
        runs.append(dict(url=j['finalDisplayedUrl'], perf=c['performance']['score'], a11y=c['accessibility']['score'], bp=c['best-practices']['score'], seo=c['seo']['score'],
            lcp=nv(a, 'largest-contentful-paint'), cls=nv(a, 'cumulative-layout-shift'), tbt=nv(a, 'total-blocking-time'), fcp=nv(a, 'first-contentful-paint'),
            bytes=nv(a, 'total-byte-weight'), fails=[k for k, v in a.items() if v.get('score') == 0 and v.get('scoreDisplayMode') == 'binary'][:8]))
    if not runs: rows.append((n, None)); continue
    runs.sort(key=lambda r: r['perf'] or 0)
    if any(r['perf'] is None for r in runs): print('note: a run without a performance score for', n); rows.append((n, runs[len(runs) // 2]))
    for f in glob.glob(f'{out}/{n}.*.json'):
        if not f.endswith('.2.json'): os.remove(f)   # keep one report per route (the middle run)
md = [f'# Lighthouse ({base}, mobile preset, median of 3)', '', '| route | perf | a11y | best practices | SEO | LCP s | CLS | TBT ms | FCP s | page weight KB | failed binary audits |', '|---|---|---|---|---|---|---|---|---|---|---|']
for n, r in rows:
    if not r: md.append(f'| {n} | failed | | | | | | | | | |'); continue
    md.append(f"| {r['url'].replace(base, '') or '/'} | {round(r['perf']*100)} | {round(r['a11y']*100)} | {round(r['bp']*100)} | {round(r['seo']*100)} | {r['lcp']/1000:.2f} | {r['cls']:.3f} | {round(r['tbt'])} | {r['fcp']/1000:.2f} | {round(r['bytes']/1024)} | {', '.join(r['fails'])} |")
open(out + '/summary.md', 'w').write('\n'.join(md) + '\n'); print('\n'.join(md))
PY
