"""Figures under each answer to D26r (which months were ours). Read-only on the export; prints only."""
import re
import openpyxl
P = "/Users/althameem/Marketlube website/source-media/zealous/zealous-campaign-report.xlsx"
ws = openpyxl.load_workbook(P, data_only=True)["Raw Data Report"]
rows = list(ws.iter_rows(values_only=True))
h = next(i for i, r in enumerate(rows) if r and "Campaign name" in [str(v).strip() for v in r if v])
ix = {str(v).strip(): i for i, v in enumerate(rows[h]) if v}
D = []
for r in rows[h + 1:]:
    n = r[ix["Campaign name"]]
    if not n:
        continue
    f = lambda k: float(r[ix[k]]) if isinstance(r[ix[k]], (int, float)) else 0.0
    D.append(dict(n=str(n), t=str(r[ix["Result type"]] or "-"), res=f("Results"), sp=f("Amount spent (INR)"), imp=f("Impressions")))
itp = [x for x in D if x["n"].startswith("ITP")]
tilde = [x for x in D if "~" in x["n"]]
def summary(label, rows):
    form = [x for x in rows if x["t"] == "Leads (form)" and "HIRING" not in x["n"].upper()]
    none = [x for x in rows if x["t"] in ("-", "None") and "HIRING" not in x["n"].upper()]
    chats = [x for x in rows if x["t"].startswith("Messaging")]
    hire = [x for x in rows if "HIRING" in x["n"].upper()]
    L = sum(x["res"] for x in form); S = sum(x["sp"] for x in form); Z = sum(x["sp"] for x in none)
    print(f"{label}: {len(rows)} campaigns, all spend Rs {sum(x['sp'] for x in rows):,.2f}, impressions {sum(x['imp'] for x in rows):,.0f}")
    print(f"   student enquiries {L:,.0f} from {len(form)} campaigns, Rs {S:,.2f} -> Rs {S/L:,.2f} each; all-in with {len(none)} that brought none (Rs {Z:,.2f}): Rs {(S+Z)/L:,.2f}")
    print(f"   chats {sum(x['res'] for x in chats):,.0f} (Rs {sum(x['sp'] for x in chats):,.2f}); hiring {sum(x['res'] for x in hire):,.0f} (Rs {sum(x['sp'] for x in hire):,.2f})")
summary("ITP + August (8 Aug to 4 Oct 2026)", itp + tilde)
summary("ITP only (25 Aug to 4 Oct 2026)", itp)
summary("Whole account (13 Jun 2024 to 4 Oct 2026)", D)
hook = [x for x in D if "HOOK" in x["n"]]
print("hook six: share of ITP-only student enquiries %.1f%% for %.1f%% of that spend" % (
    100 * sum(x["res"] for x in hook) / sum(x["res"] for x in itp if x["t"] == "Leads (form)" and "HIRING" not in x["n"]),
    100 * sum(x["sp"] for x in hook) / sum(x["sp"] for x in itp if x["t"] == "Leads (form)" and "HIRING" not in x["n"])))
