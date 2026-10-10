#!/usr/bin/env python3
"""Merge sweep states into the state after pushes 21, 22 and 23: a post changed on a branch takes that branch's
version; a post changed on both 21 and 22 gets the union of their links. Writes sweep-future.json.
Usage: python3 -I future.py <dir>"""
import json, os, sys

if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)
d = sys.argv[1]
L = lambda n: json.load(open(os.path.join(d, f"sweep-{n}.json"), encoding="utf-8"))
live, p21, p22, edu = L("live"), L("p21"), L("p22"), L("edu")
for st in (live, p21, p22, edu):
    for v in st.values():
        v.pop("in_posts", None)
fut = {}
both = []
for s in set(live) | set(p21) | set(p22) | set(edu):
    a = live.get(s); b = p21.get(s); c = p22.get(s); e = edu.get(s)
    ch21 = b is not None and (a is None or b != a)
    ch22 = c is not None and (a is None or c != a)
    if e is not None:
        fut[s] = e
    elif ch21 and ch22:
        both.append(s)
        m = dict(c)
        seen = {(l["href"], l["text"]) for l in c["links"]}
        m["links"] = c["links"] + [l for l in b["links"] if (l["href"], l["text"]) not in seen]
        fut[s] = m
    elif ch21:
        fut[s] = b
    elif ch22:
        fut[s] = c
    else:
        fut[s] = a
fut = {k: dict(v) for k, v in fut.items()}
for s, p in fut.items():
    p["in_posts"] = sorted({o for o, q in fut.items() if o != s and any(l["href"] == f"/blog/{s}" for l in q["links"])})
json.dump(fut, open(os.path.join(d, "sweep-future.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(fut), "posts; changed on both 21 and 22:", both)
