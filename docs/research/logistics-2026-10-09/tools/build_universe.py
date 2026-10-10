"""Build the logistics keyword universe and classify it into clusters.

usage: python3 -I build_universe.py <logistics-plan dir> <repo dir>
Writes <dir>/clusters.csv (one row per keyword) and <dir>/cluster-summary.csv (one row per cluster),
and prints counts used in demand.md.
"""
import csv, json, re, sys, os, collections

P, REPO = sys.argv[1], sys.argv[2]
sys.path.insert(0, os.path.join(P, "tools"))
from clusters_meta import CLUSTERS  # noqa: E402

META = {c["id"]: c for c in CLUSTERS}
norm = lambda s: re.sub(r"\s+", " ", s.strip().lower())

kw = collections.OrderedDict()  # keyword -> dict(sources=set(), ac=..., it=..., trends=...)


def add(k, src):
    k = norm(k)
    if not k:
        return
    d = kw.setdefault(k, {"sources": set(), "ac": [], "it": "", "trends": ""})
    d["sources"].add(src)


# 1. the Cowork prompt's 184 phrases
c184 = [norm(l) for l in open(os.path.join(P, "tools", "cowork184.txt"), encoding="utf-8") if l.strip()]
for k in c184:
    add(k, "cowork184")

# 2. the founder's four phrases as typed (9 Oct, about 13:00 IST)
FOUNDER = ["logistics company marketing agency in uae", "logistics company website designing and development agency in uae",
           "digital marketing service for logisitcs company", "designing and creative agency for logistics company"]
for k in FOUNDER:
    add(k, "founder")

# 3. autocomplete: seeds (known or not) and every suggestion
seed_status = {}
sugg_under = collections.defaultdict(set)
for fn in ("ac-main.jsonl", "ac-round2.jsonl"):
    for line in open(os.path.join(P, "raw", "ac", fn), encoding="utf-8"):
        o = json.loads(line)
        if "error" in o:
            continue
        s = norm(o["seed"])
        if not s:
            continue
        if o["seed"].endswith(" in "):
            for g in o["suggestions"]:
                g2 = norm(g)
                sugg_under[g2].add(o["id"])
                add(g2, "ac-suggestion")
            continue
        st = seed_status.setdefault(s, {})
        st[o["gl"]] = bool(o["known"])
        add(s, "ac-seed")
        for g in o["suggestions"]:
            g2 = norm(g)
            if g2 != s:
                sugg_under[g2].add(o["id"])
            add(g2, "ac-suggestion")

# 4. IT run (8 Oct): the 708 table's logistics rows and the Discover rows
itdir = os.path.join(REPO, "docs", "research", "keyword-planner", "2026-10-09-it")
LOG_RE = re.compile(r"logist|courier|freight|cargo|shipping|shipment|transport|truck|warehouse|3pl|fleet|mover|packer|customs|supply chain|last mile|delivery (app|management)")
with open(os.path.join(itdir, "volumes-708.csv"), encoding="utf-8") as f:
    for r in csv.DictReader(f):
        k = norm(r["keyword"])
        if LOG_RE.search(k):
            add(k, "it-708")
            bid = f" (UAE bid Rs {r['uae_bid_lo']} to {r['uae_bid_hi']})" if r["uae_bid_hi"] else ""
            kw[k]["it"] = f"IN {r['india']} · KL {r['kerala']} · AE {r['uae']}{bid} · QA {r['qatar']} · SA {r['saudi']} · OBK {r['obk']} [708, 8 Oct]"
with open(os.path.join(itdir, "discover-ideas.csv"), encoding="utf-8") as f:
    for r in csv.DictReader(f):
        k = norm(r["keyword"])
        if LOG_RE.search(k) and not re.search(r"\bit (service )?delivery|transformation|wipro|drop shipping|gm transport", k):
            add(k, "it-discover")
            bid = f" (IN bid Rs {r['india_bid_hi']})" if r["india_bid_hi"] else ""
            if not kw[k]["it"]:
                kw[k]["it"] = f"IN {r['india'] or 'none'} · KL {r['kerala'] or 'none'} · AE {r['uae'] or 'none'} · GCC5 {r['gcc5'] or 'none'}{bid} [Discover, 8 Oct]"

