#!/usr/bin/env python3
"""Parse the saved DuckDuckGo HTML pages into ranked organic results (top 20).

Usage: python3 -I parse_ddg.py --out DIR   (DIR: the run folder fetch_ddg.py wrote, with DIR/ddg)
Writes into DIR:
  ddg-results.csv   every organic result in the top 20 (query, position, domain, url, title)
  ddg-summary.json  per query: spiderworks and marketlube positions and URLs, URL types
"""
import csv, html, json, os, re, sys, urllib.parse
from collections import Counter, OrderedDict

BASE = os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) < 3 or sys.argv[1] != '--out':
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ('-h', '--help') else 1)
OUT = os.path.abspath(sys.argv[2])
RAW = os.path.join(OUT, 'ddg')
TOP = 20

CITY_FOLDERS = ('kochi cochin ernakulam kozhikode calicut bangalore bengaluru pune mumbai chennai '
                'hyderabad delhi trivandrum thiruvananthapuram thrissur kannur malappuram kollam '
                'kottayam palakkad alappuzha coimbatore mangalore mysore dubai sharjah abu-dhabi qatar '
                'doha oman muscat riyadh jeddah london birmingham uk usa canada australia noida gurgaon '
                'gurugram ahmedabad kolkata jaipur').split()

# Offices listed on https://www.spiderworks.in/company/contact-us (read 8 Oct 2026)
SW_OFFICE_CITIES = {'kochi', 'cochin', 'ernakulam', 'kozhikode', 'calicut', 'pune', 'dubai', 'birmingham'}

PLACE_SYNONYMS = {
    'kerala': ['kerala'],
    'kochi': ['kochi', 'cochin', 'ernakulam'],
    'calicut': ['calicut', 'kozhikode'],
    'kozhikode': ['calicut', 'kozhikode'],
    'bangalore': ['bangalore', 'bengaluru'],
    'india': ['india'],
}

LIST_DIR_DOMAINS = ('clutch.co goodfirms.co techbehemoths.com designrush.com sortlist.com sortlist.in justdial.com '
                    'sulekha.com indiamart.com linkedin.com quora.com reddit.com youtube.com facebook.com '
                    'instagram.com medium.com upwork.com fiverr.com glassdoor.co.in glassdoor.com indeed.com '
                    'naukri.com ambitionbox.com wikipedia.org themanifest.com topdevelopers.co '
                    'superbcompanies.com agencyspotter.com g2.com capterra.com crunchbase.com tracxn.com '
                    'yelp.com trustpilot.com pinterest.com x.com twitter.com tiktok.com behance.net dribbble.com').split()


def norm_url(href):
    href = html.unescape(href)
    if href.startswith('//duckduckgo.com/l/') or 'duckduckgo.com/l/?' in href:
        qs = urllib.parse.parse_qs(urllib.parse.urlparse('https:' + href if href.startswith('//') else href).query)
        if 'uddg' in qs:
            href = qs['uddg'][0]
    return href


def domain_of(url):
    net = urllib.parse.urlparse(url).netloc.lower()
    return net[4:] if net.startswith('www.') else net


