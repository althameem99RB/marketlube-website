"""Feature check of saved logistics home pages (one GET each, 9 Oct 2026).

usage: python3 -I analyze_sites.py <sites.tsv> <dir with html + fetch-log.tsv> <out.csv>
Reads only the saved HTML. Detects links (never follows them).
"""
import sys, re, csv, html, json, os
from html.parser import HTMLParser
from urllib.parse import urlparse, urljoin

sites_tsv, d, out_csv = sys.argv[1], sys.argv[2], sys.argv[3]

class P(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text = []; self.skip = 0; self.links = []; self.cur = None
        self.forms = 0; self.inputs = []; self.scripts = []; self.ldjson = []; self.in_ld = False
        self.htmlattrs = {}; self.metas = []; self.alts = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html': self.htmlattrs = a
        if tag in ('script', 'style', 'noscript', 'svg'):
            self.skip += 1
            if tag == 'script':
                if a.get('src'): self.scripts.append(a.get('src'))
                if (a.get('type') or '').lower() == 'application/ld+json': self.in_ld = True; self.ldjson.append('')
        if tag == 'a':
            self.cur = {'href': a.get('href') or '', 'hreflang': a.get('hreflang') or '', 'text': ''}
            self.links.append(self.cur)
        if tag == 'link' and (a.get('rel') or '').lower() == 'alternate' and a.get('hreflang'):
            self.links.append({'href': a.get('href') or '', 'hreflang': a.get('hreflang'), 'text': '', 'alt': True})
        if tag == 'form': self.forms += 1
        if tag in ('input', 'select', 'textarea'):
            self.inputs.append(' '.join(str(a.get(k) or '') for k in ('name', 'id', 'placeholder', 'type', 'aria-label')).lower())
        if tag == 'meta': self.metas.append(a)
        if tag in ('img', 'source'):
            if a.get('alt'): self.alts.append(a.get('alt'))
            for k in ('src', 'data-src', 'data-lazy-src', 'srcset', 'data-srcset'):
                v = a.get(k) or ''
                if v and not v.startswith('data:'):
                    self.alts.extend(x.strip().split(' ')[0].split('/')[-1] for x in v.split(','))
    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'noscript', 'svg') and self.skip:
            self.skip -= 1
            if tag == 'script': self.in_ld = False
        if tag == 'a': self.cur = None
    def handle_data(self, data):
        if self.in_ld and self.ldjson: self.ldjson[-1] += data
        if self.skip: return
        self.text.append(data)
        if self.cur is not None: self.cur['text'] += data

COUNTRIES = ['india', 'kerala', 'pakistan', 'bangladesh', 'sri-lanka', 'srilanka', 'nepal', 'philippines', 'egypt', 'saudi', 'ksa', 'riyadh', 'jeddah', 'dammam',
             'oman', 'muscat', 'qatar', 'doha', 'kuwait', 'bahrain', 'jordan', 'lebanon', 'syria', 'iraq', 'yemen', 'sudan', 'kenya', 'uganda', 'tanzania', 'ethiopia',
             'nigeria', 'ghana', 'somalia', 'afghanistan', 'uk', 'london', 'usa', 'canada', 'australia', 'china', 'turkey', 'germany', 'europe', 'africa', 'russia',
             'uzbekistan', 'kazakhstan', 'iran', 'morocco', 'tunisia', 'algeria', 'libya', 'italy', 'france', 'spain', 'malaysia', 'indonesia', 'singapore',
             'hong-kong', 'japan', 'korea', 'vietnam', 'thailand', 'mumbai', 'delhi', 'chennai', 'hyderabad', 'bangalore', 'kochi', 'cochin', 'trivandrum', 'calicut', 'goa', 'gcc']
lane_re = re.compile(r'(?:^|[/_-])(?:to|from)[-_](' + '|'.join(COUNTRIES) + r')(?:[-_/.]|$)')
lane_re2 = re.compile(r'(?:^|[/_-])(' + '|'.join(COUNTRIES) + r')[-_](?:cargo|shipping|courier|freight)(?:[-_/.]|$)')
lane_re3 = re.compile(r'(?:cargo|shipping|courier|freight|parcel)[-_](?:service[s]?[-_])?(?:to|from)[-_]')