# 5. Trends (9 Oct read, 2021-10-01 to 2025-10-31; each request on its own 0-100 scale)
tr = json.load(open(os.path.join(P, "raw", "trends", "trends-2026-10-09.json"), encoding="utf-8"))
for rid, r in tr["requests"].items():
    if not r.get("ok"):
        continue
    geo = r["geo"] or "World"
    for t, v in zip(r["terms"], r["window_avg"]):
        k = norm(t)
        add(k, "trends")
        kw[k]["trends"] = (kw[k]["trends"] + "; " if kw[k]["trends"] else "") + f"{rid} {geo} {v}"

add("door to door cargo to kerala", "trends")
kw["door to door cargo to kerala"]["trends"] = "T10 AE related query, top (100)"

# ---------------- classification ----------------
UAE = r"\b(dubai|uae|abu dhabi|sharjah)\b"
IND = r"\b(india|mumbai|delhi|chennai|thoothukudi|hyderabad|bangalore|pune)\b"
KER = r"\bkerala\b"
GCC = r"\b(qatar|saudi arabia|oman|bahrain|kuwait)\b"
OTH = r"\b(usa|uk|australia|nigeria|canada|ontario|chicago|brampton|mississauga|pakistan|nepal|sri lanka|egypt|cape town|ludhiana|tamilnadu|tamworth)\b"


def place(k):
    for name, rx in (("UAE", UAE), ("Kerala", KER), ("India", IND), ("GCC", GCC), ("other", OTH)):
        if re.search(rx, k):
            return name
    return "none"


def sector(k):
    for name, rx in (("freight", r"freight|forward"), ("courier", r"courier"), ("cargo", r"cargo"), ("shipping", r"shipping|shipment"),
                     ("transport/trucking", r"transport|truck|carrier"), ("movers", r"mover|moving|packer"), ("warehousing/3PL", r"warehouse|3pl"),
                     ("customs", r"customs|custom clearance"), ("delivery", r"deliver|last mile"), ("fleet", r"fleet"),
                     ("logistics", r"logist|supply chain")):
        if re.search(rx, k):
            return name
    return "general"


def service(k):
    for name, rx in (("seo", r"\bseo\b"), ("google ads/ppc", r"google ads?|\bppc\b"), ("social/linkedin", r"social media|linkedin"),
                     ("lead generation", r"lead generation|\bleads?\b"), ("website", r"web ?site|web design|web development|\bsite\b|\bweb\b"),
                     ("app", r"\bapps?\b|application"), ("software/erp/crm", r"software|\berp\b|\bcrm\b|portal|odoo|fleetio|management system"),
                     ("branding/logo", r"brand|logo"), ("creative/print", r"creative|brochure|company profile|poster|slogan|design agency"),
                     ("video", r"video|film"), ("advertising", r"advertis|\bads\b"), ("marketing", r"marketing|promot|market a|advertise"),
                     ("growth/clients", r"clients|customers|grow|sales|start")):
        if re.search(rx, k):
            return name
    return "none"


