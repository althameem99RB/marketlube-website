"""AI agent demand clusters, valued the way the IT plan valued its clusters (docs/research/it-services-2026-10-09/demand.md section 2).
Read-only on inputs. Usage: python3 -I build_clusters.py raw.json ai-phrases.json <clusters.csv> <phrases.csv> <facts.json>

value_score = sum over the value locations and over Planner pools of (pool midpoint x top-of-page bid high in INR, capped at 5,000)
              x intent factor, divided by 100,000 (INR lakh), x proof fit.
- Pools: in one location, phrases of one cluster with the same range, competition index and both bids count once (no bid: each phrase counts).
- A pool at 100 to 1K or more with no bid takes the location's median AI hire bid (home market only); 10 to 100 with no bid adds nothing.
- Localised families (bare hire nouns: "ai development company"): one row per market (@KL, @UAE, @QA, @KSA, @OBK);
  Kerala counts 20% (the Calicut-area share, an assumption), the India-wide figure is a note and a sensitivity column only.
- Kerala- or India-named phrases count India plus the four Gulf locations; Gulf-named phrases count the Gulf only;
  topics, products, prices, learning, language and industry phrases count India plus the Gulf. Kerala is inside India: never added.
- Discover-only phrases have Kerala, India, UAE and "gcc5" (Qatar, Saudi Arabia, Oman, Bahrain, Kuwait lumped): gcc5 is a note, never valued.
"""
import json, re, csv, sys, collections, statistics

RAW, PH, OUT_CSV, OUT_PH, OUT_FACTS = sys.argv[1:6]
raw = json.load(open(RAW)); phr = json.load(open(PH))
L6 = ["india", "kerala", "uae", "qatar", "saudi", "obk"]
GULF = ["uae", "qatar", "saudi", "obk"]
MID = {"0-10": 5, "10-100": 50, "100-1K": 500, "1K-10K": 5000, "10K-100K": 50000, "100K-1M": 500000, "1M-10M": 5000000}
LO = {"0-10": 0, "10-100": 10, "100-1K": 100, "1K-10K": 1000, "10K-100K": 10000, "100K-1M": 100000, "1M-10M": 1000000}
HI = {"0-10": 10, "10-100": 100, "100-1K": 1000, "1K-10K": 10000, "10K-100K": 100000, "100K-1M": 1000000, "1M-10M": 10000000}
INTENT_F = {"hire": 1.0, "hire-head": 0.4, "price": 0.7, "price-product": 0.3, "compare": 0.6, "vendor": 0.3, "product": 0.05, "learn": 0.3,
            "diy": 0.05, "partner": 0.0, "job": 0.0, "brand": 0.0, "consumer": 0.0, "skip": 0.0}
BID_CAP = 5000.0
KERALA_SHARE = 0.2

def cells(k):
    """Best source per location: round 2 list, round 1 list, 7 Oct list, then round 1 Discover."""
    out, src = {}, {}
    for s in ["r2list", "r1list", "o7list", "r1disc"]:
        for l, v in raw.get(k, {}).get(s, {}).items():
            if l.endswith("_alt"): continue
            if l not in out:
                out[l] = v; src[l] = s
    return out, src

