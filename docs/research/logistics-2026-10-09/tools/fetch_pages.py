#!/usr/bin/env python3
"""Fetch each ranking page once, politely (>= 2.5 s between requests to one host, >= 1 s overall).
Never follows or requests mailto:, tel:, sms:, WhatsApp or wa.me links (only the listed page URLs are fetched).
Usage: fetch_pages.py <urls.tsv> <out_dir> <log.tsv>"""
import os, subprocess, sys, time, urllib.parse
from datetime import datetime, timezone, timedelta
IST = timezone(timedelta(hours=5, minutes=30))
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0 Safari/537.36 (MarketlubeResearch; +https://marketlube.in/)'
BAD = ('mailto:', 'tel:', 'sms:', 'whatsapp', 'wa.me')
urls = [l.rstrip('\n').split('\t') for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
out, logf = sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
last_host, last_any = {}, 0.0
for n, u, where in urls:
    if any(b in u.lower() for b in BAD):
        continue
    dest = os.path.join(out, f'{n}.html')
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        continue
    host = urllib.parse.urlparse(u).netloc
    wait = max(0, 2.5 - (time.time() - last_host.get(host, 0)), 1.0 - (time.time() - last_any))
    if wait: time.sleep(wait)
    ts = datetime.now(IST).strftime('%Y-%m-%d %H:%M:%S IST')
    cmd = ['curl', '-sS', '-L', '--max-redirs', '5', '--compressed', '-m', '25', '-A', UA,
           '-H', 'Accept-Language: en-AE,en-IN;q=0.9,en;q=0.8', '-H', 'Accept: text/html,application/xhtml+xml',
           '-o', dest, '-w', '%{http_code}\t%{url_effective}\t%{size_download}\t%{time_total}', u]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=40)
        meta = r.stdout.strip() or f'ERR\t{u}\t0\t0'
        err = r.stderr.strip().replace('\t', ' ')[:200]
    except Exception as e:
        meta, err = f'ERR\t{u}\t0\t0', repr(e)
    last_host[host] = last_any = time.time()
    with open(logf, 'a', encoding='utf-8') as f:
        f.write(f'{ts}\t{n}\t{u}\t{meta}\t{err}\n')
    print(n, meta.split('\t')[0], u[:90], flush=True)
