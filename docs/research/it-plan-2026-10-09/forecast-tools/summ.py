"""Print the summary tables for forecast.md from forecast-tools/facts.json. Read-only.
Usage: python3 -I summ.py <it_plan_dir> [section]"""
import sys, json, collections
PLAN = sys.argv[1]
SEC = sys.argv[2] if len(sys.argv) > 2 else 'all'
F = json.load(open(PLAN + '/forecast-tools/facts.json'))
R = F['rows']; M = F['months']
SC = ['low', 'mid', 'high']
def f0(v): return '{:,.0f}'.format(v)
def sig(v):
    if v == 0: return '0'
    if v < 1: return '%.1f' % v if v >= 0.1 else '<0.1'
    if v < 10: return '%.1f' % v if v < 3 else '%.0f' % v
    if v < 100: return '%.0f' % v
    mag = 10 ** (len(str(int(v))) - 2)
    return '{:,.0f}'.format(round(v / mag) * mag)
def rs(v):
    if v >= 1e7: return 'Rs %.2f crore' % (v / 1e7)
    if v >= 1e5: return 'Rs %.1f lakh' % (v / 1e5)
    if v >= 1000: return 'Rs %s' % '{:,.0f}'.format(round(v, -2))
    return 'Rs %d' % round(v, -1)

if SEC in ('all', 'status'):
    print('== by status x market: searches and static value ==')
    agg = collections.defaultdict(lambda: collections.Counter())
    for r in R:
        k = (r['status'], r['market'])
        for s in SC:
            agg[k]['s_' + s] += r['searches_' + s]
            for p in (1, 3, 5, 10):
                agg[k]['c%d_%s' % (p, s)] += r['clicks_p%d_%s' % (p, s)]
                agg[k]['l%d_%s' % (p, s)] += r['leads_p%d_%s' % (p, s)]
        for p in (1, 3, 5, 10):
            for x in ('low', 'mid_lo', 'mid_hi', 'high'):
                agg[k]['a%d_%s' % (p, x)] += r['adval_p%d_%s' % (p, x)]
    for k in sorted(agg):
        a = agg[k]
        print(k, 'searches %s / %s / %s' % (sig(a['s_low']), sig(a['s_mid']), sig(a['s_high'])),
              '| P1 clicks %s (%s-%s)' % (sig(a['c1_mid']), sig(a['c1_low']), sig(a['c1_high'])),
              '| P3 %s (%s-%s)' % (sig(a['c3_mid']), sig(a['c3_low']), sig(a['c3_high'])),
              '| P5 %s | P10 %s' % (sig(a['c5_mid']), sig(a['c10_mid'])),
              '| P3 adval mid %s-%s (low %s, high %s)' % (rs(a['a3_mid_lo']), rs(a['a3_mid_hi']), rs(a['a3_low']), rs(a['a3_high'])),
              '| P3 leads %s (%s-%s)' % (sig(a['l3_mid']), sig(a['l3_low']), sig(a['l3_high'])))

if SEC in ('all', 'top'):
    print('\n== top rows by P3 mid ad value (high bid) ==')
    for r in sorted(R, key=lambda r: -r['adval_p3_mid_hi'])[:45]:
        print('%-16s %-6s %-3s %-9s %-7s s %s/%s/%s | P1 %s P3 %s P5 %s P10 %s (mid) | P3 low-high %s-%s | P3 adval %s-%s | P3 leads %s | bids %s-%s nobid %.0f%% | y1 mid clicks %s leads %s' % (
            r['cluster'], r['location'], r['status'], r['service'], r['tier'], sig(r['searches_low']), sig(r['searches_mid']), sig(r['searches_high']),
            sig(r['clicks_p1_mid']), sig(r['clicks_p3_mid']), sig(r['clicks_p5_mid']), sig(r['clicks_p10_mid']), sig(r['clicks_p3_low']), sig(r['clicks_p3_high']),
            rs(r['adval_p3_mid_lo']), rs(r['adval_p3_mid_hi']), sig(r['leads_p3_mid']), f0(r['bid_lo_avg']), f0(r['bid_hi_avg']), 100 * r['share_no_bid'],
            sig(r['y1_clicks_mid']), sig(r['y1_leads_mid'])))