# ---- clusters: id -> (label, family type, proof, owner class, owner text) -----------------------------------
LOCALISED = {
 "B-AIDEV":  ("AI development company, AI developers, AI software and app development (bare)", {"KL": 0.7, "UAE": 0.15, "QA": 0.1, "KSA": 0.1, "OBK": 0.1}),
 "B-AUTO":   ("AI automation agency, company or services; workflow automation services (bare)", {"KL": 0.75, "UAE": 0.15, "QA": 0.1, "KSA": 0.1, "OBK": 0.1}),
 "B-AGENT":  ("AI agent development (bare build wording)", {"KL": 0.75, "UAE": 0.15, "QA": 0.1, "KSA": 0.1, "OBK": 0.1}),
 "B-CHATBOT":("AI chatbot development, chatbot companies and services, custom chatbots (bare)", {"KL": 0.7, "UAE": 0.15, "QA": 0.1, "KSA": 0.1, "OBK": 0.1}),
 "B-VOICE":  ("AI voice agent development or company (bare build wording)", {"KL": 0.85, "UAE": 0.15, "QA": 0.1, "KSA": 0.1, "OBK": 0.1}),
 "B-WA":     ("WhatsApp chatbot service or development company (bare)", {"KL": 0.5, "UAE": 0.1, "QA": 0.1, "KSA": 0.1, "OBK": 0.1}),
 "B-AICRMERP": ("AI CRM or ERP built to order (the founder's wording)", {"KL": 0.75, "UAE": 0.15, "QA": 0.1, "KSA": 0.1, "OBK": 0.1}),
}
OTHER = {
 "H-AI-KL":  ("AI build company named in Kerala or Calicut", 0.7, "KL"),
 "H-AI-IN":  ("AI build company named in India (national)", 0.15, "IN"),
 "H-AI-UAE": ("AI build company named in Dubai or the UAE", 0.15, "UAE"),
 "H-AI-QA":  ("AI build company named in Qatar", 0.1, "QA"),
 "H-AI-KSA": ("AI build company named in Saudi Arabia", 0.1, "KSA"),
 "P-CALLING": ("AI calling agent (product or tool search)", 0.85, ""),
 "P-VOICE":   ("AI voice agent, voice bot, conversational voice AI (product or tool search)", 0.85, ""),
 "P-RECEPTION": ("AI receptionist, AI phone answering (product or tool search)", 0.6, ""),
 "P-TELECALLER": ("AI telecaller (product or tool search)", 0.9, ""),
 "P-WA":      ("WhatsApp AI agent or chatbot (product or tool search)", 0.8, ""),
 "P-CHATWEB": ("AI chatbot for a website, WordPress or Shopify (product)", 0.5, ""),
 "P-CHATSUPPORT": ("AI chatbot for customer service or support, live chat AI (product)", 0.5, ""),
 "P-CHATPLATFORM": ("Chatbot or conversational AI platforms and makers (product)", 0.4, ""),
 "P-AUTO":    ("AI workflow, task or process automation tools (product)", 0.6, ""),
 "P-AICRM":   ("AI CRM software (product)", 0.67, ""),
 "P-AIDOCS":  ("AI proposal generator (product)", 0.2, ""),
 "C-AI":      ("AI chatbot, AI agent and AI development cost or pricing", 0.6, ""),
 "L-AGENTS":  ("AI agents or chatbots for business (learn)", 0.8, ""),
 "L-AUTO":    ("AI business automation, examples, process automation (learn)", 0.7, ""),
 "L-ANALYTICS": ("AI business analytics (learn)", 0.7, ""),
 "L-AICRM":   ("AI in CRM (learn)", 0.7, ""),
 "L-AIERP":   ("AI in ERP, AI-powered ERP, ERP chatbots (learn and product)", 0.7, ""),
 "L-RPA":     ("RPA and AI, intelligent or cognitive process automation (learn, enterprise)", 0.1, ""),
 "LANG-ML":   ("Malayalam AI chatbot or voice bot (language-specific)", 1.0, ""),
 "IND-EDU":   ("Education: chatbots, receptionists, AI for schools and colleges", 0.9, ""),
 "IND-HEALTH":("Healthcare: AI receptionists for clinics, healthcare chatbots", 0.15, ""),
 "IND-RE":    ("Real estate: chatbots and AI CRM for real estate", 0.2, ""),
 "IND-ECOM":  ("E-commerce and retail chatbots", 0.3, ""),
 "IND-BFSI":  ("Banking, finance and insurance chatbots and automation", 0.05, ""),
 "IND-HR":    ("HR chatbots and HR automation", 0.3, ""),
 "IND-OTHER": ("Other industries (telecom, legal)", 0.1, ""),
}
EXCL_GROUP = {
 "consumer chat app or assistant brand": "X-CONSUMER", "consumer or adult chat": "X-CONSUMER", "consumer chat head (Planner pools it with consumer AI chat)": "X-CONSUMER",
 "free tool search": "X-CONSUMER", "general AI term, not a buyer search for agents, chatbots or automation": "X-CONSUMER",
 "chatbot trivia, consumer or brand search (no business wording)": "X-CONSUMER",
 "developer, open source or DIY": "X-DEV", "AI for web development or website builders (developer tools, not agents)": "X-DEV",
 "research, news or general learning about AI": "X-RESEARCH", "course, job or student": "X-RESEARCH",
 "vendor or platform brand (navigational)": "X-BRAND",
 "marketing, test or sales-force automation tools (not this plan)": "X-OTHERAUTO", "industrial, QA or generic automation (not business AI agents)": "X-OTHERAUTO",
 "human agents or non-AI CRM": "X-NONAI", "not AI (CRM, call centre, invoicing tools)": "X-NONAI", "video, image or media tool": "X-NONAI",
 "names a market we don't serve": "X-FOREIGN",
}
X_LABEL = {"X-CONSUMER": "Consumer AI chat, free tools and generic AI terms (skipped)", "X-DEV": "Developer, DIY and AI-for-web-development searches (skipped)",
           "X-RESEARCH": "AI research, news, courses and jobs (skipped)", "X-BRAND": "Vendor and platform brands (navigational; skipped)",
           "X-OTHERAUTO": "Marketing, test, sales-force and industrial automation (not this plan; skipped)",
           "X-NONAI": "Not AI agents: human agents' CRMs, call-centre and invoice tools, AI video (skipped)", "X-FOREIGN": "Markets we don't serve (skipped)"}