def strip_tags(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', '', s))).strip()


def parse_page(text):
    out = []
    starts = [m.start() for m in re.finditer(r'<div class="result[ "]', text)]
    starts.append(len(text))
    for a, b in zip(starts, starts[1:]):
        block = text[a:b]
        cls = re.match(r'<div class="([^"]*)"', block).group(1)
        if 'result--ad' in cls or 'result--no-result' in cls:
            continue
        m = re.search(r'(?s)class="result__a"[^>]*href="([^"]*)"[^>]*>(.*?)</a>', block)
        if not m:
            m = re.search(r'(?s)href="([^"]*)"[^>]*class="result__a"[^>]*>(.*?)</a>', block)
        if not m:
            continue
        url = norm_url(m.group(1))
        if 'duckduckgo.com/y.js' in url:  # ad redirect
            continue
        sn = re.search(r'(?s)class="result__snippet"[^>]*>(.*?)</a>', block)
        out.append({'url': url, 'title': strip_tags(m.group(2)), 'snippet': strip_tags(sn.group(1)) if sn else ''})
    return out


def sw_type(url):
    p = urllib.parse.urlparse(url).path.strip('/').lower()
    segs = [s for s in p.split('/') if s]
    if not segs:
        return 'homepage', None
    if segs[0] == 'blog':
        return ('blog' if len(segs) > 1 else 'blog index'), None
    if segs[0] in ('company', 'gallery', 'services', 'portfolio', 'careers', 'contact'):
        return 'company/other', None
    if segs[0] in CITY_FOLDERS and len(segs) > 1:
        return 'city x service', segs[0]
    if len(segs) == 1:
        return 'service (no city)', None
    return 'other', None


def query_place(q):
    for k in ('kerala', 'kochi', 'calicut', 'kozhikode', 'bangalore', 'india'):
        if re.search(r'\b' + k + r'\b', q):
            return k
    return None


def main():
    rows = list(csv.DictReader(open(os.path.join(BASE, 'queries.csv'), encoding='utf-8')))
    allres = []
    summary = []
    for r in rows:
        qid, q = int(r['id']), r['query']
        s = re.sub(r'[^a-z0-9]+', '-', q.lower()).strip('-')
        p1 = os.path.join(RAW, f'{qid:02d}-{s}-p1.html')
        p2 = os.path.join(RAW, f'{qid:02d}-{s}-p2.html')
        if not os.path.exists(p1):
            summary.append({'id': qid, 'query': q, 'group': r['group'], 'status': 'not fetched'})
            continue
        t1 = open(p1, encoding='utf-8').read()
        fetched = re.search(r'<!-- fetched ([^ ]+ [^ ]+ IST)', t1).group(1)
        res = parse_page(t1)
        n1 = len(res)
        if os.path.exists(p2):
            res += parse_page(open(p2, encoding='utf-8').read())
        # drop exact duplicate URLs, keep first occurrence
        seen, ranked = set(), []
        for x in res:
            key = x['url'].rstrip('/')
            if key in seen:
                continue
            seen.add(key)
            ranked.append(x)
        top = ranked[:TOP]
        place = query_place(q)
        syn = PLACE_SYNONYMS.get(place, [])
        sw, ml, city_in_url = [], [], 0
        lists_dirs_top10 = 0
        for i, x in enumerate(top, 1):
            x['pos'] = i
            d = domain_of(x['url'])
            x['domain'] = d
            allres.append({'id': qid, 'query': q, 'group': r['group'], 'pos': i, 'domain': d,
                           'url': x['url'], 'title': x['title']})
            path = urllib.parse.urlparse(x['url']).path.lower()
            if syn and any(w in path for w in syn):
                city_in_url += 1
            if i <= 10 and (any(d == ld or d.endswith('.' + ld) for ld in LIST_DIR_DOMAINS)
                            or re.search(r'\b(top|best)[- ]?\d*\b', x['title'].lower() + ' ' + path)):
                lists_dirs_top10 += 1
            if 'spiderworks' in d:
                typ, city = sw_type(x['url'])
                sw.append({'pos': i, 'url': x['url'], 'title': x['title'], 'type': typ, 'city': city,
                           'domain': d})
            if 'marketlube' in d:
                ml.append({'pos': i, 'url': x['url'], 'title': x['title']})
        summary.append(OrderedDict(
            id=qid, query=q, group=r['group'], status='ok', fetched=fetched,
            results_p1=n1, results_total=len(ranked), place=place,
            spiderworks=sw, marketlube=ml,
            sw_best=sw[0]['pos'] if sw else None,
            ml_best=ml[0]['pos'] if ml else None,
            city_in_url_top20=city_in_url, lists_or_dirs_top10=lists_dirs_top10,
            top3=[x['domain'] for x in top[:3]],
            top10_domains=[x['domain'] for x in top[:10]],
        ))
    with open(os.path.join(OUT, 'ddg-results.csv'), 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=['id', 'query', 'group', 'pos', 'domain', 'url', 'title'])
        w.writeheader()
        w.writerows(allres)
    json.dump(summary, open(os.path.join(OUT, 'ddg-summary.json'), 'w', encoding='utf-8'), indent=1,
              ensure_ascii=False)
    # console digest
    for x in summary:
        if x.get('status') != 'ok':
            print(x['id'], x['query'], x['status'])
            continue
        swd = '; '.join(f"#{s['pos']} {urllib.parse.urlparse(s['url']).path or '/'} [{s['type']}]" for s in x['spiderworks']) or '-'
        mld = '; '.join(f"#{m['pos']} {urllib.parse.urlparse(m['url']).path or '/'}" for m in x['marketlube']) or '-'
        print(f"{x['id']:>2} {x['query'][:48]:<48} n={x['results_total']:>2} SW: {swd} | ML: {mld}")


if __name__ == '__main__':
    main()
