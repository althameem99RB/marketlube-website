"""Merge the SERP captures, classify every URL, write serp.csv and a per-search digest (digest.json)."""
import json, re, csv, os, sys, urllib.parse
B = "/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan"
R = B + "/serp-raw"
queries = [l.strip() for l in open(B + "/serp-tools/queries-final.txt") if l.strip()]
ddg = json.load(open(R + "/ddg/parsed.json"))
bing = {}
for p in ["/bing/parsed.json", "/bing-slow/parsed.json", "/bing-slow2/parsed.json"]:
    if os.path.exists(R + p):
        for q, v in json.load(open(R + p)).items():
            hosts = [urllib.parse.urlparse(r["url"]).netloc for r in v["results"][:10]]
            generic = {"openai.com", "chatgpt.com", "gemini.google.com", "deepai.org", "ai.google", "copilot.microsoft.com"}
            degraded = v.get("degraded") or sum(h in generic for h in hosts) >= 4 or (p == "/bing/parsed.json" and q not in ("ai calling agent", "ai receptionist"))
            if q in bing and not bing[q]["degraded"] and degraded:
                continue
            bing[q] = {"time": v["time"], "results": v["results"][:10], "degraded": bool(degraded)}
ws = json.load(open(R + "/websearch/results.json"))
facts = json.load(open(R + "/pages/facts.json"))
KP = {  # Keyword Planner, Sep 2025 to Aug 2026 (round 1 = 8 Oct volumes-708.csv; round 2 = 9 Oct volumes-round2.csv); exact phrase only
 "ai calling agent": ("1K-10K", "10-100", "10-100", "round 2; top bid India Rs 401, UAE Rs 2,279"),
 "ai receptionist": ("1K-10K", "10-100", "10-100", "round 2; India +900% YoY; bid Rs 249"),
 "ai receptionist for clinics": ("10-100", "10-100", "10-100", "round 2"),
 "ai telecaller": ("100-1K", "10-100", "10-100", "round 2; bid Rs 432"),
 "whatsapp ai agent": ("100-1K", "10-100", "10-100", "round 2; bid Rs 135, UAE Rs 767"),
 "malayalam ai chatbot": ("100-1K", "100-1K", "10-100", "round 2; bid Rs 29"),
 "malayalam voice bot": ("no data", "no data", "no data", "round 2"),
 "ai phone answering service india": ("10-100*", "10-100*", "10-100*", "*'ai phone answering service' (no 'india'), round 2; bid Rs 1,019"),
 "ai business analytics": ("100-1K", "10-100", "10-100", "round 2; bid Rs 133"),
 "ai voice agent": ("1K-10K", "10-100", "10-100", "round 1; bid Rs 302, UAE Rs 1,070"),
 "whatsapp ai chatbot": ("1K-10K", "10-100", "10-100", "round 1; bid Rs 139"),
 "ai voice agent in uae": ("not measured", "not measured", "10-100*", "*'ai voice agent' in the UAE, round 1; bid Rs 1,070"),
}
def kp(q):
    return KP.get(q, ("not measured", "not measured", "not measured", "phrase not in round 1 or 2"))

DIRECTORY = {"clutch.co", "goodfirms.co", "f6s.com", "techbehemoths.com", "sortlist.com", "justdial.com", "designrush.com", "topdevelopers.co", "topsoftwarecompanies.co",
             "topappdevelopmentcompanies.com", "slashdot.org", "sourceforge.net", "capterra.in", "g2.com", "producthunt.com", "theresanaiforthat.com", "ensun.io", "stackshare.io",
             "index.dodopayments.com", "voiceaispace.com", "startups.startupmission.in", "in.linkedin.com"}
