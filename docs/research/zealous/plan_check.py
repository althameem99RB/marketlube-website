"""Planner's independent re-sum of the Zealous export (read-only). Prints only; no names beyond campaign names."""
import re
import openpyxl
P = "/Users/althameem/Marketlube website/source-media/zealous/zealous-campaign-report.xlsx"
ws = openpyxl.load_workbook(P, data_only=True)["Raw Data Report"]
rows = list(ws.iter_rows(values_only=True))
hdr_i = next(i for i, r in enumerate(rows) if r and any(isinstance(v, str) and v.strip() == "Campaign name" for v in r))
hdr = [("" if v is None else str(v).strip()) for v in rows[hdr_i]]
ix = {h: i for i, h in enumerate(hdr) if h}
data = []
for r in rows[hdr_i + 1:]:
    name = r[ix["Campaign name"]]
    if not name or str(name).strip().lower().startswith("total"):
        continue
    def num(k):
        v = r[ix[k]] if k in ix else None
        try:
            return float(v)
        except (TypeError, ValueError):
            return 0.0
    data.append(dict(name=str(name), type=str(r[ix["Result type"]] or "-"), res=num("Results"),
                     spend=num("Amount spent (INR)"), imp=num("Impressions"), reach=num("Reach")))
print("header:", hdr)
print("rows:", len(data))
def s(rows, k): return sum(x[k] for x in rows)
inr = lambda v: f"Rs {v:,.2f}"
print("TOTAL spend", inr(s(data, "spend")), "impressions", f"{s(data,'imp'):,.0f}")
form = [x for x in data if x["type"] == "Leads (form)"]
msg = [x for x in data if x["type"].startswith("Messaging")]
print("form leads", s(form, "res"), "over", len(form), "campaigns,", inr(s(form, "spend")))
print("messaging", s(msg, "res"), "over", len(msg), "campaigns,", inr(s(msg, "spend")))
hire = [x for x in form if "HIRING" in x["name"].upper()]
stud = [x for x in form if "HIRING" not in x["name"].upper()]
print("hiring", s(hire, "res"), inr(s(hire, "spend")))
print("student form", s(stud, "res"), inr(s(stud, "spend")), "per", inr(s(stud, "spend") / s(stud, "res")))
def pick(pat): return [x for x in data if re.search(pat, x["name"], re.I)]
for lab, pat in [("ITP 14", r"^ITP 14\b"), ("ITP 15", r"^ITP 15\b"), ("ITP 16", r"^ITP 16\b"), ("ITP 24", r"^ITP 24\b"), ("ITP 25", r"^ITP 25\b"), ("ITP 27", r"^ITP 27\b")]:
    for x in pick(pat):
        print(lab, x["res"], inr(x["spend"]), "per", inr(x["spend"] / x["res"]) if x["res"] else "-", "imp", f"{x['imp']:,.0f}", "reach", f"{x['reach']:,.0f}")
hooks = pick(r"HOOK")
print("hook campaigns", len(hooks), s(hooks, "res"), inr(s(hooks, "spend")), "per", inr(s(hooks, "spend") / s(hooks, "res")))
print("hook share of student leads %.1f%%, of student spend %.1f%%" % (100 * s(hooks, "res") / s(stud, "res"), 100 * s(hooks, "spend") / s(stud, "spend")))
first = pick(r"^ITP 1[456]\b")
print("first run", s(first, "res"), inr(s(first, "spend")), "per", inr(s(first, "spend") / s(first, "res")))
others = [x for x in stud if x not in hooks]
print("other student", len(others), s(others, "res"), inr(s(others, "spend")), "per", inr(s(others, "spend") / s(others, "res")))
gcc = [x for x in form if "GCC" in x["name"].upper()]
gcc_all = [x for x in data if re.search(r"^ITP \d+.*ONLINE.*GCC", x["name"], re.I)]
print("GCC online (ITP)", len(gcc_all), s(gcc_all, "res"), inr(s(gcc_all, "spend")), "per", inr(s(gcc_all, "spend") / s(gcc_all, "res")), "CPM", inr(1000 * s(gcc_all, "spend") / s(gcc_all, "imp")))
ker = [x for x in form if re.search(r"ONLINE", x["name"], re.I) and re.search(r"KERALA|KERELA|ONE ON ONE", x["name"], re.I) and "WA LEADS" not in x["name"].upper()]
print("Kerala online", len(ker), s(ker, "res"), inr(s(ker, "spend")), "per", inr(s(ker, "spend") / s(ker, "res")), "CPM", inr(1000 * s(ker, "spend") / s(ker, "imp")))
off = [x for x in form if "OFFLINE" in x["name"].upper()]
print("offline form (ITP)", len(off), s(off, "res"), inr(s(off, "spend")), "per", inr(s(off, "spend") / s(off, "res")), "CPM", inr(1000 * s(off, "spend") / s(off, "imp")))
wa = pick(r"WA LEADS")
print("WA", len(wa), s(wa, "res"), inr(s(wa, "spend")), "per", inr(s(wa, "spend") / s(wa, "res")))
itp = pick(r"^ITP")
print("ITP series", len(itp), inr(s(itp, "spend")), "form", s([x for x in itp if x['type']=='Leads (form)'], "res"))
tilde = [x for x in data if "~" in x["name"]]
print("tilde", len(tilde), inr(s(tilde, "spend")), "form", s([x for x in tilde if x['type']=='Leads (form)'], "res"))
ours = itp + tilde
print("ITP+tilde", len(ours), inr(s(ours, "spend")), "imp", f"{s(ours,'imp'):,.0f}")
print("first-run leads ratio H1/H3 %.2f, cpl ratio H3/H1 %.2f" % (227 / 38, (8178.63 / 38) / (8339.53 / 227)))
