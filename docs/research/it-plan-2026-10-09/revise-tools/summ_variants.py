"""Scenario totals (A + B) for each forecast variant: year-1 sums and selected months. Read-only.
Usage: python3 -I summ_variants.py <it_plan_dir>"""
import sys, csv, collections
PLAN = sys.argv[1]
for v in ('base', 'critic', 'critic_delayB', 'critic_stallAB'):
    rows = list(csv.DictReader(open(f'{PLAN}/revise-tools/variants/{v}/forecast-monthly.csv')))
    tot = collections.defaultdict(float); mon = collections.defaultdict(float)
    for r in rows:
        if r['status'] not in ('A', 'B'): continue
        tot[(r['scenario'], 'clicks')] += float(r['clicks']); tot[(r['scenario'], 'leads')] += float(r['leads'])
        tot[(r['scenario'], 'clients')] += float(r['clients'])
        if r['scenario'] == 'mid':
            mon[(r['month_label'], 'clicks')] += float(r['clicks']); mon[(r['month_label'], 'leads')] += float(r['leads'])
    print(f"== {v}: year 1 A+B  " + '  '.join(f"{s}: clicks {tot[(s,'clicks')]:.0f}, enquiries {tot[(s,'leads')]:.1f}, clients {tot[(s,'clients')]:.2f}" for s in ('low','mid','high')))
    print('   mid by month: ' + ', '.join(f"{m}: {mon[(m,'clicks')]:.0f} clicks / {mon[(m,'leads')]:.2f} enq" for m in ('Jan 2027','Mar 2027','Jun 2027','Oct 2027')))
