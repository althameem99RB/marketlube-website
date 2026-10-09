"""Markdown tables for forecast.md from facts.json and mc.json. Read-only. Usage: python3 -I tables.py <it_plan_dir>"""
import sys, json, collections, math
PLAN = sys.argv[1]
F = json.load(open(PLAN + '/forecast-tools/facts.json'))
MC = json.load(open(PLAN + '/forecast-tools/mc.json'))
R = F['rows']; SC = ['low', 'mid', 'high']

def sig(v):
    if v == 0: return '0'
    if v < 0.05: return '<0.1'
    if v < 10: return ('%.1f' % v).rstrip('0').rstrip('.') if v < 3 else '%.0f' % v
    if v < 100: return '%.0f' % v
    mag = 10 ** (len(str(int(v))) - 2)
    return '{:,.0f}'.format(round(v / mag) * mag)
def rs(v):
    if v == 0: return 'Rs 0'
    if v >= 1e7: return 'Rs %.1f crore' % (v / 1e7)
    if v >= 1e5: return 'Rs %.1f lakh' % (v / 1e5)
    if v >= 1000: return 'Rs %sK' % ('%.0f' % (v / 1000) if v >= 10000 else ('%.1f' % (v / 1000)).rstrip('0').rstrip('.'))
    return 'Rs %d' % round(v, -1)
def rng(lo, mid, hi, f=sig):
    return '%s (%s to %s)' % (f(mid), f(lo), f(hi))

SVC = ['web', 'apps', 'software', 'erp', 'crm', 'ai', 'ecommerce', 'uiux', 'it-support']
SVCN = {'web': 'Web design and development', 'apps': 'Apps', 'software': 'Custom software, web apps, portals', 'erp': 'ERP, accounting, Odoo, e-invoicing',
        'crm': 'CRM, Zoho', 'ai': 'AI and automation', 'ecommerce': 'E-commerce', 'uiux': 'UI/UX', 'it-support': 'IT support and services'}
MK = ['Kerala and India', 'UAE', 'Qatar', 'Saudi Arabia', 'Oman, Bahrain, Kuwait']
ST = {'A': 'A reachable now', 'B': 'B our decision', 'C': 'C gated', 'D': 'D no presence', 'S': 'S skipped', 'GBP': 'Business Profile'}

def agg(rows):
    a = collections.Counter()
    for r in rows:
        for s in SC:
            a['s_' + s] += r['searches_' + s]
            for p in (1, 3, 5, 10):
                a['c%d_%s' % (p, s)] += r['clicks_p%d_%s' % (p, s)]
                a['l%d_%s' % (p, s)] += r['leads_p%d_%s' % (p, s)]
        for p in (1, 3, 5, 10):
            for x in ('low', 'mid_lo', 'mid_hi', 'high'):
                a['a%d_%s' % (p, x)] += r['adval_p%d_%s' % (p, x)]
    return a

print('### T1 market x status: searches, and value at position 3 (mid; low to high)')
print('| market | status | searches a month | clicks at #1 | clicks at #3 | clicks at #5 | clicks at #10 | ad value at #3 a month (mid, low bid to high bid) | enquiries at #3 a month |')
print('|---|---|---|---|---|---|---|---|---|')
for mk in MK:
    for st in ('A', 'B', 'C', 'D', 'S'):
        rows = [r for r in R if r['market'] == mk and r['status'] == st]
        if not rows: continue
        a = agg(rows)
        print('| %s | %s | %s | %s | %s | %s | %s | %s to %s | %s |' % (mk, ST[st], rng(a['s_low'], a['s_mid'], a['s_high']),
              rng(a['c1_low'], a['c1_mid'], a['c1_high']), rng(a['c3_low'], a['c3_mid'], a['c3_high']), sig(a['c5_mid']), sig(a['c10_mid']),
              rs(a['a3_mid_lo']), rs(a['a3_mid_hi']), rng(a['l3_low'], a['l3_mid'], a['l3_high'])))
a = agg([r for r in R if r['status'] in ('A', 'B')])
print('| **all markets** | **A + B** | %s | %s | %s | %s | %s | %s to %s | %s |' % (rng(a['s_low'], a['s_mid'], a['s_high']), rng(a['c1_low'], a['c1_mid'], a['c1_high']),
      rng(a['c3_low'], a['c3_mid'], a['c3_high']), sig(a['c5_mid']), sig(a['c10_mid']), rs(a['a3_mid_lo']), rs(a['a3_mid_hi']), rng(a['l3_low'], a['l3_mid'], a['l3_high'])))
