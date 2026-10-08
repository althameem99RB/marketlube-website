"""Zealous export: every figure quoted in media.md, recomputed from the xlsx (read-only).

Run: uv run --quiet --with openpyxl python figures.py
Phone numbers inside campaign names are masked in the output.
"""
import re
from collections import OrderedDict

import openpyxl

P = "/Users/althameem/Marketlube website/source-media/zealous/zealous-campaign-report.xlsx"
ws = openpyxl.load_workbook(P, data_only=True)["Raw Data Report"]
rows = list(ws.iter_rows(values_only=True))
hdr = rows[2]
data = [dict(zip(hdr, r)) for r in rows[3:] if r and r[1]]


def n(v):
    return 0.0 if v in (None, "", "-") else float(v)


def mask(s):
    return re.sub(r"phone=\d+", "phone=[number removed]", s)


def inr(x):
    """Indian digit grouping, 2 decimals."""
    s = f"{x:.2f}"
    whole, dec = s.split(".")
    if len(whole) > 3:
        head, tail = whole[:-3], whole[-3:]
        parts = []
        while len(head) > 2:
            parts.insert(0, head[-2:])
            head = head[:-2]
        if head:
            parts.insert(0, head)
        whole = ",".join(parts + [tail])
    return f"{whole}.{dec}"


def ind(x):
    return inr(x)[:-3]


def group(name):
    u = name.upper()
    if u.startswith("ITP 26"):
        return "7 Hiring (Zealous's own office-staff drive)"
    if "HOOK" in u:
        return "1a Offline centres: hook-video test"
    if u.startswith("ITP") and "WA LEADS" in u:
        return "4 WhatsApp click-to-chat (ITP)"
    if u.startswith("ITP") and "OFFLINE" in u:
        return "1b Offline centres: other lead forms"
    if u.startswith("ITP") and "GCC" in u:
        return "3 Online tuition: GCC"
    if u.startswith("ITP") and "ONLINE" in u:
        return "2 Online tuition: Kerala"
    if "~" in name:
        return "5 August 2026 campaigns (tilde names)"
    if u.startswith("ACDZ"):
        return "6a ACDZ messaging campaigns (undated)"
    return "6b Boosted posts and Page promotions"


groups = OrderedDict()
for d in sorted(data, key=lambda d: group(d["Campaign name"])):
    groups.setdefault(group(d["Campaign name"]), []).append(d)

print("ROWS", len(data))
sp = sum(n(d["Amount spent (INR)"]) for d in data)
im = sum(n(d["Impressions"]) for d in data)
print(f"TOTAL spend Rs {inr(sp)} | impressions {ind(im)}")
by = OrderedDict()
for d in data:
    rt = d["Result type"] or "(no result)"
    b = by.setdefault(rt, [0, 0.0, 0.0])
    b[0] += 1
    b[1] += n(d["Results"])
    b[2] += n(d["Amount spent (INR)"])
for rt, (c, r, s) in by.items():
    print(f"  {rt}: {c} campaigns, {ind(r)} results, Rs {inr(s)}" + (f", Rs {r and s / r:.2f} each" if r else ""))

print("\nGROUPS")
for g, ds in groups.items():
    s = sum(n(d["Amount spent (INR)"]) for d in ds)
    i = sum(n(d["Impressions"]) for d in ds)
    res = OrderedDict()
    for d in ds:
        rt = d["Result type"] or "(no result)"
        res[rt] = res.get(rt, 0) + n(d["Results"])
    rs = "; ".join(f"{ind(v)} {k}" for k, v in res.items())
    print(f"## {g}: {len(ds)} campaigns | Rs {inr(s)} | {ind(i)} impressions | CPM Rs {1000 * s / i:.2f} | {rs}")
    for d in sorted(ds, key=lambda d: -n(d["Amount spent (INR)"])):
        r = n(d["Results"])
        s1 = n(d["Amount spent (INR)"])
        cpr = f"{s1 / r:.2f}" if r else "-"
        print(f"   | {mask(d['Campaign name']).strip()[:72]:<72} | {d['Result type'] or '-':<32} | {r:>7.0f} | {inr(s1):>10} | {cpr:>8} | {ind(n(d['Impressions'])):>9} | {ind(n(d['Reach'])):>9} |")

def pick(prefixes):
    return [d for d in data if any(d["Campaign name"].startswith(p) for p in prefixes)]

