#!/usr/bin/env python3
"""Print a compact digest of saved pages for manual review: title, H1, H2s, words, proof cues in context,
logo alt texts, prices, addresses. Usage: python3 -I peek.py <pages_dir> <id> [<id> ...]"""
import html, os, re, sys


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


def text_of(doc):
    d = re.sub(r'(?is)<(script|style|noscript|svg|template|iframe)[^>]*>.*?</\1>', ' ', doc)
    d = re.sub(r'(?is)<!--.*?-->', ' ', d)
    m = re.search(r'(?is)<body[^>]*>(.*)</body>', d)
    return strip(m.group(1) if m else d)


CUES = r'(?i)case stud|our clients|clients? include|trusted by|worked with|we helped|we worked|portfolio|success stor|testimonial|results?:|increase[d]? (?:in|by)|% (?:increase|more|growth)|leads? (?:in|per|a) |years? of experience|\bAED\b|₹|\bUSD\b|\$\d|office|address|licen[cs]e|\+971|\+91|\+1 |\+44|\+92'

for pid in sys.argv[2:]:
    p = os.path.join(sys.argv[1], f'{pid}.html')
    if not os.path.exists(p):
        print(f'== {pid}: no file')
        continue
    doc = read(p)
    t = text_of(doc)
    title = strip(re.search(r'(?is)<title[^>]*>(.*?)</title>', doc).group(1)) if re.search(r'(?is)<title[^>]*>(.*?)</title>', doc) else ''
    h1 = [strip(x) for x in re.findall(r'(?is)<h1[^>]*>(.*?)</h1>', doc)]
    h2 = [strip(x) for x in re.findall(r'(?is)<h2[^>]*>(.*?)</h2>', doc)]
    alts = [html.unescape(a).strip() for a in re.findall(r'(?is)<img[^>]+alt=["\']([^"\']{2,80})["\']', doc)]
    logo_alts = [a for a in alts if re.search(r'(?i)logo|client|partner|brand', a)]
    words = len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'-]*", t))
    print(f'\n== {pid} | {title} | words {words}')
    print('H1:', ' || '.join(h1)[:250])
    print('H2:', ' | '.join(h2)[:900])
    print('logo/client alts:', ' ; '.join(dict.fromkeys(logo_alts))[:600])
    seen = 0
    for m in re.finditer(CUES, t):
        s = t[max(0, m.start() - 120): m.end() + 160]
        print('  >', s.replace('\n', ' ')[:300])
        seen += 1
        if seen >= 14:
            break
