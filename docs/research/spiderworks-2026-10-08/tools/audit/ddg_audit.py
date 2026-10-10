#!/usr/bin/env python3
"""Independent re-parse of the saved DuckDuckGo HTML pages (auditor's check).

Usage: python3 -I ddg_audit.py <queries.csv> <morning_ddg_dir> <recheck_ddg_dir> <out_json>

Uses html.parser (not the researchers' regex) to pull organic results in order.
Morning pages cover queries 1-56 (and 57 p1); the recheck pages cover 57-80.
"""
import csv, html, json, re, sys, urllib.parse
from html.parser import HTMLParser
from collections import Counter, defaultdict
import os

if len(sys.argv) < 5 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

qcsv, mdir, rdir, out = sys.argv[1:5]


class P(HTMLParser):
    def __init__(self):
        super().__init__()
        self.res = []
        self.div_stack = []  # classes of open divs
        self.in_a = False
        self.cur = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'div':
            self.div_stack.append(a.get('class', '') or '')
        if tag == 'a' and 'result__a' in (a.get('class') or '').split():
            is_ad = any('result--ad' in c for c in self.div_stack)
            self.cur = {'href': a.get('href', ''), 'title': '', 'ad': is_ad}
            self.in_a = True

    def handle_endtag(self, tag):
        if tag == 'div' and self.div_stack:
            self.div_stack.pop()
        if tag == 'a' and self.in_a:
            self.in_a = False
            self.res.append(self.cur)
            self.cur = None

    def handle_data(self, d):
        if self.in_a and self.cur is not None:
            self.cur['title'] += d


def norm(href):
    href = html.unescape(href)
    if 'duckduckgo.com/l/' in href:
        u = urllib.parse.urlparse('https:' + href if href.startswith('//') else href)
        qs = urllib.parse.parse_qs(u.query)
        if 'uddg' in qs:
            href = qs['uddg'][0]
    return href


def dom(url):
    n = urllib.parse.urlparse(url).netloc.lower()
    return n[4:] if n.startswith('www.') else n


def parse(path):
    p = P()
    p.feed(open(path, encoding='utf-8', errors='replace').read())
    return [dict(url=norm(r['href']), title=re.sub(r'\s+', ' ', r['title']).strip()) for r in p.res if not r['ad']]


def slug(q):
    return re.sub(r'[^a-z0-9]+', '-', q.lower()).strip('-')


def place(q):
    # auditor's own place classes; Calicut and Kozhikode merged
    if re.search(r'\bkerala\b', q):
        return 'kerala'
    if re.search(r'\b(kochi|cochin|ernakulam)\b', q):
        return 'kochi'
    if re.search(r'\b(calicut|kozhikode)\b', q):
        return 'calicut'
    if re.search(r'\b(bangalore|bengaluru)\b', q):
        return 'bangalore'
    if re.search(r'\bindia\b', q):
        return 'india'
    return 'none'


def sw_type(url):
    segs = [s for s in urllib.parse.urlparse(url).path.lower().split('/') if s]
    if not segs:
        return 'homepage'
    if segs[0] == 'blog':
        return 'blog list' if len(segs) > 1 else 'blog index'
    if segs[0] == 'company':
        return 'contact/company'
    if segs[0] in ('kozhikode', 'bangalore', 'pune', 'kochi') and len(segs) > 1:
        return 'city page'
    if len(segs) == 1:
        return 'root service'
    return 'other'


DIRS = {'sortlist.com', 'sortlist.in', 'goodfirms.co', 'techbehemoths.com', 'clutch.co', 'justdial.com',
        'designrush.com', 'f6s.com', 'topdevelopers.co', 'themanifest.com', 'sulekha.com', 'indiamart.com',
        'superbcompanies.com', 'agencyspotter.com', 'g2.com', 'upcity.com', 'manifest.com', 'designrush.in',
        'selectedfirms.co', 'topseos.com', 'semrush.com', 'agencyvista.com', 'expertise.com', 'yellowpages.in',
        'trustpilot.com', 'ambitionbox.com', 'glassdoor.co.in', 'tracxn.com', 'crunchbase.com'}