MARKET = {"fiverr.com", "de.fiverr.com", "upwork.com", "contra.com"}
FORUM = {"community.retellai.com", "app-elearn.com", "nabble.aealearningonline.org", "synthiam.com", "international.projectwet.org"}
MEDIA = {"onmanorama.com", "khaleejtimes.com", "techradar.com", "tribuneindia.com", "nenow.in", "nextrift.com", "castfox.net", "medium.com", "goodmenproject.com", "aijourn.com", "techpp.com", "codementor.io"}
ACADEMIC = {"aclanthology.org", "preview.aclanthology.org", "knova.um.edu.my", "bryant.edu", "cn.edu", "iiba.org", "uniathena.com", "blog.ipleaders.in", "pluralsight.com"}
CONSUMER = {"malayalam.ai", "yeschat.ai", "engane.ai", "askbharat.ai", "rvr.chat", "gemini.google.com", "femma.ai", "voicelime.com", "fliki.ai", "musely.ai", "rumik.ai",
            "voicemaker.in", "narakeet.com", "aisha.group", "getgabs.com", "pickaxe.co", "fuzen.io", "growwstacks.com"}
PLATFORM_OWNER = {"whatsappbusiness.com", "business.facebook.com", "whatsapp.com", "web.whatsapp.com"}
CODE = {"github.com", "backiee.wasmer.app"}
AGENCY = {"wavexcel.in", "kriraai.com", "dharmsy.com", "intertoons.com", "softusinfotech.com", "loopgentechnologies.in", "invoidea.com", "ampcome.com", "appinventiv.com",
          "aideveloper.ae", "sparkouttech.com", "zignuts.com", "brihaspatitech.com", "enovexa.com", "i-bnb.com", "zartek.in", "decipherconsultancy.in", "logiolegion.com",
          "acubeinnovations.com", "mac25ai.com", "pravysoft.org", "wexorai.com", "innovativeais.com", "devstree.com", "digitalnisar.in", "scalifylabs.com", "navigotechsolutions.com",
          "livehelpindia.com", "goddigitalmarketing.com", "creolestudios.com", "solulab.com", "dbbsoftware.com", "versich.com", "75way.com", "staticmania.com", "pooyagolchian.com",
          "debutinfotech.com", "appsquadz.com", "q3tech.com", "esparkinfo.com", "ouranostech.com", "softlabsgroup.com", "teleglobals.com", "nethues.com", "ontiktechnology.com",
          "engineerbabu.com", "kodexolabs.com", "xceltec.yolasite.com", "agenticindia.in", "omixo.ai", "rajeshrnair.com", "digibrood.in", "ecorpit.com", "groovyweb.co", "callsphere.ai"}
