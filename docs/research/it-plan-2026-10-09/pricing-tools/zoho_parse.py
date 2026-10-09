import json, sys
path = sys.argv[1]
want = sys.argv[2].split(",") if len(sys.argv) > 2 else ["USD","INR","AED","SAR"]
d = json.load(open(path))
pl = d["priceLists"]
order = pl["currencyOrder"].split(";")
print("currencies:", order)
for ps in pl["priceSets"]:
    sid = ps["setId"]
    pv = ps["priceValue"]
    parts = pv.split("//")
    rows = []
    for label, part in zip(["A", "B"], parts):
        vals = part.split(";")
        m = dict(zip(order, vals))
        rows.append(label + ": " + " ".join(f"{c}={m.get(c,'?')}" for c in want))
    print(sid, " | ".join(rows))
