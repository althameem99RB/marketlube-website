"""What ranking would be worth: Marketlube IT services, from the 8 Oct 2026 Keyword Planner run.
Read-only on inputs. Usage: python3 -I forecast.py <it_plan_dir>
Writes <it_plan_dir>/forecast.csv, forecast-monthly.csv and forecast-tools/facts.json.
Every constant below is stated, with its source or marked as an assumption, in forecast.md."""
import sys, json, csv, math, collections

PLAN = sys.argv[1]
D = json.load(open(PLAN + '/forecast-tools/pools.json'))
INTENT_F = D['intent_f']
KERALA_SHARE = D['kerala_share']          # 0.2: Calicut-area share of Kerala's localised bare searches (demand.md 2)

# ---------- 1. searches: a Planner band to three numbers ----------
LOW = {'0-10': 0, '10-100': 10, '100-1K': 100, '1K-10K': 1000, '10K-100K': 10000, '100K-1M': 100000}
GEO = {'0-10': 3, '10-100': 31.6, '100-1K': 316, '1K-10K': 3162, '10K-100K': 31623, '100K-1M': 316228}
PMID = {'0-10': 5, '10-100': 50, '100-1K': 500, '1K-10K': 5000, '10K-100K': 50000, '100K-1M': 500000}
CEIL = {'0-10': 10, '10-100': 100, '100-1K': 1000, '1K-10K': 10000, '10K-100K': 100000, '100K-1M': 1000000}
VOL = {'low': LOW, 'mid': GEO, 'high': PMID}
SC = ['low', 'mid', 'high']

# ---------- 2. click-through rate by position ----------
# Advanced Web Ranking, Google Organic CTR Study, July 2026 snapshot (published 14 Sep 2026), Google US,
# UNBRANDED queries, all devices, positions 1 to 10.
CTR = {1: .1938, 2: .0964, 3: .0602, 4: .0388, 5: .0268, 6: .0186, 7: .0137, 8: .0110, 9: .0094, 10: .0081}
# positions 11 to 20: the same study's desktop all-SERP curve (the only 11-20 data published), held non-increasing
for p, v in zip(range(11, 21), [.0067, .0070, .0082, .0088, .0080, .0067, .0064, .0055, .0052, .0027]):
    CTR[p] = min(v, CTR[p - 1])
def ctr_at(pos):
    if pos is None or pos > 20: return 0.0
    if pos <= 1: return CTR[1]
    a = int(math.floor(pos)); b = min(a + 1, 20)
    if a == b: return CTR[a]
    return CTR[a] + (CTR[b] - CTR[a]) * (pos - a)

# SERP-layout factor, relative to that average curve (AWR's own layout and intent ratios, July 2026, desktop):
# local pack alone: #1 CTR -94% (x0.06); commercial intent #1 11.91% vs 20.02% all intents (x0.595);
# AI Overview SERPs #1 9.69% vs 20.02% (x0.484). Mid = geometric midpoint of low and high.
F_LOCAL_LOW = 0.06
F_COMMERCIAL = 11.91 / 20.02
F_AIO = 9.69 / 20.02
def factors(serp, loc):
    if serp == 'P':
        lo, hi = F_AIO, 1.0
    else:
        lo, hi = F_LOCAL_LOW, (1.0 if loc in ('india', 'kerala') else F_COMMERCIAL)
    return {'low': lo, 'mid': math.sqrt(lo * hi), 'high': hi}

# ---------- 3. enquiries ----------
# service pages: First Page Sage, B2B Conversion Rates by Industry 2026 (18 Sep 2025, upd. 23 Dec 2025):
# IT & Managed Services 1.5% of unique visitors (all channels); Ruler Analytics, Conversion Rate Benchmarks 2026
# (26 May 2026): organic search, Professional Services 8.1%, Software 7.9%. Mid = geometric midpoint, rounded.
RATE = {'service': {'low': 0.015, 'mid': 0.035, 'high': 0.08},
        'post': {'low': 0.002, 'mid': 0.005, 'high': 0.015}}      # posts: assumption
CLOSE = {'low': 0.10, 'mid': 0.20, 'high': 0.30}                  # enquiry to client: assumption

