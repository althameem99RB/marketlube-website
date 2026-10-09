"""Break-even framing for forecast.md. Read-only. Usage: python3 -I breakeven.py <it_plan_dir>"""
import sys, json, math
PLAN = sys.argv[1]
F = json.load(open(PLAN + '/forecast-tools/facts.json')); MC = json.load(open(PLAN + '/forecast-tools/mc.json'))
RATE = (625, 900, 1250)                     # INR per hour: B11's lean Kerala team, Rs 1-2 lakh per 160-hour person-month
HOURS = {'page': (16, 24, 40), 'post': (8, 12, 20), 'upkeep': (4, 8, 12)}   # assumption, per item (upkeep per year)
PROGRAMS = [('25 items: 10 pages and 15 posts', 10, 15), ('75 items: 51 pages and 24 posts (every measured intent)', 51, 24), ('300 pages', 300, 0)]
fee = {k: tuple(v) for k, v in F['fee'].items()}
def gm(a, b): return math.sqrt(a * b)
CONTRIB = {k: (0.5 * fee[k][0], 0.5 * gm(*fee[k]), 0.5 * fee[k][1]) for k in fee}
print('contribution per client (50% of fee) low/mid/high:')
for k in ('web', 'web-gulf', 'ecommerce', 'software', 'apps', 'crm', 'erp', 'ai'):
    print('  %-10s Rs %s / %s / %s' % (k, *['{:,.0f}'.format(x) for x in CONTRIB[k]]))
for name, pages, posts in PROGRAMS:
    h = [pages * HOURS['page'][i] + posts * HOURS['post'][i] for i in range(3)]
    up = [(pages + posts) * HOURS['upkeep'][i] for i in range(3)]
    cost = [(h[i] + up[i]) * RATE[i] for i in range(3)]
    pm = [(h[i] + up[i]) / 160 for i in range(3)]
    print('\n%s: build %d h (%d-%d), upkeep %d h/yr; person-months %.1f (%.1f-%.1f); year-1 cost Rs %.1f lakh (%.1f-%.1f); a month Rs %s' % (
        name, h[1], h[0], h[2], up[1], pm[1], pm[0], pm[2], cost[1] / 1e5, cost[0] / 1e5, cost[2] / 1e5, '{:,.0f}'.format(cost[1] / 12)))
    for k in ('web', 'software', 'erp', 'web-gulf'):
        mid = cost[1] / 12 / CONTRIB[k][1]; lo = cost[0] / 12 / CONTRIB[k][2]; hi = cost[2] / 12 / CONTRIB[k][0]
        print('   break-even %-9s clients a month: %.2f (%.2f to %.2f); a year %.1f' % (k, mid, lo, hi, mid * 12))
ab = MC['ae_opens_month7']
print('\nMC A+B 12-month clients p10/p50/p90:', ['%.1f' % ab['AB|clients'][q] for q in ('p10', 'p50', 'p90')],
      ' Oct 2027 clients/month:', ['%.2f' % ab['AB|m12_clients'][q] for q in ('p10', 'p50', 'p90')])
print('MC A+B 12-month ad value p10/p50/p90 lakh:', ['%.1f' % (ab['AB|adval'][q] / 1e5) for q in ('p10', 'p50', 'p90')])
# contribution if the median year-1 clients split like the median enquiries by service
svc_leads = {s: ab['AB|%s|leads' % s]['p50'] for s in ('web', 'apps', 'software', 'erp', 'crm', 'ai', 'ecommerce', 'uiux', 'it-support')}
tot = sum(svc_leads.values())
print('median enquiry mix:', {k: round(v / tot, 2) for k, v in svc_leads.items()})
ck = {'web': 'web', 'apps': 'apps', 'software': 'software', 'erp': 'erp', 'crm': 'crm', 'ai': 'ai', 'ecommerce': 'ecommerce', 'uiux': 'uiux', 'it-support': 'it-support'}
avg = sum(svc_leads[s] / tot * CONTRIB[ck[s]][1] for s in svc_leads)
print('mix-weighted contribution per client (mid): Rs {:,.0f}'.format(avg))
print('mix-weighted, web-only alternative: Rs {:,.0f}'.format(CONTRIB['web'][1]))
