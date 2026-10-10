"""Measure the fit step's title and meta drafts by the site's rules: titles <= 60 with ' | Marketlube'
added only when the title is <= 47; metas 140 to 160; no em dash, no spaced en dash, no best/top/#1, no 'studio'."""
import re
SUFFIX = " | Marketlube"
def title(t):
    n = len(t)
    if n <= 47:
        return f"{n} (renders {n+len(SUFFIX)} with the suffix)"
    return f"{n} (absolute)" + ("" if n <= 60 else "  ** OVER 60 **")
def flags(s):
    out = []
    if "—" in s: out.append("em dash")
    if " – " in s: out.append("spaced en dash")
    for w in ["best", "top", "#1", "studio", "leading", "No.1"]:
        if re.search(r"(?i)(^|\W)" + re.escape(w) + r"(\W|$)", s): out.append(w)
    return out
T = {
 "industry page, title A (bare, recommended)": "Logistics Marketing Agency for Courier and Freight Firms",
 "industry page, title A2 (bare, shorter)": "Logistics Marketing Agency: Websites, Apps, Leads",
 "industry page, title B (Kerala template)": "Logistics Marketing Agency in Kerala",
 "industry page, H1 kicker A": "Logistics marketing agency for courier, cargo and freight companies",
 "post P1 title": "Digital Marketing for Logistics Companies: What Works",
 "post P1 title, with year": "Digital Marketing for Logistics Companies: A 2026 Guide",
 "post W7 title (planned, wave 3)": "Logistics Website Design: What Courier Sites Need",
 "post P2 title (later, gated)": "Logistics Company Profile: What to Include",
 ".ae page title (later, gated)": "Marketing and Websites for UAE Logistics Companies",
}
M = {
 "industry page meta A": "Logistics marketing agency for courier, cargo and freight firms: websites, apps, SEO and campaigns, like the customs portal and app we designed for ZAJEL. Let's talk.",
 "industry page meta B (Kerala)": "Logistics marketing agency in Kerala for courier and freight firms: sites, apps, SEO and campaigns, like the Dubai customs portal we designed for ZAJEL. Talk to us.",
 "post P1 meta": "Digital marketing for logistics companies: what courier and freight buyers search, what a site needs, and the portal and app we designed for ZAJEL. Read the guide.",
 "post W7 meta": "Logistics website design: what a courier or freight site needs, from tracking in the first screen to a page per service, as on zajel.com, which we built. Read on.",
 ".ae meta (later)": "Marketing and websites for UAE logistics companies, from Calicut on UAE hours: the customs portal and app we designed for ZAJEL and zajel.com. See how we work.",
}
for k, v in T.items():
    print(f"TITLE {k}: {title(v)} {flags(v) or ''}\n   {v}")
for k, v in M.items():
    n = len(v)
    print(f"META  {k}: {n}" + ("" if 140 <= n <= 160 else "  ** OUT OF 140-160 **") + f" {flags(v) or ''}\n   {v}")
