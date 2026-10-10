#!/usr/bin/env python3
"""A few slow DuckDuckGo HTML checks (html.duckduckgo.com robots.txt: Allow: /).

Usage: python3 -I ddg_live.py <out_dir> "<query 1>" "<query 2>" ...
Page 1 only (top 10), region in-en, POST like the study's fetch script, 7 to 9 s apart.
Saves each raw page and prints the top 10 with SpiderWorks and Marketlube marked.
"""
import html, os, random, re, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

out = sys.argv[1]
queries = sys.argv[2:]
UA = 'Mozilla/5.0 (compatible; MarketlubeAudit/1.0; +https://marketlube.in/)'
IST = timezone(timedelta(hours=5, minutes=30))
os.makedirs(out, exist_ok=True)


def norm(h):
    h = html.unescape(h)
    if 'duckduckgo.com/l/' in h:
        u = urllib.parse.urlparse('https:' + h if h.startswith('//') else h)
        q = urllib.parse.parse_qs(u.query)
        if 'uddg' in q:
            return q['uddg'][0]
    return h


for i, q in enumerate(queries):
    if i:
        time.sleep(random.uniform(7, 9))
    data = urllib.parse.urlencode({'q': q, 'kl': 'in-en'}).encode()
    req = urllib.request.Request('https://html.duckduckgo.com/html/', data=data, headers={'User-Agent': UA})
    stamp = datetime.now(IST).strftime('%Y-%m-%d %H:%M:%S IST')
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            body = r.read().decode('utf-8', 'replace')
            code = r.status
    except Exception as e:  # report and continue
        print(f'{q}: error {e}')
        continue
    slug = re.sub(r'[^a-z0-9]+', '-', q.lower()).strip('-')
    with open(os.path.join(out, slug + '-p1.html'), 'w', encoding='utf-8') as f:
        f.write(f'<!-- fetched {stamp} POST html.duckduckgo.com q={q!r} kl=in-en status={code} -->\n' + body)
    res = []
    for m in re.finditer(r'(?s)<div class="(result[^"]*)">.*?class="result__a"[^>]*href="([^"]*)"[^>]*>(.*?)</a>', body):
        if 'result--ad' in m.group(1):
            continue
        url = norm(m.group(2))
        if url.rstrip('/') in [x[0].rstrip('/') for x in res]:
            continue
        res.append((url, re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.group(3)))).strip()))
    print(f'== {q}  ({stamp}, HTTP {code}, {len(res)} results)')
    for n, (u, t) in enumerate(res[:10], 1):
        mark = ' <SW>' if 'spiderworks' in u else (' <ML>' if 'marketlube' in u else '')
        print(f'  {n:>2} {u[:100]} | {t[:60]}{mark}')
