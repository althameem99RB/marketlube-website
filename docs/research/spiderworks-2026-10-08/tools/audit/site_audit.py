#!/usr/bin/env python3
"""Auditor's independent pass over the saved spiderworks.in HTML (arch-raw/pages).

Usage: python3 -I site_audit.py <arch-raw dir>
Reads crawl-index.tsv for URL -> file, then the raw HTML. Does not use pages.jsonl.
"""
import csv, html, json, os, re, sys
from collections import Counter, defaultdict
from statistics import median

if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

base = sys.argv[1]
idx = list(csv.DictReader(open(os.path.join(base, 'crawl-index.tsv'), encoding='utf-8'), delimiter='\t'))
seen = {}
for r in idx:
    if r['status'] == '200' and r['url'] not in seen:
        seen[r['url']] = r['file']

CITIES = {'pune': 'Pune', 'bangalore': 'Bangalore', 'kozhikode': 'Calicut'}


def kind(url):
    p = url.replace('https://www.spiderworks.in', '')
    segs = [s for s in p.split('?')[0].split('/') if s]
    if not segs:
        return 'home'
    if segs[0] == 'blog':
        return 'blogpost' if len(segs) > 1 else ('bloglist' if '?' in p else 'blogindex')
    if segs[0] in ('pune', 'bangalore', 'kozhikode') and len(segs) > 1:
        return 'city:' + segs[0]
    if segs[0] in ('Kozhikode', 'KOZHIKODE', 'Pune'):
        return 'case-dup'
    if segs[0] in ('pune', 'bangalore', 'kozhikode'):
        return 'hub'
    if segs[0] == 'company':
        return 'company'
    if segs[0] in ('services', 'gallery'):
        return 'hub2'
    if len(segs) == 1:
        return 'root'
    return 'other'


def text_of(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', ' ', s))).strip()


def get(tag, t):
    return [text_of(m) for m in re.findall(r'(?is)<%s[^>]*>(.*?)</%s>' % (tag, tag), t)]


rows = []
for url, f in seen.items():
    fp = os.path.join(base, 'pages', f + '.html')
    if not os.path.exists(fp):
        continue
    t = open(fp, encoding='utf-8', errors='replace').read()
    k = kind(url)
    title = (get('title', t) or [''])[0]
    h1 = get('h1', t)
    testi = all(n in t for n in ('Riyaz Kilton', 'Klean Keepers', 'Hykon', 'Lemon Interior'))
    cs = re.search(r'(?s)<section class="case-studies[^"]*">.*?<div class="row cs-row">\s*<div class="col-md-7">\s*</div>', t) is not None
    cs_any = 'case-studies' in t
    vids = len(re.findall(r'(?i)<video\b', t)) + len(re.findall(r'(?i)\.mp4\b', t)) + len(re.findall(r'(?i)youtube\.com/embed|youtube-nocookie\.com/embed|player\.vimeo\.com', t))
    ratings = re.findall(r'"ratingValue"\s*:\s*"?([0-9.]+)"?', t)
    counts = re.findall(r'"(reviewCount|ratingCount)"\s*:\s*"?([0-9]+)"?', t)
    rows.append(dict(url=url, kind=k, title=title, h1=h1, testi=testi, cs_empty=cs, cs_any=cs_any, vids=vids,
                     ratings=ratings, counts=counts, size=len(t)))

kc = Counter(r['kind'] for r in rows)
print('live 200 pages by kind:', dict(kc), 'total', len(rows))
root = [r for r in rows if r['kind'] == 'root']
kk = [r for r in root if re.search(r'(?i)kochi|kerala|cochin', r['title'])]
print('root service pages', len(root), 'title names Kochi/Kerala/Cochin', len(kk))
print('root titles without place:', [r['url'].split('/')[-1] + ' | ' + r['title'] for r in root if r not in kk])
city = [r for r in rows if r['kind'].startswith('city:')]
print('city pages', len(city), Counter(r['kind'] for r in city))
bad_t = []
bad_h = []
for r in city:
    c = r['kind'].split(':')[1]
    cname = CITIES[c]
    pat = r'(?i)\bin\s+(%s|kozhikode|bengaluru)\b' % cname
    if not re.search(pat, r['title']):
        bad_t.append((r['url'], r['title']))
    if not any(re.search(pat, h) for h in r['h1']):
        bad_h.append((r['url'], r['h1']))
print('city pages whose title lacks "in {City}":', bad_t)
print('city pages whose H1 lacks "in {City}":', bad_h)
sales = [r for r in rows if r['kind'] in ('home', 'root', 'hub', 'hub2') or r['kind'].startswith('city:')]
print('sales pages (home+root+hubs+services+gallery+city):', len(sales))
print('  with all 4 testimonials:', sum(r['testi'] for r in sales))
print('  with empty case-study block:', sum(r['cs_empty'] for r in sales), ' with any case-studies section:', sum(r['cs_any'] for r in sales))
print('  sales pages without empty block:', [r['url'] for r in sales if not r['cs_empty']])
print('  sales pages with any video embed/mp4:', [(r['url'], r['vids']) for r in sales if r['vids']])
aiv = [r for r in rows if re.search(r'ai-video-production|explainer', r['url'])]
print('AI video / explainer pages and video counts:', [(r['url'].replace('https://www.spiderworks.in', ''), r['vids']) for r in aiv])
rat = [(r['url'].replace('https://www.spiderworks.in', ''), r['ratings'], r['counts']) for r in rows if r['ratings']]
print('pages with ratingValue in markup:', len(rat))
for x in rat:
    print('   ', x)