queries = list(csv.DictReader(open(qcsv, encoding='utf-8')))
rows = []
for r in queries:
    qid, q = int(r['id']), r['query']
    s = slug(q)
    src = mdir if qid <= 56 else rdir
    p1 = os.path.join(src, f'{qid:02d}-{s}-p1.html')
    p2 = os.path.join(src, f'{qid:02d}-{s}-p2.html')
    res = []
    if os.path.exists(p1):
        res += parse(p1)
    n1 = len(res)
    if os.path.exists(p2):
        res += parse(p2)
    seen, ranked = set(), []
    for x in res:
        k = x['url'].rstrip('/')
        if k in seen:
            continue
        seen.add(k)
        ranked.append(x)
    top = ranked[:20]
    for i, x in enumerate(top, 1):
        x['pos'] = i
        x['domain'] = dom(x['url'])
    sw = [dict(pos=x['pos'], url=x['url'], title=x['title'], type=sw_type(x['url'])) for x in top if 'spiderworks' in x['domain']]
    ml = [dict(pos=x['pos'], url=x['url']) for x in top if 'marketlube' in x['domain']]
    rows.append(dict(id=qid, query=q, group=r['group'], place=place(q), src='morning' if qid <= 56 else 'recheck 15:44',
                     n_p1=n1, n_total=len(ranked), top=top, sw=sw, ml=ml))

json.dump(rows, open(out, 'w'), indent=1, ensure_ascii=False)

# --- digest ---
def pr(*a):
    print(*a)

sw20 = [r for r in rows if r['sw']]
sw10 = [r for r in rows if any(s['pos'] <= 10 for s in r['sw'])]
sw3 = [r for r in rows if any(s['pos'] <= 3 for s in r['sw'])]
sw1 = [r for r in rows if any(s['pos'] == 1 for s in r['sw'])]
pr('queries', len(rows), 'with <20 results', [(r['id'], r['n_total']) for r in rows if r['n_total'] < 20])
pr('SW top20', len(sw20), 'top10', len(sw10), 'top3', len(sw3), 'first', len(sw1))
pr('ML top20', [(r['id'], r['ml']) for r in rows if r['ml']])
byp = defaultdict(lambda: [0, 0])
for r in rows:
    byp[r['place']][0] += 1
    if r['sw']:
        byp[r['place']][1] += 1
pr('by place (searches, sw top20):', dict(byp))
apps = Counter(s['type'] for r in rows for s in r['sw'])
pr('appearances', sum(apps.values()), dict(apps))
best = Counter(r['sw'][0]['type'] for r in rows if r['sw'])
pr('best page per search', dict(best))
top10apps = Counter(s['type'] for r in rows for s in r['sw'] if s['pos'] <= 10)
pr('top10 appearances', sum(top10apps.values()), dict(top10apps))
# best per place
bp = defaultdict(Counter)
for r in rows:
    if r['sw']:
        bp[r['place']][r['sw'][0]['type']] += 1
pr('best type by place', {k: dict(v) for k, v in bp.items()})
# domains
d20, d10 = Counter(), Counter()
for r in rows:
    d20.update(set(x['domain'] for x in r['top']))
    d10.update(set(x['domain'] for x in r['top'][:10]))
pr('top20 searches by domain', d20.most_common(12))
pr('top10 searches by domain', d10.most_common(12))
slots = sum(min(10, len(r['top'])) for r in rows)
dirslots = sum(1 for r in rows for x in r['top'][:10] if x['domain'] in DIRS)
pr('top10 slots', slots, 'directory slots (auditor list)', dirslots, round(100 * dirslots / slots, 1))
dir_by = Counter(x['domain'] for r in rows for x in r['top'][:10] if x['domain'] in DIRS)
pr('directory slots by domain', dir_by.most_common())
for r in rows:
    sws = '; '.join(f"#{s['pos']} {urllib.parse.urlparse(s['url']).path or '/'} [{s['type']}]" for s in r['sw']) or '-'
    mls = '; '.join(f"#{m['pos']} {m['url']}" for m in r['ml']) or '-'
    pr(f"{r['id']:>2} [{r['place']:<9}] {r['query'][:46]:<46} n={r['n_total']:>2} SW: {sws} | ML: {mls}")