# ---------- 4. what a client is worth (our own published bands; mid = geometric midpoint) ----------
AED = 3.6725 ** -1 * 95.99   # INR per AED: USD/INR 95.99 (FBIL 1 Oct 2026, as our B11 post uses), AED pegged at 3.6725
FEE = {   # (low, high) fee in INR
    'web': (60000, 200000),            # A2: custom-designed business site in Kerala
    'web-gulf': (8000 * AED, 30000 * AED),  # web pillar FAQ: AED 8,000 to 30,000
    'ecommerce': (120000, 400000),     # A2: Shopify 1.2-3 lakh, WooCommerce 1.5-4 lakh
    'software': (400000, 1600000),     # B11: CRM or customer portal 4-16 lakh (lean Kerala team)
    'crm': (400000, 1600000),          # B11
    'erp': (1200000, 4800000),         # B11: ERP for a growing firm
    'apps': (400000, 1600000),         # assumption: no published app band; B11's portal band
    'ai': (20000, 1000000),            # N3: simple workflow to production AI agent
    'uiux': (15000, 100000),           # A2: UX and visual design line
    'it-support': (5000, 99000),       # W9: yearly maintenance plans (14 sellers, 7 Oct 2026)
}
MARGIN = 0.5   # assumption: our B11 planning rule bills at twice the salary of the people doing the work
def fee_mid(k): lo, hi = FEE[k]; return math.sqrt(lo * hi)

# ---------- 5. rows: service, market, status, page type, SERP class, ramp tier ----------
def service_of(c):
    b = c.split('@')[0]
    if b.startswith(('WEBAPP', 'PORTAL', 'SW', 'PRICE-SW', 'DX')): return 'software'
    if b.startswith(('APP', 'PRICE-APP')): return 'apps'
    if b.startswith(('ECOM', 'PRICE-ECOM')): return 'ecommerce'
    if b.startswith(('UIUX',)): return 'uiux'
    if b.startswith(('ITSUP', 'ITSVC', 'IT-', 'ITCO')): return 'it-support'
    if b.startswith(('ERP', 'ODOO', 'ERPNEXT', 'SAP', 'PRICE-ERP', 'BILLING', 'EINVOICE', 'BIZ-SW', 'IND-')): return 'erp'
    if b.startswith(('CRM', 'ZOHO', 'HUBSPOT', 'PRICE-CRM', 'BEST-PRODUCT')): return 'crm'
    if b.startswith(('AI', 'WA-', 'PRICE-AI')): return 'ai'
    if b.startswith(('WEB', 'NEAR-ME', 'PRICE-WEB', 'FREELANCE')): return 'web'
    return 'other'

BUYER = {'hire', 'hire-head', 'price', 'price-product', 'compare', 'vendor'}
CANDIDATE_POSTS = {'PRICE-APP', 'ERP-IMPL', 'SW-OFFSHORE'}
APP_PAGE = {'APP-KL', 'APP-HEAD@KL'}
KOCHI = {'WEB-KOCHI', 'SW-KOCHI', 'APP-KOCHI'}
def status_of(c, owner, intent):
    o = owner
    if c in CANDIDATE_POSTS: return 'B'
    if c in APP_PAGE: return 'B'
    if c in KOCHI or c == 'SW-CLT': return 'C'
    if c == 'ITSUP-DXB' or c == 'PRICE-WEB-DXB': return 'C'
    if 'marketlube.ae' in o: return 'C'
    if c == 'NEAR-ME@KL': return 'GBP'
    if o.startswith('/') or o.startswith('Business Profile + /'): return 'A'
    if 'xale.in' in o: return 'S'
    if any(k in o for k in ('no market presence', 'Saudi gate', 'Qatar gate', 'no Oman', 'no Kuwait', 'no Bahrain', 'no Trivandrum')): return 'D'
    if o == 'none' and any(c.endswith(s) for s in ('-KSA', '-QA', '-KWT', '-OMN', '-BHR', '-OBK', '-JED', '-GULF', '-GCC')): return 'D'
    if c == 'CRM-RE-GULF': return 'D'
    if c == 'WEB-INDUSTRY@KL': return 'C'
    return 'S'
STATUS_TXT = {'A': 'reachable now (a marketlube.in page or post owns it)', 'B': 'unlocked by our own decision (a post to write, or the app page opened)',
              'C': 'gated on facts we do not hold yet (.ae and UAE proof, Kochi clients)', 'D': 'no presence (Qatar, Saudi Arabia, Oman, Bahrain, Kuwait, Trivandrum)',
              'S': 'skipped by our rules or not ours (national heads, product searches, xale.in, stack pages)', 'GBP': 'Business Profile (map pack), not a page'}

def page_type(c, owner, intent):
    if '/blog/' in owner or c in CANDIDATE_POSTS or c == 'PRICE-WEB-DXB': return 'post'
    if intent in ('price', 'price-product', 'compare', 'learn', 'product'): return 'post'
    return 'service'

