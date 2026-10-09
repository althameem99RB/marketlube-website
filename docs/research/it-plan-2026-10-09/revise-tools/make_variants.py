"""Build forecast variants for the plan revision (critique findings SEO 9, SEO 13, proof 4).
Reads the forecast stage's inputs read-only; writes only under revise-tools/variants/<name>/forecast-tools/.
Usage: python3 -I make_variants.py <it_plan_dir>"""
import sys, json, os, copy
PLAN = sys.argv[1]
SRC = open(PLAN + '/forecast-tools/forecast.py').read()
POOLS = json.load(open(PLAN + '/forecast-tools/pools.json'))
DOWN = {'1K-10K': '100-1K', '100-1K': '10-100', '10-100': '0-10'}

def write(name, src, pools):
    d = PLAN + '/revise-tools/variants/' + name + '/forecast-tools'
    os.makedirs(d, exist_ok=True)
    open(d + '/forecast.py', 'w').write(src)
    json.dump(pools, open(d + '/pools.json', 'w'))

# 1. base: unchanged
write('base', SRC, POOLS)

# 2. critic: Calicut web pools one band lower (SEO 9: latest month -90%); ERP-IMPL moves from R3 to R5 (SEO 13)
p2 = copy.deepcopy(POOLS)
for r in p2['rows']:
    if r['cluster'] == 'WEB-CLT':
        for loc in ('india', 'kerala'):
            for p in r['pools'].get(loc, []):
                p['range'] = DOWN.get(p['range'], p['range'])
s2 = SRC.replace("'ERP-IMPL', 'AI-ERP-LEARN'", "'AI-ERP-LEARN'").replace(
    "R5 = {'ZOHO-PRICE', 'ODOO-PRICE',", "R5 = {'ERP-IMPL', 'ZOHO-PRICE', 'ODOO-PRICE',")
assert s2 != SRC and "R5 = {'ERP-IMPL'" in s2 and "'ERP-IMPL', 'AI-ERP-LEARN'" not in s2
write('critic', s2, p2)

# 3. critic + the new pages (B rows) sit "Discovered, currently not indexed" for 60 days (proof 4)
s3 = s2.replace(" 'B-post': {'low': 3, 'mid': 2, 'high': 1},", " 'B-post': {'low': 5, 'mid': 4, 'high': 3},").replace(
    " 'B-app': {'low': 6, 'mid': 2, 'high': 2},", " 'B-app': {'low': 8, 'mid': 4, 'high': 4},")
assert s3 != s2
write('critic_delayB', s3, p2)

# 4. critic + indexing stalls for 60 days for every page we control (A and B)
s4 = s3.replace(" 'A': {'low': 1, 'mid': 1, 'high': 1},", " 'A': {'low': 3, 'mid': 3, 'high': 3},")
assert s4 != s3
write('critic_stallAB', s4, p2)
print('ok')