def summ(label, ds):
    s = sum(n(d["Amount spent (INR)"]) for d in ds)
    r = sum(n(d["Results"]) for d in ds if d["Result type"] == "Leads (form)")
    i = sum(n(d["Impressions"]) for d in ds)
    rc = sum(n(d["Reach"]) for d in ds)
    print(f"{label}: {len(ds)} campaigns, {r:.0f} form leads, Rs {inr(s)}, Rs {s / r:.2f} a lead, {ind(i)} impressions, CPM Rs {1000 * s / i:.2f}, reach sum {ind(rc)}")
    return s, r

print("\nHOOK TEST")
h1 = summ("Hook 1 first run (ITP 14)", pick(["ITP 14 "]))
h2 = summ("Hook 2 first run (ITP 15)", pick(["ITP 15 "]))
h3 = summ("Hook 3 first run (ITP 16)", pick(["ITP 16 "]))
summ("First run, all three (ITP 14 to 16, 5 Sep 2026)", pick(["ITP 14 ", "ITP 15 ", "ITP 16 "]))
summ("Hooks 1 and 2 first run", pick(["ITP 14 ", "ITP 15 "]))
summ("Reruns (ITP 24, 25 on 24 Sep; ITP 27 on 3 Oct)", pick(["ITP 24 ", "ITP 25 ", "ITP 27 "]))
summ("Hook 1 all (ITP 14 + 25)", pick(["ITP 14 ", "ITP 25 "]))
summ("Hook 2 all (ITP 15 + 24)", pick(["ITP 15 ", "ITP 24 "]))
summ("Hook 3 all (ITP 16 + 27)", pick(["ITP 16 ", "ITP 27 "]))
hooks = [d for d in data if "HOOK" in d["Campaign name"].upper()]
hs, hr = summ("All six hook campaigns", hooks)
print(f"Hook 3 cost a lead / Hook 1 cost a lead (first run): {(h3[0] / h3[1]) / (h1[0] / h1[1]):.2f}x; leads Hook 1 / Hook 3: {h1[1] / h3[1]:.2f}x; spend Hook 1 / Hook 3: {h1[0] / h3[0]:.3f}")
for name in ("ITP 14 ", "ITP 15 ", "ITP 16 "):
    d = pick([name])[0]
    r, s, i, rc = n(d["Results"]), n(d["Amount spent (INR)"]), n(d["Impressions"]), n(d["Reach"])
    print(f"{name.strip()}: leads per 1,000 reached {1000 * r / rc:.2f}; per 1,000 impressions {1000 * r / i:.2f}; frequency {i / rc:.2f}")

print("\nSTUDENT FORM LEADS (all form-lead campaigns except hiring)")
stu = [d for d in data if d["Result type"] == "Leads (form)" and not d["Campaign name"].startswith("ITP 26")]
ss, sr = summ("Student form-lead campaigns", stu)
other = [d for d in stu if "HOOK" not in d["Campaign name"].upper()]
os_, or_ = summ("Student form-lead campaigns without the hook test", other)
print(f"Hook share of student form leads: {100 * hr / sr:.1f}% of leads for {100 * hs / ss:.1f}% of that spend")

print("\nBY SERIES")
itp = [d for d in data if d["Campaign name"].startswith("ITP")]
til = [d for d in data if "~" in d["Campaign name"]]
for label, ds in (("ITP series", itp), ("ITP without hiring", [d for d in itp if not d["Campaign name"].startswith("ITP 26")]),
                  ("Tilde (Aug 2026)", til), ("ITP + tilde", itp + til),
                  ("ACDZ", [d for d in data if d["Campaign name"].startswith("ACDZ")]),
                  ("Boosts and promotions", [d for d in data if group(d["Campaign name"]).startswith("6b")])):
    s = sum(n(d["Amount spent (INR)"]) for d in ds)
    i = sum(n(d["Impressions"]) for d in ds)
    fl = sum(n(d["Results"]) for d in ds if d["Result type"] == "Leads (form)")
    mc = sum(n(d["Results"]) for d in ds if d["Result type"] == "Messaging conversations started")
    print(f"{label}: {len(ds)} campaigns, Rs {inr(s)}, {ind(i)} impressions, {fl:.0f} form leads, {mc:.0f} messaging conversations")

print("\nDATES IN NAMES")
for d in data:
    m = re.search(r"(\d{2}/\d{2}/\d{4})|(AUG \d+)|\[(\d+/\d+/\d{4})\]|(20\d\d)", d["Campaign name"])
    print(f"   {mask(d['Campaign name']).strip()[:60]:<60} -> {m.group(0) if m else '(no date)'}")