RULES = [
    # --- skip classes first ---
    ("SKIP-ARABIC", r"[؀-ۿ]"),
    ("SKIP-CARGO-BUILDER", r"^cargo website( (builder|templates?|price|login|maker|tutorial|cost|examples|creation)\b.*)?$|cargo site examples|is cargo website free|cargo website builder"),
    ("SKIP-JOB", r"\bjobs?\b|salary|vacanc|careers?\b|hiring|job description|marketing head|marketing manager|marketing executive|\bcareer\b"),
    ("SKIP-COURSE", r"\bcourses?\b|university|after 12th|\bfees\b|government colleges|online courses"),
    ("SKIP-NAV", r"seojoong|seoul|seo logistics (pvt|company)|seon logistics|golden freight|cargo marketing (business|service|schedule)|chemist warehouse|utility warehouse|data warehouse|builders warehouse|creative warehouse|logistics portal|logistic portal|portal logistics|market share|market cap|market harborough|market size|market yard|market report|market dynamics|brokerage market|express marketing company|courier & marketing|ceva logistics|agarwal packers|apex logistics|\bgta\b|video games|creative logistics (nanganallur|solutions|services)|seoni|lead logistics marketing agency|shopee|mediterranean shipping|move marketing co|courier guy|is there a courier app|logistics hub means|logistics in film|om freight forwarders|imo transport|ekart|mncr|logistics website in nigeria|logos logistics reviews|logistics logo (army|pnp)|basics of logistics|seo average position|companies for digital marketing|digital marketing for manufacturing|seo companies for small business|seo for b2b companies|dimensions of digital marketing|what is digital marketing services|digital marketing list of services|lead generation examples|what does google ads specialist do|how to use google ads for business|what is social media marketing|delivery app developer reddit|logistics company description|courier company details|courier companies in the world|courier delivery companies|cargo company (list|names|name ideas)|logistics company examples|sap c4c|amazon ai warehouse|amazon using ai|customs office|customs declaration website|customs web clearance|customs clearance locations|customs broker (example|what|rules)|role of customs broker|what does a customs broker do|delivery apps in|delivery companies in|official website|bangalore website|types of packers|courier email marketing|courier in digital marketing|freight forwarding online$"),
    ("SKIP-ACADEMIC", r"what is|meaning|which is better|\bvs\b|\bbba\b|\bbcom\b|explained|definition|how do logistics companies make money|what do logistics companies do|who are the freight forwarders|freight forwarder (examples|requirements)|^logistics strategy example|logistics business strategy|^logistics ideas$|b2b logistics meaning|b2b sales logistics|what is b2b|how does a transport company work|marketing and technology|marketing logistics examples|last mile delivery example|ai (for|in) warehouse|ai warehouse|artificial intelligence (in )?warehouse|digital marketing or logistics|3pl examples"),
    ("SKIP-CONSUMER", r"^cargo to |^dubai to kerala|^door to door cargo|cargo services? in dubai|courier services? in dubai|courier companies in dubai|delivery service in dubai|shipping service in dubai|cargo companies in dubai|logistics compan(y|ies) in (dubai|uae|kerala)|logistics (services|business|firms) in (uae|kerala)|shipping companies in uae|transport compan(y|ies) in (uae|kerala)|freight forwarders in|freight forwarding companies in|movers in dubai|movers and packers dubai|customs (clearance|broker|inspection) dubai|customs clearance dubai|import clearance dubai|customs clearance agent dubai|abc cargo|sea cargo dubai|^courier to india|^cargo to india|packers and movers (charge|process|price|bangalore price)|how much does packers|do movers and packers|is movers and packers safe|best packers|(top|famous|biggest|best) logistics company in kerala|leading freight forwarders|freight forwarder (cost|near me|companies|salary)|^courier service$|^cargo service$|^freight forwarding$|^customs clearance$|^movers$|^logistics company$|^logistics companies$|logistics companies in kerala pdf|^customs clearance online$|^movers and packers (price|meaning)|movers and packers dubai cost|moving company price list|customs declaration dubai"),
    # --- learn ---
    ("LEARN-STARTUP", r"how to start (cargo|freight)|is cargo business profitable|how profitable is a courier business|how much can a courier business make|courier business (ideas|description)|is logistics business profitable"),
    ("LEARN-GROWTH", r"how to get (clients|customers|courier customers)|how do logistics companies get clients|how to grow (logistics|transport)|how to increase (logistics business|sales in logistics)|how to get clients for"),
    ("LEARN-SEO", r"seo keywords|seo case stud"),
    ("CREATIVE-IDEAS", r"^logistics advertising$|^logistics creative$|advertising (ideas|slogans)|logistics creative (ads|poster|post|images|design|logo)|logistics creatives|company advertisement|logistics company ads|transport company advertising|advertising logistics company|logistics video ads|logistics company advertising"),
    ("LEARN-STRATEGY", r"strateg|marketing plan|marketing ideas|ideas for logistics|how to (market|advertise|promote)|b2b marketing|marketing tips|transport company marketing plan|courier (service )?marketing ideas"),
    # --- templates and print ---
    ("PRINT-TEMPLATE", r"company profile|brochure"),
    ("LOGO-DIY", r"\blogos?\b"),
    ("VIDEO-STOCK", r"logistics videos? (free|download|template|youtube|for website|installation)|^logistics video$"),
    ("WEB-TEMPLATE", r"template|theme|figma|framer|github|free download|kaise banaye|wordpress"),
    # --- build: cost, product, software, apps ---
    ("DELIVERY-OTHER", r"food delivery|grocery delivery|medicine delivery"),
    ("BUILD-COST", r"(app|software) development cost|development cost in|delivery app development cost"),
    ("SW-UAE", r"(software|erp|portal|tracking software) development.*" + UAE + r"|" + UAE + r".*software development"),
    ("SW-IN", r"(software|erp) development.*" + r"\b(india|kerala|mumbai)\b"),
    ("SW-HIRE", r"software development|erp development|portal development|custom logistics software|custom software development for logistics"),
    ("SW-PRODUCT", r"^logistics app$|last mile delivery apps|software|\berp\b|\bcrm\b|odoo|fleetio|management system|supply chain"),
    ("APP-UAE", r"(app|application) (development|developers?).*" + UAE + r"|" + UAE + r".*app development"),
    ("APP-IN", r"app development.*\b(india|kerala|chennai)\b"),
    ("APP-HIRE", r"app development|app developers?|delivery app creation"),
    # --- web ---
    ("WEB-LEARN", r"website design (ideas|inspiration)|best (logistics|courier|freight forwarder) website|website examples|website ui|website features|freight forwarder sites|courier service design"),
    ("WEB-UAE", r"(web ?site|web design|web development|web ?designing|website development).*" + UAE),
    ("WEB-GCC", r"(web ?site|web design|web development).*" + GCC),
    ("WEB-IN", r"(web ?site|web design|web development|web ?designing).*(\b(india|kerala|delhi|mumbai|thoothukudi)\b)"),
    ("WEB-HIRE", r"web ?site design|web design|website development|website designing|web development|website for logistics|tracking website design|delivery website design|cargo website (design|development|creation)"),
    ("WEB-NAV", r"web ?sites?\b|\bsite\b|\bweb\b"),
    # --- brand and video ---
    ("BRAND-HIRE", r"brand|creative agency|design agency|designing and creative"),
    ("VIDEO-HIRE", r"video production|corporate video|company video"),
    # --- marketing services ---
    ("BUY-MOVERS", r"moving company|movers and packers|packers and movers"),
    ("MKT-SEO", r"\bseo\b"),
    ("MKT-PPC", r"google ads?|google ad\b|\bppc\b"),
    ("MKT-SOCIAL", r"social media|linkedin"),
    ("BUY-MOVERS", r"moving company|movers and packers|packers and movers"),
    ("MKT-LEADS", r"lead generation"),
    ("BUY-WAREHOUSE", r"warehouse company marketing|3pl marketing|^warehouse marketing$"),
    ("BUY-CUSTOMS", r"customs broker marketing|customs clearance website|customs broker website|custom clearance agent website|custom clearance website"),
    ("BUY-FREIGHT", r"freight forward(ing|er)s? marketing|marketing for freight|digital marketing for freight|freight forwarding marketing agency"),
    ("BUY-COURIER", r"courier (company |service |business )?marketing|digital marketing for courier|courier in digital marketing|courier email marketing"),
    ("BUY-CARGO", r"cargo (company|business|service) marketing|digital marketing for cargo"),
    ("BUY-SHIPPING", r"shipping company marketing|marketing for shipping|digital marketing (for shipping|shipping industry)"),
    ("BUY-TRANSPORT", r"transport(ation)? (company|business) marketing|trucking company (digital )?marketing|transportation business marketing"),
    # --- hub and its place forms ---
    ("MKT-UAE", r"(marketing|advertis).*" + UAE),
    ("MKT-GCC", r"(marketing|advertis).*" + GCC),
    ("MKT-KL", r"(marketing|advertis).*" + KER),
    ("MKT-IN", r"(marketing|advertis).*" + IND),
    ("MKT-HUB", r"marketing|advertising agency|transport digital"),
]


