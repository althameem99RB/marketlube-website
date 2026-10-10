#!/usr/bin/env python3
"""8-word sequences shared between two texts (the spec's overlap check, §4.7 item 2), as a share of the
smaller text's sequences. Usage: python3 -I overlap.py a.txt b.txt [more files...] (every pair is compared)."""
import re, sys, itertools
def words(t):
    t = re.sub(r"\]\([^)]*\)", "]", t)              # drop link targets, keep anchor text
    t = re.sub(r"[`*_>#|\[\]]", " ", t.lower())
    t = t.replace("’", "'")
    return re.findall(r"[a-z0-9₹'.,%+-]+", t)
def grams(w, n=8):
    return {tuple(w[i:i + n]) for i in range(len(w) - n + 1)}
files = sys.argv[1:]
G = {f: grams([x.strip(".,") for x in words(open(f, encoding="utf-8").read())]) for f in files}
for a, b in itertools.combinations(files, 2):
    s = G[a] & G[b]
    small = min(len(G[a]), len(G[b])) or 1
    print(f"{len(s):5d} shared of {small:5d} ({100*len(s)/small:5.1f}%)  {a.split('/')[-1]}  ~  {b.split('/')[-1]}")
    for g in list(s)[:6]:
        print("        ", " ".join(g))