IND_RX = [("IND-EDU", r"school|college|universit|education|edtech|coaching|institute|study abroad|student|admission"),
          ("IND-HEALTH", r"hospital|clinic|dental|dentist|doctor|healthcare|health care|medical|pharma|patient"),
          ("IND-RE", r"real estate|property|realtor"), ("IND-ECOM", r"ecommerce|e-commerce|e commerce|retail|d2c|shopify store"),
          ("IND-BFSI", r"\bbank|banking|financ|insurance|nbfc|loan"), ("IND-HR", r"\bhr\b|recruit"), ("IND-OTHER", r"telecom|lawyer|legal")]
RPA_RX = r"\brpa\b|robotic process|cognitive process|intelligen\w* process automation|intelligent automation"

def assign(r):
    k, th, it, mk = r["keyword"], r["theme"], r["intent"], r["market"]
    if r["excluded"]:
        return EXCL_GROUP.get(r["excluded"], "X-CONSUMER"), "skip"
    if re.search(r"institute for robotic|selenium|youtube|conversational ai app$", k):
        return "X-CONSUMER", "skip"
    if r["lang"]:
        return ("LANG-ML" if "malayalam" in r["lang"] else "LANG-OTHER"), it
    if re.search(RPA_RX, k) and not re.search(r"healthcare|insurance|bank", k):
        return "L-RPA", "learn"
    for cid, rx in IND_RX:
        if re.search(rx, k):
            return cid, it
    if k in ("ai crm development", "custom ai crm", "ai erp development", "ai powered crm and erp", "ai powered business software"):
        return "B-AICRMERP", "hire-head"
    if it == "hire" and mk in ("KL", "IN", "UAE", "QA", "KSA"):
        return "H-AI-" + mk, "hire"
    if it == "price":
        return "C-AI", "price"
    if th == "crm":
        return ("L-AICRM", "learn") if it == "learn" else ("P-AICRM", "product")
    if th == "erp":
        return "L-AIERP", ("learn" if it == "learn" else "product")
    if th == "docs": return "P-AIDOCS", "product"
    if th == "receptionist": return "P-RECEPTION", it
    if th == "telecaller": return "P-TELECALLER", it
    if th == "whatsapp":
        return ("B-WA", "hire-head") if it in ("hire-head", "hire") else ("P-WA", "product" if it != "learn" else "learn")
    if th == "voice":
        if it in ("hire-head", "hire"): return "B-VOICE", "hire-head"
        return ("P-CALLING" if "calling" in k else "P-VOICE"), it
    if th == "agents":
        return ("B-AGENT", "hire-head") if it in ("hire-head", "hire") else ("L-AGENTS", "learn")
    if th == "analytics": return "L-ANALYTICS", "learn"
    if th == "automation":
        if it in ("hire-head", "hire"): return "B-AUTO", "hire-head"
        if it == "learn": return "L-AUTO", "learn"
        return "P-AUTO", "product"
    if th == "chatbot":
        if it in ("hire-head", "hire"): return "B-CHATBOT", "hire-head"
        if it == "learn": return "L-AGENTS", "learn"
        if re.search(r"website|web chat|wordpress|shopify|site", k): return "P-CHATWEB", "product"
        if re.search(r"customer (service|support)|support|live chat|chat support", k): return "P-CHATSUPPORT", "product"
        return "P-CHATPLATFORM", "product"
    if th == "ai-dev":
        if it == "learn" and "business development" in k: return "L-AUTO", "learn"
        return "B-AIDEV", "hire-head"
    return "X-CONSUMER", "skip"

