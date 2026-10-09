"""Monte Carlo companion to forecast.py: instead of multiplying every low (or every high) together, draw each
uncertain input from its stated range and report the 10th, 50th and 90th percentiles. Read-only on inputs.
Usage: python3 -I mc.py <it_plan_dir> [sims]
Writes <it_plan_dir>/forecast-tools/mc.json."""
import sys, json, math, random, collections
sys.argv += [] if len(sys.argv) > 2 else ['4000']
PLAN, SIMS = sys.argv[1], int(sys.argv[2])
sys.path.insert(0, PLAN + '/forecast-tools')
random.seed(20261009)

# reuse forecast.py's constants and row logic without re-running its outputs
import importlib.util
spec = importlib.util.spec_from_file_location('fc', PLAN + '/forecast-tools/forecast.py')
src = open(PLAN + '/forecast-tools/forecast.py').read()
cut = src.index('# ---------- 6. compute ----------')
ns = {'__name__': 'fc_consts', 'sys': sys}
sys_argv_saved = list(sys.argv); sys.argv = ['forecast.py', PLAN]
exec(compile(src[:cut], 'forecast_consts', 'exec'), ns)
sys.argv = sys_argv_saved
D = ns['D']; INTENT_F = ns['INTENT_F']; KERALA_SHARE = ns['KERALA_SHARE']
LOW, CEIL = ns['LOW'], ns['CEIL']
ctr_at, RAMP, OPEN = ns['ctr_at'], ns['RAMP'], ns['OPEN']
status_of, page_type, tier_of, open_key, service_of = ns['status_of'], ns['page_type'], ns['tier_of'], ns['open_key'], ns['service_of']
BUYER = ns['BUYER']; MARKET = ns['MARKET']
F_LOCAL_LOW, F_COMMERCIAL, F_AIO = ns['F_LOCAL_LOW'], ns['F_COMMERCIAL'], ns['F_AIO']

def logu(a, b, u):
    return math.exp(math.log(a) + (math.log(b) - math.log(a)) * u)

# rows in scope: A and B as built; C (UAE .ae and Kochi) conditional on an opening month
rows = []
for r in D['rows']:
    c, intent, owner = r['cluster'], r['intent'], r['owner']
    st = status_of(c, owner, intent)
    if intent not in BUYER and not (intent in ('learn', 'product') and st in ('A', 'B')):
        continue
    if c == 'BEST-PRODUCT' or st not in ('A', 'B', 'C'):
        continue
    pt = page_type(c, owner, intent); serp = 'P' if pt == 'post' else 'L'
    tier = tier_of(c, st); ok = open_key(c, st)
    for loc in r['value_locs']:
        ps = r['pools'].get(loc, [])
        if not ps: continue
        share = KERALA_SHARE if (r['localised'] and loc == 'kerala') else 1.0
        pools = [(LOW[p['range']] * share, CEIL[p['range']] * share, p['bid_lo'] or 0.0, p['bid_hi'] or 0.0,
                  INTENT_F.get(p['intent'], 0.0)) for p in ps]
        rows.append({'c': c, 'loc': loc, 'st': st, 'pt': pt, 'serp': serp, 'tier': tier, 'ok': ok, 'pools': pools,
                     'svc': service_of(c), 'market': MARKET[loc]})

def path_pos(tier, u, i):
    """Position i months after first eligibility, interpolated in log space between the low (u=0), mid (u=.5)
    and high (u=1) paths; 'not ranking' counts as position 100."""
    lo = RAMP[tier]['low'][min(i, 11)] or 100; mi = RAMP[tier]['mid'][min(i, 11)] or 100; hi = RAMP[tier]['high'][min(i, 11)] or 100
    if u < 0.5:
        a, b, t = lo, mi, u / 0.5
    else:
        a, b, t = mi, hi, (u - 0.5) / 0.5
    return math.exp(math.log(a) + (math.log(b) - math.log(a)) * t)

def sim_once(c_open):
    u_pack = random.random(); u_post = random.random()
    u_tier = {t: random.random() for t in RAMP}
    rate = {'service': logu(0.015, 0.08, random.random()), 'post': logu(0.002, 0.015, random.random())}
    t_bid = random.random(); close = 0.10 + 0.20 * random.random()
    acc = collections.defaultdict(float)
    for r in rows:
        vol = 0.0; bidv = 0.0; buy = 0.0
        for (lo, hi, bl, bh, w) in r['pools']:
            if lo > 0:
                v = logu(lo, hi, random.random())
            else:
                v = hi * random.random()
            vol += v; bidv += v * (bl + (bh - bl) * t_bid); buy += v * w
        if r['serp'] == 'P':
            f = logu(F_AIO, 1.0, u_post)
        else:
            f = logu(F_LOCAL_LOW, 1.0 if r['loc'] in ('india', 'kerala') else F_COMMERCIAL, u_pack)
        if r['st'] == 'C':
            om = c_open if r['ok'] == 'C-ae' else None   # Kochi stays shut in this run
        else:
            om = OPEN[r['ok']]['mid']
        if om is None: continue
        for m in range(1, 13):
            if m < om: continue
            pos = path_pos(r['tier'], u_tier[r['tier']], m - om)
            k = ctr_at(pos if pos < 21 else None) * f
            cl = vol * k; ld = buy * k * rate[r['pt']]; av = bidv * k
            grp = 'AB' if r['st'] in ('A', 'B') else 'C'
            acc[(grp, 'clicks')] += cl; acc[(grp, 'leads')] += ld; acc[(grp, 'adval')] += av; acc[(grp, 'clients')] += ld * close
            if m == 12:
                acc[(grp, 'm12_clicks')] += cl; acc[(grp, 'm12_leads')] += ld; acc[(grp, 'm12_adval')] += av; acc[(grp, 'm12_clients')] += ld * close
            acc[(grp, r['market'], 'leads')] += ld; acc[(grp, r['svc'], 'leads')] += ld
            acc[(grp, r['market'], 'clicks')] += cl; acc[(grp, r['svc'], 'clicks')] += cl
    return acc

def pct(xs, q):
    xs = sorted(xs); i = (len(xs) - 1) * q; a = int(math.floor(i)); b = min(a + 1, len(xs) - 1)
    return xs[a] + (xs[b] - xs[a]) * (i - a)

out = {}
for label, c_open in (('ae_opens_month7', 7), ('ae_opens_month4', 4), ('ae_open_from_month1', 1)):
    runs = [sim_once(c_open) for _ in range(SIMS)]
    keys = set(k for a in runs for k in a)
    out[label] = {'|'.join(map(str, k)): {'p10': pct([a.get(k, 0.0) for a in runs], .1), 'p50': pct([a.get(k, 0.0) for a in runs], .5),
                                          'p90': pct([a.get(k, 0.0) for a in runs], .9), 'mean': sum(a.get(k, 0.0) for a in runs) / SIMS}
                  for k in keys}
json.dump(out, open(PLAN + '/forecast-tools/mc.json', 'w'), indent=0)
for label in out:
    print('==', label)
    for k in sorted(out[label]):
        if k.count('|') == 1:
            v = out[label][k]
            print('%-22s p10 %10.1f  p50 %10.1f  p90 %10.1f  mean %10.1f' % (k, v['p10'], v['p50'], v['p90'], v['mean']))
