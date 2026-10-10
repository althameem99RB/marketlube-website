#!/usr/bin/env python3
"""Template test: how much of a logistics page's main text reappears on the same site's page for another industry.

Text is taken without header, nav, footer and aside; industry words (logistics, freight, courier, the sibling's industry)
and place words are replaced by placeholders before 8-word shingles are compared, so a page that only swaps the
industry word scores close to 100%. A baseline against the site's home page shows how much is shared boilerplate.
Usage: python3 -I overlap.py <pairs.tsv: id, logistics_file, sibling_file, home_file or '-', sibling_url> <out.tsv>"""
import html, re, sys

IND = r"logistics?|freight(?:[\s-]forward(?:ing|ers?))?|forwarders?|courier(?:s)?|cargo|shipping|supply[\s-]chain|transport(?:ation)?|trucking|3pl|" \
      r"real[\s-]estate|property|healthcare|health|medical|clinics?|hospitals?|dental|restaurants?|food|education(?:al)?|schools?|e-?commerce|retail|" \
      r"hospitality|hotels?|automotive|car|construction|manufacturing|finance|financial|legal|law|beauty|salons?|fashion|travel|tourism|fitness|" \
      r"interior(?:s)?|insurance|saas|technology|tech|oil|gas|energy|jewell?ery|startups?"
PLACE = r"dubai|abu dhabi|sharjah|ajman|uae|united arab emirates|india|kerala|kochi|calicut|kozhikode|mumbai|delhi|bangalore|bengaluru|chennai|" \
        r"hyderabad|pune|riyadh|saudi(?: arabia)?|qatar|doha|oman|bahrain|kuwait|gcc|usa|uk|london"


def read(p):
    b = open(p, 'rb').read()
    for enc in ('utf-8', 'cp1252', 'latin-1'):
        try:
            return b.decode(enc)
        except Exception:
            pass
    return b.decode('utf-8', 'replace')


def main_text(doc):
    d = re.sub(r'(?is)<(script|style|noscript|svg|template|iframe)[^>]*>.*?</\1>', ' ', doc)
    d = re.sub(r'(?is)<!--.*?-->', ' ', d)
    d = re.sub(r'(?is)<(header|nav|footer|aside)\b[^>]*>.*?</\1>', ' ', d)
    m = re.search(r'(?is)<body[^>]*>(.*)</body>', d)
    t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', ' ', m.group(1) if m else d))).strip().lower()
    t = re.sub(r'\b(?:' + IND + r')\b', ' IND ', t)
    t = re.sub(r'\b(?:' + PLACE + r')\b', ' PLACE ', t)
    return re.findall(r"[a-z0-9]+|IND|PLACE", t)


def shingles(tokens, k=8):
    return {' '.join(tokens[i:i + k]) for i in range(max(0, len(tokens) - k + 1))}


def main():
    out = []
    for line in open(sys.argv[1], encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        pid, a, b, h, burl = line.rstrip('\n').split('\t')
        ta, tb = main_text(read(a)), main_text(read(b))
        sa, sb = shingles(ta), shingles(tb)
        share = len(sa & sb) / len(sa) if sa else 0
        base = ''
        if h != '-':
            sh = shingles(main_text(read(h)))
            base = round(100 * len(sa & sh) / len(sa), 1) if sa else ''
            uniq = sa - sh
            share_x = round(100 * len(uniq & sb) / len(uniq), 1) if uniq else ''
        else:
            share_x = ''
        out.append((pid, len(ta), len(tb), round(100 * share, 1), base, share_x, burl))
        print(pid, f'logistics page {len(ta)} words; sibling {len(tb)} words; shared 8-word runs {100 * share:.1f}%; home baseline {base}%; shared beyond home {share_x}%', burl)
    with open(sys.argv[2], 'w', encoding='utf-8') as f:
        f.write('id\tlogistics_words\tsibling_words\tshared_pct\thome_baseline_pct\tshared_beyond_home_pct\tsibling_url\n')
        for r in out:
            f.write('\t'.join(map(str, r)) + '\n')


if __name__ == '__main__':
    main()
