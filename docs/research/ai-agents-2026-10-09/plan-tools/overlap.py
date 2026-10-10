"""Results-page overlap between AI searches (Bing/DDG 8-9 Oct; Google 9 Oct for two).
Reads the AI agents SERP CSV and the IT plan's Kerala SERP CSV and Google read; prints
URL and domain overlaps (top 10) for the page decision. Research only."""
import csv, sys, itertools
from urllib.parse import urlparse
serp_ai, serp_it, google = sys.argv[1], sys.argv[2], sys.argv[3]

def norm_url(u):
    p = urlparse(u.strip())
    host = p.netloc.lower().removeprefix('www.').removeprefix('m.')
    path = p.path.rstrip('/').lower()
    return host + path

def dom(u):
    h = urlparse(u.strip()).netloc.lower()
    for pre in ('www.', 'm.', 'in.'):
        h = h.removeprefix(pre)
    return h

sets = {}
for r in csv.DictReader(open(serp_ai)):
    if not r['engine'].startswith('DuckDuckGo'):
        continue
    try: pos = int(r['position'])
    except: continue
    if pos > 10: continue
    sets.setdefault(('ddg', r['search']), set()).add(r['url'])
for r in csv.DictReader(open(serp_it)):
    q = r['query']
    if q not in ('ai automation company in kerala', 'ai development company in kerala'): continue
    try: pos = int(r['pos'])
    except: continue
    if pos > 10: continue
    sets.setdefault(('bing8oct', q), set()).add(r['url'])
gdoms = {}
for r in csv.DictReader(open(google)):
    q = r['search']
    if q in ('ai automation company in kerala', 'ai development company in kerala'):
        gdoms.setdefault(q, set()).add(r['domain'].lower().removeprefix('www.').removeprefix('in.'))

focus = [
 ('bing8oct','ai automation company in kerala'),
 ('bing8oct','ai development company in kerala'),
 ('ddg','ai agent development company in kerala'),
 ('ddg','ai chatbot development company in kerala'),
 ('ddg','ai chatbot development company in calicut'),
 ('ddg','ai voice agent kerala'),
 ('ddg','malayalam ai voice agent'),
 ('ddg','ai calling agent'),
 ('ddg','ai receptionist'),
 ('ddg','ai voice agent'),
 ('ddg','ai telecaller'),
 ('ddg','whatsapp ai agent'),
 ('ddg','malayalam ai chatbot'),
 ('ddg','ai calling agent price in india'),
 ('ddg','ai agent development company india'),
]
print('sizes:', {f"{k[0]}:{k[1]}": len(v) for k, v in sets.items() if k in focus})
print()
print('URL overlap (shared top-10 URLs) and domain overlap (shared domains), pairs with any overlap or of interest:')
for a, b in itertools.combinations(focus, 2):
    if a not in sets or b not in sets: continue
    ua = {norm_url(u) for u in sets[a]}; ub = {norm_url(u) for u in sets[b]}
    da = {dom(u) for u in sets[a]}; db = {dom(u) for u in sets[b]}
    su, sd = ua & ub, da & db
    interesting = a[1].endswith('kerala') or b[1].endswith('kerala') or 'calicut' in a[1] or 'calicut' in b[1]
    if su or sd or interesting:
        print(f"- {a[1]} [{a[0]}] x {b[1]} [{b[0]}]: URLs {len(su)}/10, domains {len(sd)} {sorted(sd)}")
print()
print('Google 9 Oct (Cowork, Kozhikode, signed in, not personalised) domains:')
for q, d in gdoms.items(): print(' ', q, len(d), sorted(d))
g1, g2 = gdoms.get('ai development company in kerala', set()), gdoms.get('ai automation company in kerala', set())
print('  shared:', len(g1 & g2), sorted(g1 & g2))
for k in [('ddg','ai agent development company in kerala'), ('ddg','ai chatbot development company in kerala'), ('ddg','ai chatbot development company in calicut')]:
    if k in sets:
        d = {dom(u) for u in sets[k]}
        print(f"  Bing/DDG '{k[1]}' domains shared with Google's two AI reads: {sorted(d & (g1 | g2))}")