if SEC in ('all', 'y1'):
    print('\n== 12-month totals by status (and market) ==')
    agg = collections.defaultdict(lambda: collections.Counter())
    for r in R:
        for k in [(r['status'], 'ALL'), (r['status'], r['market']), ('AB', r['market']), ('AB', 'ALL')] if r['status'] in ('A', 'B') else [(r['status'], 'ALL'), (r['status'], r['market'])]:
            for s in SC:
                for x in ('clicks', 'adval_lo', 'adval_hi', 'leads', 'clients', 'revenue'):
                    agg[k][x + '_' + s] += r['y1_%s_%s' % (x, s)]
    for k in sorted(agg):
        a = agg[k]
        print(k, 'clicks %s (%s-%s)' % (sig(a['clicks_mid']), sig(a['clicks_low']), sig(a['clicks_high'])),
              '| adval mid %s-%s (low %s, high %s)' % (rs(a['adval_lo_mid']), rs(a['adval_hi_mid']), rs(a['adval_lo_low']), rs(a['adval_hi_high'])),
              '| leads %s (%s-%s)' % (sig(a['leads_mid']), sig(a['leads_low']), sig(a['leads_high'])),
              '| clients %s (%s-%s)' % (sig(a['clients_mid']), sig(a['clients_low']), sig(a['clients_high'])),
              '| revenue %s (%s-%s)' % (rs(a['revenue_mid']), rs(a['revenue_low']), rs(a['revenue_high'])))

if SEC in ('all', 'svc'):
    print('\n== 12-month totals A+B by service (and C by service) ==')
    for grp in (('A', 'B'), ('C',)):
        agg = collections.defaultdict(lambda: collections.Counter())
        for r in R:
            if r['status'] not in grp: continue
            for s in SC:
                for x in ('clicks', 'adval_lo', 'adval_hi', 'leads', 'clients', 'revenue'):
                    agg[r['service']][x + '_' + s] += r['y1_%s_%s' % (x, s)]
        for k in sorted(agg, key=lambda k: -agg[k]['leads_mid']):
            a = agg[k]
            print(grp, k, 'clicks %s (%s-%s)' % (sig(a['clicks_mid']), sig(a['clicks_low']), sig(a['clicks_high'])),
                  '| adval mid %s-%s' % (rs(a['adval_lo_mid']), rs(a['adval_hi_mid'])),
                  '| leads %s (%s-%s)' % (sig(a['leads_mid']), sig(a['leads_low']), sig(a['leads_high'])),
                  '| clients %s (%s-%s)' % (sig(a['clients_mid']), sig(a['clients_low']), sig(a['clients_high'])),
                  '| revenue %s' % rs(a['revenue_mid']))

if SEC in ('all', 'month'):
    print('\n== monthly, A+B, all markets ==')
    mon = collections.defaultdict(lambda: collections.Counter())
    for k, v in F['monthly'].items():
        s, m, st, mk, sv = k.split('|')
        if st in ('A', 'B'):
            for x in v: mon[(s, int(m))][x] += v[x]
        if st == 'C':
            for x in v: mon[('C' + s, int(m))][x] += v[x]
    for m in range(1, 13):
        print(M[m - 1], ' | '.join('%s clicks %s leads %s adval %s-%s' % (s, sig(mon[(s, m)]['clicks']), sig(mon[(s, m)]['leads']), rs(mon[(s, m)]['adval_lo']), rs(mon[(s, m)]['adval_hi'])) for s in SC),
              '|| C mid clicks %s leads %s; C high clicks %s leads %s' % (sig(mon[('Cmid', m)]['clicks']), sig(mon[('Cmid', m)]['leads']), sig(mon[('Chigh', m)]['clicks']), sig(mon[('Chigh', m)]['leads'])))
