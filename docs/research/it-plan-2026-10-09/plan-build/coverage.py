"""Build the plan's keyword coverage table (plan.md section 11) from demand-clusters.csv.

Usage: python3 -I coverage.py <it-plan dir> <out dir>
Writes coverage.md (buyer clusters with demand), skipped.md (clusters we skip), coverage.csv.
Every owner and decision below is the plan's (9 Oct 2026); the volumes, bids and proof fits are demand.md's.
"""
import csv
import re
import sys

src, out = sys.argv[1], sys.argv[2]
rows = list(csv.DictReader(open(f"{src}/demand-clusters.csv", encoding="utf-8")))

BUYER = {"hire", "hire-head", "price", "price-product", "compare", "vendor", "learn"}


def market(cid):
    if "@" in cid:
        loc = cid.split("@")[1]
        return {"UAE": "UAE", "KL": "Kerala", "QA": "Qatar", "KSA": "Saudi Arabia", "OBK": "Oman, Bahrain, Kuwait"}[loc]
    suf = cid.split("-")[-1]
    return {
        "DXB": "UAE", "AUH": "UAE", "SHJ": "UAE", "KL": "Kerala", "CLT": "Calicut", "KOCHI": "Kochi",
        "TVM": "Trivandrum", "IN": "India", "QA": "Qatar", "KSA": "Saudi Arabia", "JED": "Saudi Arabia",
        "OBK": "Oman, Bahrain, Kuwait", "OMN": "Oman, Bahrain, Kuwait", "BHR": "Oman, Bahrain, Kuwait",
        "KWT": "Oman, Bahrain, Kuwait", "GCC": "GCC", "GULF": "Gulf",
    }.get(suf, "India and Gulf (topic)")


def home(r, mk):
    col = {"UAE": "uae", "Kerala": "kerala", "Calicut": "india", "Kochi": "india", "Trivandrum": "india",
           "India": "india", "Qatar": "qatar", "Saudi Arabia": "saudi", "Oman, Bahrain, Kuwait": "obk",
           "GCC": "uae", "Gulf": "uae"}.get(mk, "india")
    cid = r["cluster"]
    # Kerala-named phrases are measured in the India location (Kerala is inside India); bare @KL rows in Kerala
    if "@KL" in cid:
        col = "kerala"
    elif mk == "Kerala":
        col = "india"
    v = r[col].strip()
    if mk == "India and Gulf (topic)":
        parts = []
        for c, lab in (("india", "IN"), ("uae", "AE")):
            if r[c].strip() and not r[c].startswith("0 "):
                parts.append(f"{lab} {r[c].strip()}")
        return "; ".join(parts) or "no data"
    return v or "no data"


def mid(v):
    m = re.search(r"(\d+)", v.replace(",", ""))
    return int(m.group(1)) if m else 0


P25 = "push 25"
P26 = "push 26"
AE = ".ae (gated)"


