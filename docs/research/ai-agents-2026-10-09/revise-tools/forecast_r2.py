# Revision 2 (plan.md, 9 Oct 2026): the SEO critic's variant A (IT44 at its latest band, 10 to 100 in India; IT10 on R3 in both cases)
# plus revision 2's dates: IT16 moves to Thu 19 Nov (first month Dec in the base case, Jan conservative) and IT10 to Tue 1 Dec
# (Jan base, Feb conservative). Otherwise plan-tools/forecast_ai.py unchanged. Variant B (VARIANT=B): IT17 and IT16 on R5 in the base case too.
"""12-month forecast for push 27's NEW search rows, with the IT plan's own method (forecast.md §2; forecast.py,
mc.py in scratchpad/it-plan/forecast-tools). Research only. Usage: python3 -I forecast_ai.py [sims]

Method, copied from the IT plan:
- volumes: Planner band -> low (floor), mid (geometric midpoint), high (Planner midpoint); one pool per phrase here
  (each row below is one phrase per location, as Planner reports it); Kerala is inside India, never added.
- clicks = searches x CTR(position) x SERP factor; posts: AI Overview factor 0.484 (low), 0.696 (mid), 1.0 (high).
- CTR: Advanced Web Ranking, unbranded, all devices, July 2026 (positions 1-10); 11-20 desktop curve held
  non-increasing; past 20 = 0.
- enquiries = clicks x buyer share (intent factor: product 0.05, learn 0.3) x post enquiry rate 0.2% / 0.5% / 1.5%.
- clients = enquiries x 1 in 10 / 1 in 5 / 3 in 10.
- ramp: the IT plan's tier paths (R1 niche, R3 national topics, R5 vendor-held), by months since a post can
  first rank.
Cases (this plan's choice, stated in plan.md §8):
- conservative = scenario mid inputs, the slower tier, the later first month;
- base = Monte Carlo median (4,000 draws, inputs drawn as in mc.py), the faster tier, the earlier first month.
"""
import math, random, sys, collections

SIMS = int(sys.argv[1]) if len(sys.argv) > 1 else 4000
random.seed(20261009)

LOW = {'0-10': 0, '10-100': 10, '100-1K': 100, '1K-10K': 1000}
GEO = {'0-10': 3, '10-100': 31.6, '100-1K': 316, '1K-10K': 3162}
PMID = {'0-10': 5, '10-100': 50, '100-1K': 500, '1K-10K': 5000}
CEIL = {'0-10': 10, '10-100': 100, '100-1K': 1000, '1K-10K': 10000}
VOL = {'low': LOW, 'mid': GEO, 'high': PMID}
CTR = {1: .1938, 2: .0964, 3: .0602, 4: .0388, 5: .0268, 6: .0186, 7: .0137, 8: .0110, 9: .0094, 10: .0081}
for p, v in zip(range(11, 21), [.0067, .0070, .0082, .0088, .0080, .0067, .0064, .0055, .0052, .0027]):
    CTR[p] = min(v, CTR[p - 1])

def ctr_at(pos):
    if pos is None or pos > 20: return 0.0
    if pos <= 1: return CTR[1]
    a = int(math.floor(pos)); b = min(a + 1, 20)
    return CTR[a] if a == b else CTR[a] + (CTR[b] - CTR[a]) * (pos - a)