SERVICE_WORDS = r"marketing|\bseo\b|google ads|linkedin|social media|lead generation|web ?site|web design|development|\bapps?\b|software|brand|logo|creative|video|advertis"


def classify(k):
    for cid, rx in RULES:
        if cid == "SKIP-CONSUMER" and re.search(SERVICE_WORDS, k) and not re.search(r"^customs clearance website$", k):
            continue
        if re.search(rx, k):
            return cid
    return "UNCLASSIFIED"


INTENT_OVERRIDE = {
    "logistics marketing": "hire-agency (mixed: jobs, meaning, courses)",
    "logistics digital marketing": "hire-agency (mixed: students comparing careers)",
    "logistics website design": "hire-build (mixed: templates, inspiration)",
    "logistics company website design": "hire-build (mixed: templates)",
    "website for logistics company": "hire-build (mixed: templates)",
    "packers and movers leads": "lead-buyer",
    "packers and movers lead providing company": "lead-buyer",
    "packers and movers lead provider": "lead-buyer",
    "packers and movers lead provider company in india": "lead-buyer",
    "cargo website design": "hire-build (collides with the Cargo site builder)",
    "cargo website development": "hire-build (collides with the Cargo site builder)",
    "cargo website design in dubai": "hire-build (collides with the Cargo site builder)",
    "cargo website design in uae": "hire-build (collides with the Cargo site builder)",
    "logistics logo design in dubai": "diy-template (some hire)",
    "logistics logo design in uae": "diy-template (some hire)",
}