SERVICES = {
    'customs': r'custom[s]?[-_ ]?clearance|customs[-_ ]?broker|تخليص',
    'sea': r'sea[-_ ]?freight|ocean[-_ ]?freight|\bfcl\b|\blcl\b|شحن[ _-]?بحري',
    'air': r'air[-_ ]?freight|air[-_ ]?cargo|شحن[ _-]?جوي',
    'land': r'land[-_ ]?freight|road[-_ ]?freight|land[-_ ]?transport|trucking|\bftl\b|\bltl\b|شحن[ _-]?بري',
    'warehouse': r'warehous|storage|fulfil|مستودع|تخزين',
    'courier': r'courier|express[-_ ]?deliver|same[-_ ]?day|next[-_ ]?day|last[-_ ]?mile',
    'project': r'project[-_ ]?cargo|break[-_ ]?bulk|heavy[-_ ]?lift|oog',
    'moving': r'relocation|movers|moving|household|packers',
    'dg': r'dangerous[-_ ]?goods|hazardous|\bdgr?\b|imdg',
    'cold': r'cold[-_ ]?chain|temperature[-_ ]?controlled|reefer|pharma',
}

CERTS = {
    'FIATA': r'\bfiata\b', 'IATA': r'\biata\b', 'ISO': r'\biso\s?\d{4,5}|\biso[- ]certified|\biso\b', 'NAFL': r'\bnafl\b|national association of freight',
    'WCA': r'\bwca\b|wcaworld', 'AEO': r'\baeo\b|authori[sz]ed economic operator', 'JCtrans': r'jctrans', 'GLA': r'\bgla\b|global logistics alliance',
    'BRCGS': r'brcgs', 'TAPA': r'\btapa\b', 'CEIV': r'\bceiv\b', 'FMC/NVOCC': r'\bnvocc\b|\bfmc\b',
}
CHAT = r'tawk\.to|intercom|zendesk|livechat|crisp\.chat|tidio|freshchat|hs-scripts|hubspot|chatwoot|olark|drift\.com|smartsupp|jivosite|zoho.*salesiq|salesiq|wati\.io|getbutton|elfsight|whatsapp-widget|joinchat|click-to-chat|ht-ctc'

def find(rx, s):
    m = re.search(rx, s, re.I)
    return m.group(0) if m else ''

rows = []
log = {}
for line in open(os.path.join(d, 'fetch-log.tsv'), encoding='utf-8'):
    p = line.rstrip('\n').split('\t')
    log[p[0]] = p
