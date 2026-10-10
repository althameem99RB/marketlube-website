import json, re, urllib.parse
B = "/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan"
d = json.load(open(B + "/serp-raw/digest.json"))
f = json.load(open(B + "/serp-raw/pages/facts.json"))
src = open(B + "/serp-tools/gen_sections.py").read()
STRONG = eval(src.split("STRONG = ")[1].split("\nKEY_LD")[0])
KEY_LD = ["FAQPage", "Product", "SoftwareApplication", "Service", "LocalBusiness", "ProfessionalService", "Offer", "AggregateOffer", "AggregateRating", "Review", "HowTo", "Article", "BlogPosting", "VideoObject"]
PRICE = {
 "https://autocalls.ai/": "plans up to $999 a month (USD)", "https://elevenlabs.io/agents/ai-call-agent": "none", "https://www.bolna.ai/": "₹2.5 (unit not read)",
 "https://www.retellai.com/": "$0.07 a minute and up ('$280,000 per month' is a savings figure)", "https://synthflow.ai/": "$230 (plan not verified)",
 "https://www.vyora.ai/": "₹799 and ₹3,449 a month (credits)", "https://arrowhead.ai/": "none", "https://ravyo.ai/": "none", "https://www.wavexcel.in/service/ai-calling-agent-company-in-india": "none",
 "https://www.ringcentral.com/ai-receptionist.html": "no plan price read", "https://www.myaifrontdesk.com/": "$30 and $79 a month", "https://www.retellai.com/use-cases/receptionists": "$0.07 a minute and up",
 "https://aireceptionist.co.in/": "voice AI from ₹21,999; chatbot ₹6,399; WhatsApp ₹8,599", "https://vocora.in/": "₹5,000 (plan not verified)", "https://frontivaai.in/": "₹7,000 a month",
 "https://appzur.com/ai-receptionist-india.html": "₹999; ₹1.99 a minute", "https://www.hiclinic.ai/": "USD figures (plans and savings mixed)", "https://www.frontel.ai/": "₹4,999 and ₹12,999 a month",
 "https://www.huskyvoice.ai/ai-receptionist-clinics-india": "none", "https://medigent.in/ai-receptionist/": "₹3,999, ₹12,000, ₹18,000 (not split)",
 "https://artintele.ai/": "none", "https://resonera.ai/ai-telecaller": "₹5,499 a month base plus ₹5 a minute; free plan", "https://nextgeninventive.com/": "₹2 to ₹3 a minute",
 "https://www.sarvam.ai/products/voice-agents": "none", "https://vomyra.com/": "₹599 to ₹79,999 (plans)", "https://www.kriraai.com/services/ai-voice-agent-company": "none",
 "https://edesy.in/ai-voice-assistant/languages/malayalam": "₹4 to ₹6 a minute; ₹1,499 a month", "https://botify.in/ai-voice-agent/malayalam/": "₹5 a minute all-inclusive; ₹500 and ₹6,999 a month",
 "https://edesy.in/ai-voice-agent/states/kerala": "₹1.5 to ₹6 a minute; ₹1,499 a month", "https://rootle.ai/voice-ai-in-malayalam/": "none", "https://skillies.ai/": "setup from ₹50,000; about ₹6,999 a month (indicative)",
 "https://omixo.ai/services/ai-voice-assistant/kerala": "none", "https://www.ondial.ai/best-ai-voice-agent-kerala": "none",
 "https://www.kriraai.com/best-ai-agent-development-company-kerala": "none", "https://www.dharmsy.com/kerala/ai-agents": "none", "https://intertoons.com/agent-first-ai-development-services-kerala": "none",
 "https://softusinfotech.com/best-ai-agent-development-company-kerala": "none", "https://loopgentechnologies.in/": "none",
 "https://invoidea.com/ai-agent-development-company": "USD figures $10 to $100 (unit not read)", "https://www.ampcome.com/post/ai-agent-development-company-india": "none clear",
 "https://appinventiv.com/ae/ai-agent-development-services-in-dubai/": "AED 90,000 to 450,000 (enterprise)", "https://aideveloper.ae/": "none", "https://www.dharmsy.com/dubai/ai-agents": "none",
 "https://www.sparkouttech.com/ai-agent-development-company-in-uae/": "none clear", "https://whatsappbusiness.com/products/business-app-ai-agent/": "none", "https://aisensy.com/features/whatsapp-ai-agents": "₹1,350 (plan not verified)",
 "https://edesy.in/services/ai-agent-development/whatsapp-chatbot": "₹50,000 starter; ₹2,00,000 professional; ₹2,000 an hour",
 "https://zignuts.com/llm-genai-services/ai-chatbot-development/whatsapp-ai-chatbot-development": "none", "https://www.brihaspatitech.com/ai/whatsapp-ai-chatbot/": "$2,000 to $5,000 (typical build)",
 "https://engane.ai/": "₹400 a month; ₹100 report (consumer)", "https://edesy.in/ai-chatbot/languages/malayalam": "₹2,400 and ₹8,000 a month",
 "https://edesy.in/ai-voice-assistant/global/languages/malayalam": "₹4 to ₹6 a minute; ₹1,499 a month", "https://bolchoai.in/resources/malayalam-voice-ai": "₹1.80 (a minute, assumed)",
 "https://enovexa.com/aichatbots.html": "budget brackets in a form only", "https://www.i-bnb.com/services/ai-chatbot-development": "none", "https://softusinfotech.com/ai-chatbot-development-company-kerala": "none",
 "https://intertoons.com/ai-chatbots": "none", "https://www.zartek.in/services/ai-chatbot/": "none", "https://decipherconsultancy.in/ai-development-company-kochi.html": "discovery Rs 75,000+; build Rs 6 lakh+; managed Rs 60,000+ a month",
 "https://logiolegion.com/blogs/ai-development-company-calicut-kozhikode-kerala": "AI projects ₹60,000 to ₹5 lakh+; WhatsApp chatbot from ₹80,000",
 "https://acubeinnovations.com/service-areas/software-company-in-kerala/ai-chatbot-development-in-kozhikode/": "none", "https://mac25ai.com/": "none", "https://www.dharmsy.com/services/ai-chatbots/kozhikode": "none", "https://wexorai.com/": "none",
 "https://telenow.ai/": "₹3.43 a minute", "https://www.amreetal.in/": "no AI price read (compares with ₹30 to ₹45 a minute for human BPOs)", "https://www.oyehello.com/": "none",
 "https://www.thoughtspot.com/data-trends/business-analytics/ai-in-business-analytics": "none", "https://vapi.ai/": "none", "https://getgabs.com/ai-whatsapp-chatbot/": "none", "https://www.chatbotgen.com/": "$0 to $199 a month",
 "https://www.vyora.ai/ai-calling-agent-price-india": "₹4 to ₹7 a minute; ₹799 and ₹3,449 a month", "https://scalifylabs.com/blog/ai-calling-pricing-india-2026": "₹0.40 a minute and up; plans from ₹15,000 a month",
 "https://www.ravan.ai/blog/voice-ai-agent-cost-india-2026": "₹2 to ₹12 a minute all-in; platform from ₹2,999 a month", "https://agentive.co.in/ai-voice-agent": "₹999 to ₹4,999 (plans)",
 "https://scalifylabs.com/services/ai-calling": "Starter ₹15,000 a month; telephony from ₹3 a minute", "https://caller.digital/ai-caller-india": "from ₹8 per call",
 "https://digibrood.in/ai-calling-agent/": "from ₹0.50 a call; ₹18K and ₹35K (plans)", "https://www.svaracall.com/languages/malayalam": "none", "https://callintel.io/voice-languages/malayalam": "none",
 "https://www.devstree.com/ai-chatbot-development-services/": "none", "https://www.huskyvoice.ai/ai-calling-agent-real-estate-india": "none", "https://botsense.io/ai-calling-software-india/real-estate/": "$300 (unit not read)",
 "https://botify.in/ai-voice-agent/real-estate/": "₹5 a minute; ₹500 and ₹6,999 a month", "https://www.ziwo.io/ae/product/ai-voice-agent/": "$0.25 a minute (ROI calculator)",
 "https://edesy.in/ai-voice-agent/locations/middle-east/uae": "$0.04 a minute; $49 and $149 a month", "https://caller.digital/voice-ai-uae": "none", "https://navigotechsolutions.com/ai-voice-agent-uae": "from AED 1,499 a month",
 "https://cervanaai.com/ai-voice-agents-uae": "none",
}
def short(u):
    p = urllib.parse.urlparse(u); h = p.netloc[4:] if p.netloc.startswith("www.") else p.netloc
    return h + (p.path if p.path not in ("", "/") else "")