# ---- data rows ---------------------------------------------------------------------------------------------------
rows = []
for r in phr:
    cid, it = assign(r)
    c, src = cells(r["keyword"])
    rows.append(dict(r, cluster=cid, intent2=it, cells=c, src=src))
OTHER["LANG-OTHER"] = ("Other languages: Hindi, Arabic, Tamil (language-specific)", 0.1, "")

# location median bid for AI hire phrases (the 708 list's AI hire and hire-head rows), used when a 100-1K+ pool has no bid
med = {}
for l in L6:
    v = [x["cells"][l]["hi"] for x in rows if "r1list" in x["src"].values() and x["intent2"] in ("hire", "hire-head")
         and l in x["cells"] and x["cells"][l].get("hi") and x["cells"][l]["range"] != "none" and x["src"].get(l) == "r1list"]
    med[l] = round(statistics.median(v), 2) if v else None

def pool_value(members, loc, factor_override=None, fallback=True):
    seen = set(); mid = lo = hi = 0; val = 0.0; best = None; used_fb = False; plist = []
    for x in members:
        c = x["cells"].get(loc)
        if not c or c["range"] in ("none", "") or c["range"].startswith("?"): continue
        bid = c.get("hi")
        key = (c["range"], c.get("idx"), c.get("lo"), bid) if bid else ("solo", x["keyword"])
        if key in seen: continue
        seen.add(key)
        m = MID[c["range"]]; mid += m; lo += LO[c["range"]]; hi += HI[c["range"]]
        if bid and (best is None or bid > best[0]): best = (bid, x["keyword"], loc)
        b = bid
        if not b and fallback and m >= 500 and med.get(loc):
            b = med[loc]; used_fb = True
        f = INTENT_F.get(x["intent2"], 0.0) if factor_override is None else factor_override(x)
        val += m * min(b or 0.0, BID_CAP) * f
        plist.append(x["keyword"])
    return dict(mid=mid, lo=lo, hi=hi, val=val, best=best, fb=used_fb, pools=len(seen))

def fmt(p):
    return "" if not p or p["mid"] == 0 else "%d (%d-%d)" % (p["mid"], p["lo"], p["hi"])

def trend_of(members):
    t = []
    for x in sorted(members, key=lambda x: -MID.get(x["cells"].get("india", {}).get("range", ""), 0))[:6]:
        for l in ("india", "kerala"):
            c = x["cells"].get(l)
            if not c or c["range"] in ("none",): continue
            bits = []
            if c.get("tm") and c["tm"] not in ("0%", ""): bits.append("3-month %s" % c["tm"])
            if c.get("yoy") and c["yoy"] not in ("0%", ""): bits.append("YoY %s" % c["yoy"])
            if bits and MID.get(c["range"], 0) >= 500:
                t.append("%s (%s %s: %s)" % (x["keyword"], l, c["range"], ", ".join(bits)))
    return "; ".join(t[:4])

bycl = collections.defaultdict(list)
for x in rows: bycl[x["cluster"]].append(x)