for line in open(sites_tsv, encoding='utf-8'):
    key, url, qids = line.rstrip('\n').split('\t')
    fn = os.path.join(d, key.replace('/', '_').replace('.', '_') + '.html')
    raw = open(fn, encoding='utf-8', errors='replace').read()
    p = P()
    try:
        p.feed(raw)
    except Exception:
        pass
    text = re.sub(r'\s+', ' ', ' '.join(p.text))
    words = len(re.findall(r'\w+', text))
    final = log.get(key, [''] * 9)[-1]
    host = urlparse(final or url).netloc.lower().replace('www.', '')
    links = p.links
    hrefs = [l['href'] for l in links]
    low = raw.lower()
    tlow = text.lower()
    internal = []
    for l in links:
        h = l['href']
        if not h or h.startswith('#') or h.startswith('mailto:') or h.startswith('tel:') or h.startswith('javascript'):
            continue
        u = urljoin(final or url, h)
        if urlparse(u).netloc.lower().replace('www.', '') == host:
            internal.append((urlparse(u).path.lower(), (l.get('text') or '').strip().lower()))
    # Arabic
    lang = (p.htmlattrs.get('lang') or '').lower()
    ar_links = [l for l in links if (l.get('hreflang') or '').lower().startswith('ar') or re.search(r'(^|/)ar(/|$)|[?&]lang=ar|/ar-ae|/ar_ae', l['href'] or '', re.I) or re.search(r'العربية|عربي', l.get('text') or '')]
    arabic_chars = len(re.findall(r'[؀-ۿ]', text))
    arabic = 'yes' if (lang.startswith('ar') or ar_links or arabic_chars > 300) else 'no'
    arabic_how = ('html lang=ar' if lang.startswith('ar') else '') or ('hreflang/link' if ar_links else '') or ('arabic text' if arabic_chars > 300 else '')
    # quote, instant price
    quote = find(r'get (?:a |your |an )?(?:free |instant )?quote|request (?:a |for )?(?:free )?quote|free quote|instant quote|quick quote|get quotation|request quotation|عرض سعر|طلب عرض', text)
    if not quote:
        for l in links:
            t2 = (l.get('text') or '') + ' ' + (l.get('href') or '')
            if re.search(r'quote|quotation|عرض سعر|تسعير', t2, re.I):
                quote = 'link: ' + re.sub(r'\s+', ' ', t2).strip()[:40]; break
    instant = find(r'instant quote|instant price|rate calculator|shipping calculator|cost calculator|calculate (?:your )?(?:shipping|rate|cost|price)|freight calculator|price calculator|get instant|احسب|حاسبة|عرض سعر فوري', text)
    priced = find(r'(?:aed|dhs?|درهم)\s?\d+(?:\.\d+)?\s?(?:/|per)\s?kg|\d+(?:\.\d+)?\s?(?:aed|dhs?)\s?(?:/|per)\s?kg|starting (?:from|at) (?:aed|dhs?)\s?\d+|from (?:aed|dhs?)\s?\d+', text)
    # tracking
    tracking = find(r'track (?:your )?(?:shipment|parcel|cargo|order|package|consignment)|tracking number|\bawb\b|track & trace|track and trace|shipment tracking|cargo tracking|تتبع', text)
    track_input = any(re.search(r'track|awb|waybill|consignment', i) for i in p.inputs)
    track_link = any(re.search(r'track', pth + ' ' + t) for pth, t in internal)
    # whatsapp (detect only)
    wa = any(re.search(r'wa\.me|api\.whatsapp\.com|whatsapp://|web\.whatsapp\.com|chat\.whatsapp', h or '', re.I) for h in hrefs) or bool(re.search(r'wa\.me/|api\.whatsapp\.com', low))
    wa_plugin = bool(re.search(r'joinchat|ht-ctc|ht_ctc|click-to-chat|wa-widget|whatsapp-button|wp-whatsapp|qlwapp|wptwa|nta-wa', low))
    wa = wa or wa_plugin
    # phone
    phone = bool(re.search(r'\+\s?971|00971|\b0[45]\d[\s-]?\d{3}[\s-]?\d{4}\b|\b04[\s-]?\d{3}[\s-]?\d{4}\b|800[\s-]?\d{3,}', text)) or any((h or '').startswith('tel:') for h in hrefs)
    # chat widget
    chat = find(CHAT, ' '.join(p.scripts) + ' ' + low[:600000])
    # certifications (text and image alts)
    alltext = tlow + ' ' + ' '.join(a.lower() for a in p.alts)
    certs = [k for k, rx in CERTS.items() if re.search(rx, alltext, re.I)]
    # careers
    careers = any(re.search(r'career|jobs?\b|vacanc|join (?:our|the) team|hiring|وظائف', (pth + ' ' + t)) for pth, t in internal)
    # login/portal
    portal = any(re.search(r'login|log-in|sign-?in|portal|my-?account|customer-?area|client-?area', pth + ' ' + t) for pth, t in internal) or bool(re.search(r'customer portal|client portal|login|sign in', tlow))
    # blog
    blog = any(re.search(r'/blog|/news|/insight|/articles?/|/guides?/|/resources', pth) for pth, t in internal)
    # lanes
    lane_paths = sorted({pth for pth, t in internal if lane_re.search(pth) or lane_re2.search(pth) or lane_re3.search(pth)})
    lane_text = sorted({t for pth, t in internal if re.search(r'(?:cargo|shipping|courier|freight)\s+(?:service[s]?\s+)?(?:to|from)\s+\w+|\bto (?:india|pakistan|bangladesh|sri lanka|philippines|saudi|oman|qatar|kuwait|bahrain|egypt|nepal|uk|usa)\b', t)})
    # services
    svc_blob = ' '.join(pth + ' ' + t for pth, t in internal) + ' ' + tlow
    services = [k for k, rx in SERVICES.items() if re.search(rx, svc_blob, re.I)]
    # schema
    types = set()
    for blob in p.ldjson:
        for m in re.finditer(r'"@type"\s*:\s*(\[[^\]]*\]|"[^"]+")', blob):
            for t in re.findall(r'"([^"]+)"', m.group(1)):
                types.add(t)
    # platform
    gen = ''
    for m in p.metas:
        if (m.get('name') or '').lower() == 'generator':
            gen = m.get('content') or ''
    platform = 'WordPress' if ('wp-content' in low or 'wordpress' in gen.lower()) else ('Next.js' if '/_next/' in low else ('Wix' if 'wix' in low[:200000] and 'static.wixstatic' in low else ('Shopify' if 'cdn.shopify' in low else ('Webflow' if 'webflow' in low[:300000] else (gen or 'other/unknown')))))
    viewport = any((m.get('name') or '').lower() == 'viewport' for m in p.metas)
    since = find(r'since (?:19|20)\d\d|established (?:in )?(?:19|20)\d\d|est\.? (?:19|20)\d\d|founded (?:in )?(?:19|20)\d\d|\d{2}\+? years? (?:of )?(?:experience|in)', text)
    reviews = find(r'google reviews?|trustpilot|\d\.\d\s*(?:/ ?5|stars?|rating)|reviews? on google', text)
    title = ''
    m = re.search(r'<title[^>]*>(.*?)</title>', raw, re.S | re.I)
    if m: title = re.sub(r'\s+', ' ', html.unescape(m.group(1))).strip()
    rows.append({
        'site': key, 'queries': qids, 'final_url': final, 'title': title[:90], 'words': words, 'platform': platform, 'viewport': 'yes' if viewport else 'no',
        'arabic': arabic, 'arabic_how': arabic_how, 'quote_cta': 'yes' if quote else 'no', 'quote_ev': quote,
        'instant_price_tool': 'yes' if instant else 'no', 'instant_ev': instant, 'price_shown': 'yes' if priced else 'no', 'price_ev': priced,
        'tracking': 'yes' if (tracking or track_input or track_link) else 'no', 'tracking_ev': tracking or ('input' if track_input else ('link' if track_link else '')),
        'whatsapp_link': 'yes' if wa else 'no', 'phone': 'yes' if phone else 'no', 'chat_widget': chat,
        'certs': ' '.join(certs), 'careers_link': 'yes' if careers else 'no', 'login_portal': 'yes' if portal else 'no', 'blog': 'yes' if blog else 'no',
        'lane_links': len(lane_paths) + len(lane_text), 'lane_examples': ' | '.join((lane_paths + lane_text)[:4]),
        'services': ' '.join(services), 'n_services': len(services), 'schema': ' '.join(sorted(types))[:120], 'since': since, 'reviews': reviews,
        'forms': p.forms,
    })

with open(out_csv, 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    w.writeheader(); w.writerows(rows)

n = len(rows)
def cnt(k, v='yes'): return sum(1 for r in rows if r[k] == v)
print('sites', n)
for k in ['arabic', 'quote_cta', 'instant_price_tool', 'price_shown', 'tracking', 'whatsapp_link', 'phone', 'careers_link', 'login_portal', 'blog', 'viewport']:
    print(f'{k}: {cnt(k)}/{n}')
print('lane links >0:', sum(1 for r in rows if r['lane_links'] > 0), '/', n)
print('chat widget:', sum(1 for r in rows if r['chat_widget']), '/', n)
from collections import Counter
print('certs:', Counter(c for r in rows for c in r['certs'].split()))
print('platform:', Counter(r['platform'] for r in rows))
print('schema types:', Counter(t for r in rows for t in r['schema'].split()))
print('services:', Counter(s for r in rows for s in r['services'].split()))
print('words<150 (JS shell?):', [r['site'] for r in rows if r['words'] < 150])
