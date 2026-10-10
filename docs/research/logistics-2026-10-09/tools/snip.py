#!/usr/bin/env python3
"""Print visible-text snippets around patterns for one saved page. Usage: snip.py <page.html> <regex> [width] [max]"""
import html, re, sys
p, pat = sys.argv[1], sys.argv[2]
w = int(sys.argv[3]) if len(sys.argv) > 3 else 160
mx = int(sys.argv[4]) if len(sys.argv) > 4 else 12
b = open(p, 'rb').read().decode('utf-8', 'replace')
b = re.sub(r'(?is)<(script|style|noscript|svg|template)[^>]*>.*?</\1>', ' ', b)
t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', ' ', b))).strip()
n = 0
last = -10**9
for m in re.finditer(pat, t, re.I):
    if m.start() - last < w:
        continue
    last = m.start()
    print('...', t[max(0, m.start() - w): m.end() + w], '...')
    n += 1
    if n >= mx:
        break
print(f'[{n} shown; text {len(t)} chars]')
