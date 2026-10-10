import json, re, urllib.parse
B = "/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan"
d = json.load(open(B + "/serp-raw/digest.json"))
f = json.load(open(B + "/serp-raw/pages/facts.json"))
STRONG = {
 "ai calling agent": ["https://autocalls.ai/", "https://elevenlabs.io/agents/ai-call-agent", "https://www.bolna.ai/", "https://www.retellai.com/", "https://synthflow.ai/"],
 "ai calling agent india": ["https://www.bolna.ai/", "https://www.vyora.ai/", "https://arrowhead.ai/", "https://ravyo.ai/", "https://www.wavexcel.in/service/ai-calling-agent-company-in-india"],
 "ai receptionist": ["https://www.ringcentral.com/ai-receptionist.html", "https://www.myaifrontdesk.com/", "https://www.retellai.com/use-cases/receptionists"],
 "ai receptionist india": ["https://aireceptionist.co.in/", "https://vocora.in/", "https://frontivaai.in/", "https://appzur.com/ai-receptionist-india.html"],
 "ai receptionist for clinics": ["https://www.hiclinic.ai/", "https://www.frontel.ai/", "https://www.huskyvoice.ai/ai-receptionist-clinics-india", "https://medigent.in/ai-receptionist/"],
 "ai telecaller": ["https://artintele.ai/", "https://resonera.ai/ai-telecaller", "https://nextgeninventive.com/"],
 "ai voice agent india": ["https://www.bolna.ai/", "https://arrowhead.ai/", "https://www.sarvam.ai/products/voice-agents", "https://vomyra.com/", "https://www.kriraai.com/services/ai-voice-agent-company"],
 "ai voice agent kerala": ["https://edesy.in/ai-voice-assistant/languages/malayalam", "https://botify.in/ai-voice-agent/malayalam/", "https://edesy.in/ai-voice-agent/states/kerala", "https://rootle.ai/voice-ai-in-malayalam/", "https://skillies.ai/", "https://omixo.ai/services/ai-voice-assistant/kerala", "https://www.ondial.ai/best-ai-voice-agent-kerala"],
 "ai agent development company in kerala": ["https://www.kriraai.com/best-ai-agent-development-company-kerala", "https://www.dharmsy.com/kerala/ai-agents", "https://intertoons.com/agent-first-ai-development-services-kerala", "https://softusinfotech.com/best-ai-agent-development-company-kerala", "https://loopgentechnologies.in/"],
 "ai agent development company india": ["https://invoidea.com/ai-agent-development-company", "https://www.ampcome.com/post/ai-agent-development-company-india"],
 "ai agent development company dubai": ["https://appinventiv.com/ae/ai-agent-development-services-in-dubai/", "https://aideveloper.ae/", "https://www.dharmsy.com/dubai/ai-agents", "https://www.sparkouttech.com/ai-agent-development-company-in-uae/"],
 "whatsapp ai agent": ["https://whatsappbusiness.com/products/business-app-ai-agent/", "https://aisensy.com/features/whatsapp-ai-agents"],
 "whatsapp ai chatbot development": ["https://edesy.in/services/ai-agent-development/whatsapp-chatbot", "https://zignuts.com/llm-genai-services/ai-chatbot-development/whatsapp-ai-chatbot-development", "https://www.brihaspatitech.com/ai/whatsapp-ai-chatbot/"],
 "malayalam ai chatbot": ["https://engane.ai/", "https://edesy.in/ai-chatbot/languages/malayalam"],
 "malayalam voice bot": ["https://edesy.in/ai-voice-assistant/global/languages/malayalam", "https://bolchoai.in/resources/malayalam-voice-ai"],
 "ai chatbot development company in kerala": ["https://enovexa.com/aichatbots.html", "https://www.i-bnb.com/services/ai-chatbot-development", "https://softusinfotech.com/ai-chatbot-development-company-kerala", "https://intertoons.com/ai-chatbots", "https://www.zartek.in/services/ai-chatbot/", "https://decipherconsultancy.in/ai-development-company-kochi.html"],
 "ai chatbot development company in calicut": ["https://logiolegion.com/blogs/ai-development-company-calicut-kozhikode-kerala", "https://acubeinnovations.com/service-areas/software-company-in-kerala/ai-chatbot-development-in-kozhikode/", "https://mac25ai.com/", "https://www.dharmsy.com/services/ai-chatbots/kozhikode", "https://wexorai.com/"],
 "ai phone answering service india": ["https://telenow.ai/", "https://www.amreetal.in/", "https://www.oyehello.com/"],
 "ai business analytics": ["https://www.thoughtspot.com/data-trends/business-analytics/ai-in-business-analytics"],
 "ai voice agent": ["https://vapi.ai/", "https://www.sarvam.ai/products/voice-agents", "https://www.retellai.com/", "https://www.bolna.ai/"],
 "whatsapp ai chatbot": ["https://getgabs.com/ai-whatsapp-chatbot/", "https://www.chatbotgen.com/"],
 "ai calling agent price in india": ["https://www.vyora.ai/ai-calling-agent-price-india", "https://scalifylabs.com/blog/ai-calling-pricing-india-2026", "https://www.ravan.ai/blog/voice-ai-agent-cost-india-2026", "https://agentive.co.in/ai-voice-agent", "https://scalifylabs.com/services/ai-calling"],
 "ai telecaller india": ["https://artintele.ai/", "https://caller.digital/ai-caller-india", "https://www.vyora.ai/", "https://digibrood.in/ai-calling-agent/"],
 "malayalam ai voice agent": ["https://rootle.ai/voice-ai-in-malayalam/", "https://edesy.in/ai-voice-assistant/languages/malayalam", "https://bolchoai.in/resources/malayalam-voice-ai", "https://www.svaracall.com/languages/malayalam", "https://callintel.io/voice-languages/malayalam"],
 "ai chatbot development company in india": ["https://www.devstree.com/ai-chatbot-development-services/", "https://www.zartek.in/services/ai-chatbot/"],
 "ai calling agent for real estate india": ["https://www.huskyvoice.ai/ai-calling-agent-real-estate-india", "https://botsense.io/ai-calling-software-india/real-estate/", "https://botify.in/ai-voice-agent/real-estate/"],
 "ai voice agent in uae": ["https://www.ziwo.io/ae/product/ai-voice-agent/", "https://edesy.in/ai-voice-agent/locations/middle-east/uae", "https://caller.digital/voice-ai-uae", "https://navigotechsolutions.com/ai-voice-agent-uae", "https://cervanaai.com/ai-voice-agents-uae"],
}
KEY_LD = ["FAQPage", "Product", "SoftwareApplication", "Service", "LocalBusiness", "ProfessionalService", "Offer", "AggregateOffer", "AggregateRating", "Review", "HowTo", "Article", "BlogPosting", "VideoObject", "Organization", "BreadcrumbList"]
def short(u):
    p = urllib.parse.urlparse(u); h = p.netloc[4:] if p.netloc.startswith("www.") else p.netloc
    return h + (p.path if p.path not in ("", "/") else "")
