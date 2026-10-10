#!/usr/bin/env python3
"""Pairs of posts that look alike: shared H2s (Jaccard >= 0.6 after stop words), keyword and title token overlap.

Usage: python3 -I overlap.py <dir> <state> [<state> ...]   (later states override earlier ones by slug)
"""
import itertools
import json
import os
import re
import sys

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

d = sys.argv[1]
posts = {}
for st in sys.argv[2:]:
    posts.update(json.load(open(os.path.join(d, f"sweep-{st}.json"), encoding="utf-8")))

STOP = set("a an the and or of for to in on at by with your you do does did is are be can should what which how why when where who whom whose it its this that these those than from into before after not no our we us their they them i my me as so if then each every one more most much many just about over under there here vs versus".split())
TEMPLATE = re.compile(r"^(faq|frequently asked questions|changelog|sources)$", re.I)


def stem(t):
    if len(t) > 4 and t.endswith("ies"):
        return t[:-3] + "y"
    if len(t) > 4 and re.search(r"[sxz]es$", t):
        return t[:-2]
    if len(t) > 3 and t.endswith("s") and not t.endswith("ss"):
        return t[:-1]
    return t


def toks(s):
    s = s.lower().replace("’", "'")
    s = re.sub(r"'s\b", "", s)
    s = re.sub(r"[^a-z0-9 ]", " ", s)
    return {stem(t) for t in s.split() if t and t not in STOP}


def jac(a, b):
    return len(a & b) / len(a | b) if a and b else 0.0


h2 = {s: [toks(t) for l, t in p["h"] if l == 2 and not TEMPLATE.match(t.strip())] for s, p in posts.items()}
rows = []
for a, b in itertools.combinations(sorted(posts), 2):
    shared = 0
    used = set()
    for x in h2[a]:
        for j, y in enumerate(h2[b]):
            if j in used:
                continue
            if jac(x, y) >= 0.6:
                shared += 1
                used.add(j)
                break
    kw = jac(toks(posts[a]["keyword"]), toks(posts[b]["keyword"]))
    ti = jac(toks(posts[a]["title"]), toks(posts[b]["title"]))
    if shared >= 3 or kw >= 0.5 or ti >= 0.5:
        rows.append((shared, round(kw, 2), round(ti, 2), a, b))
for r in sorted(rows, reverse=True):
    print("\t".join(map(str, r)))
