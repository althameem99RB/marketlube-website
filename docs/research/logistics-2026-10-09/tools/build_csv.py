#!/usr/bin/env python3
"""Join the DuckDuckGo top 10s, the page signals, the manual classification and the template test into serp.csv.
Usage: python3 -I build_csv.py <data_dir> <out_csv>"""
import csv, os, re, sys, urllib.parse

D = sys.argv[1]
OUT = sys.argv[2]

serp = list(csv.DictReader(open(os.path.join(D, 'ddg-results.csv'), encoding='utf-8')))
sig = {r['url']: r for r in csv.DictReader(open(os.path.join(D, 'pages-signals.csv'), encoding='utf-8'))}
ids = {}
for line in open(os.path.join(D, 'urls.tsv'), encoding='utf-8'):
    n, u, where = line.rstrip('\n').split('\t')
    ids[u] = n
cls = {r['id']: r for r in csv.DictReader(open(os.path.join(D, 'classify.tsv'), encoding='utf-8'), delimiter='\t')}
ov = {}
for r in csv.DictReader(open(os.path.join(D, 'overlap.tsv'), encoding='utf-8'), delimiter='\t'):
    pid, kind = r['id'].split('~', 1)
    sib = r['sibling_url'].replace('https://', '').replace('www.', '')
    ov.setdefault(pid, []).append(f"{r['shared_beyond_home_pct']}% of its text (beyond home-page boilerplate) is also on {sib} [{kind}]")
# p049 is the Abu Dhabi copy tested from p041's side
ov.setdefault('p049', []).append('98.7% shared with its Dubai twin (codingclave.com/uae/website-for/logistics-in-dubai) [city]')
ov.setdefault('p054', []).append('3.5% shared with its twin p048 (mistsolutions.ae, logistics company page) [same site, near-identical query]')
ov.setdefault('p072', []).append('0.3% shared with bdazzil.digital freight forwarding page beyond boilerplate [other domain]')
ov.setdefault('p074', []).append('7.4% shared with designerselim.com courier page [niche]')
ov.setdefault('p068', []).append('9.6% shared with designerselim.com courier web design page [same niche]')
ov.setdefault('p217', []).append('61.7% shared with vedmint.com courier UAE page [niche + country]')
ov.setdefault('p218', []).append('1.3% shared with codingclave.com UAE logistics page [country]')
ov.setdefault('p020', []).append('11.3% shared with brandstory.ae supply chain marketing page [service]')
ov.setdefault('p045', []).append('26% shared with brandsurge.ae logistics marketing page [service]')
ov.setdefault('p071', []).append('20.8% shared with bdazzil.design courier page [niche]')

LINKEDIN = {
    'pulse/top-10-transportation-logistics-app': ('list', 'user post on LinkedIn', '1', 'n/a', 'LinkedIn Pulse "top 10" list; not read (LinkedIn blocks scripted reads)'),
    'pulse/top-10-logistics-mobile-app': ('list', 'user post on LinkedIn', '1', 'n/a', 'LinkedIn Pulse "top 10" list; not read'),
    'pulse/how-build-marketing-strategy-freight': ('guide', 'user post on LinkedIn', '2', 'n/a', 'LinkedIn Pulse article; not read'),
    'company/logistics-marketing-agency': ('company profile', 'LinkedIn company page', 'unknown', 'n/a', 'LinkedIn company page named "Logistics Marketing Agency"; not read'),
    'pulse/social-media-marketing-strategies-logistics': ('guide', 'user post on LinkedIn', '2', 'n/a', 'LinkedIn Pulse article; not read'),
    'company/marketing-for-logistics': ('company profile', 'LinkedIn company page', 'unknown', 'n/a', 'LinkedIn company page "Marketing For Logistics"; not read'),
    'pulse/how-i-market-3pl-services': ('guide', 'user post on LinkedIn', '2', 'n/a', 'LinkedIn Pulse article; not read'),
}

COLS = ['query_id', 'query', 'region', 'source', 'checked_ist', 'position', 'url', 'domain', 'country_as_stated', 'page_type',
        'serp_title', 'page_title', 'h1', 'words', 'logistics_terms', 'logistics_specificity_0_3', 'template_test',
        'named_logistics_proof', 'figures_on_page', 'prices_on_page', 'schema_types', 'faq_schema_questions', 'fetch_status', 'note', 'page_id']