F_AIO = 9.69 / 20.02
FPOST = {'low': F_AIO, 'mid': math.sqrt(F_AIO), 'high': 1.0}
RATE = {'low': 0.002, 'mid': 0.005, 'high': 0.015}
CLOSE = {'low': 0.10, 'mid': 0.20, 'high': 0.30}
INTENT = {'product': 0.05, 'learn': 0.3, 'price': 0.7}
N = None
RAMP = {
 'R1': {'low': [N, N, 40, 30, 25, 22, 20, 18, 16, 15, 14, 13], 'mid': [N, 30, 18, 12, 9, 8, 7, 6, 6, 5, 5, 5],
        'high': [20, 8, 5, 4, 3, 3, 2, 2, 2, 2, 2, 2]},
 'R3': {'low': [N, N, 50, 45, 40, 35, 32, 30, 28, 26, 25, 24], 'mid': [N, 45, 32, 25, 20, 17, 15, 14, 13, 12, 11, 10],
        'high': [30, 15, 10, 8, 7, 6, 5, 5, 5, 4, 4, 4]},
 'R5': {'low': [N, N, N, 70, 60, 50, 45, 40, 38, 36, 35, 34], 'mid': [N, N, 60, 45, 35, 28, 24, 20, 18, 16, 15, 14],
        'high': [N, 30, 18, 12, 9, 8, 7, 6, 6, 5, 5, 5]},
}
MONTHS = ['Nov 26', 'Dec 26', 'Jan 27', 'Feb 27', 'Mar 27', 'Apr 27', 'May 27', 'Jun 27', 'Jul 27', 'Aug 27', 'Sep 27', 'Oct 27']

# Each row: post, phrase, intent, pools by location (band), tiers and first month (1 = Nov 2026) per case.
# Sources: volumes-round2.csv (round 2, 9 Oct) and volumes-708.csv / Discover (round 1), as parsed by the demand
# stage into demand-tools/ai-phrases-valued.csv. Gulf = UAE, Qatar, Saudi Arabia, OBK (value locations for topics).
import os
BASE_HEAD = 'R5' if os.environ.get('VARIANT') == 'B' else 'R3'
ROWS = [
 {'post': 'IT17', 'phrase': 'ai calling agent', 'intent': 'product',
  'pools': {'india': '1K-10K', 'uae': '10-100', 'qatar': '10-100', 'saudi': '10-100', 'obk': '10-100'},
  'tier': {'conservative': 'R5', 'base': BASE_HEAD}, 'open': {'conservative': 3, 'base': 2}},
 {'post': 'IT16', 'phrase': 'ai receptionist', 'intent': 'product',
  'pools': {'india': '1K-10K', 'uae': '10-100', 'qatar': '10-100', 'saudi': '10-100', 'obk': '10-100'},
  'tier': {'conservative': 'R5', 'base': BASE_HEAD}, 'open': {'conservative': 3, 'base': 2}},
 {'post': 'IT16', 'phrase': 'ai phone answering service', 'intent': 'product',
  'pools': {'india': '10-100', 'uae': '10-100', 'qatar': '0-10', 'saudi': '10-100', 'obk': '0-10'},
  'tier': {'conservative': 'R5', 'base': 'R3'}, 'open': {'conservative': 3, 'base': 2}},
 {'post': 'IT44', 'phrase': 'malayalam ai chatbot', 'intent': 'product',
  'pools': {'india': '10-100', 'uae': '10-100', 'qatar': '10-100', 'saudi': '10-100', 'obk': '10-100'},
  'tier': {'conservative': 'R3', 'base': 'R1'}, 'open': {'conservative': 4, 'base': 3}},
 {'post': 'C3 refresh', 'phrase': 'whatsapp ai agent', 'intent': 'product',
  'pools': {'india': '100-1K', 'uae': '10-100', 'qatar': '10-100', 'saudi': '10-100', 'obk': '10-100'},
  'tier': {'conservative': 'R3', 'base': 'R3'}, 'open': {'conservative': 3, 'base': 2}},
 {'post': 'IT10 (if D80)', 'phrase': 'ai automation examples', 'intent': 'learn',
  'pools': {'india': '100-1K', 'uae': '10-100'},
  'tier': {'conservative': 'R3', 'base': 'R3'}, 'open': {'conservative': 4, 'base': 3}},
 {'post': 'IT10 (if D80)', 'phrase': 'examples of ai automation', 'intent': 'learn',
  'pools': {'india': '10-100', 'uae': '10-100'},
  'tier': {'conservative': 'R3', 'base': 'R3'}, 'open': {'conservative': 4, 'base': 3}},
]