# region by domain: (label, basis)
REG = {
 "i-bnb.com": ("Kerala", "Calicut address and PIN on page"), "acubeinnovations.com": ("Kerala", "Kochi and Thiruvananthapuram offices, KL CIN on page"),
 "logiolegion.com": ("Kerala", "'Based in Cyberpark Kozhikode' on page"), "mac25ai.com": ("Kerala", "'Calicut, Kerala' in title and footer"),
 "wexorai.com": ("Kerala", "Calicut in title; Kozhikode address on its GoodFirms profile"), "zartek.in": ("Kerala", "'based in Kochi' on page"),
 "intertoons.com": ("Kerala", "Kochi in H1 and LocalBusiness schema; address not read"), "loopgentechnologies.in": ("Kerala", "Kakkanad, Ernakulam address and PIN on page"),
 "pravysoft.org": ("Kerala (unverified)", "title says Calicut; page returned 403"), "skillies.ai": ("Kerala-focused (base unverified)", "Malayalam H1; Kerala in footer"),
 "engane.ai": ("Kerala-focused consumer app (base unverified)", "Malayalam app; made by Thompson Consulting (OPC) Pvt Ltd"),
 "enovexa.com": ("Kerala (unverified)", "'Kerala' in title only"), "digitalnisar.in": ("Kerala (unverified)", "Kerala and Calicut pages; not read"),
 "rajeshrnair.com": ("Kerala (unverified)", "Kerala guide; not read"), "techbehemoths.com": ("directory", ""),
 "decipherconsultancy.in": ("India (Haryana), Kochi page", "page says 'We do not run a Kochi office'; Gurugram and Palwal"),
 "kriraai.com": ("India (Gujarat), Kerala page", "Ahmedabad, Surat, Vadodara in footer"), "softusinfotech.com": ("India (Surat), Kerala page", "'Based in Surat' on page"),
 "innovativeais.com": ("India (Delhi NCR), Kerala pages", "'based in Delhi NCR' on page"), "dharmsy.com": ("India (multi-city programmatic)", "city pages for Kerala, Kochi, Kozhikode, Dubai"),
 "omixo.ai": ("India (Lucknow), Kerala page", "Lucknow in footer"), "ondial.ai": ("India (base unverified), Kerala page", "programmatic 'best ai voice agent kerala'"),
 "edesy.in": ("India (base not stated), programmatic", "language, state, city and country pages"), "botify.in": ("India (multi-city)", "Kerala cities listed among service areas"),
 "rootle.ai": ("India (base unverified)", "national voice AI platform; Malayalam language page"), "bolchoai.in": ("India (by domain)", ""), "svaracall.com": ("India (by +91)", ""),
 "callintel.io": ("India (Surat)", "Surat in footer"), "thinnest.ai": ("not checked", ""),
 "bolna.ai": ("India (Bengaluru)", "well known; +91 on page"), "sarvam.ai": ("India (Bengaluru)", "Bengaluru on page"), "vaaniai.io": ("India (claims)", "'India's #1' in title"),
 "vyora.ai": ("India", "'based in India' on page"), "arrowhead.ai": ("India", "Indian languages; title 'in India'"), "ravyo.ai": ("India", "+91 on page"),
 "wavexcel.in": ("India (Gurugram)", "Gurugram in footer"), "squadstack.ai": ("India", "well known"), "ringg.ai": ("India", "Indian-languages vendor"),
 "caller.digital": ("India", "Indian cities, +91 on page"), "voxerra.in": ("India (by domain)", ""), "aireceptionist.co.in": ("India", "Hindi H1, Rs prices"),
 "vocora.in": ("India", "Rs prices"), "frontivaai.in": ("India", "Indian cities, Rs prices"), "appzur.com": ("India", "Rs prices"), "callagentai.in": ("India (by domain)", ""),
 "talkbook.in": ("India (by domain)", ""), "ravan.ai": ("India (New Delhi)", "New Delhi in footer"), "aireceptionists.io": ("not checked", ""),
 "frontel.ai": ("India (Mumbai, Pune)", "Indian cities, Rs prices"), "huskyvoice.ai": ("India", "+91 on page"), "medigent.in": ("India", "Rs prices, +91"),
 "hiclinic.ai": ("not checked (USD prices)", ""), "aihealthreceptionist.in": ("India (by domain)", ""), "lyngo.ai": ("not checked", ""), "aioncalls.com": ("not checked", ""),
 "meddichat.com": ("not checked", ""), "voicense.in": ("India", "+91 contact, Rs 2/min"), "artintele.ai": ("India (Bengaluru)", "Bengaluru in footer"),
 "resonera.ai": ("India (Mumbai)", "Mumbai in footer"), "telecallers.ai": ("not checked", ""), "icalliq.com": ("not checked", ""), "nextgeninventive.com": ("India", "Rs 3/min"),
 "voicegun.ai": ("not checked", ""), "aicaller.io": ("not checked", ""), "callagent.lazyrabbit.in": ("India (by domain)", ""), "telecaller.ai": ("not checked", ""),
 "vomyra.com": ("India", "Indian numbers, Rs prices"), "acefone.com": ("India", "well known"), "voiceinfra.ai": ("not checked", ""),
 "aisensy.com": ("India", "well known; +91"), "m.aisensy.com": ("India", "well known"), "botpenguin.com": ("India", "well known"), "yourgpt.ai": ("not checked", ""),
 "respond.io": ("global (Malaysia)", "well known"), "jotform.com": ("global (US)", ""), "ringcentral.com": ("global (US)", ""), "myaifrontdesk.com": ("global (US)", ""),
 "reception.ai": ("not checked", "429"), "hello22.ai": ("not checked", ""), "callhippo.com": ("not checked", ""), "zoom.com": ("global (US)", ""), "synthflow.ai": ("global (Germany)", ""),
 "bookipi.com": ("global (Australia)", ""), "nextiva.com": ("global (US)", ""), "retellai.com": ("global (US)", ""), "vapi.ai": ("global (US)", ""), "elevenlabs.io": ("global", ""),
 "autocalls.ai": ("global (base unverified)", ""), "callfluent.com": ("global (base unverified)", ""), "thecxlead.com": ("global media", ""), "usefulai.com": ("global media", ""),
 "11x.ai": ("global (US)", ""), "lindy.ai": ("global (US)", ""), "brilo.ai": ("not checked", ""), "voice.ai": ("not checked", ""), "cloudtalk.io": ("global (Slovakia)", ""),
 "x.ai": ("global (US)", ""), "kommunicate.io": ("India", "well known"), "chatimize.com": ("not checked", ""), "chatbotgen.com": ("not checked (USD prices)", ""),
 "sendpulse.com": ("global", ""), "gurusup.com": ("not checked", ""), "hyperleap.ai": ("not checked", ""), "blog.fastbots.ai": ("not checked", ""), "robylon.ai": ("not checked", ""),
 "blog.com.bot": ("not checked", ""), "thoughtspot.com": ("global (US)", ""), "ibm.com": ("global (US)", ""), "databricks.com": ("global (US)", ""), "latentview.com": ("India", "well known"),
 "numberanalytics.com": ("not checked", ""), "businessanalyststoolkit.com": ("not checked", ""), "soniox.com": ("global (US)", ""), "cartesia.ai": ("global (US)", ""),
 "telenow.ai": ("India (Bengaluru)", "Bengaluru in footer"), "amreetal.in": ("India", "Mumbai data region, Rs prices"), "oyehello.com": ("India", "Indian languages"),
 "cekura.ai": ("not checked", ""), "scalifylabs.com": ("India", "Rs prices, +91"), "9278.io": ("not checked", ""), "agentive.co.in": ("India", "Rs prices"),
 "mnbresearch.com": ("not checked", ""), "dhiyoailabs.in": ("India (by domain)", ""), "digibrood.in": ("India", "Rs prices"), "frejun.com": ("India", "well known"),
 "analyticsinsight.net": ("India media", ""), "goodfirms.co": ("directory", ""), "devstree.com": ("India (Ahmedabad)", "Ahmedabad in footer"), "teleglobals.com": ("India", ""),
 "nethues.com": ("India", ""), "q3tech.com": ("India", ""), "esparkinfo.com": ("India", ""), "ouranostech.com": ("not checked", ""), "invoidea.com": ("India (Noida)", "Noida address"),
 "ampcome.com": ("India (Bengaluru)", "Bengaluru on page"), "softlabsgroup.com": ("India", ""), "agenticindia.in": ("India (by domain)", ""), "techtalkstoday.com": ("not checked", ""),
 "appinventiv.com": ("India (Noida), Dubai page", "Noida address; AED prices"), "aideveloper.ae": ("Gulf (UAE)", "'Based in the UAE', +971"),
 "sparkouttech.com": ("India (base unverified), UAE page", ""), "lumay.ai": ("not checked", ""), "topdevelopers.co": ("directory", ""), "aijourn.com": ("media", ""),
 "topsoftwarecompanies.co": ("directory", ""), "ontiktechnology.com": ("not checked", ""), "ziwo.io": ("Gulf (UAE-hosted product)", "UAE hosting claim on page"),
 "telnyx.com": ("global (US), UAE page", ""), "kipps.ai": ("not checked", ""), "tryhala.ai": ("not checked", ""), "navigotechsolutions.com": ("India (Chennai), UAE page", "Chennai in footer; AED prices"),
 "cervanaai.com": ("Gulf (claims DIFC and PDPL)", ""), "huskyvoice": ("India", ""), "botsense.io": ("India (Indore)", "Indore registered office"), "indiacalling.ai": ("India (by name)", ""),
 "callquants.in": ("India (by domain)", ""), "vocora": ("India", ""), "whatsappbusiness.com": ("global (Meta)", ""), "business.facebook.com": ("global (Meta)", ""), "whatsapp.com": ("global (Meta)", ""),
 "creolestudios.com": ("India", "well known"), "edesy": ("India", ""), "github.com": ("global", ""), "zignuts.com": ("India", "+91"), "brihaspatitech.com": ("India", "+91"),
 "malayalam.ai": ("not checked (consumer app)", ""), "yeschat.ai": ("global (consumer)", ""), "askbharat.ai": ("India (consumer)", ""), "theresanaiforthat.com": ("directory", ""),
 "rvr.chat": ("not checked (consumer)", ""), "femma.ai": ("not checked (consumer)", ""), "voicelime.com": ("not checked (tool)", ""), "fliki.ai": ("global (tool)", ""),
 "musely.ai": ("not checked (tool)", ""), "rumik.ai": ("not checked (tool)", ""), "voicemaker.in": ("India (by domain, tool)", ""), "narakeet.com": ("global (tool)", ""),
 "justdial.com": ("India directory", ""), "f6s.com": ("directory", ""), "sortlist.com": ("directory", ""), "goddigitalmarketing.com": ("India (programmatic Kochi page)", ""),
 "livehelpindia.com": ("India", "403 on fetch"), "clutch.co": ("directory", ""), "aiindia.ai": ("not checked", ""), "sourceforge.net": ("directory", ""), "slashdot.org": ("directory", ""),
 "pluralsight.com": ("global", ""), "iiba.org": ("global", ""), "uniathena.com": ("not checked", ""), "techpp.com": ("India media", ""), "getgabs.com": ("not checked", ""),
 "omnidim.io": ("not checked", ""), "callin.io": ("not checked", ""),
}
def host(u):
    h = urllib.parse.urlparse(u).netloc.lower()
    return h[4:] if h.startswith("www.") else h
