#!/usr/bin/env python3
"""Polite DuckDuckGo HTML check (page 1 only), region per query row.

Rules (T20 brief, 9 Oct 2026): 5 to 8 seconds between requests; stop at the first
HTTP 202 or any block page. Adapted from it-plan/uae/tools/fetch_ddg_uae.py (8 Oct).
Usage: python3 -I fetch_ddg.py <queries.csv> <out_dir> <log.tsv>
"""
import csv, os, random, re, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta

UA = 'Mozilla/5.0 (compatible; MarketlubeResearch/1.0; +https://marketlube.in/)'
URL = 'https://html.duckduckgo.com/html/'
IST = timezone(timedelta(hours=5, minutes=30))
LANG = {'xa-en': 'en-AE,en;q=0.8', 'in-en': 'en-IN,en;q=0.8', 'us-en': 'en-US,en;q=0.8', 'wt-wt': 'en;q=0.8'}


def now():
    return datetime.now(IST).strftime('%Y-%m-%d %H:%M:%S IST')


def slug(q):
    return re.sub(r'[^a-z0-9]+', '-', q.lower()).strip('-')


def post(data, lang):
    body = urllib.parse.urlencode(data).encode()
    req = urllib.request.Request(URL, data=body, headers={
        'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'text/html', 'Accept-Language': lang, 'Referer': 'https://html.duckduckgo.com/'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return r.status, r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8', 'replace')
    except Exception as e:
        return -1, repr(e)


def blocked(status, text):
    t = text.lower()
    return status != 200 or 'anomaly' in t or 'bots use duckduckgo' in t or 'challenge-form' in t


def main():
    qfile, out, logf = sys.argv[1], sys.argv[2], sys.argv[3]
    os.makedirs(out, exist_ok=True)
    rows = list(csv.DictReader(open(qfile, encoding='utf-8')))
    last = 0.0
    for r in rows:
        qid, q, region = int(r['id']), r['query'], r['region']
        p1 = os.path.join(out, f'{qid:02d}-{slug(q)}-{region}.html')
        if os.path.exists(p1):
            print(f'{qid:02d} {q}: cached', flush=True)
            continue
        gap = random.uniform(5.0, 8.0)
        dt = time.time() - last
        if dt < gap:
            time.sleep(gap - dt)
        last = time.time()
        ts = now()
        st, text = post({'q': q, 'kl': region, 'b': ''}, LANG.get(region, 'en;q=0.8'))
        b = blocked(st, text)
        with open(logf, 'a', encoding='utf-8') as f:
            f.write(f'{ts}\t{qid}\t{q}\t{region}\t{st}\t{len(text)}\t{"blocked" if b else "ok"}\n')
        if b:
            print(f'{qid:02d} {q}: BLOCKED status {st}; stopping as the brief requires', flush=True)
            return 2
        with open(p1, 'w', encoding='utf-8') as f:
            f.write(f'<!-- fetched {ts} POST {URL} q={q!r} kl={region} status={st} -->\n' + text)
        print(f'{qid:02d} {q}: ok ({len(text)} bytes)', flush=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