FAMILY_INTENT = {}
for c in CLUSTERS:
    FAMILY_INTENT[c["id"]] = c["intent"].split(" (")[0].split(" +")[0]


SERP = {
    "logistics marketing agency in uae": "Bing via DDG (Arabia, 9 Oct): 8 results, all UAE agencies' logistics pages (Shaaz, Bird, Brand Surge, TEMS, GCC Tech, ENH, Webnic) and Clutch UAE; no Indian domain",
    "logistics marketing agency in dubai": "Bing via DDG (Arabia, 9 Oct): the same UAE agency set plus Design Arabia; no Indian domain. US index (WebSearch): Semrush agency directory, a Clutch profile, DevCommX's templated 'ABM Agency for Logistics Companies in Dubai'",
    "logistics website design in dubai": "Bing via DDG (Arabia, 9 Oct): Dubai agencies' logistics pages (Ron Studios x2, Colabz, Bird, Go-Globe, dubaiwebsitedesign.ae) plus three India-based firms: Start Designs' UAE examples guide ('Made in India'), Codingclave (Lucknow) and GraphiKrafts, both templated city-by-industry pages",
    "digital marketing for logistics companies in uae": "Bing via DDG (Arabia, 9 Oct): Clutch UAE x2, UAE agencies' logistics pages, two 2026 guides",
    "logistics app development company in dubai": "Bing via DDG (Arabia, 9 Oct): Indian firms on .ae domains (Apptunix, Suffescom, SISGAIN), UAE firms, 'top 10' lists",
    "courier company marketing": "Bing via DDG (Arabia, 9 Oct): 7 strategy guides and 3 US agency pages",
    "freight forwarder website design": "Bing via DDG (Arabia, 9 Oct): site builders and templates (Design.com x2, Webflow, ThemeForest x2, MotoCMS, DesignCrowd) and two niche builders",
    "logistics marketing agency in india": "Bing via DDG (India, 9 Oct): Clutch India, Indian agencies' logistics pages (Brandstory, Lapaone, OMR, Digitech, Quadrilite), three lists",
    "digital marketing for logistics companies": "Bing via DDG (India, 9 Oct): Clutch India, one agency page, 8 guides. US index: guides and US agencies' logistics pages (WebFX, Marcel Digital, Oyova)",
    "logistics website design": "Bing via DDG (India, 9 Oct): Dribbble x2, 99designs, ThemeForest, Webflow, Design.com, example lists, one agency page",
    "logistics branding agency in dubai": "Bing via DDG (Arabia, 9 Oct): UAE branding agencies (Brandstory UAE, TEMS, JPD, Porvenir, Creative Drop, GLMA, Infix, Abcon) and Clutch Dubai",
    "logistics branding agency": "US index (WebSearch, 9 Oct): Walk Production (Malaysia), Big Red Jelly (US), CodeWCG's templated US-city pages",
    "cargo company marketing": "Bing via DDG (Arabia, 9 Oct): guides, an IATA cargo marketing course and a firm named Cargo Marketing Services (air cargo sales sense)",
    "digital marketing agency for logistics companies": "Bing via DDG (Arabia, 9 Oct): global specialists (Stramasa, Logistix x2, Spiral, Compare the Carrier, TMAT), Indian agencies (Quadrilite, Noseberry, Aqlix), GoodFirms; no .ae page. DDG (India): Clutch India and nine Indian agencies' logistics pages",
    "website design for logistics companies": "Bing via DDG (Arabia, 9 Oct): inspiration and templates (99designs, Dribbble, ThemeForest, Webflow, example lists) and three agency pages",
    "logistics software development company in india": "Bing via DDG (India, 9 Oct): ten Indian software firms' logistics pages and a top-10 list",
    "logistics software development company in dubai": "Bing via DDG (Arabia, 9 Oct): Indian firms on .ae domains (Apptunix, Techanic, SISGAIN, Code Brew), AT Solutions, five lists",
    "seo for logistics companies in uae": "US index (WebSearch, 9 Oct): Krowdbase's templated 'Best SEO Companies for Transportation Firms in <emirate> 2026' lists and a Semrush directory",
    "logistics company profile design": "US index (WebSearch, 9 Oct): SlideEgg, Slidesgo, TemplateMonster, Creative Market templates",
    "logistics video production in dubai": "US index (WebSearch, 9 Oct, 'logistics corporate video production dubai'): generic Dubai video firms; no logistics video page",
    "marketing for freight forwarders": "US index (WebSearch, 9 Oct, 'freight forwarder marketing agency'): a podcast, job ads, a copywriter, a blog",
}

