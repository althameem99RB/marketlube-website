#!/usr/bin/env python3
"""serp.csv v2: the first run's rows (kept as written, 9 Oct 13:46 IST) plus queries 40-53 (DuckDuckGo, 14:14-14:16 IST),
the parallel step's D1-D17 reads (DuckDuckGo, 13:17-13:29 IST, raw/serp/ddg/results.jsonl) and WebSearch rows (US index, titles only).
Usage: python3 -I build_csv_v2.py <base_dir>"""
import csv, json, os, re, sys, urllib.parse
B = sys.argv[1]
D = os.path.join(B, 'data')
old = list(csv.DictReader(open(os.path.join(D, 'serp-v1-backup.csv'), encoding='utf-8')))
COLS = list(old[0].keys())
sig = {}
for f in ('pages-signals.csv', 'pages-signals-3.csv'):
    for r in csv.DictReader(open(os.path.join(D, f), encoding='utf-8')):
        sig[r['n']] = r
cls = {}
for f in ('classify.tsv', 'classify-3.tsv'):
    for r in csv.DictReader(open(os.path.join(D, f), encoding='utf-8'), delimiter='\t'):
        cls[r['id']] = r
tmpl = {}
for r in old:
    if r['page_id'] and r['template_test']:
        tmpl[r['page_id']] = r['template_test']
for r in csv.DictReader(open(os.path.join(D, 'overlap-3.tsv'), encoding='utf-8'), delimiter='\t'):
    pid, kind = r['id'].split('~', 1)
    sib = r['sibling_url'].replace('https://', '').replace('www.', '')
    tmpl[pid] = f"{r['shared_beyond_home_pct']}% of its text (beyond home-page boilerplate) is also on {sib} [{kind}]"
LINKEDIN_OLD = {r['url']: r for r in old if 'linkedin.com' in r['url']}
NAVC = {'mahindralogistics.com': 'India', 'omlogisticssupplychain.com': 'India', 'atlaslogistics.co.in': 'India', 'allcargologistics.com': 'India',
        'apllogistics.com': 'global (APL Logistics)', 'delhivery.com': 'India', 'sjlogistics.co.in': 'India', 'ekartlogistics.in': 'India',
        'safexpress.com': 'India', 'tigerlogistics.in': 'India', 'xpo.com': 'US', 'fedex.com': 'US', 'ups.com': 'US', 'cevalogistics.com': 'France (CEVA)',
        'ryder.com': 'US', 'sekologistics.com': 'US', 'trukky.com': 'India', 'cmsfreight.com': 'not stated'}


def nofetch(u, title):
    dom = urllib.parse.urlparse(u).netloc.lower().replace('www.', '')
    if dom in NAVC:
        return ('logistics company home (navigational)', NAVC[dom], 'n/a', 'n/a', 'a logistics firm\'s own site: the searcher wants a logistics company, not an agency; not fetched')
    if 'linkedin.com' in u:
        if '/company/' in u:
            return ('company profile', 'LinkedIn company page', 'unknown', 'n/a', 'not read (LinkedIn blocks scripted reads)')
        if '/posts/' in u:
            return ('social post', 'LinkedIn post', 'n/a', 'n/a', 'not read')
        return ('list', 'user post on LinkedIn', '1', 'n/a', 'LinkedIn Pulse post; not read')
    if 'indeed.com' in u:
        return ('job listing', 'India (Indeed)', '0', 'n/a', 'logistics marketing jobs in Kochi; not fetched')
    if re.search(r'facebook\.com|instagram\.com', u):
        return ('social profile', 'n/a', 'n/a', 'n/a', 'not fetched')
    if re.search(r'clutch\.co|goodfirms\.co', u):
        return ('directory', 'US platform (Clutch)' if 'clutch' in u else 'India-based platform (GoodFirms)', '2', 'not read', 'not read: these platforms answer scripts with HTTP 403')
    if 'xchange.avixa.org' in u:
        return ('list', 'US platform (AVIXA community post)', 'unknown', 'not readable', 'user-generated top list behind a sign-in page')
    if 'iata.org' in u:
        return ('course', 'IATA', '2', 'n/a', 'a cargo marketing training course; not fetched')
    if re.search(r'zajel\.com|zajelai\.com', u):
        return ('brand site', 'UAE (ZAJEL)' if 'zajel.com/' in u or u.rstrip('/').endswith('zajel.com') else 'other (a different Zajel)', 'n/a', 'n/a', 'brand check; not fetched')
    if 'marketlube.in' in u:
        return ('our home page', 'India (Marketlube)', 'n/a', 'n/a', 'Bing shows our home page, not /case-studies/zajel, for this brand pair')
    if re.search(r'dribbble|behance|pinterest|themeforest|envato|vecteezy|pikbest|template\.net|sampletemplates|motocms|designcrowd|webflow\.com/made-in', u):
        return ('gallery', 'platform', '1', 'n/a', 'design gallery or template marketplace; not fetched')
    if re.search(r'designevo|magnific|design\.com/(maker|website-builder)|freelogodesign|turbologo|looka|logodesign\.net', u):
        return ('tool', 'platform', '1', 'n/a', 'DIY logo or website maker; not fetched')
    return ('', '', '', '', 'not fetched')