OWN = {  # owner class and owner, by cluster (the demand stage's recommendation; the plan stage decides)
 "B-AIDEV@KL": ("service page", "/services/ai-automation (its question heading carries 'AI development company in Kerala', IT-8)"),
 "B-AUTO@KL": ("service page", "/services/ai-automation (title: AI Automation Company in Calicut, Kerala)"),
 "B-AGENT@KL": ("service page + measure", "/services/ai-automation now; an AI agents page only if round 3 puts a build wording at 100 to 1K"),
 "B-CHATBOT@KL": ("service page", "/services/ai-automation (chatbot deliverable and FAQ)"),
 "B-VOICE@KL": ("service page + measure", "/services/ai-automation deliverable 'AI voice agents and receptionists' (its home); IT plan 5.13 voice page stays gated"),
 "B-WA@KL": ("service page", "/services/ai-automation FAQ (N37: WhatsApp AI agent FAQ)"),
 "B-AICRMERP@KL": ("service page (section)", "ERP page intro (the founder's wording once) and the CRM page's AI features deliverable (IT plan, SEO 14)"),
 "H-AI-KL": ("service page + measure", "/services/ai-automation; Kerala-named AI wordings have no data, round 3 measures agent and chatbot versions"),
 "H-AI-IN": ("skip", "none (national head; SEO-KEYWORDS section 3), copy line only"),
 "H-AI-UAE": ("skip (gated)", "marketlube.ae (gated: D42, D48); no UAE AI proof"),
 "H-AI-QA": ("skip", "none (no Qatar presence)"), "H-AI-KSA": ("skip", "none (no Saudi presence)"),
 "P-CALLING": ("shared + post", "IT17 (AI calling agents: build or buy, with cost) for the long tail; no page on either site for the head; xale.in/ai-telecaller and /best-ai-calling-crm keep the education CRM buyer"),
 "P-VOICE": ("shared + post", "IT17 for the long tail; the AI page's 'AI voice agents and receptionists' deliverable; no page for the head; xale.in for education CRM"),
 "P-RECEPTION": ("post (shared)", "IT16 (AI receptionist: what it does and costs); gate G27d for Skymark's wording"),
 "P-TELECALLER": ("xale.in + post", "xale.in/ai-telecaller (its product page, live); marketlube.in mentions it in IT17 and on the AI page in xale.in's words"),
 "P-WA": ("post", "C3 whatsapp-ai-chatbot-business (refresh: Meta's Business Agent on WhatsApp); the AI page's WhatsApp AI agent FAQ (N37)"),
 "P-CHATWEB": ("post + measure", "none yet; a section in a chatbot cost or build post (candidate IT44+)"),
 "P-CHATSUPPORT": ("post + measure", "none yet; C6 or a support-agent post (candidate IT44+)"),
 "P-CHATPLATFORM": ("skip", "none (platform shopping: vendors and lists)"),
 "P-AUTO": ("post", "C6 refresh, and CP1 once live (tools named only as examples); no page"),
 "P-AICRM": ("xale.in", "xale.in/ai-crm (its product page); marketlube.in's CRM page AI deliverable points to it"),
 "P-AIDOCS": ("hold", "IT18 without 'AI' until G27e"),
 "C-AI": ("post", "N3 ai-automation-cost-india (with /pricing's AI rows from push 25)"),
 "L-AGENTS": ("post", "C6 ai-agents-for-business"),
 "L-AUTO": ("post", "IT10 ai-automation-examples; CP1 how-to-use-ai-in-business-operations"),
 "L-ANALYTICS": ("post + measure", "a section in C1 or CP1 now; a post only if round 3's owner-side wordings measure (candidate IT44+)"),
 "L-AICRM": ("post", "C1 ai-in-crm"), "L-AIERP": ("post", "C7 ai-in-erp; the ERP page's assistant section"),
 "L-RPA": ("skip", "none (enterprise RPA: not a service we sell)"),
 "LANG-ML": ("shared + measure", "proof and wording on the AI page (Malayalam voice and chat, xale.in's words) and xale.in/ai-crm; no page: the measured phrase is a consumer search"),
 "LANG-OTHER": ("measure", "none (no Hindi or Arabic voice build on file)"),
 "IND-EDU": ("post + measure", "/industries/education section and an education AI post (Xale and Skymark proof); xale.in for education CRM"),
 "IND-HEALTH": ("measure", "none (no healthcare AI proof); IT16 mentions clinics as a use case only"),
 "IND-RE": ("measure", "A5 real-estate-crm-kerala section at most; no proof"),
 "IND-ECOM": ("measure", "none (no store chatbot proof); a line in the e-commerce page at most"),
 "IND-BFSI": ("skip", "none"), "IND-HR": ("skip", "none"), "IND-OTHER": ("skip", "none"),
}
for g in ["UAE", "QA", "KSA", "OBK"]:
    for f in LOCALISED:
        OWN.setdefault("%s@%s" % (f, g), ("skip (gated)" if g == "UAE" else "skip", "marketlube.ae (gated), as the UAE page for this service" if g == "UAE" else "none (no market presence)"))

res = []
def topic_locs(cid):
    if cid in ("H-AI-UAE", "H-AI-QA", "H-AI-KSA"): return GULF
    return ["india"] + GULF

