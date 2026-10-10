import json, sys, collections
rows=json.load(open('ai-phrases.json')); d=json.load(open('raw.json'))
M={"0-10":5,"10-100":50,"100-1K":500,"1K-10K":5000,"10K-100K":50000,"100K-1M":500000,"1M-10M":5000000,"none":0}
def best(k):
    b={}
    for s in ["r2list","r1list","o7list","r1disc"]:
        for l,v in d[k].get(s,{}).items():
            if l not in b: b[l]=v
    return b
skip_theme = sys.argv[1].split(',') if len(sys.argv)>1 else []
groups=collections.defaultdict(list)
for r in rows:
    if r['excluded']: continue
    key=(r['theme'],r['intent'])
    if r['theme']+':'+r['intent'] in skip_theme: continue
    b=best(r['keyword']); sc=max([M.get(v['range'],0) for v in b.values()] or [0])
    groups[key].append((sc,r,b))
for key in sorted(groups):
    print('##',key, len(groups[key]))
    for sc,r,b in sorted(groups[key],key=lambda x:(-x[0],x[1]['keyword'])):
        cells="  ".join("%s %s%s"%(l[:2].upper(),v['range'],('/'+str(round(v['hi']))) if v.get('hi') else '') for l,v in b.items() if v['range']!='none')
        print("  %-52s %-4s %-3s %-10s %s"%(r['keyword'][:52], r['market'], r['lang'][:3], r['industry'][:10], cells or 'no data'))
