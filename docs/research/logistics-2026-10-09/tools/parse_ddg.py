#!/usr/bin/env python3
"""Parse saved DuckDuckGo HTML (page 1) into ranked organic results.
Usage: python3 -I parse_ddg_uae.py <queries.csv> <raw_dir> <out_csv> [region]
"""
import csv, html, os, re, sys, urllib.parse

def slug(q):
    return re.sub(r'[^a-z0-9]+', '-', q.lower()).strip('-')

def norm_url(href):
    href = html.unescape(href)
    if 'duckduckgo.com/l/' in href:
        u = urllib.parse.urlparse('https:' + href if href.startswith('//') else href)
        qs = urllib.parse.parse_qs(u.query)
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
        m = re.search(r'(?s)class="result__a"[^>]*href="([^"]*)"[^>]*>(.*?)</a>', block) or \
            re.search(r'(?s)href="([^"]*)"[^>]*class="result__a"[^>]*>(.*?)</a>', block)
        if not m:
            continue
        url = norm_url(m.group(1))
        if 'duckduckgo.com/y.js' in url:
            continue
        sn = re.search(r'(?s)class="result__snippet"[^>]*>(.*?)</a>', block)
        out.append({'url': url, 'title': strip_tags(m.group(2)), 'snippet': strip_tags(sn.group(1)) if sn else ''})
    return out

def main():
    qfile, raw, outcsv = sys.argv[1], sys.argv[2], sys.argv[3]
    pass
    rows = list(csv.DictReader(open(qfile, encoding='utf-8')))
    allres = []
    for r in rows:
        qid, q, region = int(r['id']), r['query'], r['region']
        p = os.path.join(raw, f'{qid:02d}-{slug(q)}-{region}.html')
        if not os.path.exists(p):
            print(f'{qid:02d} {q}: not fetched'); continue
        t = open(p, encoding='utf-8').read()
        fetched = re.search(r'<!-- fetched ([^ ]+ [^ ]+ IST)', t).group(1)
        seen, ranked = set(), []
        for x in parse_page(t):
            k = x['url'].rstrip('/')
            if k in seen: continue
            seen.add(k); ranked.append(x)
        for i, x in enumerate(ranked, 1):
            allres.append({'id': qid, 'query': q, 'region': region, 'fetched': fetched, 'pos': i,
                           'domain': domain_of(x['url']), 'url': x['url'], 'title': x['title'], 'snippet': x['snippet'][:300]})
        print(f'{qid:02d} {q} ({len(ranked)} results): ' + ' | '.join(f"{i}. {domain_of(x['url'])}" for i, x in enumerate(ranked[:10], 1)))
    with open(outcsv, 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=['id', 'query', 'region', 'fetched', 'pos', 'domain', 'url', 'title', 'snippet'])
        w.writeheader(); w.writerows(allres)

if __name__ == '__main__':
    main()
