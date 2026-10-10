#!/usr/bin/env python3
"""Per-query composition of the DuckDuckGo top 10s in serp.csv, with the Keyword Planner volumes of 9 Oct 2026.
Usage: python3 -I serp_stats.py <base_dir> <volumes-logistics.csv>"""
import csv, re, statistics, sys, collections, json
B, VOL = sys.argv[1], sys.argv[2]
rows = [r for r in csv.DictReader(open(f'{B}/serp.csv', encoding='utf-8')) if r['source'].startswith('DuckDuckGo')]
vol = {r['keyword']: r for r in csv.DictReader(open(VOL, encoding='utf-8'))}
# KP phrase for each query (exact where measured; the closest measured wording otherwise; '' = not in the 184)
KP = {
 'logistics marketing agency dubai': 'logistics marketing agency in dubai', 'logistics company marketing agency in uae': 'logistics marketing agency in uae',
 'digital marketing for logistics companies uae': 'digital marketing for logistics companies in uae', 'digital marketing for logistics companies in dubai': 'digital marketing for logistics companies in dubai',
 'logistics digital marketing agency dubai': 'logistics digital marketing agency in dubai', 'logistics branding agency dubai': 'logistics branding agency in dubai',
 'creative agency for logistics company dubai': 'logistics creative agency in dubai', 'logistics website design dubai': 'logistics website design in dubai',
 'logistics company website development uae': 'logistics website development company in uae', 'logistics company website designing and development agency in uae': 'logistics website development company in uae',
 'logistics app development company dubai': 'logistics app development company in dubai', 'courier website design dubai': 'courier website design in dubai',
 'freight forwarding website design uae': 'freight forwarder website design in uae', 'freight forwarding marketing': 'freight forwarding marketing',
 'courier company marketing': 'courier company marketing', 'seo for logistics companies': 'seo for logistics companies', 'marketing for freight forwarders': 'marketing for freight forwarders',
 'digital marketing for logistics companies': 'digital marketing for logistics companies', 'logistics marketing agency': 'logistics marketing agency',
 'digital marketing service for logistics company': 'digital marketing for logistics companies', 'logistics website design': 'logistics website design',
 'logistics branding agency': 'logistics branding agency', 'courier app development': 'courier app development', 'logistics corporate video production dubai': 'logistics video production in dubai',
 'social media marketing for logistics companies': 'social media marketing for logistics companies', 'linkedin marketing for logistics companies': 'linkedin marketing for logistics companies',
 'freight forwarder lead generation': 'freight forwarder lead generation', 'logistics digital marketing agency india': 'logistics digital marketing agency in india',
 'logistics website design india': 'logistics website design in india', 'logistics marketing': 'logistics marketing', 'logistics website': 'logistics website',
 'logistics app development company': 'logistics app development company', 'logistics software development company': 'logistics software development company',
 'logistics logo design': 'logistics logo design', 'logistics branding': '', 'website for logistics': '', 'logistics company website design': 'logistics company website design',
 'logistics company profile design': 'logistics company profile design', 'marketlube zajel': '',
 'logistics marketing agency in uae': 'logistics marketing agency in uae', 'digital marketing for logistics companies in uae': 'digital marketing for logistics companies in uae',
 'freight forwarder website design': 'freight forwarder website design', 'logistics marketing agency in india': 'logistics marketing agency in india',
 'cargo company marketing': 'cargo company marketing', 'digital marketing agency for logistics companies': 'digital marketing for logistics companies',
 'website design for logistics companies': 'logistics company website design', 'logistics software development company in india': 'logistics software development company in india',
 'logistics software development company in dubai': 'logistics software development company in dubai'}
DISC = {'logistics branding': ('100-1K (Discover)', '10-100 (Discover)'), 'website for logistics': ('100-1K (Discover)', '10-100 (Discover)')}