for cid, members in bycl.items():
    with_data = [x for x in members if any(x["cells"].get(l, {}).get("range", "none") not in ("none",) for l in L6 + ["gcc5"])]
    nodata = [x["keyword"] for x in members if x not in with_data]
    gcc5 = sum(MID.get(x["cells"].get("gcc5", {}).get("range", ""), 0) for x in with_data if x["src"].get("gcc5") == "r1disc" and "qatar" not in x["cells"])
    def phrase_list(ms):
        out = []
        for x in sorted(ms, key=lambda x: (-max([MID.get(x["cells"].get(l, {}).get("range", ""), 0) for l in L6] or [0]), x["keyword"])):
            tag = "[R2] " if "r2list" in x["src"].values() else ("[D] " if set(x["src"].values()) == {"r1disc"} else ("[7Oct] " if set(x["src"].values()) == {"o7list"} else ""))
            out.append(tag + x["keyword"])
        return out
    if cid.startswith("X-"):
        p = {l: pool_value(with_data, l) for l in L6}
        res.append(dict(cluster=cid, label=X_LABEL[cid], intent="skip", factor=0.0, phrases=phrase_list(with_data)[:25] + (["... %d more" % (len(with_data) - 25)] if len(with_data) > 25 else []),
                        nphr=len(members), cells={l: fmt(p[l]) for l in L6}, gcc5=gcc5, best=None, trend="", proof=0.0, value=0.0, sens="",
                        owner_class="skip", owner="none", note="Excluded from the AI agent clusters; volumes shown so the skipped demand is visible. Value 0 by rule.", nodata=nodata))
        continue
    if cid in LOCALISED:
        label, pf = LOCALISED[cid]
        for loc, tag in [("kerala", "KL"), ("uae", "UAE"), ("qatar", "QA"), ("saudi", "KSA"), ("obk", "OBK")]:
            p = pool_value(with_data, loc)
            if p["mid"] == 0 and not (tag == "KL" and nodata): continue
            share = KERALA_SHARE if loc == "kerala" else 1.0
            val = p["val"] * share * pf[tag] / 1e5
            ind = pool_value(with_data, "india", fallback=False)
            sens = ""
            if tag == "KL" and ind["mid"]:
                sens = "if India-wide searches counted (all Indian cities, as a national service): %.2f" % (ind["val"] * pf["KL"] / 1e5)
            cc = {l: "" for l in L6}; cc[loc] = fmt(p)
            ocl, own = OWN.get("%s@%s" % (cid, tag), ("", ""))
            note = "Localised row: bare phrases as searched in %s%s. India-wide (all cities, not counted): %s." % (
                loc, "; value counts 20% of it (Calicut-area share, an assumption)" if tag == "KL" else "", fmt(ind) or "none")
            if p["fb"]: note += " A 100 to 1K+ pool without a bid took the location's median AI hire bid."
            res.append(dict(cluster="%s@%s" % (cid, tag), label=label, intent="hire-head", factor=0.4, phrases=phrase_list(with_data) + ["(no data) " + k for k in nodata],
                            nphr=len(members), cells=cc, gcc5=0, best=p["best"], trend=trend_of(with_data) if tag == "KL" else "", proof=pf[tag],
                            value=round(val, 2), sens=sens, owner_class=ocl, owner=own, note=note, nodata=nodata, india_all=fmt(ind)))
        continue
    label, pf, _ = OTHER[cid]
    locs = topic_locs(cid)
    p = {l: pool_value(with_data, l, fallback=(l == "india" or cid.startswith("H-"))) for l in L6}
    val = sum(p[l]["val"] for l in locs) * pf / 1e5
    sens = ""
    if cid.startswith("P-") or cid in ("LANG-ML",):
        pv = {l: pool_value(with_data, l, factor_override=lambda x: 0.3 if x["intent2"] in ("product",) else INTENT_F.get(x["intent2"], 0.0), fallback=(l == "india")) for l in L6}
        sens = "if product searchers were valued as vendor choice (0.3 instead of 0.05): %.2f" % (sum(pv[l]["val"] for l in locs) * pf / 1e5)
    cand = [p[l]["best"] for l in locs if p[l]["best"]]
    best = max(cand) if cand else None
    w = collections.Counter()
    for x in with_data: w[x["intent2"]] += sum(MID.get(x["cells"].get(l, {}).get("range", ""), 0) for l in ["india"] + GULF)
    intent = w.most_common(1)[0][0] if w else (members[0]["intent2"] if members else "")
    ocl, own = OWN.get(cid, ("", ""))
    note = ""
    if any(p[l]["fb"] for l in locs): note = "A 100 to 1K+ pool without a bid took the location's median AI hire bid. "
    if gcc5: note += "Discover gcc5 (Qatar, Saudi Arabia, Oman, Bahrain, Kuwait together; not valued): %d. " % gcc5
    res.append(dict(cluster=cid, label=label, intent=intent, factor=INTENT_F.get(intent, 0.0), phrases=phrase_list(with_data) + ["(no data) " + k for k in nodata],
                    nphr=len(members), cells={l: fmt(p[l]) for l in L6}, gcc5=gcc5, best=best, trend=trend_of(with_data), proof=pf,
                    value=round(val, 2), sens=sens, owner_class=ocl, owner=own, note=note.strip(), nodata=nodata))