def scenario(row, case, sc='mid', intent_override=None):
    """forecast.py's arithmetic for one case at one scenario (low, mid or high inputs)."""
    w = INTENT[intent_override or row['intent']]
    tier, om = row['tier'][case], row['open'][case]
    S = sum(VOL[sc][b] for b in row['pools'].values())
    clicks = leads = 0.0; detail = []
    for m in range(1, 13):
        pos = None if m < om else RAMP[tier][sc][min(m - om, 11)]
        k = ctr_at(pos) * FPOST[sc]
        c = S * k; l = c * w * RATE[sc]
        clicks += c; leads += l
        detail.append((MONTHS[m - 1], pos, round(c, 1)))
    return {'searches': S, 'clicks': clicks, 'leads': leads, 'clients': leads * CLOSE[sc], 'detail': detail}

def logu(a, b, u):
    return math.exp(math.log(a) + (math.log(b) - math.log(a)) * u)

def path_pos(tier, u, i):
    lo = RAMP[tier]['low'][min(i, 11)] or 100; mi = RAMP[tier]['mid'][min(i, 11)] or 100
    hi = RAMP[tier]['high'][min(i, 11)] or 100
    a, b, t = (lo, mi, u / 0.5) if u < 0.5 else (mi, hi, (u - 0.5) / 0.5)
    return math.exp(math.log(a) + (math.log(b) - math.log(a)) * t)

def mc(case, intent_override=None):
    """mc.py's draws: volumes log-uniform in band, one post factor, one speed per tier, one post rate, one close rate."""
    runs = []
    for _ in range(SIMS):
        u_post = random.random(); u_tier = {t: random.random() for t in RAMP}
        rate = logu(0.002, 0.015, random.random()); close = 0.10 + 0.20 * random.random()
        f = logu(F_AIO, 1.0, u_post)
        acc = collections.Counter()
        for r in ROWS:
            w = INTENT[intent_override or r['intent']]
            vol = 0.0
            for b in r['pools'].values():
                lo, hi = LOW[b], CEIL[b]
                vol += logu(lo, hi, random.random()) if lo > 0 else hi * random.random()
            tier, om = r['tier'][case], r['open'][case]
            for m in range(om, 13):
                pos = path_pos(tier, u_tier[tier], m - om)
                k = ctr_at(pos if pos < 21 else None) * f
                cl = vol * k; ld = cl * w * rate
                acc[(r['post'], 'clicks')] += cl; acc[(r['post'], 'leads')] += ld
                acc[('all', 'clicks')] += cl; acc[('all', 'leads')] += ld; acc[('all', 'clients')] += ld * close
                if not r['post'].startswith('IT10'):
                    acc[('noIT10', 'clicks')] += cl; acc[('noIT10', 'leads')] += ld; acc[('noIT10', 'clients')] += ld * close
        runs.append(acc)
    def pct(key, q):
        xs = sorted(a.get(key, 0.0) for a in runs); i = (len(xs) - 1) * q; a_ = int(i); b_ = min(a_ + 1, len(xs) - 1)
        return xs[a_] + (xs[b_] - xs[a_]) * (i - a_)
    keys = sorted({k for a in runs for k in a})
    return {k: (pct(k, .1), pct(k, .5), pct(k, .9)) for k in keys}

print('=== Conservative case: scenario mid inputs, slower tier, later first month (forecast.py arithmetic) ===')
tot = collections.Counter()
for r in ROWS:
    s = scenario(r, 'conservative')
    print(f"{r['post']:14s} {r['phrase']:28s} searches/mo {s['searches']:7.1f}  y1 clicks {s['clicks']:7.1f}  "
          f"y1 enquiries {s['leads']:.4f}  clients {s['clients']:.5f}  tier {r['tier']['conservative']} from {MONTHS[r['open']['conservative']-1]}")
    tot['clicks'] += s['clicks']; tot['leads'] += s['leads']; tot['clients'] += s['clients']