def clean(s):
    s = (s or "").replace("|", "/").replace("\n", " ")
    s = s.replace(" — ", " - ").replace("—", "-").replace(" – ", " - ").replace("–", "-")
    return re.sub(r"\s+", " ", s).strip()
def lang(x):
    ml = "yes" if (x["languages"].get("Malayalam") or x["malayalam_script_chars"]) else "no"
    script = " (Malayalam script on page)" if x["malayalam_script_chars"] >= 10 else ""
    claim = clean(x["languages_claim"])
    if claim and not re.search(r"\d", claim): claim = ""
    names = [k for k in x["languages"] if k not in ("English",)]
    return f"Malayalam {ml}{script}" + (f"; claims {claim}" if claim else (f"; names {', '.join(names[:4])}" if names else ""))
def comp(x):
    c = [k for k in x["compliance"] if k != "consent"] + (["consent"] if "consent" in x["compliance"] else [])
    c = [k.replace("data residency/India servers", "data residency") for k in c]
    return ", ".join(c) or "none"
def table(q):
    rows = ["| Page (rank on DDG) | Title · H1 | Words* | Prices shown | Languages | Demo | Proof signals | Compliance words | Schema | FAQ Qs |", "|---|---|---|---|---|---|---|---|---|---|"]
    v = d[q]
    for u in STRONG[q]:
        x = f.get(u)
        rank = next((str(p) for p, uu, *_ in v["ddg"] if uu == u), "WebSearch")
        if not x or x["http"] != "200" or x["word_count"] < 40:
            why = ("blocked, HTTP " + x["http"]) if x and x["http"] != "200" else "JavaScript-rendered, no text in HTML"
            rows.append(f"| {short(u)} ({rank}) | {clean(x['title'] if x else '')} | {why} | | | | | | | |"); continue
        ld = [k for k in KEY_LD if k in x["jsonld_types"]]
        rows.append(f"| {short(u)} ({rank}) | {(clean(x['title']) or '(no title tag)')[:78]} · {(clean((x['h1'] or [''])[0]) or '(no H1)')[:66]} | {x['word_count']:,} | {PRICE.get(u, 'see CSV')} | {lang(x)} | {clean(', '.join(x['demos'][:2])) or 'none'} | {clean(', '.join(x['case_study_signals'][:2])) or 'none'} | {comp(x)} | {', '.join(ld[:5]) or 'none'} | {x['faq_count']} |")
    return "\n".join(rows)