R1 = {'WEB-CLT', 'NEAR-ME-WEB@KL', 'WEB-REDESIGN@KL', 'WEB-CUSTOM@KL', 'WEB-CORP@KL', 'WEB-CMS-HEAD@KL', 'WEB-MAINT-HEAD@KL',
      'SW-KL', 'WEBAPP-HEAD@KL', 'WEBAPP-KL', 'PORTAL@KL', 'AI-INTEGRATION@KL', 'ERP-HEAD@KL', 'ERP-KL', 'CRM-HEAD@KL', 'UIUX-KL',
      'ECOM-KL', 'APP-KL', 'CRM-SMB', 'ERP-SMB', 'PRICE-SW', 'PRICE-CRM-BUILD', 'PRICE-ERP-BUILD', 'PRICE-AI', 'PRICE-WEB-MAINT',
      'CRM-IMPL', 'PRICE-ERP-PRODUCT', 'SW-KOCHI', 'APP-KOCHI', 'SW-CLT', 'WEB-INDUSTRY@KL'}
R2 = {'WEB-KL', 'WEB-HEAD@KL', 'SW-HEAD@KL', 'AI-HEAD@KL', 'IT-HEAD@KL', 'UIUX-HEAD@KL', 'ECOM-HEAD@KL', 'APP-HEAD@KL', 'WEB-KOCHI'}
R5 = {'ZOHO-PRICE', 'ODOO-PRICE', 'PRICE-CRM', 'PRICE-ERP', 'ERPNEXT-PRICE'}
R3 = {'CRM-WA', 'WA-BOT', 'WEB-LANDING', 'AI-AGENTS',
      'ERP-IMPL', 'AI-ERP-LEARN', 'EINVOICE-UAE', 'CRM-RE', 'PRICE-WEB-KL', 'PRICE-APP', 'PRICE-ECOM', 'SW-OFFSHORE'}
def tier_of(c, status):
    if status == 'C' and c not in KOCHI and c not in ('SW-CLT', 'WEB-INDUSTRY@KL'): return 'R4'
    if c in R1: return 'R1'
    if c in R2: return 'R2'
    if c in R3: return 'R3'
    if c in R5: return 'R5'
    return None

# positions by month since the page could first rank (index 0 = its first month); None = not indexed or past 20
N = None
RAMP = {
 'R1': {'low': [N, N, 40, 30, 25, 22, 20, 18, 16, 15, 14, 13],
        'mid': [N, 30, 18, 12, 9, 8, 7, 6, 6, 5, 5, 5],
        'high': [20, 8, 5, 4, 3, 3, 2, 2, 2, 2, 2, 2]},
 'R2': {'low': [N, N, N, 60, 50, 45, 40, 35, 32, 30, 28, 26],
        'mid': [N, N, 50, 40, 32, 26, 22, 19, 16, 14, 12, 11],
        'high': [N, 30, 18, 12, 9, 7, 6, 5, 5, 4, 4, 4]},
 'R3': {'low': [N, N, 50, 45, 40, 35, 32, 30, 28, 26, 25, 24],
        'mid': [N, 45, 32, 25, 20, 17, 15, 14, 13, 12, 11, 10],
        'high': [30, 15, 10, 8, 7, 6, 5, 5, 5, 4, 4, 4]},
 'R5': {'low': [N, N, N, 70, 60, 50, 45, 40, 38, 36, 35, 34],
        'mid': [N, N, 60, 45, 35, 28, 24, 20, 18, 16, 15, 14],
        'high': [N, 30, 18, 12, 9, 8, 7, 6, 6, 5, 5, 5]},
 'R4': {'low': [N] * 12,
        'mid': [N, N, 60, 45, 35, 28, 24, 20, 18, 16, 15, 14],
        'high': [N, 40, 25, 16, 11, 8, 7, 6, 5, 5, 4, 4]},
}
# first month (1 = Nov 2026) each group can rank, by scenario; None = not within the 12 months
OPEN = {
 'A': {'low': 1, 'mid': 1, 'high': 1},
 'B-post': {'low': 3, 'mid': 2, 'high': 1},
 'B-app': {'low': 6, 'mid': 2, 'high': 2},
 'C-ae': {'low': None, 'mid': 7, 'high': 4},
 'C-kochi': {'low': None, 'mid': None, 'high': 6},
}
def open_key(c, status):
    if status == 'A': return 'A'
    if status == 'B': return 'B-app' if c in APP_PAGE else 'B-post'
    if status == 'C': return 'C-kochi' if (c in KOCHI or c in ('SW-CLT', 'WEB-INDUSTRY@KL')) else 'C-ae'
    return None
