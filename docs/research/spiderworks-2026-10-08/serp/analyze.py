#!/usr/bin/env python3
"""Build the footprint tables and statistics from ddg-summary.json and ddg-results.csv.

Usage: python3 -I analyze.py --out DIR   (DIR: the run folder parse_ddg.py wrote into)
Writes DIR/analysis-table.md (the per-query table) and DIR/analysis.json (the counts).
VOL (Keyword Planner, 7 Oct 2026) and GOOGLE_ML (Cowork's signed-in reads of 7 and 8 Oct 2026)
are the study's values: update them, with their dates, before quoting a new run.
"""
import csv, json, os, re, sys, urllib.parse
from collections import Counter, defaultdict

if len(sys.argv) < 3 or sys.argv[1] != '--out':
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ('-h', '--help') else 1)
BASE = os.path.abspath(sys.argv[2])
S = json.load(open(os.path.join(BASE, 'ddg-summary.json'), encoding='utf-8'))
R = list(csv.DictReader(open(os.path.join(BASE, 'ddg-results.csv'), encoding='utf-8')))

# Keyword Planner volumes (India / Kerala), 1 Sep 2025 to 31 Aug 2026, from
# docs/research/keyword-planner/2026-10-07/keyword_planner_india_kerala_2026-10-07.csv and discover-analysis.md
VOL = {
 'digital marketing agency in kerala': '1K to 10K / 1K to 10K',
 'best digital marketing agency in kerala': '1K to 10K / 1K to 10K',
 'digital marketing agency in calicut': '1K to 10K / 100 to 1K',
 'digital marketing agency in kochi': '1K to 10K / 1K to 10K',
 'digital marketing company in kerala': '1K to 10K / 1K to 10K',
 'seo company in kerala': '1K to 10K / 1K to 10K',
 'seo expert in kerala': '1K to 10K / 1K to 10K',
 'social media marketing agency in kerala': '100 to 1K / 100 to 1K',
 'performance marketing agency in kerala': '100 to 1K / 100 to 1K',
 'meta ads agency in kerala': 'no data',
 'branding agency in kerala': '100 to 1K / 100 to 1K',
 'web design company in kerala': '1K to 10K / 1K to 10K',
 'website development company in kerala': '100 to 1K / 100 to 1K',
 'web design company in calicut': '100 to 1K / 100 to 1K',
 'ecommerce website development company in kerala': '10 to 100 / 10 to 100',
 'packaging design company in kerala': 'no data',
 'packaging design kerala': '10 to 100 / 10 to 100',
 'product packaging design': '1K to 10K / 100 to 1K',
 'label design': '1K to 10K / 100 to 1K',
 'product label design': '1K to 10K / 100 to 1K',
 'packaging design cost in india': '10 to 100 / 10 to 100',
 'fssai packaging regulations': '10 to 100 / 10 to 100',
 'video production company in kerala': '10 to 100 / 10 to 100',
 'video production company in calicut': '10 to 100 / 10 to 100',
 'ai video production company': '100 to 1K / 10 to 100',
 'ai video agency': '100 to 1K / 10 to 100',
 'saas explainer video': '100 to 1K / 10 to 100',
 'saas explainer video company': '10 to 100 / 10 to 100',
 'product explainer video': '10 to 100 / 10 to 100',
 'motion graphics video company': '10 to 100 / 10 to 100',
 'ai automation agency': '1K to 10K / 10 to 100',
 'ai automation company in kerala': 'no data',
 'ai workflow automation agency': '10 to 100 / 10 to 100',
 'crm development company in kerala': 'no data',
 'custom crm development': '100 to 1K / 10 to 100',
 'ai crm': '100 to 1K / 10 to 100',
 'erp software company in kerala': '10 to 100 / 10 to 100',
 'ai erp': '100 to 1K / 10 to 100',
 'custom software development company in kerala': 'no data',
 'mobile app development company in kerala': '100 to 1K / 100 to 1K',
 'marketing consultant in kerala': '10 to 100 / 10 to 100',
 'digital marketing consultant in kerala': '100 to 1K / 100 to 1K',
 'business consultant in kerala': '100 to 1K / 100 to 1K',
 'ai consultant in kerala': 'no data',
 'education marketing agency': '100 to 1K / 10 to 100',
 'digital marketing for educational institutions': '100 to 1K / 10 to 100',
 'digital marketing for schools': '100 to 1K / 10 to 100',
 'marketing for colleges': '100 to 1K / 10 to 100',
 'digital marketing for universities': '100 to 1K / 10 to 100',
 'education marketing agency in kerala': 'no data',
 'student lead generation': '10 to 100 / 10 to 100',
 'study abroad lead generation': '10 to 100 / 10 to 100',
}

# Google India positions for marketlube.in recorded by Claude Cowork in the founder's signed-in Chrome
# (docs/research/cowork-report-2026-10-07.md and cowork-report-2026-10-08.md). Personalised, Kozhikode.
GOOGLE_ML = {
 'education marketing agency in kerala': '#1 /industries/education (8 Oct; query typed without "in")',
 'packaging design company in kerala': '#6 /services/packaging-design (7 and 8 Oct)',
 'packaging design company in calicut': '#19 (8 Oct; query typed without "in")',
 'product label design': 'not in top 50 (8 Oct)',
 'web design company in calicut': 'not in top 50 (8 Oct)',
 'web design company in kerala': 'not in top 50 (8 Oct)',
 'digital marketing consultant in kerala': 'not in top 50 (8 Oct)',
 'seo expert in kerala': 'not in top 50 (8 Oct)',
 'digital marketing agency in calicut': 'not in top 50 (8 Oct)',
 'ai video production company in kerala': 'not in top 39, CAPTCHA (8 Oct; typed without "in")',
 'packaging design kerala': 'GSC average position 27 (2 to 7 Oct)',
 'video production company in calicut': 'GSC average position 19.5 (2 to 7 Oct)',
}

