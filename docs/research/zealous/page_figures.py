"""Every figure the Zealous case study prints, recomputed from the export (read only). Round 2 (8 Oct 2026):
the whole report period is ours, the hiring drive is shown apart, and a cost per enquiry counts every
campaign in its group, including the lead campaigns that brought none (the conservative, all-in basis).
Run: uv run --quiet --with openpyxl python page_figures.py"""
import re
import openpyxl

P = "/Users/althameem/Marketlube website/source-media/zealous/zealous-campaign-report.xlsx"
ws = openpyxl.load_workbook(P, data_only=True)["Raw Data Report"]
rows = list(ws.iter_rows(values_only=True))
hdr_i = next(i for i, r in enumerate(rows) if r and any(isinstance(v, str) and v.strip() == "Campaign name" for v in r))
hdr = [("" if v is None else str(v).strip()) for v in rows[hdr_i]]
ix = {h: i for i, h in enumerate(hdr) if h}
print("columns:", [h for h in hdr if h])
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
    data.append(dict(name=re.sub(r"phone=\d+", "phone=[removed]", str(name)), type=str(r[ix["Result type"]] or "-").strip(),
                     res=num("Results"), spend=num("Amount spent (INR)"), imp=num("Impressions")))

def ind(x, dec=2):
    s = f"{x:.{dec}f}"
    whole, _, frac = s.partition(".")
    if len(whole) > 3:
        head, tail = whole[:-3], whole[-3:]
        parts = []
        while len(head) > 2:
            parts.insert(0, head[-2:]); head = head[:-2]
        if head: parts.insert(0, head)
        whole = ",".join(parts + [tail])
    return "Rs " + whole + ("." + frac if frac else "")
S = lambda rs, k: sum(x[k] for x in rs)
def line(label, rs, per=True):
    res, sp, imp = S(rs, "res"), S(rs, "spend"), S(rs, "imp")
    out = f"{label}: {len(rs)} campaigns, {res:,.0f} results, {ind(sp)}"
    if per and res: out += f", {ind(sp / res)} each"
    if imp: out += f", per 1,000 impressions {ind(1000 * sp / imp)}"
    print(out)
    return res, sp

print("rows", len(data))
total_sp = S(data, "spend")
print("ACCOUNT spend", ind(total_sp), "impressions", f"{S(data, 'imp'):,.0f}")
form = [x for x in data if x["type"] == "Leads (form)"]
msg = [x for x in data if x["type"].startswith("Messaging")]
print("form leads", f"{S(form, 'res'):,.0f}", "messaging", f"{S(msg, 'res'):,.0f}")
hire = [x for x in data if re.search(r"HIRING", x["name"], re.I)]
line("HIRING", hire)
# student lead campaigns by NAME: every LEAD(S) campaign that isn't hiring or WhatsApp, whatever its result
lead_named = [x for x in data if re.search(r"\bLEADS?\b", x["name"], re.I) and not re.search(r"HIRING|WA LEADS|WP", x["name"], re.I)]
zero = [x for x in lead_named if x["res"] == 0]
print("lead-named campaigns that brought none:", [(x["name"][:40], ind(x["spend"])) for x in zero])
print("check: every form lead is in a lead-named or hiring campaign:", S(form, "res") == S(lead_named, "res") + S(hire, "res"))
r_all, sp_all = line("STUDENT lead campaigns, all-in", lead_named)
brought = [x for x in lead_named if x["res"] > 0]
r_b, sp_b = line("STUDENT lead campaigns that brought enquiries", brought)
hooks = [x for x in data if "HOOK" in x["name"].upper()]
r_h, sp_h = line("SIX HOOKS", hooks)
print(f"hook share all-in: {100*r_h/r_all:.1f}% of enquiries for {100*sp_h/sp_all:.1f}% of spend; on brought-in basis {100*sp_h/sp_b:.1f}%")
line("OTHER student lead campaigns, all-in", [x for x in lead_named if x not in hooks])
line("OTHER, brought-in", [x for x in brought if x not in hooks])
first = [x for x in data if re.match(r"ITP 1[456]\b", x["name"])]
for x in sorted(first, key=lambda x: x["name"]):
    print(f"  {x['name'][:34]} {x['res']:.0f} {ind(x['spend'])} each {ind(x['spend']/x['res'])}")
line("HOOKS 1+2 first run", [x for x in first if not x["name"].startswith("ITP 16")])
line("RERUNS", [x for x in hooks if x not in first])
for x in hooks:
    if x not in first: print(f"  {x['name'][:40]} {x['res']:.0f} {ind(x['spend'])} each {ind(x['spend']/x['res'])}")
gcc = [x for x in data if re.match(r"ITP", x["name"]) and "GCC" in x["name"].upper()]
line("GULF online (all six)", gcc)
line("GULF online (brought in)", [x for x in gcc if x["res"] > 0])
ker = [x for x in data if re.match(r"ITP", x["name"]) and "ONLINE" in x["name"].upper() and "GCC" not in x["name"].upper() and "WA LEADS" not in x["name"].upper()]
line("KERALA online", ker)
off = [x for x in data if re.match(r"ITP", x["name"]) and "OFFLINE" in x["name"].upper() and "WA LEADS" not in x["name"].upper()]
line("CENTRES (offline ITP lead campaigns)", off)
offo = [x for x in off if "HOOK" not in x["name"].upper()]
for x in sorted(off, key=lambda x: x["name"]):
    print(f"  {x['name'][:34]} CPM {ind(1000*x['spend']/x['imp'])}")
wa = [x for x in data if "WA LEADS" in x["name"].upper()]
line("WHATSAPP ITP", wa)
line("MESSAGING all", msg)
print("first-run ratio leads H1/H3 %.2f, spend H1/H3 %.3f" % (227 / 38, 8339.53 / 8178.63))