serp = json.load(open(os.path.join(D, 'serp-3.json'), encoding='utf-8'))
new = []
for s in serp:
    row = {k: '' for k in COLS}
    src = 'DuckDuckGo html (Bing index)' if s['src'] == 'ddg3' else 'DuckDuckGo html (Bing index), parallel step run'
    u = s['url']
    row.update({'query_id': s['qid'], 'query': s['query'], 'region': s['region'], 'source': src, 'checked_ist': s['fetched'], 'position': s['pos'],
                'url': u, 'domain': urllib.parse.urlparse(u).netloc.lower().replace('www.', ''), 'serp_title': s['title'], 'page_id': s.get('page_id', '')})
    pid = s.get('page_id', '')
    if pid:
        st = sig.get(pid, {})
        c = cls.get(pid, {})
        stt = st.get('status', '')
        row['fetch_status'] = stt if stt else ('not requested' if 'linkedin' in u else 'missing')
        if c:
            row.update({'page_type': c['page_type'], 'country_as_stated': c['country_as_stated'], 'logistics_specificity_0_3': c['specificity'],
                        'named_logistics_proof': c['proof'], 'note': c['note']})
        if stt == '200':
            aed, inr, usd = st.get('aed', ''), st.get('inr', ''), st.get('usd', '')
            prices = ' | '.join(x for x in [f'AED: {aed}' if aed else '', f'INR: {inr}' if inr else '', f'USD: {usd}' if usd else ''] if x)
            row.update({'page_title': st.get('title', ''), 'h1': st.get('h1', ''), 'words': st.get('words', ''), 'logistics_terms': st.get('deep_n', ''),
                        'figures_on_page': (st.get('figures_n', '0') + (': ' + st.get('figures', '')[:200] if st.get('figures') else '')),
                        'prices_on_page': prices[:240], 'schema_types': st.get('schema_types', ''), 'faq_schema_questions': st.get('faq_q', '')})
        row['template_test'] = tmpl.get(pid, '')
        if 'linkedin.com' in u and u in LINKEDIN_OLD:
            o = LINKEDIN_OLD[u]
            for k in ('page_type', 'country_as_stated', 'logistics_specificity_0_3', 'named_logistics_proof', 'note', 'fetch_status'):
                row[k] = o[k]
    else:
        pt, ctry, sp, proof, note = nofetch(u, s['title'])
        if 'linkedin.com' in u and u in LINKEDIN_OLD:
            o = LINKEDIN_OLD[u]
            pt, ctry, sp, proof, note = o['page_type'], o['country_as_stated'], o['logistics_specificity_0_3'], o['named_logistics_proof'], o['note']
        row.update({'page_type': pt, 'country_as_stated': ctry, 'logistics_specificity_0_3': sp, 'named_logistics_proof': proof, 'note': note,
                    'fetch_status': 'not requested'})
    new.append(row)

