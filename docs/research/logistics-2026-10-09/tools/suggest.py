#!/usr/bin/env python3
"""Google autocomplete, sparingly (suggestqueries.google.com, client=firefox), 4 to 6 s apart.
Stops at the first non-200 answer. Usage: python3 -I suggest.py <out_dir>"""
import json, os, random, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta

IST = timezone(timedelta(hours=5, minutes=30))
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7; rv:131.0) Gecko/20100101 Firefox/131.0'
SEEDS = ['logistics marketing', 'logistics marketing agency', 'digital marketing for logistics', 'logistics website',
         'logistics website design', 'courier company marketing', 'freight forwarding marketing', 'logistics branding',
         'marketing for logistics']
out = sys.argv[1]
os.makedirs(out, exist_ok=True)
rows, last = [], 0.0
for gl in ('ae', 'in'):
    for s in SEEDS:
        gap = random.uniform(4.0, 6.0)
        if time.time() - last < gap:
            time.sleep(gap - (time.time() - last))
        last = time.time()
        url = 'https://suggestqueries.google.com/complete/search?' + urllib.parse.urlencode({'client': 'firefox', 'hl': 'en', 'gl': gl, 'q': s})
        ts = datetime.now(IST).strftime('%Y-%m-%d %H:%M:%S IST')
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=20) as r:
                st, body = r.status, r.read().decode('utf-8', 'replace')
        except urllib.error.HTTPError as e:
            st, body = e.code, ''
        except Exception as e:
            st, body = -1, repr(e)
        sugg = []
        if st == 200:
            try:
                sugg = json.loads(body)[1]
            except Exception:
                pass
        rows.append({'ts': ts, 'gl': gl, 'seed': s, 'status': st, 'suggestions': sugg})
        print(ts, gl, s, st, '|', ' ; '.join(sugg), flush=True)
        if st != 200:
            print('non-200: stopping', flush=True)
            break
    else:
        continue
    break
json.dump(rows, open(os.path.join(out, 'suggest.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