def owner(cid, intent):
    """(owner, tier, why) under this plan."""
    c = cid
    mk = market(c)
    # national heads
    if c in ("WEB-IN", "SW-IN", "APP-IN", "CRM-IN", "ECOM-IN", "ERP-IN", "AI-IN", "UIUX-IN", "IT-IN"):
        return ("none (copy line on the Kerala pillar only)", "never", "NAT")
    if c.startswith("FREELANCE") or c in ("DX@UAE", "DX@KL", "DX@KSA", "DX@QA", "DX@OBK") or c.startswith("IT-CLOUD") \
            or c == "IND-LMS" or c == "PRODUCT-DESIGN-UAE" or c.startswith("AI-N8N"):
        return ("none", "never", "OFF")
    if c.startswith("NEAR-ME") and mk in ("UAE", "Qatar", "Saudi Arabia", "Oman, Bahrain, Kuwait"):
        return ("none", "never", "MAP")
    if c == "NEAR-ME@KL":
        return ("Business Profile", "now", "MAP-KL")
    if c == "NEAR-ME-WEB@KL":
        return ("Business Profile + /web-design-company-calicut", "now", "MAP-KL")
    # vendor and product-price rows
    if c in ("BEST-PRODUCT", "ERP-PROD-IN", "ERP-PROD-GCC", "CRM-RE-GULF", "ERP-DXB", "CRM-DXB", "ERP-AUH", "ERP-KSA",
             "ERP-QA", "ERP-OBK", "CRM-KSA", "CRM-QA", "CRM-OBK", "PRICE-ERP-PRODUCT-GULF"):
        return ("none", "never", "VEND")
    if c in ("CRM-PROD-KL", "CRM-PROD-IN", "PRICE-CRM-PRODUCT"):
        return ("xale.in", "never on .in", "XALE")
    if c.startswith("ERP-CONSULT"):
        return ("none", "never", "PART")
    # posts and topic rows
    topic = {
        "PRICE-WEB-KL": ("A2 website-development-cost-kerala (refresh push 25: our prices, /pricing link)", "now"),
        "PRICE-APP": ("IT1 app-development-cost-india (new, push 25)", "now"),
        "PRICE-ECOM": ("A2 now; IT12 ecommerce-website-cost-india after A2's 60-day read", "later"),
        "PRICE-SW": ("B11 custom-software-development-cost-india (disclosure fixed, push 25)", "now"),
        "PRICE-CRM-BUILD": ("B11", "now"), "PRICE-ERP-BUILD": ("B11 and /services/erp-development's cost FAQ", "now"),
        "PRICE-AI": ("N3 ai-automation-cost-india (disclosure fixed, push 25)", "now"),
        "PRICE-WEB-MAINT": ("W9 website-maintenance-cost-india (disclosure fixed, push 25)", "now"),
        "PRICE-CRM": ("A6 zoho-crm-vs-custom-crm (3-year table, push 25) and IT4", "now"),
        "PRICE-ERP": ("B14 custom-erp-vs-odoo-zoho (3-year tables, push 25)", "now"),
        "PRICE-ERP-PRODUCT": ("B14", "now"),
        "ERP-SMB": ("B14", "now"), "CRM-SMB": ("A6", "now"),
        "ODOO-PRICE": ("IT3 odoo-pricing-india (new, push 25); B14 for the comparison", "now"),
        "ZOHO-PRICE": ("IT4 zoho-pricing-india (push 26); A6 for the CRM comparison", "now"),
        "ERPNEXT-PRICE": ("B14 now; IT15 erpnext-pricing later", "later"),
        "HUBSPOT-SF-PRICE": ("IT14 hubspot-vs-zoho-crm-cost (months 2 to 3)", "later"),
        "SAP-MSFT-PRICE": ("IT19 sap-business-one-cost-india, IT36 dynamics-365 (months 4 to 12)", "later"),
        "BILLING-SW-PRICE": ("IT8 tally-prime-price (months 2 to 3): product prices, low buyer share", "later"),
        "CRM-WA": ("A4 whatsapp-crm-guide", "now"), "WEB-LANDING": ("C14 landing-page-checklist", "now"),
        "CRM-IMPL": ("CP8 crm-implementation (push 22)", "now"), "AI-AGENTS": ("C6 ai-agents-for-business", "now"),
        "AI-ERP-LEARN": ("C7 ai-in-erp", "now"), "ERP-IMPL": ("IT2 erp-implementation (new, push 25)", "now"),
        "EINVOICE-UAE": ("C23 uae-e-invoicing (dates re-read in push 26)", "now"),
        "SW-OFFSHORE": ("C24 + one FAQ each on the web and software pillars (push 25)", "now"),
        "PRICE-WEB-DXB": ("an AED cost guide on marketlube.ae (v2)", "after proof"),
        "PRICE-APP-DXB": ("marketlube.ae (v2)", "after proof"),
    }
    if c in topic:
        o, t = topic[c]
        return (o, t, "POST")
    # UAE
    if mk == "UAE":
        if c == "ITSUP-DXB":
            return (AE + "; .in keeps one Dubai FAQ on /services/it-support", "after proof", "AE (D57)")
        return (AE, "after proof", "AE")
    if mk == "Qatar":
        return ("existing /digital-marketing-agency-qatar, IT section (noindex)", "after proof", "QA")
    if mk == "Saudi Arabia":
        return ("existing /digital-marketing-agency-riyadh (noindex)", "after proof", "KSA")
    if mk in ("Oman, Bahrain, Kuwait", "GCC"):
        return ("GCC hub mention only, with a real client there", "never (as a page)", "OBK")
    if mk == "Trivandrum":
        return ("none (DiYES is 1 of the 3 local proofs)", "after proof", "TVM")
    if mk == "Kochi":
        if c == "WEB-KOCHI":
            return ("/web-design-company-kochi (built only at its gate)", "after proof", "KOCHI")
        return ("Kerala pillar (Kochi in copy once)", "after proof", "KOCHI")
    # Kerala and Calicut owners
    kl = [
        (r"^WEB-(KL|CUSTOM@KL|REDESIGN@KL|CORP@KL|MAINT-KL|MAINT-HEAD@KL|CMS-HEAD@KL)$", "/services/web-development", "now"),
        (r"^WEB-(CLT|HEAD@KL)$", "/web-design-company-calicut (+ Business Profile)", "now"),
        (r"^WEB-STACK@KL$", "/services/nextjs-development (D60 test, months 4 to 6); web pillar until then", "later"),
        (r"^WEB-INDUSTRY@KL$", "industry pages that pass their gate", "now"),
        (r"^APP-(KL|HEAD@KL)$", "/services/app-development (opened, push 25)", "now"),
        (r"^APP-(INDUSTRY|TECH)@KL$", "/services/app-development (a line, never a page)", "now"),
        (r"^(SW-KL|SW-HEAD@KL|WEBAPP-KL|WEBAPP-HEAD@KL|PORTAL@KL|AI-INTEGRATION@KL|SW-CLT)$", "/services/custom-software-development", "now"),
        (r"^SW-INDUSTRY@KL$", "none (industry software is product shopping)", "never"),
        (r"^(ERP-KL|ERP-HEAD@KL)$", "/services/erp-development (new, push 25)", "now"),
        (r"^AI-CRM-ERP-BUILD$", "/services/erp-development and /services/crm-development (AI sections)", "now"),
        (r"^(CRM-KL|CRM-HEAD@KL)$", "/services/crm-development", "now"),
        (r"^(AI-KL|AI-HEAD@KL)$", "/services/ai-automation", "now"),
        (r"^(ECOM-KL|ECOM-HEAD@KL)$", "/services/ecommerce-development", "now"),
        (r"^(UIUX-KL|UIUX-HEAD@KL)$", "/services/ui-ux-design", "now"),
        (r"^(IT-KL|IT-HEAD@KL)$", "/services/it-support", "now"),
        (r"^AI-CONSULT-CO$", "/people/althameem-ali (push 22) for consultant searches", "now"),
    ]
    for pat, o, t in kl:
        if re.match(pat, c):
            return (o, t, "KL")
    return ("none", "never", "unmapped: check")


