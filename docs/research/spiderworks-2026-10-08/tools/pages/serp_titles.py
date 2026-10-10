#!/usr/bin/env python3
"""For each of the 80 DuckDuckGo searches (combined set, 8 Oct), how many of the top 10 titles carry
the exact phrase, the service words and the place. Usage: python3 -I serp_titles.py <ddg-results.csv> <out.tsv>

exact   = the title contains the query words in order (stop words "in", "for", "the" optional;
          calicut = kozhikode, kochi = cochin = ernakulam)
place   = the title names the query's place (or its alias)
service = the title contains the query's words other than the place and stop words, in any order
"""
import csv, re, sys, collections

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

ALIASES = {"calicut": ["calicut", "kozhikode"], "kozhikode": ["calicut", "kozhikode"],
           "kochi": ["kochi", "cochin", "ernakulam"], "kerala": ["kerala"], "bangalore": ["bangalore", "bengaluru"],
           "india": ["india"]}
STOP = {"in", "for", "the", "a", "of"}


def norm(s):
    return re.sub(r"[^a-z0-9 ]+", " ", s.lower())


def words(s):
    return [w for w in norm(s).split() if w]


rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8")))
byq = collections.defaultdict(list)
for r in rows:
    byq[(int(r["id"]), r["query"])].append(r)

out = open(sys.argv[2], "w", encoding="utf-8")
out.write("id\tquery\ttop10\texact\tservice+place\tplace\tdomains_top10\n")
for (qid, q), rs in sorted(byq.items()):
    rs = sorted(rs, key=lambda r: int(r["pos"]))[:10]
    qw = [w for w in words(q) if w not in STOP]
    place = next((w for w in qw if w in ALIASES), None)
    svc = [w for w in qw if w != place]
    pat_parts = []
    for w in words(q):
        if w in STOP:
            continue
        alts = ALIASES.get(w, [w])
        pat_parts.append("(?:" + "|".join(alts) + ")")
    pat = re.compile(r"\b" + r"(?:\s+(?:in|for|the|a|of))?\s+".join(pat_parts) + r"\b")
    ex = sp = pl = 0
    for r in rs:
        t = " ".join(words(r["title"]))
        tw = set(t.split())
        has_place = place is None or any(a in tw for a in ALIASES[place])
        has_svc = all(w in tw for w in svc)
        if pat.search(t):
            ex += 1
        if has_place and has_svc:
            sp += 1
        if place and has_place:
            pl += 1
    doms = ",".join(r["domain"] for r in rs)
    out.write(f"{qid}\t{q}\t{len(rs)}\t{ex}\t{sp}\t{pl if place else '-'}\t{doms}\n")
out.close()
print("ok")
