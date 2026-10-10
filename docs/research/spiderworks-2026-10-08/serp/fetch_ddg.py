#!/usr/bin/env python3
"""Polite DuckDuckGo HTML rank check (top 20, region in-en) for the 80 searches in queries.csv.

Only html.duckduckgo.com is used: its robots.txt says "User-agent: * / Allow: /".
Bing, Google, Mojeek, Startpage and Brave disallow their search paths in robots.txt,
so they are not fetched.

Usage: python3 -I fetch_ddg.py [--out DIR] [first_id] [last_id]
  --out DIR   the run folder (default: runs/<today> beside this script, git-ignored);
              raw pages go to DIR/ddg, the request log to DIR/ddg-fetch-log.tsv
Requests are 5 to 8 seconds apart. The run stops at the first refusal (HTTP 202, any
other non-200 answer, or DuckDuckGo's anomaly page): no retries. Run it again later
with the same --out and first_id to resume; saved pages are skipped.
Then: parse_ddg.py --out DIR, analyze.py --out DIR (README.md).
"""
import csv, html, json, os, random, re, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta

BASE = os.path.dirname(os.path.abspath(__file__))
UA = 'Mozilla/5.0 (compatible; MarketlubeResearch/1.0; +https://marketlube.in/)'
URL = 'https://html.duckduckgo.com/html/'
IST = timezone(timedelta(hours=5, minutes=30))
MIN_GAP, MAX_GAP = 5.0, 8.0
RAW = LOG = None  # set in main() from --out


def slug(q):
    return re.sub(r'[^a-z0-9]+', '-', q.lower()).strip('-')


def now():
    return datetime.now(IST).strftime('%Y-%m-%d %H:%M:%S IST')


def log(*cols):
    with open(LOG, 'a', encoding='utf-8') as f:
        f.write('\t'.join(str(c) for c in cols) + '\n')


def post(data):
    body = urllib.parse.urlencode(data).encode()
    req = urllib.request.Request(URL, data=body, headers={
        'User-Agent': UA,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'text/html',
        'Accept-Language': 'en-IN,en;q=0.8',
        'Referer': 'https://html.duckduckgo.com/',
    })
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return r.status, r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8', 'replace')
    except Exception as e:  # network error
        return -1, repr(e)


def blocked(status, text):
    t = text.lower()
    return status != 200 or 'anomaly' in t or 'bots use duckduckgo' in t or 'challenge-form' in t


def next_form(text):
    for m in re.finditer(r'(?is)<form[^>]*action="/html/"[^>]*>(.*?)</form>', text):
        inner = m.group(1)
        if re.search(r'value="Next"', inner):
            fields = {}
            for im in re.finditer(r'(?is)<input([^>]*)>', inner):
                attrs = im.group(1)
                n = re.search(r'name="([^"]*)"', attrs)
                v = re.search(r'value="([^"]*)"', attrs)
                if n:
                    fields[n.group(1)] = html.unescape(v.group(1)) if v else ''
            return fields
    return None


def fetch_query(qid, q, sleeper):
    s = slug(q)
    p1 = os.path.join(RAW, f'{qid:02d}-{s}-p1.html')
    p2 = os.path.join(RAW, f'{qid:02d}-{s}-p2.html')
    pages = []
    if os.path.exists(p1):
        text1 = open(p1, encoding='utf-8').read()
    else:
        sleeper()
        ts = now()
        st, text1 = post({'q': q, 'kl': 'in-en', 'b': ''})
        log(ts, qid, q, 'p1', st, len(text1), 'blocked' if blocked(st, text1) else 'ok')
        if blocked(st, text1):
            print(f'  refused on p1 (HTTP {st}): stopping the run', flush=True)
            return 'blocked'
        open(p1, 'w', encoding='utf-8').write(f'<!-- fetched {ts} POST {URL} q={q!r} kl=in-en status={st} -->\n' + text1)
    if os.path.exists(p2):
        return 'done'
    nf = next_form(text1)
    if not nf:
        log(now(), qid, q, 'p2', '-', 0, 'no-next-form')
        return 'done-no-p2'
    sleeper()
    ts = now()
    st, text2 = post(nf)
    log(ts, qid, q, 'p2', st, len(text2), 'blocked' if blocked(st, text2) else 'ok')
    if blocked(st, text2):
        print(f'  refused on p2 (HTTP {st}): stopping the run', flush=True)
        return 'blocked'
    open(p2, 'w', encoding='utf-8').write(f'<!-- fetched {ts} POST {URL} next-page form s={nf.get("s")} dc={nf.get("dc")} q={q!r} kl=in-en status={st} -->\n' + text2)
    return 'done'


def main():
    global RAW, LOG
    args = sys.argv[1:]
    if args and args[0] in ('-h', '--help'):
        print(__doc__)
        return
    out = os.path.join(BASE, 'runs', datetime.now(IST).strftime('%Y-%m-%d'))
    if '--out' in args:
        i = args.index('--out')
        out = os.path.abspath(args[i + 1])
        del args[i:i + 2]
    first = int(args[0]) if len(args) > 0 else 1
    last = int(args[1]) if len(args) > 1 else 999
    RAW = os.path.join(out, 'ddg')
    LOG = os.path.join(out, 'ddg-fetch-log.tsv')
    os.makedirs(RAW, exist_ok=True)
    print(f'run folder: {out}', flush=True)
    rows = list(csv.DictReader(open(os.path.join(BASE, 'queries.csv'), encoding='utf-8')))
    state = {'t': 0.0}

    def sleeper():
        gap = random.uniform(MIN_GAP, MAX_GAP)
        dt = time.time() - state['t']
        if dt < gap:
            time.sleep(gap - dt)
        state['t'] = time.time()

    for r in rows:
        qid = int(r['id'])
        if qid < first or qid > last:
            continue
        res = fetch_query(qid, r['query'], sleeper)
        print(f'{qid:02d} {r["query"]}: {res}', flush=True)
        if res == 'blocked':
            print(f'Stopped at query {qid}. Resume later (hours, not minutes) with: '
                  f'python3 -I fetch_ddg.py --out {out} {qid}', flush=True)
            sys.exit(2)


if __name__ == '__main__':
    main()