WS = [
    ('W1', 'digital marketing for logistics companies', [
        ('https://returnonnow.com/2022/05/digital-marketing-for-logistics-companies/', 'digital marketing for logistics companies', 'guide'),
        ('https://returnonnow.com/?p=23133', 'Digital Marketing for Logistics Companies', 'guide'),
        ('https://www.oyova.com/?p=33716', 'Digital Marketing for Logistics Companies | Transportation', 'guide'),
        ('https://www.windmillstrategy.com/top-5-tips-for-digital-marketing-for-logistics-companies/', 'Top 5 Digital Marketing Tips for Logistics Companies', 'guide'),
        ('https://www.oyova.com/blog/digital-marketing-for-logistics-companies/', 'Digital Marketing for Logistics Companies | Transportation', 'guide'),
        ('https://uamaster.com/courier-shipping-services/', 'Digital marketing for logistics, transport and postal companies', 'industry page'),
        ('https://www.webfx.com/industries/professional-services/transportation-and-logistics', 'transportation and logistics', 'industry page'),
        ('https://emulent.com/?p=90666', 'Digital Marketing Strategy For Logistics Companies To Grow Your Brand', 'guide'),
        ('https://www.marceldigital.com/industries/logistics', 'Digital Marketing for Logistics Companies', 'industry page')]),
    ('W2', 'logistics marketing agency', [
        ('https://influencermarketinghub.com/logistics-marketing-agencies/', 'Best Logistics Marketing Agencies Steering the Course of Future Success', 'list'),
        ('https://fronetics.com/logistics-marketing-agency/', 'work with a logistics marketing agency', 'specialist page'),
        ('https://www.stackmatix.com/blog/logistics-marketing-agency', 'logistics marketing agency', 'guide'),
        ('https://www.mexc.com/news/290231', 'www.mexc.com', 'news'),
        ('https://influencermarketinghub.com/br/industry/logistics/', 'Best Logistics Marketing Agencies Steering the Course of Future Success', 'list'),
        ('https://influencermarketinghub.com/br/services/logistics/', 'Best Logistics Marketing Agencies Steering the Course of Future Success', 'list'),
        ('https://www.mexc.com/it-IT/news/290231', 'www.mexc.com', 'news'),
        ('https://agencypartner.com/logistics-go-to-marketing/', 'Go-To-Marketing for Logistics', 'specialist page'),
        ('https://www.turchette.com/logistics/', 'B2B Marketing Solutions: Logistics Industry', 'industry page')]),
    ('W3', 'logistics website design', [
        ('https://www.oyova.com/blog/logistics-website-design/', 'Logistics Website Design: Key Features for Success | Oyova', 'guide'),
        ('https://bookmark.freeflarum.com/d/3771-why-is-logistics-website-design-important', '3771 why is logistics website design important', 'forum post'),
        ('https://dribbble.com/services/68554-Logistics-Website-Design', 'Logistics Website | Design & Dev', 'gallery'),
        ('https://www.oyova.com/?p=33515', 'Logistics Website Design: Key Features for Success | Oyova', 'guide'),
        ('https://dribbble.com/services/68554-Logistics-Website-Design-Dev', 'Logistics Website | Design & Dev', 'gallery'),
        ('https://mywork.com.au/industry/website-design-for-logistics/', 'website design for logistics', 'niche service page'),
        ('https://weblium.com/templates/logistics-website-design-94', 'Logistics Website Design', 'tool'),
        ('https://cyberoptik.net/blog/best-logistics-website-designs', 'best logistics website designs', 'list'),
        ('https://207.174.28.205.sslip.io/services/68554-Logistics-Website-Design', 'Logistics Website Design', 'mirror')]),
    ('W4', 'digital marketing for logistics companies uae', [
        ('https://uamaster.com/courier-shipping-services/', 'Digital marketing for logistics, transport and postal companies', 'industry page'),
        ('https://fr.semrush.com/agencies/list/logistics-storage/united-arab-emirates/mid-business', 'Semrush Agency Partners', 'directory'),
        ('https://www.adsmehub.ae/en/explore/post-details/tips-to-keep-ahead-of-the-competition-in-the-highly-competitive-logistics-market', 'Tips to keep ahead of the competition in the highly competitive logistics market', 'guide'),
        ('https://www.oyova.com/blog/digital-marketing-for-logistics-companies/', 'Digital Marketing for Logistics Companies | Transportation', 'guide'),
        ('https://www.oyova.com/?p=33716', 'Digital Marketing for Logistics Companies | Transportation', 'guide'),
        ('https://welovesalt.com/mena/jobs/marketing/digital-marketing/marketing-manager-b2b-787815', 'Marketing Manager (B2B)', 'job listing'),
        ('https://agencies.semrush.com/fr/list/logistics-storage/united-arab-emirates/enterprise-business/', "Logo d'Agences partenaires Semrush", 'directory'),
        ('https://emulent.com/?p=90666', 'Digital Marketing Strategy For Logistics Companies To Grow Your Brand', 'guide'),
        ('https://www.krowdbase.com/top-seo-companies-for-transportation-companies-uae', 'Best SEO Companies for Transportation Companies in UAE 2026', 'list')]),
]
for qid, q, items in WS:
    for i, (u, t, pt) in enumerate(items, 1):
        row = {k: '' for k in COLS}
        row.update({'query_id': qid, 'query': q, 'region': 'US index (tool default)', 'source': 'WebSearch tool (US index), titles only',
                    'checked_ist': '2026-10-09 about 14:20 IST', 'position': i, 'url': u, 'domain': urllib.parse.urlparse(u).netloc.lower().replace('www.', ''),
                    'serp_title': t, 'page_type': pt, 'fetch_status': 'not requested', 'note': 'not fetched; classified from URL and title'})
        new.append(row)
with open(os.path.join(B, 'serp.csv'), 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=COLS)
    w.writeheader()
    w.writerows(old + new)
print('old', len(old), 'new', len(new), 'total', len(old) + len(new))