ROUND2_A = {"digital marketing agency for logistics companies", "logistics marketing company", "transport marketing agency", "seo for logistics uae",
            "lead generation for logistics companies", "logistics lead generation services", "website design for logistics companies",
            "logistics website design ideas", "logistics website examples", "logistics app development services", "logistics app development dubai",
            "logistics software development services in dubai", "logistics software development services", "delivery app development cost",
            "logistics app development cost", "logistics company marketing strategy", "how to get clients for logistics business",
            "marketing for shipping companies", "digital marketing for courier services", "freight forwarding marketing agency",
            "digital marketing for packers and movers", "packers and movers seo", "packers and movers leads", "packers and movers website design"}
ROUND2_B = {"digital marketing agency for logistics", "digital marketing for logistics", "logistics digital marketing", "marketing agency for logistics",
            "transport digital marketing", "transport marketing company", "logistics seo agency", "logistics seo services", "seo for logistics",
            "lead generation for logistics", "freight forwarding lead generation", "courier marketing", "courier service marketing",
            "digital marketing shipping industry", "transport business marketing", "moving company marketing agency", "3pl marketing agency",
            "courier service website design", "courier tracking website design", "delivery website design", "freight forwarding website design",
            "logistics company web design", "logistics web design", "logistics website development", "transport website design",
            "best logistics website design", "logistics company website examples", "logistics website ui design", "logistics app development",
            "courier app development company", "courier delivery app development company", "delivery app development services",
            "logistics software development", "logistics software development dubai", "courier app development cost",
            "logistics software development cost", "delivery app development cost in india", "logistics branding", "logistics design agency",
            "logistics advertising ideas", "logistics creative ads", "logistics creative poster", "logistics company video", "transport video production",
            "marketing strategies for logistics company", "marketing plan for logistics company", "marketing ideas for logistics company",
            "how to advertise a logistics company", "how to promote a logistics business", "freight forwarding marketing strategy", "courier marketing ideas",
            "how do logistics companies get clients", "how to get customers for logistics business", "how to grow logistics business",
            "how to increase sales in logistics business", "how to get clients for courier service", "logistics seo case studies",
            "seo keywords for logistics company", "cargo to kerala from dubai", "dubai to kerala cargo", "dubai to kerala cargo rate per kg",
            "door to door cargo to kerala", "cargo service in dubai to india"}