def ctry(c):
    c = c.lower()
    uae = bool(re.search(r'uae|dubai|sharjah|abu dhabi|ras al khaimah|jlt|deira|\+971', c))
    ind = bool(re.search(r'india|\+91|kerala|thane|noida|delhi|jaipur|ahmedabad|mumbai|hyderabad|chandigarh|lucknow|mohali|bengaluru|gurugram|calicut', c))
    if uae and ind: return 'UAE+India'
    if uae: return 'UAE'
    if ind: return 'India'
    if re.search(r'\bus\b|usa|united states|florida|chicago|miami|las vegas|new york|\+1', c): return 'US'
    if re.search(r'\buk\b|london|\+44|wolverhampton', c): return 'UK'
    if c in ('', 'n/a', 'platform') or 'not stated' in c: return 'not stated/platform'
    return 'other'

FAM = {'industry page': 'agency page', 'niche service page': 'agency page', 'specialist home': 'specialist', 'specialist page': 'specialist',
       'programmatic page': 'programmatic', 'guide': 'guide', 'list': 'list/directory', 'directory': 'list/directory', 'gallery': 'gallery/tool/template',
       'tool': 'gallery/tool/template', 'generic home': 'generic agency page', 'generic service page': 'generic agency page',
       'logistics company home (navigational)': 'logistics firm (navigational)', 'contact page': 'specialist', 'portfolio item': 'agency page',
       'vendor page': 'other', 'news': 'other', 'company profile': 'other', 'job listing': 'other', 'stats page': 'other', 'course': 'other',
       'productised offer': 'agency page', 'social profile': 'other', 'social post': 'other', 'brand site': 'other', 'our home page': 'other', 'forum post': 'other'}
out = []
byq = collections.OrderedDict()
for r in rows:
    byq.setdefault((r['query_id'], r['query'], r['region']), []).append(r)
for (qid, q, reg), rs in byq.items():
    rs = [r for r in rs if int(r['position']) <= 10]
    fam = collections.Counter(FAM.get(r['page_type'], r['page_type'] or '?') for r in rs)
    cc = collections.Counter(ctry(r['country_as_stated']) for r in rs)
    sp = collections.Counter(r['logistics_specificity_0_3'] or '?' for r in rs)
    named = [r for r in rs if r['named_logistics_proof'] and re.search(r'named logistics client|Aramex|Relybond|Saifast|Seven Seas|CEVA|Saccon|Logibids|Turno|Maersk Line|Emirates Logistics', r['named_logistics_proof'])]
    anyfig = [r for r in rs if r['figures_on_page'] and not r['figures_on_page'].startswith('0')]
    prices = [r for r in rs if r['prices_on_page']]
    faq = [r for r in rs if r['faq_schema_questions'] and r['faq_schema_questions'] != '0']
    words = [int(r['words']) for r in rs if r['words'] and r['words'].isdigit() and int(r['words']) > 50]
    k = KP.get(q, '')
    v = vol.get(k)
    if q in DISC:
        kin, kae = DISC[q]
    elif v:
        kin, kae = v['india'], v['uae']
    else:
        kin, kae = '-', '-'
    out.append({'qid': qid, 'query': q, 'region': reg, 'kp_phrase': k, 'kp_india': kin, 'kp_uae': kae, 'n': len(rs),
                'top3': ' ; '.join(r['domain'] for r in sorted(rs, key=lambda x: int(x['position']))[:3]),
                'fam': dict(fam), 'ctry': dict(cc), 'sp3': sp.get('3', 0), 'sp2': sp.get('2', 0), 'sp01': sp.get('0', 0) + sp.get('1', 0), 'spq': sp.get('unknown', 0) + sp.get('?', 0) + sp.get('n/a', 0),
                'named': len(named), 'named_list': ' ; '.join(f"{r['domain']}#{r['position']}" for r in named), 'fig': len(anyfig), 'prices': len(prices), 'faq': len(faq),
                'median_words': int(statistics.median(words)) if words else ''})
json.dump(out, open(f'{B}/data/serp-stats.json', 'w', encoding='utf-8'), indent=1)
for o in out:
    print(f"{o['qid']:>3} {o['query'][:52]:52} {o['region']} KP IN {o['kp_india']:>6} UAE {o['kp_uae']:>6} | sp3 {o['sp3']} sp2 {o['sp2']} sp01 {o['sp01']} ? {o['spq']} | named {o['named']} fig {o['fig']} price {o['prices']} faq {o['faq']} | med {o['median_words']}")
    print('      fam', o['fam'], '| ctry', o['ctry'])
