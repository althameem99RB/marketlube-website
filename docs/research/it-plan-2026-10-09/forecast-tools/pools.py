"""Pool-level demand for the forecast, rebuilt with the demand stage's own code (build_demand.py, run read-only via
runpy into a temporary output), plus the top-of-page bid LOW for Discover pools (from disc.json) and a fallback
median bid LOW, which the demand stage didn't need.
Usage: python3 -I pools.py <it_plan_dir> <out_json>
Writes only <out_json> and files under <it_plan_dir>/forecast-tools/tmp/."""
import sys, os, io, json, csv, runpy, contextlib, statistics, collections, filecmp

PLAN, OUT = sys.argv[1], sys.argv[2]
T = PLAN + '/demand-tools/'
TMP = PLAN + '/forecast-tools/tmp/'
os.makedirs(TMP, exist_ok=True)
sys.argv = ['build_demand.py', PLAN, TMP + 'demand-rerun.csv', TMP + 'demand-rerun.json']
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    g = runpy.run_path(T + 'build_demand.py', run_name='build_demand_rerun')
same = filecmp.cmp(TMP + 'demand-rerun.csv', PLAN + '/demand-clusters.csv', shallow=False)
print('rerun identical to demand-clusters.csv:', same)

res, C, rows708 = g['res'], g['C'], g['rows708']
fam, fam_bid, fallback_ok = g['fam'], g['fam_bid'], g['fallback_ok']
MID, LO, HI = g['MID'], g['LO'], g['HI']
LV = g['LV']
disc = {e['keyword']: e for e in json.load(open(T + 'disc.json'))}

# median top-of-page bid LOW per location and service family (hire phrases of the 708), the twin of fam_bid
fam_bid_lo = collections.defaultdict(dict)
for loc in LV + ['kerala']:
    byfam = collections.defaultdict(list)
    for r in rows708:
        if r['intent'] in ('hire', 'hire-head') and r.get(loc + '_bid_lo') and r[loc] not in ('none', ''):
            byfam[fam(r['cluster'])].append(r[loc + '_bid_lo'])
    allv = [x for v in byfam.values() for x in v]
    for f_, v in byfam.items():
        fam_bid_lo[loc][f_] = statistics.median(v)
    fam_bid_lo[loc]['_all'] = statistics.median(allv)

def disc_rows(e):
    out = []
    for p in e['disc']:
        rr = {'keyword': p['rep'], 'cluster': e['cluster'], 'intent': p['cls'], 'src': 'disc'}
        d = disc.get(p['rep'], {'loc': {}})
        for l in ['india', 'kerala', 'uae']:
            rr[l] = p[l]; rr[l + '_bid_hi'] = p[l + '_bid']; rr[l + '_idx'] = p[l + '_idx']; rr[l + '_bid_lo'] = None
            dl = d['loc'].get(l) or {}
            rr[l + '_bid_lo_real'] = dl.get('bid_lo')
        for l in ['qatar', 'saudi', 'obk']:
            rr[l] = 'none'; rr[l + '_bid_hi'] = None
        out.append(rr)
    return out

def pools_in(rows, loc, cluster):
    """The demand stage's pool_sum, returning the pools instead of sums (same key, same fallback rule)."""
    seen = set(); out = []
    for r in rows:
        rng = r.get(loc)
        if rng in (None, '', 'none'): continue
        bid = r.get(loc + '_bid_hi'); idx = r.get(loc + '_idx')
        key = (rng, idx, r.get(loc + '_bid_lo'), bid) if bid else ('solo', r['keyword'])
        if key in seen: continue
        seen.add(key)
        lo_bid = r.get(loc + '_bid_lo') if r.get('src') != 'disc' else r.get(loc + '_bid_lo_real')
        hi_bid = bid; fb = False
        if not hi_bid and fallback_ok(cluster, loc) and MID[rng] >= 500:
            hi_bid = fam_bid[loc].get(fam(r['cluster']), fam_bid[loc]['_all'])
            lo_bid = fam_bid_lo[loc].get(fam(r['cluster']), fam_bid_lo[loc]['_all']); fb = True
        if hi_bid and not lo_bid:
            lo_bid = None
        out.append({'keyword': r['keyword'], 'range': rng, 'bid_lo': lo_bid, 'bid_hi': hi_bid, 'fallback': fb,
                    'intent': r.get('intent', 'hire'), 'src': r.get('src', '708')})
    return out

rows_out = []
check_bad = 0
for x in res:
    c = x['parent']
    e = C[c]
    allr = [r for r in e['rows'] if r['has']] + disc_rows(e)
    if not allr:
        continue
    locs = x['value_locs'] if x['value_locs'] else []
    entry = {k: x[k] for k in ('cluster', 'parent', 'intent', 'owner', 'fit', 'value_score', 'localised')}
    entry['value_locs'] = locs
    entry['note'] = x.get('note', '')
    entry['cells'] = {l: list(v) for l, v in x['cells'].items()}
    entry['pools'] = {}
    for l in ['india', 'kerala', 'uae', 'qatar', 'saudi', 'obk']:
        ps = pools_in(allr, l, c)
        if x['localised'] and l not in locs:
            continue
        entry['pools'][l] = ps
        midsum = sum(MID[p['range']] for p in ps)
        if midsum != x['cells'][l][0]:
            check_bad += 1
            print('cell mismatch', x['cluster'], l, midsum, x['cells'][l][0])
    rows_out.append(entry)
print('rows', len(rows_out), 'cell mismatches', check_bad)
json.dump({'rows': rows_out, 'fam_bid': fam_bid, 'fam_bid_lo': fam_bid_lo, 'intent_f': g['INTENT_F'],
           'kerala_share': g['KERALA_SHARE']}, open(OUT, 'w'), ensure_ascii=False, default=str, indent=0)