res.sort(key=lambda r: (r["cluster"].startswith("X-"), -r["value"], r["cluster"]))
json.dump(dict(median_ai_hire_bid=med, clusters=res), open(OUT_FACTS, "w"), indent=1, ensure_ascii=False, default=str)
with open(OUT_PH, "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["keyword", "cluster", "theme", "intent", "intent_factor", "market_named", "language", "industry", "selected_by", "excluded_reason", "sources"] +
               ["%s_%s" % (l, c) for l in L6 + ["gcc5"] for c in ("range", "bid_high_inr", "comp_idx")] + ["india_3m", "india_yoy"])
    for x in sorted(rows, key=lambda x: (x["cluster"], x["keyword"])):
        line = [x["keyword"], x["cluster"], x["theme"], x["intent2"], INTENT_F.get(x["intent2"], 0.0), x["market"], x["lang"], x["industry"], x["selected_by"], x["excluded"], "+".join(sorted(set(x["src"].values())))]
        for l in L6 + ["gcc5"]:
            c = x["cells"].get(l, {})
            line += [c.get("range", ""), ("%.0f" % c["hi"]) if c.get("hi") else "", ("%.0f" % c["idx"]) if c.get("idx") is not None else ""]
        ci = x["cells"].get("india", {})
        line += [ci.get("tm", ""), ci.get("yoy", "")]
        w.writerow(line)
with open(OUT_CSV, "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["cluster", "intent_bucket", "label", "intent", "intent_factor", "value_scope", "phrases", "phrase_count", "india", "kerala", "uae", "qatar", "saudi", "obk", "gcc5_discover",
                "best_bid_inr", "trend", "proof_fit", "value_score", "value_sensitivity", "owner_class", "owner", "note"])
    def bucket(c):
        b = c.split("@")[0]
        if b.startswith("B-") or b.startswith("H-"): return "build or hire"
        if b.startswith("P-"): return "product or tool"
        if b.startswith("C-"): return "cost"
        if b.startswith("L-"): return "how-to or learn"
        if b.startswith("LANG"): return "language-specific"
        if b.startswith("IND"): return "industry-specific"
        return "skipped"
    def scope(c):
        if "@" in c:
            m = c.split("@")[1]
            return {"KL": "Kerala-located bare searches (20% counted)", "UAE": "UAE-located bare searches", "QA": "Qatar-located bare searches", "KSA": "Saudi-located bare searches", "OBK": "Oman, Bahrain, Kuwait-located bare searches"}[m]
        if c in ("H-AI-UAE", "H-AI-QA", "H-AI-KSA"): return "Gulf locations only (Gulf-named)"
        if c.startswith("X-"): return "none (skipped)"
        return "India + UAE + Qatar + Saudi + OBK (Kerala is inside India)"
    for r in res:
        bb = "%d (%s, %s)" % (round(r["best"][0]), r["best"][1], r["best"][2]) if r["best"] else ""
        w.writerow([r["cluster"], bucket(r["cluster"]), r["label"], r["intent"], r["factor"], scope(r["cluster"]), " | ".join(r["phrases"]), r["nphr"]] + [r["cells"][l] for l in L6] +
                   [r["gcc5"] or "", bb, r["trend"], r["proof"], r["value"], r["sens"], r["owner_class"], r["owner"], r["note"]])
print("median AI hire bid by location (708 list):", med)
for r in res:
    print("%-16s %-9s v %6.2f pf %.2f | IN %-18s KL %-16s AE %-16s QA %-12s SA %-12s OBK %-12s | %s" % (
        r["cluster"], r["intent"], r["value"], r["proof"], r["cells"]["india"], r["cells"]["kerala"], r["cells"]["uae"], r["cells"]["qatar"], r["cells"]["saudi"], r["cells"]["obk"], r["sens"][:70]))