SW_OFFICE = {'kochi', 'kozhikode', 'pune', 'dubai', 'birmingham'}


def path(u):
    p = urllib.parse.urlparse(u).path
    return p if p else '/'


ok = [x for x in S if x.get('status') == 'ok']
n = len(ok)
out = []
stats = {}

# ---------- per-query table ----------
out.append('| # | Query | KP India / Kerala | SpiderWorks (DDG pos) | SpiderWorks URL | Page type | marketlube.in (DDG pos) | Google India, marketlube.in (Cowork) |')
out.append('|---|---|---|---|---|---|---|---|')
for x in ok:
    q = x['query']
    sw = x['spiderworks']
    if sw:
        swpos = ', '.join('#%d' % s['pos'] for s in sw)
        swurl = '<br>'.join(f"`{path(s['url'])}`" + ('' if s['domain'] == 'spiderworks.in' else f" ({s['domain']})") for s in sw)
        swtype = '<br>'.join(s['type'] for s in sw)
    else:
        swpos, swurl, swtype = 'not in top 20', '', ''
    ml = x['marketlube']
    mlc = ', '.join(f"#{m['pos']} `{path(m['url'])}`" for m in ml) if ml else 'not in top 20'
    out.append(f"| {x['id']} | {q} | {VOL.get(q, 'not measured')} | {swpos} | {swurl} | {swtype} | {mlc} | {GOOGLE_ML.get(q, '')} |")
table = '\n'.join(out)

# ---------- counts ----------
def cnt(cond, rows=ok):
    return sum(1 for x in rows if cond(x))

for label, rows in [('all', ok), ('B', [x for x in ok if x['group'] == 'B']),
                    ('EDU', [x for x in ok if x['group'] == 'EDU']), ('CITY', [x for x in ok if x['group'] == 'CITY'])]:
    stats[label] = dict(
        queries=len(rows),
        sw_top20=cnt(lambda x: x['sw_best'] is not None, rows),
        sw_top10=cnt(lambda x: x['sw_best'] is not None and x['sw_best'] <= 10, rows),
        sw_top3=cnt(lambda x: x['sw_best'] is not None and x['sw_best'] <= 3, rows),
        sw_first=cnt(lambda x: x['sw_best'] == 1, rows),
        ml_top20=cnt(lambda x: x['ml_best'] is not None, rows),
        ml_top10=cnt(lambda x: x['ml_best'] is not None and x['ml_best'] <= 10, rows),
    )

# URL types
app_types = Counter()
best_types = Counter()
for x in ok:
    for s in x['spiderworks']:
        app_types[s['type']] += 1
    if x['spiderworks']:
        best_types[x['spiderworks'][0]['type']] += 1
stats['sw_appearances'] = sum(app_types.values())
stats['sw_appearance_types'] = dict(app_types)
stats['sw_best_types'] = dict(best_types)
top10_app = Counter()
for x in ok:
    for s in x['spiderworks']:
        if s['pos'] <= 10:
            top10_app[s['type']] += 1
stats['sw_top10_appearance_types'] = dict(top10_app)

# city pages in cities without an office
no_office = []
city_pages = []
for x in ok:
    for s in x['spiderworks']:
        if s['type'] == 'city x service':
            city_pages.append((x['id'], x['query'], s['pos'], path(s['url']), s['city']))
            if s['city'] not in SW_OFFICE:
                no_office.append((x['id'], x['query'], s['pos'], path(s['url']), s['city']))
stats['city_page_rows'] = city_pages
stats['no_office_rows'] = no_office

# city-in-URL share for city-specific queries (market pattern)
city_rows = []
for x in ok:
    if x['place'] in ('kochi', 'calicut', 'kozhikode', 'bangalore', 'kerala'):
        city_rows.append((x['id'], x['query'], x['place'], x['city_in_url_top20'], x['results_total'] if x['results_total'] < 20 else 20))
stats['city_in_url'] = city_rows

# who else is everywhere: domains in top 10 across queries
dom10 = Counter()
dom20 = Counter()
for x in ok:
    seen10 = set(x['top10_domains'])
    for d in seen10:
        dom10[d] += 1
for r in R:
    pass
q_dom20 = defaultdict(set)
for r in R:
    q_dom20[r['domain']].add(r['id'])
for d, qs in q_dom20.items():
    dom20[d] = len(qs)
stats['top_domains_top10'] = dom10.most_common(25)
stats['top_domains_top20'] = dom20.most_common(25)

# lists and directories share in top 10
stats['lists_dirs_top10_avg'] = round(sum(x['lists_or_dirs_top10'] for x in ok) / max(n, 1), 2)

json.dump(stats, open(os.path.join(BASE, 'analysis.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
open(os.path.join(BASE, 'analysis-table.md'), 'w', encoding='utf-8').write(table + '\n')
print(json.dumps({k: v for k, v in stats.items() if k not in ('city_in_url',)}, indent=1, ensure_ascii=False)[:6000])