def region(u):
    h = host(u)
    for k, v in REG.items():
        if h == k or h.endswith("." + k):
            return v
    if h.endswith(".ae"): return ("Gulf (by .ae domain)", "")
    if h.endswith(".in") or h.endswith(".co.in"): return ("India (by .in domain)", "")
    return ("not checked", "")
LIST_T = re.compile(r"(?i)\b(top|best)\b[^|]*\b(20\d\d|\d{1,3}\+?)\b|\b\d{1,3}\+?\s+(best|top)\b|\bcompanies in\b.*\b(20\d\d)\b|rankings|compared|ranked|tested|reviewed")
OVR = {
 "https://www.creolestudios.com/build-ai-whatsapp-chatbot-step-by-step/": "guide or blog post",
 "https://www.vyora.ai/ai-calling-agent-price-india": "guide or blog post",
 "https://www.mnbresearch.com/ai-voice-agent-pricing-india": "guide or blog post",
 "https://aiindia.ai/ai-receptionist-smart-customer-communication/": "guide or blog post",
 "https://businessanalyststoolkit.com/ai-for-business-analysis/": "guide or blog post",
 "https://getgabs.com/ai-whatsapp-chatbot/": "product or SaaS page",
 "https://logiolegion.com/blogs/ai-development-company-calicut-kozhikode-kerala": "agency or service page",
 "https://techtalkstoday.com/top-companies/ai-agent-development-companies-in-india": "list article",
 "https://techtalkstoday.com/top-companies/chatbot-development-companies-in-india": "list article",
}
NOTES = {"edesy.in": "programmatic: language, state, city, industry and country pages", "botify.in": "programmatic language and industry pages",
 "ondial.ai": "programmatic state page", "omixo.ai": "programmatic state page (Lucknow firm)", "dharmsy.com": "programmatic city pages (Kerala, Kochi, Kozhikode, Dubai)",
 "innovativeais.com": "programmatic Kerala city pages from a Delhi NCR firm", "kriraai.com": "Kerala page from a Gujarat firm", "softusinfotech.com": "Kerala page from a Surat firm",
 "goddigitalmarketing.com": "programmatic city service page", "decipherconsultancy.in": "Kochi page; says it has no Kochi office (Gurugram, Palwal)",
 "callintel.io": "language page", "svaracall.com": "language page", "rootle.ai": "language page of a national platform", "voiceinfra.ai": "country pages",
 "kipps.ai": "location pages", "tryhala.ai": "location pages", "telnyx.com": "country page", "autocalls.ai": "also has /language/malayalam and /country/ pages (WebSearch)",
 "skillies.ai": "Malayalam-first H1; uses 'illustrative workflow, sample details'", "acubeinnovations.com": "uses an illustrative hospital example; Official ERPNext Partner",
 "logiolegion.com": "service page under /blogs/; Cyberpark Kozhikode", "engane.ai": "consumer app on Sarvam AI's public APIs"}