def esc(s):
    return (s or "").replace("|", "/").replace("\n", " ").strip()
def cell_prices(x):
    pr = [p for p in x["prices"] if not re.fullmatch(r"(?i)rs\s?\d{1,3}", p)]
    return esc(", ".join(pr[:4])) or "none"
def cell_lang(x):
    ml = "Malayalam: yes" if (x["languages"].get("Malayalam") or x["malayalam_script_chars"]) else "Malayalam: no"
    claim = esc(x["languages_claim"].replace("\n", " "))
    names = [k for k in x["languages"] if k != "English"][:4]
    return f"{ml}{'; ' + claim if claim else ''}{'; ' + ', '.join(names) if names and not claim else ''}"
def cell_comp(x):
    c = [k for k in x["compliance"] if k not in ("consent",)]
    if "consent" in x["compliance"]: c.append("consent")
    return esc(", ".join(c)) or "none"
out = []
for q, sel in STRONG.items():
    v = d[q]
    out.append(f"\n### {q}\n")
    top = "; ".join(f"{p}. {short(u)} ({ty.split(' or ')[0].replace('product','product').replace('agency','agency')})" for p, u, t, ty, rg in v["ddg"])
    out.append("TOP10: " + top + "\n")
    out.append("| Page (DDG rank) | Title · H1 | Words | Prices shown | Languages | Demo | Proof | Compliance | Schema | FAQ Qs |")
    out.append("|---|---|---|---|---|---|---|---|---|---|")
    for u in sel:
        x = f.get(u)
        rank = next((str(p) for p, uu, *_ in v["ddg"] if uu == u), "WS")
        if not x or x["http"] != "200" or x["word_count"] < 40:
            out.append(f"| {short(u)} ({rank}) | {esc(x['title'] if x else '')} | not readable ({x['http'] if x else 'n/a'}{', JavaScript-rendered' if x and x['http']=='200' else ''}) | | | | | | | |")
            continue
        ld = [k for k in KEY_LD if k in x["jsonld_types"]]
        out.append(f"| {short(u)} ({rank}) | {esc(x['title'])[:80]} · {esc((x['h1'] or [''])[0])[:70]} | {x['word_count']} | {cell_prices(x)} | {cell_lang(x)} | {esc(', '.join(x['demos'][:2])) or 'none'} | {esc(', '.join(x['case_study_signals'][:2])) or 'none'} | {cell_comp(x)} | {esc(', '.join(ld[:5])) or 'none'} | {x['faq_count']} |")
open(B + "/serp-raw/sections-draft.md", "w").write("\n".join(out))
print(len(out))
