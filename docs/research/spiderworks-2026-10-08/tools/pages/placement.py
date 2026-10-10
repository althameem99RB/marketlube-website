#!/usr/bin/env python3
"""Where each page's primary query sits: title, H1, meta, first 100 words of the hero copy, any H2;
uses in <main>; body anchors in that carry the phrase. Usage: python3 -I placement.py <pages.json> <out.tsv>

Matching: the query's words in order, "in"/"for" optional, calicut = kozhikode, kochi = cochin = ernakulam,
"&" = "and". "words" = all the query's non-stop words present anywhere (any order).
"""
import json, re, sys, collections

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

PAGES = {
    "/": ["digital marketing agency in calicut"],
    "/services/seo": ["seo company in kerala"],
    "/services/web-development": ["web design company in kerala", "website development company in kerala"],
    "/services/branding": ["branding agency in kerala"],
    "/services/packaging-design": ["packaging design company in kerala", "label design", "product packaging design"],
    "/services/video-production": ["video production company in kerala", "video production company in calicut"],
    "/services/ai-video-production": ["ai video production company in kerala", "ai video production company"],
    "/services/saas-explainer-videos": ["saas explainer video company", "saas explainer video"],
    "/services/performance-marketing": ["performance marketing agency in kerala"],
    "/services/social-media-marketing": ["social media marketing agency in kerala", "social media marketing agency in calicut"],
    "/services/ecommerce-development": ["ecommerce website development company in kerala"],
    "/services/ui-ux-design": ["ui ux design company in kerala"],
    "/services/crm-development": ["custom crm development in kerala", "crm development company in kerala"],
    "/services/custom-software-development": ["custom software development company in kerala", "erp software development company in kerala"],
    "/services/ai-automation": ["ai automation company in kerala", "ai automation agency"],
    "/services/it-support": ["it support services in kerala"],
    "/services/app-development": ["mobile app development company in calicut"],
    "/industries/education": ["education marketing agency in kerala"],
    "/industries/real-estate": ["real estate digital marketing agency in kerala"],
    "/industries/retail-ecommerce": ["ecommerce digital marketing agency in kerala"],
    "/industries/construction-interiors": ["digital marketing for interior designers in kerala"],
    "/industries/restaurants-cafes": ["restaurant marketing agency in kerala"],
    "/industries/hotels-tourism": ["hotel resort digital marketing in kerala"],
    "/industries/automotive": ["car dealership marketing agency in kerala"],
    "/industries/fmcg-food-brands": ["fmcg branding agency in kerala"],
    "/digital-marketing-agency-kerala": ["digital marketing agency in kerala", "digital marketing company in kerala"],
    "/digital-marketing-agency-dubai": ["digital marketing agency in dubai for indian brands"],
    "/digital-marketing-agency-gcc": ["digital marketing agency gcc"],
    "/digital-marketing-agency-kochi": ["digital marketing agency in kochi"],
    "/web-design-company-calicut": ["web design company in calicut", "website development company in calicut"],
    "/people/althameem-ali": ["seo expert in kerala"],
    "/people/fidal-p": ["digital marketing consultant in kerala"],
}
ALIAS = {"calicut": "(?:calicut|kozhikode)", "kozhikode": "(?:calicut|kozhikode)", "kochi": "(?:kochi|cochin|ernakulam)",
         "ecommerce": "(?:ecommerce|e commerce)", "ui": "ui", "and": "(?:and)"}
STOP = {"in", "for", "the", "of", "a"}


def norm(s):
    s = s.lower().replace("&", " and ").replace("/", " ")
    s = s.replace("e-commerce", "ecommerce")
    return " " + re.sub(r"[^a-z0-9]+", " ", s).strip() + " "


def pattern(q):
    parts = [ALIAS.get(w, re.escape(w)) for w in q.split() if w not in STOP]
    return re.compile(r"\b" + r"(?:\s+(?:in|for|the|and))*\s+".join(parts) + r"\b")


def has_words(q, t):
    tw = set(norm(t).split())
    need = [w for w in q.split() if w not in STOP]
    alias = {"calicut": {"calicut", "kozhikode"}, "kozhikode": {"calicut", "kozhikode"}, "kochi": {"kochi", "cochin", "ernakulam"}}
    return all((tw & alias[w]) if w in alias else (w in tw) for w in need)


recs = {r["path"]: r for r in json.load(open(sys.argv[1], encoding="utf-8"))}
anchors = collections.defaultdict(list)
for r in recs.values():
    for l in r["links"]:
        if l["region"] == "main" and l["to"] != r["path"]:
            anchors[l["to"]].append(l["text"])

out = open(sys.argv[2], "w", encoding="utf-8")
out.write("page\tquery\ttitle\th1\tmeta\tfirst100\th2\tuses_main\tanchors_in_body\tanchors_with_phrase\n")
for p, qs in PAGES.items():
    r = recs[p]
    hero = r["text"][r["text"].find(r["h1"][-30:]) if r["h1"] else 0:]
    first100 = " ".join(hero.split()[:110])
    for q in qs:
        pat = pattern(q)
        f = lambda t: "exact" if pat.search(norm(t)) else ("words" if has_words(q, t) else "-")
        h2 = "exact" if any(pat.search(norm(h)) for h in r["h2"]) else ("words" if any(has_words(q, h) for h in r["h2"]) else "-")
        uses = len(pat.findall(norm(r["text"])))
        an = anchors.get(p, [])
        an_ex = sum(1 for a in an if pat.search(norm(a)))
        out.write(f"{p}\t{q}\t{f(r['title'])}\t{f(r['h1'])}\t{f(r['desc'])}\t{f(first100)}\t{h2}\t{uses}\t{len(an)}\t{an_ex}\n")
out.close()
print("ok")