print('| all markets, P1 enquiries A+B: %s; C: %s |' % (rng(a['l1_low'], a['l1_mid'], a['l1_high']), sig(agg([r for r in R if r['status'] == 'C'])['l1_mid'])))

print('\n### T2 service x market (all statuses), searches mid and ad value at #3 (mid range)')
print('| service | ' + ' | '.join(MK) + ' |')
print('|---|' + '---|' * len(MK))
for sv in SVC:
    cells = []
    for mk in MK:
        rows = [r for r in R if r['market'] == mk and r['service'] == sv]
        if not rows: cells.append('.'); continue
        a = agg(rows)
        sts = ''.join(sorted(set(r['status'] for r in rows if r['searches_mid'] >= 30)))
        cells.append('%s searches; #3: %s clicks, %s to %s, %s enq. [%s]' % (sig(a['s_mid']), sig(a['c3_mid']), rs(a['a3_mid_lo']), rs(a['a3_mid_hi']), sig(a['l3_mid']), sts))
    print('| %s | %s |' % (SVCN[sv], ' | '.join(cells)))

print('\n### T3 the 25 biggest rows by ad value at #3')
print('| row | market | status | searches (low / mid / high) | clicks #1 | #3 | #5 | #10 | ad value at #3 (mid) | enquiries at #3 |')
print('|---|---|---|---|---|---|---|---|---|---|')
for r in sorted(R, key=lambda r: -r['adval_p3_mid_hi'])[:25]:
    print('| %s | %s | %s | %s / %s / %s | %s | %s | %s | %s | %s to %s | %s |' % (r['cluster'], r['location'], r['status'], sig(r['searches_low']), sig(r['searches_mid']), sig(r['searches_high']),
          sig(r['clicks_p1_mid']), sig(r['clicks_p3_mid']), sig(r['clicks_p5_mid']), sig(r['clicks_p10_mid']), rs(r['adval_p3_mid_lo']), rs(r['adval_p3_mid_hi']), sig(r['leads_p3_mid'])))

print('\n### T4 reachable (A and B) rows that carry the forecast, by 12-month mid enquiries')
print('| row | market | page | tier | searches mid | #3 clicks (mid) | month-12 position (low / mid / high) | 12-month clicks, mid (low to high) | 12-month enquiries, mid (low to high) |')
print('|---|---|---|---|---|---|---|---|---|')
for r in sorted([r for r in R if r['status'] in ('A', 'B')], key=lambda r: -r['y1_leads_mid'])[:22]:
    print('| %s | %s | %s | %s | %s | %s | %s / %s / %s | %s | %s |' % (r['cluster'], r['location'], r['owner_page'][:60], r['tier'], sig(r['searches_mid']), sig(r['clicks_p3_mid']),
          r.get('m12_position_low') or 'none', r.get('m12_position_mid') or 'none', r.get('m12_position_high') or 'none',
          rng(r['y1_clicks_low'], r['y1_clicks_mid'], r['y1_clicks_high']), rng(r['y1_leads_low'], r['y1_leads_mid'], r['y1_leads_high'])))

print('\n### T5 monthly, A + B (scenarios)')
mon = collections.defaultdict(lambda: collections.Counter())
for k, v in F['monthly'].items():
    s, m, st, mk, sv = k.split('|')
    if st in ('A', 'B'):
        for x in v: mon[(s, int(m))][x] += v[x]
print('| month | clicks low / mid / high | enquiries low / mid / high | ad value, mid (low bid to high bid) |')
print('|---|---|---|---|')
for m in range(1, 13):
    print('| %s | %s / %s / %s | %s / %s / %s | %s to %s |' % (F['months'][m - 1], sig(mon[('low', m)]['clicks']), sig(mon[('mid', m)]['clicks']), sig(mon[('high', m)]['clicks']),
          sig(mon[('low', m)]['leads']), sig(mon[('mid', m)]['leads']), sig(mon[('high', m)]['leads']), rs(mon[('mid', m)]['adval_lo']), rs(mon[('mid', m)]['adval_hi'])))

