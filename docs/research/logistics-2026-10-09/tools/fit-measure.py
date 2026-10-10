import sys
SUFFIX = " | Marketlube"
def title(t):
    n = len(t)
    if n <= 47:
        return f"{n} (renders {n+len(SUFFIX)} with the suffix)"
    if n + len(SUFFIX) <= 60:
        return f"{n} (absolute with suffix, {n+len(SUFFIX)})"
    return f"{n} (absolute, no suffix)" + ("" if n <= 60 else "  ** OVER 60 **")
def meta(m):
    n = len(m)
    return f"{n}" + ("" if 140 <= n <= 160 else "  ** OUT OF 140-160 **")
titles = [
 "Logistics Marketing Agency in Kerala",
 "Logistics Marketing Agency in Kerala for the Gulf",
 "Logistics Marketing & Website Agency in Kerala",
 "Marketing and Websites for UAE Logistics Companies",
 "Digital Marketing for Logistics Companies: A 2026 Guide",
 "Logistics Website Design: What Courier Sites Need",
 "Courier Company Marketing: How to Win Business Clients",
 "Logistics Marketing for UAE Companies",
]
metas = [
 "Logistics marketing agency in Kerala for courier, cargo and freight firms: websites, apps and campaigns, like the customs portal we designed for ZAJEL. Let's talk.",
 "Marketing and websites for UAE logistics companies, from our Calicut office on UAE hours: ZAJEL's customs portal, app and zajel.com. See how we'd plan yours.",
 "Digital marketing for logistics companies: what courier and freight buyers search, what a site needs and what ZAJEL's portal and app taught us. Read the guide.",
]
for t in titles: print("TITLE", repr(t), title(t))
for m in metas: print("META ", meta(m), repr(m[:60]+"..."))
for s in titles+metas:
    for bad in ["—", " – ", "best", "Best", "top ", "Top ", "#1", "studio"]:
        if bad in s: print("FLAG", repr(bad), "in", repr(s[:50]))