def ptype(u, title):
    if u in OVR: return OVR[u]
    h = host(u); path = urllib.parse.urlparse(u).path.lower()
    if h.startswith("blog.") : return "guide or blog post"
    if re.search(r"/top-companies/|/top-\d|/best-[a-z-]*-(companies|agents|platforms)", path): return "list article"
    if h in DIRECTORY or any(h.endswith("." + d) for d in DIRECTORY): return "directory or review site"
    if h in MARKET or any(h.endswith(d) for d in MARKET): return "freelance marketplace"
    if h in FORUM or "/forum/" in path or "/discuss" in path or "/t/" in path: return "forum or community"
    if "youtube.com" in h: return "video"
    if h in CODE: return "code repository"
    if h in ACADEMIC: return "academic or education"
    if h in CONSUMER or "text-to-speech" in path or "voice-generator" in path or "/voices/" in path or "text-to-voice" in path: return "consumer app or free tool"
    if h in PLATFORM_OWNER: return "platform owner page (Meta)"
    if h in MEDIA or "/news/" in path: return "news or media"
    if "linkedin.com/pulse" in u: return "list article"
    if LIST_T.search(title or "") and not re.search(r"(?i)company in|company kerala|services in", title or "") : return "list article"
    if re.search(r"/(blog|blogs|learn|resources|insights|glossary|guides?|post|article|articles|data-trends|ai-insights|think)/", path) or "?p=" in u:
        return "guide or blog post"
    if h in AGENCY or any(h.endswith("." + a) for a in AGENCY): return "agency or service page"
    if h == "edesy.in" and "/services/" in path: return "agency or service page"
    return "product or SaaS page"