MONTHS = ['Nov 2026', 'Dec 2026', 'Jan 2027', 'Feb 2027', 'Mar 2027', 'Apr 2027', 'May 2027', 'Jun 2027', 'Jul 2027',
          'Aug 2027', 'Sep 2027', 'Oct 2027']
def position(tier, sc, open_m, m):
    """Position in month m (1..12) for a page that can first rank in month open_m."""
    if tier is None or open_m is None or m < open_m: return None
    i = m - open_m
    path = RAMP[tier][sc]
    return path[min(i, len(path) - 1)]

MARKET = {'india': 'Kerala and India', 'kerala': 'Kerala and India', 'uae': 'UAE', 'qatar': 'Qatar', 'saudi': 'Saudi Arabia',
          'obk': 'Oman, Bahrain, Kuwait'}
FEE_KEY = lambda svc, loc: ('web-gulf' if (svc == 'web' and loc in ('uae', 'qatar', 'saudi', 'obk')) else svc)

# ---------- 6. compute ----------
out = []; monthly = collections.defaultdict(lambda: collections.defaultdict(float))
for r in D['rows']:
    c, intent, owner = r['cluster'], r['intent'], r['owner']
    status = status_of(c, owner, intent)
    if intent not in BUYER and not (intent in ('learn', 'product') and status in ('A', 'B')):
        continue
    if c == 'BEST-PRODUCT':
        status = 'S'
    svc = service_of(c); ptype = page_type(c, owner, intent)
    serp = 'P' if ptype == 'post' else 'L'
    tier = tier_of(c, status); okey = open_key(c, status)
    locs = r['value_locs']
    for loc in locs:
        ps = r['pools'].get(loc, [])
        if not ps: continue
        share = KERALA_SHARE if (r['localised'] and loc == 'kerala') else 1.0
        S = {s: 0.0 for s in SC}; SBL = {s: 0.0 for s in SC}; SBH = {s: 0.0 for s in SC}; SW = {s: 0.0 for s in SC}
        ceil = 0; nobid = {s: 0.0 for s in SC}; maxbid = 0
        for p in ps:
            for s in SC:
                v = VOL[s][p['range']] * share
                S[s] += v
                if p['bid_hi']:
                    SBH[s] += v * p['bid_hi']; SBL[s] += v * (p['bid_lo'] or 0)
                else:
                    nobid[s] += v
                SW[s] += v * INTENT_F.get(p['intent'], 0.0)
            ceil += CEIL[p['range']] * share
            maxbid = max(maxbid, p['bid_hi'] or 0)
        if S['high'] == 0: continue
        F = factors(serp, loc)
        row = {'cluster': c, 'location': loc, 'market': MARKET[loc], 'service': svc, 'intent': intent, 'page_type': ptype,
               'status': status, 'owner_page': owner, 'serp_class': 'local service results' if serp == 'L' else 'informational or price results',
               'searches_low': S['low'], 'searches_mid': S['mid'], 'searches_high': S['high'], 'searches_ceiling': ceil,
               'calicut_share_applied': share < 1,
               'bid_lo_avg': (SBL['mid'] / (S['mid'] - nobid['mid'])) if S['mid'] > nobid['mid'] else 0,
               'bid_hi_avg': (SBH['mid'] / (S['mid'] - nobid['mid'])) if S['mid'] > nobid['mid'] else 0,
               'max_bid_hi': maxbid, 'share_no_bid': nobid['mid'] / S['mid'] if S['mid'] else 0,
               'buyer_share': SW['mid'] / S['mid'] if S['mid'] else 0,
               'ctr_factor_low': F['low'], 'ctr_factor_mid': F['mid'], 'ctr_factor_high': F['high'],
               'tier': tier or '', 'proof_fit': r['fit']}
        rate = RATE[ptype]
        for pos in (1, 3, 5, 10):
            for s in SC:
                k = CTR[pos] * F[s]
                row['clicks_p%d_%s' % (pos, s)] = S[s] * k
                row['leads_p%d_%s' % (pos, s)] = SW[s] * k * rate[s]
            row['adval_p%d_low' % pos] = SBL['low'] * CTR[pos] * F['low']
            row['adval_p%d_mid_lo' % pos] = SBL['mid'] * CTR[pos] * F['mid']
            row['adval_p%d_mid_hi' % pos] = SBH['mid'] * CTR[pos] * F['mid']
            row['adval_p%d_high' % pos] = SBH['high'] * CTR[pos] * F['high']
        # 12-month forecast
        tot = {s: collections.Counter() for s in SC}
        fk = FEE_KEY(svc, loc)
        for s in SC:
            om = OPEN[okey][s] if okey else None
            for m in range(1, 13):
                pos = position(tier, s, om, m) if okey else None
                k = ctr_at(pos) * F[s]
                cl = S[s] * k; lead = SW[s] * k * rate[s]
                adlo = SBL[s] * k; adhi = SBH[s] * k     # this scenario's clicks at the low and high top-of-page bid
                cli = lead * CLOSE[s]
                tot[s]['clicks'] += cl; tot[s]['leads'] += lead; tot[s]['adval_lo'] += adlo; tot[s]['adval_hi'] += adhi
                tot[s]['clients'] += cli
                key = (s, m, status, MARKET[loc], svc)
                mm = monthly[key]
                mm['clicks'] += cl; mm['leads'] += lead; mm['adval_lo'] += adlo; mm['adval_hi'] += adhi
                mm['clients'] += cli
                if m == 12: row['m12_position_%s' % s] = pos if pos is not None else ''
            row['first_month_%s' % s] = (MONTHS[OPEN[okey][s] - 1] if okey and OPEN[okey][s] else '')
        for s in SC:
            for k_ in ('clicks', 'leads', 'adval_lo', 'adval_hi', 'clients'):
                row['y1_%s_%s' % (k_, s)] = tot[s][k_]
        out.append(row)