print(f"TOTAL (all rows)  y1 clicks {tot['clicks']:.1f}  y1 enquiries {tot['leads']:.3f}  clients {tot['clients']:.4f}")
print()
print('=== Same case, scenario low and high (bounds, not outcomes) ===')
for sc in ('low', 'high'):
    t = collections.Counter()
    for r in ROWS:
        s = scenario(r, 'conservative', sc); t['clicks'] += s['clicks']; t['leads'] += s['leads']
    print(f"{sc:5s} y1 clicks {t['clicks']:8.1f}  y1 enquiries {t['leads']:.3f}")
print()
print('=== Base case: scenario mid inputs on the faster tier and earlier first month ===')
tot = collections.Counter()
for r in ROWS:
    s = scenario(r, 'base')
    print(f"{r['post']:14s} {r['phrase']:28s} y1 clicks {s['clicks']:7.1f}  y1 enquiries {s['leads']:.4f}  tier {r['tier']['base']} from {MONTHS[r['open']['base']-1]}")
    tot['clicks'] += s['clicks']; tot['leads'] += s['leads']; tot['clients'] += s['clients']
print(f"TOTAL (all rows)  y1 clicks {tot['clicks']:.1f}  y1 enquiries {tot['leads']:.3f}  clients {tot['clients']:.4f}")
print()
print(f'=== Monte Carlo ({SIMS} draws), 10th / 50th / 90th percentile ===')
for case in ('conservative', 'base'):
    res = mc(case)
    print('--', case)
    for k in (('all', 'clicks'), ('all', 'leads'), ('all', 'clients'), ('noIT10', 'clicks'), ('noIT10', 'leads')):
        p10, p50, p90 = res.get(k, (0, 0, 0)); print(f"   {k[0]:7s} {k[1]:8s} {p10:9.2f} {p50:9.2f} {p90:9.2f}")
    for post in ('IT17', 'IT16', 'IT44', 'C3 refresh', 'IT10 (if D80)'):
        p10, p50, p90 = res.get((post, 'clicks'), (0, 0, 0)); l = res.get((post, 'leads'), (0, 0, 0))
        print(f"   {post:14s} clicks {p10:8.1f} {p50:8.1f} {p90:8.1f}   enquiries {l[0]:.3f} {l[1]:.3f} {l[2]:.3f}")
print()
print('=== Sensitivity: product searchers valued as vendor choice (0.3 instead of 0.05), base case, MC median ===')
res = mc('base', intent_override=None)
res_v = {}
# vendor-choice: rerun with product rows at 0.3 (learn rows unchanged)
INTENT_SAVE = dict(INTENT); INTENT['product'] = 0.3
res_v = mc('base')
INTENT.clear(); INTENT.update(INTENT_SAVE)
for k in (('all', 'leads'), ('all', 'clients')):
    print(f"   {k[1]:8s} 0.05: {res[k][1]:.3f}   0.3: {res_v[k][1]:.3f}   (10th-90th at 0.3: {res_v[k][0]:.3f} to {res_v[k][2]:.3f})")
print()
print('=== Worked example: IT17, "ai calling agent", India pool only, conservative case (scenario mid) ===')
r = ROWS[0]; om = r['open']['conservative']; tier = r['tier']['conservative']
S = GEO['1K-10K']
for m in range(1, 13):
    pos = None if m < om else RAMP[tier]['mid'][min(m - om, 11)]
    k = ctr_at(pos) * FPOST['mid']
    print(f"   {MONTHS[m-1]}: position {pos}, CTR {ctr_at(pos):.4f} x factor {FPOST['mid']:.3f} -> clicks {S * k:.1f}")