out = []
for r in serp:
    u = r['url']
    n = ids.get(u, '')
    s = sig.get(u, {})
    c = cls.get(n, {})
    row = {k: '' for k in COLS}
    row.update({'query_id': r['id'], 'query': r['query'], 'region': r['region'], 'source': 'DuckDuckGo html (Bing index)',
                'checked_ist': r['fetched'], 'position': r['pos'], 'url': u,
                'domain': urllib.parse.urlparse(u).netloc.replace('www.', ''), 'serp_title': r['title'], 'page_id': n})
    if 'linkedin.com' in u:
        for k, v in LINKEDIN.items():
            if k in u:
                row.update({'page_type': v[0], 'country_as_stated': v[1], 'logistics_specificity_0_3': v[2], 'named_logistics_proof': v[3],
                            'note': v[4], 'fetch_status': 'not requested'})
        out.append(row)
        continue
    st = s.get('status', '')
    row['fetch_status'] = st if st else 'missing'
    if c:
        row.update({'page_type': c['page_type'], 'country_as_stated': c['country_as_stated'], 'logistics_specificity_0_3': c['specificity'],
                    'named_logistics_proof': c['proof'], 'note': c['note']})
    if st == '200':
        aed, inr, usd = s.get('aed', ''), s.get('inr', ''), s.get('usd', '')
        prices = ' | '.join(x for x in [f'AED: {aed}' if aed else '', f'INR: {inr}' if inr else '', f'USD: {usd}' if usd else ''] if x)
        row.update({'page_title': s.get('title', ''), 'h1': s.get('h1', ''), 'words': s.get('words', ''), 'logistics_terms': s.get('deep_n', ''),
                    'figures_on_page': (s.get('figures_n', '0') + (': ' + s.get('figures', '')[:200] if s.get('figures') else '')),
                    'prices_on_page': prices[:240], 'schema_types': s.get('schema_types', ''), 'faq_schema_questions': s.get('faq_q', '')})
    row['template_test'] = ' ; '.join(ov.get(n, []))
    out.append(row)

# Searches DuckDuckGo did not answer (it stopped at request 30): the session's web search tool, US index, titles only
for line in list(csv.DictReader(open(os.path.join(D, 'websearch.tsv'), encoding='utf-8'), delimiter='\t')):
    q = line['query']
    if q not in ('digital marketing for logistics companies kerala', 'logistics marketing agency kerala', 'digital marketing for logistics companies calicut',
                 'logistics company website design kerala', 'digital marketing for logistics companies in india', 'marketlube zajel case study'):
        continue
    u = line['url']
    dom = urllib.parse.urlparse(u).netloc.replace('www.', '') if u.startswith('http') else ''
    pt, sp, note = '', '', 'not fetched; classified from URL and title'
    if 'irpr.agency' in u:
        pt, sp, note = 'programmatic page', '1', 'one of a city x industry set (Kochi, Kozhikode, Thiruvananthapuram, Hyderabad, Mumbai, Indore...); not fetched'
    elif 'krowdbase.com' in u:
        pt, sp, note = 'list', '1', 'auto-generated "best ... companies in Kerala" list; not fetched'
    elif 'lovable.app' in u:
        pt, sp, note = 'programmatic page', '1', 'Bangalore-area industry pages on a lovable.app subdomain; not fetched'
    elif 'oyova.com' in u or 'wildnettechnologies' in u or 'sgstechnologies' in u or 'sabpaisa' in u or 'uamaster' in u:
        pt, sp = 'guide', '2'
    elif 'indiainfoline' in u:
        pt, sp = 'news', '1'
    elif 'jobs' in u or 'semesteria' in u:
        pt, sp = 'job listing', '0'
    elif 'semrush' in u:
        pt, sp = 'directory', '1'
    elif 'beststartup' in u:
        pt, sp = 'list', '0'
    elif 'wisoftsolutions' in u:
        pt, sp = 'industry page', 'unknown'
    elif 'indiamart' in u:
        pt, sp = 'directory', '0'
    elif 'freeflarum' in u:
        pt, sp = 'forum post', '1'
    row = {k: '' for k in COLS}
    row.update({'query_id': {'digital marketing for logistics companies kerala': '31', 'logistics marketing agency kerala': '32',
                             'digital marketing for logistics companies calicut': '31b', 'logistics company website design kerala': '33',
                             'digital marketing for logistics companies in india': '30', 'marketlube zajel case study': '37'}[q],
                'query': q, 'region': 'US index (tool default)', 'source': 'WebSearch tool (US index), titles only', 'checked_ist': '2026-10-09 about 13:20 to 13:45 IST',
                'position': line['pos'], 'url': u, 'domain': dom, 'serp_title': line['title'], 'page_type': pt, 'logistics_specificity_0_3': sp,
                'fetch_status': 'not requested', 'note': note})
    out.append(row)

with open(OUT, 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=COLS)
    w.writeheader()
    w.writerows(out)
print(len(out), 'rows')