# ---------- 7. write ----------
def rnd(v, k):
    if isinstance(v, float):
        if k.startswith(('clicks', 'y1_clicks', 'searches')): return round(v, 1)
        if k.startswith(('leads', 'y1_leads', 'y1_clients')): return round(v, 3)
        if k.startswith(('adval', 'y1_adval')): return int(round(v, -1))
        if k.startswith(('bid', 'max_bid')): return round(v)
        return round(v, 3)
    return v
cols = ['cluster', 'location', 'market', 'service', 'intent', 'page_type', 'status', 'owner_page', 'serp_class', 'tier', 'proof_fit',
        'searches_low', 'searches_mid', 'searches_high', 'searches_ceiling', 'calicut_share_applied', 'buyer_share',
        'bid_lo_avg', 'bid_hi_avg', 'max_bid_hi', 'share_no_bid', 'ctr_factor_low', 'ctr_factor_mid', 'ctr_factor_high']
for pos in (1, 3, 5, 10):
    cols += ['clicks_p%d_%s' % (pos, s) for s in SC]
for pos in (1, 3, 5, 10):
    cols += ['adval_p%d_low' % pos, 'adval_p%d_mid_lo' % pos, 'adval_p%d_mid_hi' % pos, 'adval_p%d_high' % pos]
for pos in (1, 3, 5, 10):
    cols += ['leads_p%d_%s' % (pos, s) for s in SC]
cols += ['first_month_%s' % s for s in SC] + ['m12_position_%s' % s for s in SC]
for k_ in ('clicks', 'adval_lo', 'adval_hi', 'leads', 'clients'):
    cols += ['y1_%s_%s' % (k_, s) for s in SC]
out.sort(key=lambda r: ({'A': 0, 'B': 1, 'C': 2, 'GBP': 3, 'D': 4, 'S': 5}[r['status']], -r['adval_p3_mid_hi'], r['cluster'], r['location']))
with open(PLAN + '/forecast.csv', 'w', newline='') as f:
    w = csv.writer(f); w.writerow(cols)
    for r in out:
        w.writerow([rnd(r.get(k, ''), k) for k in cols])
with open(PLAN + '/forecast-monthly.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['scenario', 'month', 'month_label', 'status', 'market', 'service', 'clicks', 'adval_lo_inr', 'adval_hi_inr', 'leads', 'clients'])
    for (s, m, st, mk, sv), v in sorted(monthly.items(), key=lambda t: (SC.index(t[0][0]), t[0][1], t[0][2], t[0][3], t[0][4])):
        if not any(v.values()): continue
        w.writerow([s, m, MONTHS[m - 1], st, mk, sv, round(v['clicks'], 1), int(round(v['adval_lo'], -1)), int(round(v['adval_hi'], -1)),
                    round(v['leads'], 3), round(v['clients'], 3)])
json.dump({'rows': out, 'monthly': {'|'.join(map(str, k)): v for k, v in monthly.items()}, 'months': MONTHS,
           'fee_mid': {k: fee_mid(k) for k in FEE}, 'fee': FEE, 'aed': AED, 'ctr': CTR, 'status_txt': STATUS_TXT},
          open(PLAN + '/forecast-tools/facts.json', 'w'), default=str)
print('rows', len(out), collections.Counter(r['status'] for r in out))