INTENT = {
 "ai calling agent": "product", "ai calling agent india": "product", "ai receptionist": "product", "ai receptionist india": "product",
 "ai receptionist for clinics": "product (vertical)", "ai telecaller": "product", "ai voice agent india": "product, with lists",
 "ai voice agent kerala": "mixed: product language and city pages, a few build offers", "ai agent development company in kerala": "service (hire a builder)",
 "ai agent development company india": "service, answered by lists", "ai agent development company dubai": "service, lists and Indian firms' Dubai pages",
 "whatsapp ai agent": "platform and product (Meta's own agent first)", "whatsapp ai chatbot development": "how-to and DIY, a few service pages",
 "malayalam ai chatbot": "consumer (chat in Malayalam)", "malayalam voice bot": "consumer tools (text to speech), two voice-agent pages",
 "ai chatbot development company in kerala": "service (hire a builder)", "ai chatbot development company in calicut": "service (local builder)",
 "ai phone answering service india": "product, with directories", "ai business analytics": "informational (BI vendors and courses)",
 "ai voice agent": "product, with lists", "whatsapp ai chatbot": "consumer and product (Meta AI first, tool lists)",
 "ai calling agent price in india": "price research (vendors' cost guides)", "ai telecaller india": "product", "malayalam ai voice agent": "product (language pages) and text to speech",
 "ai chatbot development company in india": "service, answered by lists and directories", "ai calling agent for real estate india": "product (vertical)",
 "ai voice agent in uae": "product (UAE location pages), one guide",
}
rows = []
digest = {}
for q in queries:
    v = kp(q)
    d = {"kp": v, "intent": INTENT.get(q, ""), "ddg": [], "bing": [], "ws": [], "types": {}, "regions": {}}
    for i, r in enumerate(ddg.get(q, {}).get("results", [])[:10]):
        t = ptype(r["url"], r["title"]); rg = region(r["url"])
        d["ddg"].append((i + 1, r["url"], r["title"], t, rg[0]))
        d["types"][t] = d["types"].get(t, 0) + 1
        key = "Kerala" if rg[0].startswith("Kerala") else ("Gulf" if rg[0].startswith("Gulf") else ("India" if rg[0].startswith("India") else ("global" if rg[0].startswith("global") else "other")))
        d["regions"][key] = d["regions"].get(key, 0) + 1
        f = facts.get(r["url"], {})
        rows.append([q, "DuckDuckGo html (kl=in-en)", ddg[q]["time"], i + 1, r["url"], host(r["url"]), r["title"], t, rg[0], rg[1], d["intent"], v[0], v[1], v[2], v[3],
                     "yes" if "xale.in" in r["url"] else "no", "yes" if "marketlube" in r["url"] else "no",
                     "yes" if f else "no", f.get("http", ""), f.get("title", ""), (f.get("h1") or [""])[0] if f else "", f.get("word_count", ""),
                     "; ".join(f.get("prices", [])[:8]) if f else "", "; ".join(f"{k} {n}" for k, n in f.get("languages", {}).items()) if f else "",
                     ("yes" if f.get("languages", {}).get("Malayalam") or f.get("malayalam_script_chars") else "no") if f else "",
                     f.get("languages_claim", "") if f else "", "; ".join(f.get("demos", [])[:6]) if f else "", "; ".join(f.get("case_study_signals", [])[:6]) if f else "",
                     "; ".join(f"{k} {n}" for k, n in f.get("compliance", {}).items()) if f else "", "; ".join(f.get("jsonld_types", [])[:14]) if f else "",
                     f.get("faq_count", "") if f else "", NOTES.get(host(r["url"]), "")])
    bq = bing.get(q)
    if bq and not bq["degraded"]:
        for i, r in enumerate(bq["results"][:10]):
            t = ptype(r["url"], r["title"]); rg = region(r["url"])
            d["bing"].append((i + 1, r["url"], r["title"], t, rg[0]))
            rows.append([q, "Bing (cc=IN, setlang=en-IN)", bq["time"], i + 1, r["url"], host(r["url"]), r["title"], t, rg[0], rg[1], d["intent"], v[0], v[1], v[2], v[3],
                         "yes" if "xale.in" in r["url"] else "no", "yes" if "marketlube" in r["url"] else "no"] + [""] * 14 + [NOTES.get(host(r["url"]), "")])
    elif bq:
        d["bing_note"] = "Bing served a degraded generic page (AI chat sites); not used"
    for i, u in enumerate(ws.get(q, [])):
        t = ptype(u, ""); rg = region(u)
        d["ws"].append((i + 1, u, t, rg[0]))
        rows.append([q, "WebSearch tool (US index)", "2026-10-09 16:20-16:23", i + 1, u, host(u), "", t, rg[0], rg[1], d["intent"], v[0], v[1], v[2], v[3],
                     "yes" if "xale.in" in u else "no", "yes" if "marketlube" in u else "no"] + [""] * 14 + [NOTES.get(host(u), "")])
    if d["bing"]:
        a = [host(x[1]) + urllib.parse.urlparse(x[1]).path.rstrip("/") for x in d["ddg"]]
        b = [host(x[1]) + urllib.parse.urlparse(x[1]).path.rstrip("/") for x in d["bing"]]
        d["bing_overlap"] = len(set(a) & set(b))
    digest[q] = d
hdr = ["search", "engine", "captured_ist", "position", "url", "domain", "result_title", "page_type", "region", "region_basis", "search_intent", "kp_india", "kp_kerala", "kp_uae", "kp_note",
       "is_xale_in", "is_marketlube_in", "page_read", "http", "page_title", "h1", "word_count", "prices_shown", "languages_named (mentions)", "malayalam", "languages_claim",
       "demo_signals", "case_study_signals", "compliance_mentions", "jsonld_types", "faq_questions", "notes"]
with open(B + "/serp.csv", "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh); w.writerow(hdr); w.writerows(rows)
json.dump(digest, open(R + "/digest.json", "w"), indent=1, ensure_ascii=False)
print("rows", len(rows))
for q in queries:
    d = digest[q]
    print(f"\n## {q} | KP {d['kp'][0]} IN, {d['kp'][1]} KL, {d['kp'][2]} UAE | bing overlap {d.get('bing_overlap','-')} {d.get('bing_note','')}")
    print("   types:", d["types"], "| regions:", d["regions"])