INTENT_CLASS = {
    "MKT-HUB": ("hire an agency", "marketing"), "MKT-UAE": ("hire an agency", "marketing, UAE-named"), "MKT-IN": ("hire an agency", "marketing, India-named"),
    "MKT-KL": ("hire an agency", "marketing, Kerala-named"), "MKT-GCC": ("hire an agency", "marketing, GCC-named"), "MKT-SEO": ("hire an agency", "SEO (some learners)"),
    "MKT-PPC": ("hire an agency", "Google Ads / PPC"), "MKT-SOCIAL": ("hire an agency", "social and LinkedIn"), "MKT-LEADS": ("hire an agency", "lead generation (some lead buyers)"),
    "BUY-FREIGHT": ("hire an agency", "marketing for freight forwarders"), "BUY-COURIER": ("hire an agency", "marketing for couriers"), "BUY-CARGO": ("hire an agency", "marketing for cargo firms"),
    "BUY-SHIPPING": ("hire an agency", "marketing for shipping firms"), "BUY-TRANSPORT": ("hire an agency", "marketing for transport and trucking"),
    "BUY-MOVERS": ("hire an agency", "marketing for movers / packers and movers"), "BUY-WAREHOUSE": ("hire an agency", "marketing for warehousing and 3PL"),
    "BUY-CUSTOMS": ("hire an agency", "marketing for customs brokers"),
    "WEB-HIRE": ("hire an agency", "build: website"), "WEB-UAE": ("hire an agency", "build: website, UAE-named"), "WEB-IN": ("hire an agency", "build: website, India-named"),
    "WEB-GCC": ("hire an agency", "build: website, GCC-named"), "WEB-LEARN": ("learn", "owners and designers: what a logistics site needs"),
    "WEB-TEMPLATE": ("DIY / template", "website templates and themes"), "WEB-NAV": ("navigational / mixed", "bare '<sector> website' searches"),
    "APP-HIRE": ("hire an agency", "build: app"), "APP-UAE": ("hire an agency", "build: app, UAE-named"), "APP-IN": ("hire an agency", "build: app, India-named"),
    "SW-HIRE": ("hire an agency", "build: software"), "SW-UAE": ("hire an agency", "build: software, UAE-named"), "SW-IN": ("hire an agency", "build: software, India-named"),
    "BUILD-COST": ("learn", "price of an app or software build"), "SW-PRODUCT": ("buy software", "logistics software and ERP products"),
    "DELIVERY-OTHER": ("hire an agency (not logistics)", "build: food, grocery and medicine delivery apps"),
    "BRAND-HIRE": ("hire an agency", "branding and creative"), "LOGO-DIY": ("DIY / template", "logos"), "PRINT-TEMPLATE": ("DIY / template", "company profiles and brochures"),
    "CREATIVE-IDEAS": ("learn", "ad ideas, slogans, posters"), "VIDEO-HIRE": ("hire an agency", "video"), "VIDEO-STOCK": ("DIY / template", "stock footage"),
    "LEARN-STRATEGY": ("learn", "owners: marketing strategy and plans"), "LEARN-GROWTH": ("learn", "owners: getting clients"),
    "LEARN-STARTUP": ("learn", "aspiring owners: starting a cargo or courier business"), "LEARN-SEO": ("learn", "SEO keywords and case studies"),
    "SKIP-ACADEMIC": ("learn (student)", "definitions, subject and career comparisons"), "SKIP-JOB": ("job seeker", "jobs, salaries, vacancies"),
    "SKIP-COURSE": ("course seeker", "logistics and freight courses"), "SKIP-CONSUMER": ("consumer looking for a courier", "courier, cargo, movers, forwarders, customs agents"),
    "SKIP-NAV": ("navigational / unrelated", "company names, portals, other brands, noise"), "SKIP-CARGO-BUILDER": ("navigational / unrelated", "Cargo, the website builder"),
    "SKIP-ARABIC": ("hire an agency (Arabic, parked)", "Arabic"),
}

rows = []
for k, d in kw.items():
    cid = classify(k)
    m = META.get(cid, {})
    # autocomplete evidence
    ac = []
    if k in seed_status:
        st = seed_status[k]
        ac.append("typed in full: " + ", ".join(f"{g} {'known' if v else 'not known'}" for g, v in sorted(st.items())))
    if k in sugg_under:
        ac.append("suggested under " + " ".join(sorted(sugg_under[k])))
    if not ac:
        ac.append("not tested" if "cowork184" in d["sources"] or "founder" in d["sources"] else "")
    icls, idet = INTENT_CLASS.get(cid, ("review", ""))
    if k in INTENT_OVERRIDE:
        idet = INTENT_OVERRIDE[k]
        if INTENT_OVERRIDE[k] == "lead-buyer":
            icls = "lead buyer"
        elif INTENT_OVERRIDE[k].startswith("diy"):
            icls = "DIY / template"
    rows.append({
        "keyword": k,
        "cluster": cid,
        "family": m.get("family", ""),
        "intent_class": icls,
        "intent_detail": idet,
        "sector": sector(k),
        "service": service(k),
        "place": place(k),
        "in_cowork_184": "yes" if "cowork184" in d["sources"] else "no",
        "sources": " ".join(sorted(d["sources"])),
        "google_autocomplete_9oct": "; ".join(a for a in ac if a),
        "measured_8oct_it_run": d["it"],
        "trends_9oct": d["trends"],
        "serp_sample_9oct": SERP.get(k, ""),
        "cluster_hyp_uae": m.get("hyp_uae", ""),
        "cluster_hyp_india": m.get("hyp_india", ""),
        "cluster_confirm_rule": m.get("confirm", ""),
        "owner_hint": m.get("owner_hint", ""),
        "measure_next": "in the Cowork run (184)" if "cowork184" in d["sources"] else ("Planner round 2, priority A" if k in ROUND2_A else ("Planner round 2, priority B" if k in ROUND2_B else "")),
    })