def top10(q):
    v = d[q]
    parts = []
    for p, u, t, ty, rg in v["ddg"]:
        tyl = {"product or SaaS page": "product", "agency or service page": "service", "list article": "list", "guide or blog post": "guide", "directory or review site": "directory",
               "consumer app or free tool": "consumer tool", "platform owner page (Meta)": "Meta", "academic or education": "education", "news or media": "media", "code repository": "code",
               "freelance marketplace": "marketplace", "forum or community": "forum"}.get(ty, ty)
        rgl = rg.split(" (")[0].replace("not checked", "?").replace("directory", "").replace("media", "").replace("India directory", "India").replace("India media", "India")
        rgl = rgl.strip()
        rgl = {"Kerala": "KL", "Kerala-focused": "KL?", "India": "IN", "Gulf": "GCC", "global": "global", "?": "?", "": ""}.get(rgl, rgl)
        if rg.startswith("Kerala (unverified)") or rg.startswith("Kerala-focused"): rgl = "KL?"
        parts.append(f"{p} {short(u)} [{tyl}{', ' + rgl if rgl else ''}]")
    return "; ".join(parts)
N = json.load(open(B + "/serp-tools/narrative.json"))
out = [N["head"]]
for q in STRONG:
    v = d[q]; nq = N["per"][q]
    kp = v["kp"]
    kpl = f"Keyword Planner: India {kp[0]}, Kerala {kp[1]}, UAE {kp[2]} ({kp[3]})" if kp[0] != "not measured" or kp[2] != "not measured" else "Keyword Planner: not measured (exact phrase not in round 1 or 2)" + (f"; {nq['kp_extra']}" if nq.get("kp_extra") else "")
    bing = ("Bing (cc=IN): same top 10 as DDG for " + str(v["bing_overlap"]) + " of 10 URLs") if v.get("bing_overlap") is not None else "Bing (cc=IN): served a degraded generic page (AI chat sites), not used"
    out.append(f"\n### {nq['n']}. \"{q}\"\n")
    out.append(f"- **Intent:** {nq['intent']}. {kpl}. {bing}.")
    out.append(f"- **Top 10 (DuckDuckGo html, India region, 9 Oct, web search, not Google's order):** {top10(q)}.")
    out.append(f"- **WebSearch tool (US index):** {nq['ws']}")
    out.append(f"- **xale.in / marketlube.in:** {nq.get('ours', 'not in the top 10 on any of the three engines.')}")
    out.append("\n" + table(q) + "\n")
    out.append(f"**Reading:** {nq['read']}")
out.append(N["tail"])
txt = "\n".join(out)
open(B + "/serp.md", "w").write(txt)
print("chars", len(txt), "lines", txt.count("\n"))
bad = [m.start() for m in re.finditer("—", txt)]
print("em dashes left:", len(bad))
