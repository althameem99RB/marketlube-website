import csv, io, re, sys, os, json
R, PROMPT, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
LOCS = ["india","kerala","uae","qatar","saudi","obk"]
RANGE = {0.0:"0-10",50.0:"10-100",500.0:"100-1K",5000.0:"1K-10K",50000.0:"10K-100K",500000.0:"100K-1M"}
RANK = {"none":-1,"0-10":0,"10-100":1,"100-1K":2,"1K-10K":3,"10K-100K":4,"100K-1M":5}
RENAME = {"uae e invoicing integration":"uae e-invoicing integration","e invoicing integration erp uae":"e-invoicing integration erp uae",
          "uae e invoicing accredited service provider":"uae e-invoicing accredited service provider","gst e invoicing software":"gst e-invoicing software"}
# phrase -> set from the prompt
sets, cur, order = {}, None, []
for line in open(PROMPT, encoding="utf-8"):
    line=line.rstrip("\n")
    m=re.match(r"^SET ([A-K]) \((.*)\)\s*$", line)
    if m: cur=f"{m.group(1)}: {m.group(2)}"; continue
    if line.startswith("REPORT BACK"): cur=None
    if cur and line.strip() and not line.startswith("SET"):
        sets[line.strip()]=cur; order.append(line.strip())
def read(path):
    raw=open(path,"rb").read().decode("utf-16")
    rows=list(csv.reader(io.StringIO(raw), delimiter="\t"))
    hdr=rows[2]; ix={h:i for i,h in enumerate(hdr)}
    out={}
    for r in rows[3:]:
        if not r or not r[0].strip(): continue
        kw=r[0].strip(); kw=RENAME.get(kw,kw)
        v=r[ix["Avg. monthly searches"]].strip()
        rng=RANGE.get(float(v),f"?{v}") if v else "none"
        out[kw]=dict(range=rng, comp=r[ix["Competition"]].strip(), lo=r[ix["Top of page bid (low range)"]].strip(), hi=r[ix["Top of page bid (high range)"]].strip(),
                     tm=r[ix["Three month change"]].strip(), yoy=r[ix["YoY change"]].strip())
    return out
data={loc:read(os.path.join(R,f"vol-{loc}.csv")) for loc in LOCS}
for loc in LOCS:
    s=read(os.path.join(R,f"single-{loc}.csv")); data[loc].update(s)
phrases=order
missing=[p for p in phrases if p not in data["india"]]
extra=[k for k in data["india"] if k not in sets]
print("prompt phrases:",len(phrases),"| in india file:",len(data["india"]),"| missing:",missing,"| not in prompt:",extra)
with open(OUT,"w",newline="",encoding="utf-8") as f:
    w=csv.writer(f)
    w.writerow(["phrase","set"]+[f"{l}_{c}" for l in LOCS for c in ("range","competition","bid_low_inr","bid_high_inr")])
    for p in phrases:
        row=[p,sets[p]]
        for l in LOCS:
            d=data[l].get(p,{})
            row+= [d.get("range","missing"),d.get("comp",""),d.get("lo",""),d.get("hi","")]
        w.writerow(row)
# summary
print("\nCounts by range:")
for l in LOCS:
    c={}
    for p in phrases: c[data[l].get(p,{}).get("range","missing")]=c.get(data[l].get(p,{}).get("range","missing"),0)+1
    print(f"  {l:7s}", {k:c[k] for k in sorted(c,key=lambda k:-RANK.get(k,-2))})
print("\nPhrases with 100+ anywhere (india|kerala|uae|qatar|saudi|obk), bid hi india:")
best=[]
for p in phrases:
    rs=[data[l].get(p,{}).get("range","none") for l in LOCS]
    mx=max(RANK.get(r,-1) for r in rs)
    best.append((mx,p,rs))
for mx,p,rs in sorted(best,key=lambda x:(-x[0],x[1])):
    if mx>=2: print(f"  {p:48s} {' | '.join(f'{r:>7s}' for r in rs)}   [{sets[p][:1]}] bid {data['india'].get(p,{}).get('hi','')}")
print("\n10-100 somewhere, nothing higher:")
print("  "+"; ".join(p for mx,p,rs in sorted(best,key=lambda x:x[1]) if mx==1))
print("\nNo data / 0-10 everywhere:")
print("  "+"; ".join(p for mx,p,rs in sorted(best,key=lambda x:x[1]) if mx<=0))