print('\n### T6 12-month totals by market and by service, A + B (scenarios)')
def ytot(rows):
    a = collections.Counter()
    for r in rows:
        for s in SC:
            for x in ('clicks', 'leads', 'adval_lo', 'adval_hi', 'clients'):
                a[x + '_' + s] += r['y1_%s_%s' % (x, s)]
    return a
print('| group | 12-month clicks | 12-month enquiries | 12-month ad value, mid (low bid to high bid) |')
print('|---|---|---|---|')
for mk in MK:
    a = ytot([r for r in R if r['status'] in ('A', 'B') and r['market'] == mk])
    print('| %s | %s | %s | %s to %s |' % (mk, rng(a['clicks_low'], a['clicks_mid'], a['clicks_high']), rng(a['leads_low'], a['leads_mid'], a['leads_high']), rs(a['adval_lo_mid']), rs(a['adval_hi_mid'])))
for sv in SVC:
    a = ytot([r for r in R if r['status'] in ('A', 'B') and r['service'] == sv])
    print('| %s | %s | %s | %s to %s |' % (SVCN[sv], rng(a['clicks_low'], a['clicks_mid'], a['clicks_high']), rng(a['leads_low'], a['leads_mid'], a['leads_high']), rs(a['adval_lo_mid']), rs(a['adval_hi_mid'])))
a = ytot([r for r in R if r['status'] in ('A', 'B')])
print('| **all, A + B** | %s | %s | %s to %s |' % (rng(a['clicks_low'], a['clicks_mid'], a['clicks_high']), rng(a['leads_low'], a['leads_mid'], a['leads_high']), rs(a['adval_lo_mid']), rs(a['adval_hi_mid'])))
for grp in ('A', 'B'):
    a = ytot([r for r in R if r['status'] == grp])
    print('| of which %s | %s | %s | %s to %s |' % (grp, rng(a['clicks_low'], a['clicks_mid'], a['clicks_high']), rng(a['leads_low'], a['leads_mid'], a['leads_high']), rs(a['adval_lo_mid']), rs(a['adval_hi_mid'])))
a = ytot([r for r in R if r['status'] == 'C'])
print('| C (UAE .ae opens May 2027 mid / Feb 2027 high; Kochi high only) | %s | %s | %s to %s |' % (rng(a['clicks_low'], a['clicks_mid'], a['clicks_high']), rng(a['leads_low'], a['leads_mid'], a['leads_high']), rs(a['adval_lo_mid']), rs(a['adval_hi_mid'])))

print('\n### T7 Monte Carlo (4,000 draws): 10th / 50th / 90th percentile')
def mcrow(label, key, f=sig):
    v = MC[label][key]; return '%s / %s / %s' % (f(v['p10']), f(v['p50']), f(v['p90']))
print('| measure | A + B (pages we control) | C: UAE pages if .ae opened in Nov 2026 (first 12 months) | C: if .ae opens May 2027 (to Oct 2027) |')
print('|---|---|---|---|')
for k, n, f in (('clicks', '12-month clicks', sig), ('leads', '12-month enquiries', sig), ('clients', '12-month clients (1 in 10 to 3 in 10 enquiries)', sig),
                ('adval', '12-month ad value', rs), ('m12_clicks', 'Oct 2027 clicks a month', sig), ('m12_leads', 'Oct 2027 enquiries a month', sig),
                ('m12_clients', 'Oct 2027 clients a month', sig), ('m12_adval', 'Oct 2027 ad value a month', rs)):
    print('| %s | %s | %s | %s |' % (n, mcrow('ae_opens_month7', 'AB|' + k, f), mcrow('ae_open_from_month1', 'C|' + k, f), mcrow('ae_opens_month7', 'C|' + k, f)))
print('\nA+B by market (enquiries, 12 months):', '; '.join('%s %s' % (mk, mcrow('ae_opens_month7', 'AB|%s|leads' % mk)) for mk in MK))
print('A+B by service (enquiries, 12 months):', '; '.join('%s %s' % (sv, mcrow('ae_opens_month7', 'AB|%s|leads' % sv)) for sv in SVC))
print('C (opened Nov 2026) by service (enquiries):', '; '.join('%s %s' % (sv, mcrow('ae_open_from_month1', 'C|%s|leads' % sv)) for sv in SVC))
