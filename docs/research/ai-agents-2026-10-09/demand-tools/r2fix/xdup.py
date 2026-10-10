"""Find Planner pools split across clusters (same India, Kerala and UAE range + competition index + bids). Read-only.
Usage: python3 -I xdup.py <ai-phrases-valued.csv>"""
import csv, sys, collections
rows = list(csv.DictReader(open(sys.argv[1])))
def sig(r):
    parts = []
    for l in ('india', 'kerala', 'uae'):
        parts.append((r[l + '_range'], r[l + '_comp_idx'], r[l + '_bid_high_inr']))
    return tuple(parts)
g = collections.defaultdict(list)
for r in rows:
    if r['india_range'] in ('', 'none'): continue
    if not any(r[l + '_bid_high_inr'] for l in ('india', 'kerala', 'uae')): continue   # need a bid to call it one pool
    g[sig(r)].append(r)
n = 0
for s, v in g.items():
    cl = {r['cluster'] for r in v}
    kept = {c for c in cl if not c.startswith('X-')}
    if len(cl) > 1 and kept:
        n += 1
        print('POOL', s[0], '|', '; '.join('%s [%s, %s, %s]' % (r['keyword'], r['cluster'], r['intent'], r['sources']) for r in v))
print('pools split across clusters (at least one kept):', n)
