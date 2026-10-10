#!/usr/bin/env python3
"""Extract SEO, proof and logistics-specificity signals from saved ranking pages (raw HTML, no JavaScript run).
Adapted from it-plan/uae/tools/analyze_pages.py (8 Oct 2026) for the logistics vertical (T20, 9 Oct 2026).
Usage: python3 -I analyze.py <urls.tsv> <pages_dir> <fetch_log.tsv> <out.csv> <out.json>"""
import csv, html, json, os, re, sys, urllib.parse


def read(p):
    b = open(p, 'rb').read()
    for enc in ('utf-8', 'cp1252', 'latin-1'):
        try:
            return b.decode(enc)
        except Exception:
            pass
    return b.decode('utf-8', 'replace')


def strip(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', ' ', s))).strip()


def visible_text(doc, main_only=False):
    d = re.sub(r'(?is)<(script|style|noscript|svg|template|iframe)[^>]*>.*?</\1>', ' ', doc)
    d = re.sub(r'(?is)<!--.*?-->', ' ', d)
    if main_only:
        d = re.sub(r'(?is)<(header|nav|footer|aside)\b[^>]*>.*?</\1>', ' ', d)
    m = re.search(r'(?is)<body[^>]*>(.*)</body>', d)
    return strip(m.group(1) if m else d)


def jsonld_blocks(doc):
    out = []
    for m in re.finditer(r'(?is)<script[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', doc):
        raw = m.group(1).strip()
        try:
            out.append(json.loads(raw))
        except Exception:
            try:
                out.append(json.loads(html.unescape(raw)))
            except Exception:
                out.append({'_unparsed': raw[:200]})
    return out


def walk(o, acc):
    if isinstance(o, dict):
        acc.append(o)
        for v in o.values():
            walk(v, acc)
    elif isinstance(o, list):
        for v in o:
            walk(v, acc)


def types_of(nodes):
    ts = []
    for n in nodes:
        t = n.get('@type')
        if isinstance(t, list):
            ts += [str(x) for x in t]
        elif t:
            ts.append(str(t))
    return ts


# Words that only a page written for logistics buyers tends to use (beyond "logistics" itself).
DEEP = {
    'freight forwarder': r'freight[\s-]+forward(?:er|ers|ing)', '3pl/4pl': r'\b[34]pls?\b|third[\s-]party logistics',
    'last mile': r'last[\s-]mile', 'shipment tracking': r'shipment tracking|track(?:ing)? (?:and|&) trace|parcel tracking|track your shipment|real[\s-]time tracking',
    'awb': r'\bawb\b|air ?waybill', 'bill of lading': r'bill of lading|\bb/l\b', 'customs clearance': r'customs clearance|customs broker',
    'incoterms': r'incoterms?', 'fcl/lcl': r'\bfcl\b|\blcl\b', 'nvocc': r'\bnvocc', 'ltl/ftl/drayage': r'\bltl\b|\bftl\b|drayage',
    'tms/wms': r'\btms\b|\bwms\b|transport(?:ation)? management system|warehouse management system', 'fleet': r'\bfleet', 'dispatch': r'\bdispatch',
    'proof of delivery': r'proof of delivery|\bpod\b', 'rfq/quote': r'\brfqs?\b|request (?:a|for) (?:freight )?quote|freight quote|quote request|instant quote|rate calculator|quote calculator',
    'lanes': r'\blanes?\b', 'shippers': r'\bshippers?\b', 'consignee': r'consignee', 'carriers': r'\bcarriers?\b',
    'procurement': r'procurement', 'cold chain': r'cold[\s-]chain|reefer', 'cross-dock': r'cross[\s-]dock', 'fulfilment': r'fulfil?ment',
    'cod': r'cash on delivery|\bcod\b', 'jebel ali/jafza': r'jebel ali|\bjafza\b', 'dp world': r'dp world', 'khalifa port': r'khalifa port',
    'dubai south/dwc': r'dubai south|\bdwc\b', 'dangerous goods': r'dangerous goods|hazmat', 'project cargo': r'project cargo|break[\s-]bulk|heavy[\s-]lift',
    'containers/teu': r'\bteus?\b|container(?:s|ised|ized)?\b', 'edi/api': r'\bedi\b|api integration', 'sla/otif': r'\bsla\b|\botif\b|on[\s-]time delivery',
    'hs code/duty': r'hs code|customs dut(?:y|ies)', 'free zone': r'free[\s-]zone', 're-export': r're[\s-]export', 'warehousing': r'warehous',
    'tender/rfp': r'\btenders?\b|\brfps?\b', 'b2b buyers': r'supply chain (?:manager|director|leader)s?|logistics manager|operations manager|decision[\s-]makers?',
    'tracking portal': r'customer portal|client portal|shipper portal|booking portal', 'courier ops': r'courier|parcel', 'driver recruitment': r'driver recruit|recruit(?:ing)? drivers|cdl',
}
LOGI = r'logistic|freight|courier|cargo|shipping|supply[\s-]chain|\b3pl|transport|trucking|haulage|warehous|delivery'

KNOWN = ['DHL', 'Aramex', 'FedEx', 'UPS', 'Maersk', 'DP World', 'Agility', 'GAC', 'Kuehne', 'Schenker', 'Hellmann', 'Expeditors', 'CEVA', 'DSV',
         'Al-Futtaim Logistics', 'Al Futtaim Logistics', 'Emirates SkyCargo', 'Transworld', 'RSA Global', 'Tristar', 'Gulftainer', 'Blue Dart', 'Delhivery',
         'DTDC', 'Gati', 'Safexpress', 'Ecom Express', 'Shadowfax', 'Xpressbees', 'Shiprocket', 'Porter', 'Rivigo', 'Allcargo', 'Mahindra Logistics',
         'VRL', 'Professional Couriers', 'Jeebly', 'Quiqup', 'Fetchr', 'Shipa', 'SMSA', 'Naqel', 'Emirates Post', 'ZAJEL', 'Zajel', 'iMile', 'J&T',
         'Kerry Logistics', 'Nippon Express', 'Hapag', 'MSC', 'CMA CGM', 'COSCO', 'Toll', 'XPO', 'C.H. Robinson', 'J.B. Hunt', 'JB Hunt', 'Werner',
         'NFI', 'Roadrunner', 'GEODIS', 'Ryder', 'Penske', 'Flexport', 'Uber Freight', 'Landstar', 'Saia', 'Estes', 'Bolloré', 'Bollore', 'Yusen',
         'Panalpina', 'Damco', 'Kintetsu', 'Sinotrans', 'Swissport', 'dnata', 'Emirates Logistics', 'Arenco', 'Dubai Customs', 'Port Jersey']
SUFFIX = r"(?:Logistics|Logistic|Shipping|Freight|Cargo|Courier|Couriers|Express|Transport|Transportation|Movers|Lines|Forwarding|Line|Supply Chain)"
NAME_RE = re.compile(r"\b((?:[A-Z][A-Za-z0-9&'\.\-]{1,20}\s){1,3}" + SUFFIX + r")\b(?:\s(?:LLC|L\.L\.C|FZE|FZCO|FZ-LLC|Pvt\.? Ltd|Ltd|Inc|Co))?")
CLIENT_CUE = r'client|case stud|worked with|trusted by|our work|portfolio|project|partnered|helped|for\s'
IND_WORDS = ['real-estate', 'realestate', 'real estate', 'healthcare', 'health', 'restaurant', 'education', 'ecommerce', 'e-commerce', 'retail',
             'hospitality', 'hotel', 'automotive', 'construction', 'manufacturing', 'finance', 'legal', 'law', 'dental', 'medical', 'beauty', 'fashion',
             'travel', 'tourism', 'food', 'fitness', 'interior', 'school', 'saas', 'insurance', 'clinic', 'oil', 'energy', 'technology', 'jewel']


def money(text):
    aed = re.findall(r'(?i)\b(?:AED|Dhs?\.?)\s?[0-9][0-9,\.]*\s?(?:k|K)?\b|[0-9][0-9,\.]*\s?(?:AED|Dhs)\b', text)
    inr = re.findall(r'(?:₹|\bRs\.?|\bINR)\s?[0-9][0-9,\.]*\s?(?:lakh|k|K|L)?', text)
    usd = re.findall(r'(?:US\$|\$|USD\s?)[0-9][0-9,\.]*\s?(?:k|K)?', text)
    gbp = re.findall(r'£[0-9][0-9,\.]*', text)
    return aed, inr, usd, gbp


def figures(text):
    f = re.findall(r'(?i)(?:[0-9][0-9,\.]*\s?%|\b[0-9]+(?:\.[0-9]+)?x\b)[^.]{0,70}?(?:increase|growth|more|lift|leads|traffic|roi|revenue|conversion|enquir|inquir|bookings|rfq|quote|sales|ranking)|(?:increase|growth|lift|grew|boost)[^.]{0,40}?[0-9][0-9,\.]*\s?%', text)
    return f


def main():
    urls = [l.rstrip('\n').split('\t') for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
    pages, logf = sys.argv[2], sys.argv[3]
    meta = {}
    if os.path.exists(logf):
        for l in open(logf, encoding='utf-8'):
            p = l.rstrip('\n').split('\t')
            if len(p) >= 7:
                meta[p[1]] = {'status': p[3], 'final': p[4], 'bytes': p[5]}
    rows, full = [], []
    for n, u, where in urls:
        p = os.path.join(pages, f'{n}.html')
        m = meta.get(n, {})
        if not os.path.exists(p) or os.path.getsize(p) == 0:
            rows.append({'n': n, 'url': u, 'where': where, 'status': m.get('status', 'missing')})
            continue
        doc = read(p)
        final = m.get('final', u)
        dom = urllib.parse.urlparse(final).netloc.lower().replace('www.', '')
        tld = '.' + dom.split('.')[-1] if '.' in dom else ''
        if dom.endswith('.co.uk'):
            tld = '.co.uk'
        if dom.endswith('.co.in'):
            tld = '.co.in'
        tm = re.search(r'(?is)<title[^>]*>(.*?)</title>', doc)
        title = strip(tm.group(1)) if tm else ''
        md = re.search(r'(?is)<meta[^>]+name=["\']description["\'][^>]*content=["\'](.*?)["\']', doc) or \
            re.search(r'(?is)<meta[^>]+content=["\'](.*?)["\'][^>]*name=["\']description["\']', doc)
        h1s = [strip(x) for x in re.findall(r'(?is)<h1[^>]*>(.*?)</h1>', doc)]
        h2s = [strip(x) for x in re.findall(r'(?is)<h2[^>]*>(.*?)</h2>', doc)]
        h3s = [strip(x) for x in re.findall(r'(?is)<h3[^>]*>(.*?)</h3>', doc)]
        canon = re.search(r'(?is)<link[^>]+rel=["\']canonical["\'][^>]*href=["\'](.*?)["\']', doc) or \
            re.search(r'(?is)<link[^>]+href=["\'](.*?)["\'][^>]*rel=["\']canonical["\']', doc)
        robots = re.search(r'(?is)<meta[^>]+name=["\']robots["\'][^>]*content=["\'](.*?)["\']', doc)
        text = visible_text(doc)
        main = visible_text(doc, main_only=True)
        words = len(re.findall(r"[A-Za-z0-9؀-ۿ][A-Za-z0-9'؀-ۿ-]*", text))
        main_words = len(re.findall(r"[A-Za-z0-9؀-ۿ][A-Za-z0-9'؀-ۿ-]*", main))
        nodes = []
        for b in jsonld_blocks(doc):
            walk(b, nodes)
        types = sorted(set(types_of(nodes)))
        micro = sorted(set(x.split('/')[-1] for x in re.findall(r'(?i)itemtype=["\']https?://schema\.org/([A-Za-z]+)', doc)))
        addr = []
        for nd in nodes:
            if str(nd.get('@type', '')).lower() == 'postaladdress' or 'streetAddress' in nd:
                addr.append({k: nd.get(k) for k in ('streetAddress', 'addressLocality', 'addressRegion', 'addressCountry') if nd.get(k)})
        rating = [{k: nd.get(k) for k in ('ratingValue', 'reviewCount', 'ratingCount')} for nd in nodes if str(nd.get('@type', '')) == 'AggregateRating']
        faq_q = sum(1 for nd in nodes if str(nd.get('@type', '')) == 'Question')
        lower = text.lower()
        logi_n = len(re.findall(LOGI, lower))
        word_logistics = len(re.findall(r'logistic', lower))
        deep = {k: len(re.findall(pat, lower)) for k, pat in DEEP.items()}
        deep_hit = sorted(k for k, v in deep.items() if v)
        known = sorted(set(k for k in KNOWN if re.search(r'(?<![A-Za-z])' + re.escape(k) + r'(?![A-Za-z])', text)))
        names = []
        for mm in NAME_RE.finditer(text):
            nm = mm.group(0).strip()
            if re.match(r'(?i)^(the|our|your|for|and|with|in|of|top|best|digital|global|international|transport and|logistics and|local|web|website|marketing|b2b)\b', nm):
                continue
            ctx = text[max(0, mm.start() - 90): mm.end() + 40]
            names.append((nm, bool(re.search(CLIENT_CUE, ctx, re.I))))
        name_counts = {}
        for nm, cue in names:
            c = name_counts.setdefault(nm, [0, 0])
            c[0] += 1
            c[1] += int(cue)
        named = sorted(name_counts.items(), key=lambda kv: -kv[1][0])[:12]
        aed, inr, usd, gbp = money(text)
        figs = figures(text)
        case_links = sorted(set(h for h in re.findall(r'(?is)href=["\']([^"\']+)["\']', doc) if re.search(r'case[-_]?stud|/portfolio/|/work/|/projects?/', h, re.I)))[:15]
        case_words = len(re.findall(r'(?i)case stud', text))
        p971 = len(re.findall(r'\+?971[\s\-\(\)]*[0-9][0-9\s\-\(\)]{6,14}', text))
        p91 = len(re.findall(r'\+91[\s\-]*[0-9][0-9\s\-]{8,12}', text))
        p1 = len(re.findall(r'\+1[\s\-\(]*[0-9]{3}[\s\-\)]*[0-9]{3}[\s\-]*[0-9]{4}|\(\d{3}\)\s?\d{3}-\d{4}', text))
        p44 = len(re.findall(r'\+44[\s\-]*[0-9][0-9\s\-]{8,12}', text))
        p92 = len(re.findall(r'\+92[\s\-]*[0-9][0-9\s\-]{8,12}', text))
        uae_place = len(re.findall(r'(?i)\b(?:dubai|abu dhabi|sharjah|ajman|uae|united arab emirates)\b', text))
        india_place = len(re.findall(r'(?i)\b(?:india|kerala|kochi|calicut|kozhikode|bangalore|bengaluru|mumbai|delhi|noida|gurugram|gurgaon|chennai|hyderabad|pune|ahmedabad|jaipur|indore|kolkata|mohali|chandigarh|coimbatore|surat|lucknow|thoothukudi)\b', text))
        us_place = len(re.findall(r'(?i)\b(?:usa|united states|new york|texas|california|florida|chicago|atlanta|ohio|new jersey|pennsylvania|illinois|georgia|michigan|carolina|virginia|seattle|denver)\b', text))
        uk_place = len(re.findall(r'(?i)\b(?:united kingdom|london|manchester|birmingham|uk)\b', text))
        pk_place = len(re.findall(r'(?i)\b(?:pakistan|karachi|lahore|islamabad)\b', text))
        # internal links that look like sibling industry pages
        links = set()
        for h in re.findall(r'(?is)href=["\']([^"\'#]+)["\']', doc):
            a = urllib.parse.urljoin(final, html.unescape(h))
            pa = urllib.parse.urlparse(a)
            if pa.netloc.lower().replace('www.', '') == dom and pa.scheme.startswith('http'):
                links.add(a.split('?')[0])
        here = urllib.parse.urlparse(final).path.rstrip('/')
        parent = here.rsplit('/', 1)[0]
        sibs = []
        for a in sorted(links):
            pa = urllib.parse.urlparse(a).path.rstrip('/')
            if pa == here or not pa:
                continue
            if re.search(r'logistic|freight|courier|cargo|shipping|transport|supply', pa, re.I):
                continue
            score = 0
            if parent and pa.startswith(parent + '/'):
                score += 2
            if any(w.replace(' ', '-') in pa.lower() for w in IND_WORDS):
                score += 2
            if re.search(r'industr|sector|solutions|website-for|web-design/|seo/|marketing-for|digital-marketing-for', pa, re.I):
                score += 1
            if score >= 3:
                sibs.append((score, a))
        sibs = [a for s, a in sorted(sibs, key=lambda x: -x[0])][:5]
        cms = [k for k, pat in [('WordPress', r'wp-content|wp-json'), ('Next.js', r'/_next/|__NEXT_DATA__'), ('Webflow', r'webflow'), ('Wix', r'wixstatic|wix\.com'),
                                ('Shopify', r'cdn\.shopify'), ('Framer', r'framerusercontent|framer\.com'), ('HubSpot', r'hs-scripts|hubspotusercontent'), ('Elementor', r'elementor')]
               if re.search(pat, doc, re.I)]
        row = {'n': n, 'url': u, 'where': where, 'status': m.get('status', ''), 'final': final, 'domain': dom, 'tld': tld,
               'title': title, 'title_len': len(title), 'meta_desc': html.unescape(md.group(1)).strip() if md else '',
               'h1_count': len(h1s), 'h1': ' || '.join(h1s)[:200], 'h2_count': len(h2s), 'h3_count': len(h3s), 'words': words, 'main_words': main_words,
               'canonical': canon.group(1) if canon else '', 'robots': robots.group(1) if robots else '',
               'schema_types': ' '.join(types)[:250], 'microdata': ' '.join(micro)[:120], 'schema_address': json.dumps(addr[:2], ensure_ascii=False)[:250],
               'schema_rating': json.dumps(rating[:1]), 'faq_q': faq_q,
               'logi_mentions': logi_n, 'logistics_word': word_logistics, 'logi_per_1k': round(1000 * logi_n / words, 1) if words else 0,
               'deep_n': len(deep_hit), 'deep_terms': ' ; '.join(deep_hit), 'known_logi_brands': ' ; '.join(known),
               'named_logi_orgs': ' ; '.join(f'{k} ({v[0]}{"*" if v[1] else ""})' for k, v in named),
               'aed_n': len(aed), 'aed': ' ; '.join(dict.fromkeys(a.strip() for a in aed))[:160], 'inr_n': len(inr), 'inr': ' ; '.join(dict.fromkeys(a.strip() for a in inr))[:160],
               'usd_n': len(usd), 'usd': ' ; '.join(dict.fromkeys(a.strip() for a in usd))[:160], 'gbp_n': len(gbp),
               'figures_n': len(figs), 'figures': ' ; '.join(dict.fromkeys(re.sub(r'\s+', ' ', f).strip() for f in figs))[:400],
               'case_words': case_words, 'case_links': ' ; '.join(case_links)[:400],
               'ph971': p971, 'ph91': p91, 'ph1': p1, 'ph44': p44, 'ph92': p92,
               'uae_place': uae_place, 'india_place': india_place, 'us_place': us_place, 'uk_place': uk_place, 'pk_place': pk_place,
               'sibling_candidates': ' ; '.join(sibs), 'cms': ' '.join(cms)}
        rows.append(row)
        full.append({**row, 'h1_all': h1s, 'h2_first25': h2s[:25], 'h3_first15': h3s[:15], 'deep_counts': {k: v for k, v in deep.items() if v}})
    allk = []
    for r in rows:
        for k in r:
            if k not in allk:
                allk.append(k)
    with open(sys.argv[4], 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=allk)
        w.writeheader()
        w.writerows(rows)
    json.dump(full, open(sys.argv[5], 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    print(len(rows), 'rows')


if __name__ == '__main__':
    main()
