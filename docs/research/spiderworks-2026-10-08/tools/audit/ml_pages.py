#!/usr/bin/env python3
"""Summarise saved marketlube.in pages: title, H1, robots, canonical, words in <main>, FAQ count.

Usage: python3 -I ml_pages.py <file.html> [...]
Word count: visible text inside <main> (scripts, styles, nav, header, footer removed).
FAQ count: number of FAQPage Question items in JSON-LD, plus <details>/<summary> items and
h3 questions ending in '?' inside main, reported separately.
"""
import html, json, re, sys

if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)


def strip(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', ' ', s))).strip()


for f in sys.argv[1:]:
    t = open(f, encoding='utf-8', errors='replace').read()
    title = strip((re.findall(r'(?is)<title[^>]*>(.*?)</title>', t) or [''])[0])
    h1 = [strip(x) for x in re.findall(r'(?is)<h1[^>]*>(.*?)</h1>', t)]
    robots = re.findall(r'(?i)<meta[^>]+name="robots"[^>]+content="([^"]+)"', t)
    canon = re.findall(r'(?i)<link[^>]+rel="canonical"[^>]+href="([^"]+)"', t)
    desc = re.findall(r'(?i)<meta[^>]+name="description"[^>]+content="([^"]+)"', t)
    m = re.search(r'(?is)<main\b.*?</main>', t)
    body = m.group(0) if m else t
    body = re.sub(r'(?is)<script.*?</script>|<style.*?</style>|<nav\b.*?</nav>|<header\b.*?</header>|<footer\b.*?</footer>|<noscript.*?</noscript>', ' ', body)
    words = len(strip(body).split())
    faq_ld = 0
    for blk in re.findall(r'(?is)<script[^>]+application/ld\+json[^>]*>(.*?)</script>', t):
        faq_ld += len(re.findall(r'"@type"\s*:\s*"Question"', blk))
    details = len(re.findall(r'(?i)<summary\b', body))
    qh = len([x for x in re.findall(r'(?is)<h[23][^>]*>(.*?)</h[23]>', body) if strip(x).endswith('?')])
    print(json.dumps(dict(file=f, title=title, title_len=len(title), h1=h1, robots=robots, canonical=canon,
                          desc_len=len(desc[0]) if desc else None, words_main=words, faq_ld=faq_ld,
                          summary_items=details, question_headings=qh), ensure_ascii=False))
