"""Compare this map's per-phrase intents with the IT plan's own (intent-708.csv, intent-discover.csv). Read-only.
Usage: python3 -I compare_intents.py <ai-phrases-valued.csv> <it-plan demand-tools dir>"""
import csv, sys, collections
PH, T = sys.argv[1], sys.argv[2]
it = {}
for r in csv.DictReader(open(T + '/intent-708.csv')):
    it[r['keyword']] = (r['intent'], '708')
for r in csv.DictReader(open(T + '/intent-discover.csv')):
    for m in [x.strip() for x in r['members'].split('|')]:
        it.setdefault(m, (r['class'], 'disc'))
diff = collections.defaultdict(list); same = 0; notseen = 0
for r in csv.DictReader(open(PH)):
    if r['cluster'].startswith('X-'): continue
    k = r['keyword']
    if k not in it: notseen += 1; continue
    if it[k][0] != r['intent']:
        diff[(r['intent'], it[k][0])].append((r['cluster'], k, it[k][1], r['india_range']))
    else: same += 1
print('kept phrases the IT plan classified the same:', same, '; not classified by the IT plan:', notseen)
for (a, b), v in sorted(diff.items(), key=lambda x: -len(x[1])):
    print('\n== this map %s -> IT plan %s (%d)' % (a, b, len(v)))
    for x in sorted(v): print('   ', x)
