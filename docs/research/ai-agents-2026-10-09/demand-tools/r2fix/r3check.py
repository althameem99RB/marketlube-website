"""Check round 3 candidates against every phrase measured so far (exact and near-twin). Read-only.
Usage: python3 -I r3check.py <raw.json> <keyword-planner dir> <candidates.txt>"""
import io, csv, glob, json, re, sys
RAW, KP, CAND = sys.argv[1:4]
measured = {}
for k, v in json.load(open(RAW)).items():
    measured[k] = '+'.join(sorted(v.keys()))
def read_export(path):
    raw = open(path, 'rb').read()
    try: t = raw.decode('utf-16')
    except Exception: t = raw.decode('utf-8', 'replace')
    rows = list(csv.reader(io.StringIO(t), delimiter='\t'))
    out = {}
    for r in rows[3:]:
        if r and r[0].strip():
            out[r[0].strip().lower()] = r[2] if len(r) > 2 else ''
    return out
extra = glob.glob(KP + '/2026-10-07/Keyword Stats*.csv') + glob.glob(KP + '/2026-10-09-logistics/raw/*.csv')
for f in extra:
    for k, v in read_export(f).items():
        measured.setdefault(k, 'other:' + f.split('/')[-2])
STOP = {'in', 'for', 'the', 'a', 'an', 'of', 'to', 'with', 'and', '&', 'based', 'services', 'service'}
def norm(k):
    t = re.sub(r'[^a-z0-9ഀ-ൿ ]', ' ', k.lower()).split()
    out = []
    for w in t:
        if w in STOP: continue
        if w.endswith('ies') and len(w) > 4: w = w[:-3] + 'y'
        elif w.endswith('s') and not w.endswith('ss') and len(w) > 3: w = w[:-1]
        w = {'chatbot': 'chatbot', 'chat': 'chat', 'bot': 'bot'}.get(w, w)
        out.append(w)
    s = ' '.join(sorted(out)).replace('chat bot', 'chatbot')
    return s
nm = {}
for k in measured: nm.setdefault(norm(k), []).append(k)
cands = [l.strip() for l in open(CAND) if l.strip() and not l.startswith('SET ') and not l.startswith('#')]
print('candidates:', len(cands), 'unique:', len(set(cands)))
for c in cands:
    if c in measured: print('MEASURED  ', c, '<-', measured[c]); continue
    twins = [k for k in nm.get(norm(c), []) if k != c]
    if twins: print('NEAR-TWIN ', c, '<-', twins[:4]); continue
    print('new       ', c)
