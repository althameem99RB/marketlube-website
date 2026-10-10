#!/usr/bin/env python3
"""Collect the top-10 URLs of queries 40-53 (ddg-results-3.csv) and of the parallel step's D1-D17 run
(raw/serp/ddg/results.jsonl), map them to existing page ids (urls.tsv), and list the new ones to fetch.
Pages that need no fetch (navigational logistics-company homepages, template/tool/gallery marketplaces,
social and job sites) are classified from URL and title only.
Usage: python3 -I new_urls.py <base_dir>"""
import csv, json, os, re, sys, urllib.parse
B = sys.argv[1]
D = os.path.join(B, 'data')
def norm(u):
    p = urllib.parse.urlparse(u.strip())
    net = p.netloc.lower().replace('www.', '')
    path = p.path.rstrip('/')
    return net + path + (('?' + p.query) if p.query else '')
known = {}
for line in open(os.path.join(D, 'urls.tsv'), encoding='utf-8'):
    n, u, where = line.rstrip('\n').split('\t')
    known[norm(u)] = (n, u)
serp = []
for r in csv.DictReader(open(os.path.join(D, 'ddg-results-3.csv'), encoding='utf-8')):
    if int(r['pos']) <= 10:
        serp.append({'qid': r['id'], 'query': r['query'], 'region': r['region'], 'fetched': r['fetched'], 'pos': int(r['pos']), 'url': r['url'], 'title': r['title'], 'src': 'ddg3'})
for line in open(os.path.join(B, 'raw/serp/ddg/results.jsonl'), encoding='utf-8'):
    d = json.loads(line)
    ts = d['read'].replace('T', ' ').replace('+05:30', ' IST')
    for i, (t, u) in enumerate(d['results'][:10], 1):
        serp.append({'qid': d['id'], 'query': d['query'], 'region': d['region'], 'fetched': ts, 'pos': i, 'url': u, 'title': t, 'src': 'ddgD'})
NOFETCH = re.compile(r'linkedin\.com|pinterest\.|behance\.net|dribbble\.com|indeed\.com|facebook\.com|instagram\.com|themeforest\.net|vecteezy\.com|pikbest\.com|'
                     r'template\.net|sampletemplates\.com|envato\.com|magnific\.com|designevo\.com|freelogodesign\.org|turbologo\.com|looka\.com|logodesign\.net|'
                     r'design\.com/(maker|website-builder)|motocms\.com|designcrowd\.com|zajel\.com|marketlube\.in|zajelai\.com|clutch\.co|goodfirms\.co|'
                     r'xchange\.avixa\.org|iata\.org')
NAV = {'mahindralogistics.com', 'omlogisticssupplychain.com', 'atlaslogistics.co.in', 'allcargologistics.com', 'apllogistics.com', 'delhivery.com',
       'sjlogistics.co.in', 'ekartlogistics.in', 'safexpress.com', 'tigerlogistics.in', 'xpo.com', 'fedex.com', 'ups.com', 'cevalogistics.com',
       'ryder.com', 'sekologistics.com', 'trukky.com', 'cmsfreight.com'}
new, seen = [], {}
nid = 301
for s in serp:
    k = norm(s['url'])
    dom = urllib.parse.urlparse(s['url']).netloc.lower().replace('www.', '')
    if k in known:
        s['page_id'] = known[k][0]
        continue
    if k in seen:
        s['page_id'] = seen[k]
        continue
    if dom in NAV or NOFETCH.search(s['url']):
        s['page_id'] = ''
        s['nofetch'] = 'navigational logistics company site' if dom in NAV else 'not fetched (platform, template, social, job or brand site)'
        continue
    pid = f'p{nid}'
    nid += 1
    seen[k] = pid
    s['page_id'] = pid
    new.append((pid, s['url']))
where = {}
for s in serp:
    if s.get('page_id'):
        where.setdefault(s['page_id'], []).append(f"{s['qid']}#{s['pos']}")
with open(os.path.join(D, 'urls-3.tsv'), 'w', encoding='utf-8') as f:
    for pid, u in new:
        f.write(f"{pid}\t{u}\t{','.join(where[pid])}\n")
json.dump(serp, open(os.path.join(D, 'serp-3.json'), 'w', encoding='utf-8'), indent=0, ensure_ascii=False)
print('serp rows', len(serp), 'new pages to fetch', len(new))
print('already read', sum(1 for s in serp if s.get('page_id') and not s['page_id'].startswith('p3')))
print('no fetch', sum(1 for s in serp if s.get('nofetch')))