ORDER = [c["id"] for c in CLUSTERS] + ["UNCLASSIFIED"]
rows.sort(key=lambda r: (ORDER.index(r["cluster"]) if r["cluster"] in ORDER else 999, r["place"] != "none", r["keyword"]))

with open(os.path.join(P, "clusters.csv"), "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    w.writeheader()
    w.writerows(rows)

# cluster summary
by = collections.defaultdict(list)
for r in rows:
    by[r["cluster"]].append(r)
with open(os.path.join(P, "cluster-summary.csv"), "w", encoding="utf-8", newline="") as f:
    fields = ["cluster", "family", "page_intent", "intent", "n_keywords", "n_in_cowork_184", "n_known_to_google", "known_examples", "example_keywords",
              "hyp_uae", "hyp_india", "hyp_other", "confirm_rule", "if_confirmed", "if_not", "owner_hint", "evidence"]
    w = csv.DictWriter(f, fieldnames=fields)
    w.writeheader()
    for c in CLUSTERS:
        rs = by.get(c["id"], [])
        def _known(r):
            a = r["google_autocomplete_9oct"]
            if "suggested under" in a:
                return True
            for part in a.split(";"):
                part = part.strip()
                if part.startswith("typed in full"):
                    return " known" in part.replace("not known", "")
            return False
        known = [r for r in rs if _known(r)]
        w.writerow({"cluster": c["id"], "family": c["family"], "page_intent": c["page_intent"], "intent": c["intent"],
                    "n_keywords": len(rs), "n_in_cowork_184": sum(r["in_cowork_184"] == "yes" for r in rs), "n_known_to_google": len(known), "known_examples": " | ".join(r["keyword"] for r in known[:10]),
                    "example_keywords": " | ".join(r["keyword"] for r in rs[:8]),
                    "hyp_uae": c["hyp_uae"], "hyp_india": c["hyp_india"], "hyp_other": c["hyp_other"], "confirm_rule": c["confirm"],
                    "if_confirmed": c["if_confirmed"], "if_not": c["if_not"], "owner_hint": c["owner_hint"], "evidence": c["evidence"]})

# counts for the report
print("keywords:", len(rows))
print("sources:", collections.Counter(s for r in rows for s in r["sources"].split()))
print("by cluster:")
for c in ORDER:
    rs = by.get(c, [])
    if rs:
        print(f"  {c:20} {len(rs):4}  cowork184={sum(r['in_cowork_184']=='yes' for r in rs)}")
unc = by.get("UNCLASSIFIED", [])
print("UNCLASSIFIED:", [r["keyword"] for r in unc])
fam = collections.Counter(r["family"] for r in rows)
print("by family:", fam)
c184rows = [r for r in rows if r["in_cowork_184"] == "yes"]
print("184 by cluster:", collections.Counter(r["cluster"] for r in c184rows))
print("184 by place:", collections.Counter(r["place"] for r in c184rows))
kn = [r for r in c184rows if "known" in r["google_autocomplete_9oct"] and "not known" not in r["google_autocomplete_9oct"]]
sg = [r for r in c184rows if "suggested" in r["google_autocomplete_9oct"]]
print("184 typed in full and known:", len(kn), "; suggested under some seed:", len(sg))
print("184 known or suggested (union):", len({r['keyword'] for r in kn} | {r['keyword'] for r in sg}))
