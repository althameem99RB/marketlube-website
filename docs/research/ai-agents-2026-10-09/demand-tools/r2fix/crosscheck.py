"""Cross-check raw.json (parsed from the raw exports) against the canonical CSVs for every kept AI phrase. Read-only.
Usage: python3 -I crosscheck.py <raw.json> <ai-phrases-valued.csv> <keyword-planner dir>"""
import csv, json, sys
RAW, PH, KP = sys.argv[1:4]
raw = json.load(open(RAW))
kept = {r['keyword']: r for r in csv.DictReader(open(PH)) if not r['cluster'].startswith('X-')}
L6 = ['india', 'kerala', 'uae', 'qatar', 'saudi', 'obk']
def norm(x): return (x or '').replace(' to ', '-').strip()
bad = 0; n = 0
for r in csv.DictReader(open(KP + '/2026-10-09-it-round2/volumes-round2.csv')):
    k = r['phrase']
    src = raw.get(k, {}).get('r2list', {})
    for l in L6:
        a = norm(r[l + '_range']) or 'none'; b = src.get(l, {}).get('range', 'MISSING')
        ah = r[l + '_bid_high_inr']; bh = src.get(l, {}).get('hi')
        n += 1
        if a != b or (ah and (bh is None or abs(float(ah) - bh) > 0.6)):
            bad += 1; print('R2 MISMATCH', k, l, a, b, ah, bh, '(kept)' if k in kept else '')
for r in csv.DictReader(open(KP + '/2026-10-09-it/volumes-708.csv')):
    k = r['keyword']
    if k not in kept: continue
    src = raw.get(k, {}).get('r1list', {})
    for l in L6:
        a = norm(r[l]) or 'none'; b = src.get(l, {}).get('range', 'MISSING')
        ah = r[l + '_bid_hi']; bh = src.get(l, {}).get('hi')
        n += 1
        if a != b or (ah and (bh is None or abs(float(ah) - bh) > 0.6)):
            bad += 1; print('708 MISMATCH', k, l, a, b, ah, bh)
nd = 0
for r in csv.DictReader(open(KP + '/2026-10-09-it/discover-ideas.csv')):
    k = r['keyword']
    if k not in kept: continue
    src = raw.get(k, {}).get('r1disc', {})
    for l in ['india', 'kerala', 'uae', 'gcc5']:
        a = norm(r[l]) or 'none'; b = src.get(l, {}).get('range', 'MISSING')
        nd += 1
        if a != b:
            bad += 1; print('DISC MISMATCH', k, l, a, b)
    for l in ['india', 'uae', 'gcc5']:
        ah = r[l + '_bid_hi']; bh = src.get(l, {}).get('hi')
        if ah and (bh is None or abs(float(ah) - bh) > 0.6):
            bad += 1; print('DISC BID MISMATCH', k, l, ah, bh)
print('cells checked: lists', n, 'discover', nd, '; mismatches', bad)