cov, skip = [], []
for r in rows:
    c, intent = r["cluster"], r["intent"]
    mk = market(c)
    h = home(r, mk)
    bid = r["best_bid_inr"].split(" (")[0] if r["best_bid_inr"] else ""
    if intent not in BUYER:
        why = {
            "job": "job seekers and employer lists (bids Rs 41 to 61 in Kerala): SEO-KEYWORDS §3",
            "product": "software product shopping: vendors and lists hold page 1; CRM products to xale.in",
            "brand": "another company's brand",
            "partner": "partner status we don't hold (founder, 8 Oct): never implied",
        }[intent]
        if intent == "job" and mk not in ("Kerala", "India", "Calicut", "Kochi", "India and Gulf (topic)"):
            why = "bare 'software / IT company (near me)' heads: job seekers mixed in, and a Gulf presence intent anyway (rule 4, no local address)"
        if c in ("WA-BOT",):
            why = "product intent, but C3 whatsapp-ai-chatbot-business answers the research side"
        if c in ("CRM-RE",):
            why = "product intent; A5 real-estate-crm-kerala answers the research side"
        if c in ("AI-VOICE",):
            why = "AI voice agent products: xale.in's own page owns it; our AI page quotes Xale's wording"
        skip.append((c, intent, mk, h, bid, why))
        continue
    o, tier, why = owner(c, intent)
    if mid(h.replace("IN ", "").replace("AE ", "")) == 0 and h == "no data":
        has = False
    else:
        has = True
    cov.append(dict(cluster=c, intent=intent, market=mk, home=h, bid=bid, proof=r["proof_fit"],
                    value=r["value_score"], owner=o, tier=tier, why=why, has=has))

cov.sort(key=lambda d: -float(d["value"] or 0))
with open(f"{out}/coverage.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(cov[0].keys()))
    w.writeheader()
    w.writerows(cov)

with open(f"{out}/coverage.md", "w", encoding="utf-8") as f:
    f.write("| # | Cluster | Market | Intent | Searches a month, home market (midpoint sum, floor to ceiling) | Best bid Rs | Proof | Value | Owner under this plan | Tier | Why |\n")
    f.write("|---|---|---|---|---|---|---|---|---|---|---|\n")
    n = 0
    for d in cov:
        if not d["has"]:
            continue
        n += 1
        f.write(f"| {n} | {d['cluster']} | {d['market']} | {d['intent']} | {d['home']} | {d['bid'] or 'none'} | {d['proof']} | {d['value']} | {d['owner']} | {d['tier']} | {d['why']} |\n")
    nod = [d for d in cov if not d["has"]]
    f.write(f"\nOwned but with no data in their home market ({len(nod)} clusters): " + ", ".join(f"{d['cluster']} ({d['owner']})" for d in nod) + ".\n")

with open(f"{out}/skipped.md", "w", encoding="utf-8") as f:
    f.write("| Cluster | Intent | Market | Searches (home market) | Best bid (Rs) | Why we skip it |\n|---|---|---|---|---|---|\n")
    for c, intent, mk, h, bid, why in sorted(skip, key=lambda s: -mid(s[3])):
        f.write(f"| {c} | {intent} | {mk} | {h} | {bid or 'none'} | {why} |\n")

tiers = {}
for d in cov:
    if d["has"]:
        tiers.setdefault(d["tier"], [0, 0.0])
        tiers[d["tier"]][0] += 1
        tiers[d["tier"]][1] += float(d["value"] or 0)
print("buyer rows with demand:", sum(1 for d in cov if d["has"]), "no data:", sum(1 for d in cov if not d["has"]), "skipped:", len(skip))
for t, (k, v) in sorted(tiers.items(), key=lambda kv: -kv[1][1]):
    print(t, k, round(v, 1))
print("unmapped:", [d["cluster"] for d in cov if d["owner"] == "none" and "unmapped" in d["why"]])
