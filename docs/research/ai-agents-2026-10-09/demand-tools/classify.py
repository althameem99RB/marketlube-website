"""Select and classify every AI phrase in the Keyword Planner data (7 Oct, 8 Oct round 1 list and Discover, 9 Oct round 2).
Read-only on inputs. Usage: python3 -I classify.py raw.json ai-phrases.json ai-phrases.csv
Each phrase gets: selected_by (it / wide / net), theme, intent, market (place it names), lang, industry, cluster, excluded reason.
"""
import json, re, sys, csv, collections

RAW, OUT_JSON, OUT_CSV = sys.argv[1], sys.argv[2], sys.argv[3]
d = json.load(open(RAW))

# 1. Selection ---------------------------------------------------------------------------------
# The IT plan's AI regex (plan.md section 9.2, revision 2), as written there:
IT_RX = (r"\bai (automation|agents?|development|developers?|chatbots?|crm|erp|receptionists?|voice|integration|calling)\b"
         r"|\bai[- ]powered (crm|erp|business)|chatbot|voice agent|receptionist|telecaller|workflow automation")
# Widened for this plan (agents, chatbots, voice bots, receptionists, telecallers, assistants, "ai for business"); RE2-safe:
WIDE_RX = (IT_RX +
           r"|\bai[- ]?agents?\b|\bai (sales|support|customer (service|support)|phone) agents?\b|agentic|calling agents?|\bchat ?bots?\b|voice ?bots?|voice ai|conversational ai|telecall"
           r"|\bai[- ]?(assistants?|callers?|calls?|phone|analytics|business analytics)\b|virtual receptionist|answering service"
           r"|\bai (for|in) (small )?business|\bai (for|in) (crm|erp)|\berp with ai|whatsapp (ai|bot|agent|automation)|malayalam (ai|voice|chat)")
# A broader net, only to be sure nothing AI-related in Discover is missed; every extra phrase is classified or excluded by hand rules:
NET_RX = (r"\bai\b|artificial intelligence|chat ?bot|voice ?bot|\bbots?\b|agentic|\bagents?\b|assistant|receptionist|telecall|conversational"
          r"|\bllm|\bgpt|chatgpt|generative|machine learning|\bml\b|n8n|zapier|\brpa\b|automation|\bivr\b|voice ai|malayalam")
it_rx, wide_rx, net_rx = re.compile(IT_RX), re.compile(WIDE_RX), re.compile(NET_RX)

# 2. Exclusions (not AI agents for business): ordered, first match wins --------------------------
EXCL = [
 ("video, image or media tool", r"\bai video|video (agency|production|generator)|image|photo|\bart\b|avatar|voice ?over|voice (generator|changer|clon)|text to speech|\btts\b|vocal remover|\bsongs?\b|music|anime|logo|\bppt\b|presentation"),
 ("consumer chat app or assistant brand", r"chat ?gpt|chatgtp|chat gtp|chatboot|\bgpt\b|openai|open ai|gemini|\bbards?\b|\bbing\b|copilot|meta ai|claude|character ai|\bchai\b|janitor|replika|perplexity|grok|deepseek|google (ai|chat|bot|assistant|chatbot|conversational)|microsoft|amazon|apple ai|alexa|siri|watson|meena|mitsuku|chat bot tay|\btay\b|eliza|dialogpt|cognigy|haptik|landbot|intercom|drift|workativ|jiffy|kissflow|rockwell|vicidial|zoho|odoo|dynamics|salesforce|suitecrm|telegram|discord|twitter|whatsapp artificial intelligence"),
 ("consumer or adult chat", r"girlfriend|boyfriend|adult|dirty|\b18\b|\bhot\b|nsfw|\bsex|dating|therapist|funny|personal chatbot|i want to talk|talk to ai|ai to talk|ai for talking|ai to chat|ai for chatting|chat with ai|ai talk|ai robot talk|conversation with an ai|ai chatting|chatting"),
 ("consumer chat head (Planner pools it with consumer AI chat)", r"^(ai chat|ai chatbot|chat bot|chatbot|chat bots|chatbots|ai bot|ai bots|ai and bots|artificial bot|bot chat ai|chatbot ai|chat ai|ai conversation bot|conversational ai|conversational ai assistant|conversational ai chatbot|conversational artificial intelligence|advanced conversational ai|artificial intelligence chat|online chat with ai|ai chat online|ai chatbot online|online ai chatbot|chatbot online|ai chat com|chatbot com|chat ai com|chatbot ai com|ai com chat|ai openchat|open chat ai|open chatbot ai|chat ai open|interactive ai chat|new ai chatbot|first ai chatbot|offline ai chatbot|advanced ai chatbot|advanced chatbot|best ai chat|best ai chatbot|best ai bot|best chatbot|good chatbots|ai chat app|ai chatbot app|chatbot app|chat ai app|chatbot ai app|ai bot app|ai talk app|artificial intelligence chat app|chatbot android|chatbot app android|chatbot like chatgpt|chatbots like chatgpt|ai chat website|ai chat websites|ai chatbot website|chat bot site|ai voice chat|voice chat ai|voice chat with ai|voice chatbot online|ai bot voice|a chat bot|bot ai chat|chat ai bot|chat bot live|auto chat bot|automated chat bot)$"),
 ("free tool search", r"\bfree\b"),
 ("developer, open source or DIY", r"github|python|open source|framework|tech stack|\bsdk\b|langchain|\brasa\b|dialogflow|tensorflow|pytorch|from scratch|chat bot testing|chatbot ux|ai ml rpa|rpa ai ml|\bml\b|ml developers|full stack ai|for beginners|building a chat bot|making a chat bot|building an ai chatbot|build ai|chatbot with voice recognition|voice recognition chatbot|augmented reality chatbot|chatbots in artificial intelligence|chatbot for discord|chatbot for iphone|chatbot iphone|chatbot on iphone|ai framework|ai development software|best software for ai development|software for ai development"),
 ("course, job or student", r"course|certif|training|\bjobs?\b|salary|career|intern|interview|\bproject\b|enquiry system|ai agents course"),
 ("research, news or general learning about AI", r"sustainable development|\bsdg|history|historical|recent ai|ai recent|new ai develop|new develop|latest|advances|future|goals of|current ai|ai new|development of ai|ai technology development|research|ai and development|ai & development|ai for development|ai in development|artificial intelligence and development|artificial intelligence ai development|artificial intelligence and human|artificial intelligence services development|artificial intelligence application development|ai development group|ai robot development|in homes|warehouse|2022"),
 ("AI for web development or website builders (developer tools, not agents)", r"web development|website development|web design|website design|webdev|ai in website|for application development|in application development|apex ai|automation in web|web automation"),
 ("human agents or non-AI CRM", r"real estate agents?|insurance agents?|estate agent|agent crm|single agent|travel agent|rapipay|agentur|agentie|virtual assistant|conversational virtual assistant|personal assistant"),
 ("marketing, test or sales-force automation tools (not this plan)", r"marketing automation|test automation|sales force automation|professional services automation|n8n odoo|zapier|crm and marketing|crm automation|crm workflow|workflow crm|erp workflow|digital business automation|automation digitalization|intelligence automation|intelligent automation|iot|bpm rpa|jiffy rpa|rpa digital|digital transformation|business transformation"),
 ("not AI (CRM, call centre, invoicing tools)", r"sales automation crm|call cent|crm dialer|predictive dialer|sales dialer|crm calling|call crm|call management crm|crm phone|telecalling crm|^invoice|invoice software|quotation|proposal software|e invoice|whatsapp business api|whatsapp crm"),
]
EXCL = [(why, re.compile(rx)) for why, rx in EXCL]
KEEP_EVEN_IF = {  # phrases an exclusion pattern would catch but that belong to this plan
 "ai chatbot for website", "ai chatbot for customer service", "ai chatbot for business", "ai chatbot for ecommerce",
 "chatbot for website", "chat bot for website", "best chatbot for website", "ai chatbot platform", "chatbot platform", "conversational ai platform",
 "ai chatbot maker", "chat bot maker", "ai bot maker", "ai chatbot service", "chatbot service", "chatbot companies", "ai chatbot companies",
 "conversational ai companies", "top chatbot companies", "custom ai chatbot", "custom chat bot", "chatbot customer service",
 "customer support chat bot", "ai customer service bot", "enterprise chatbot", "enterprise ai chatbot", "enterprise chatbot platform",
 "ai powered chatbot", "ai based chatbot", "live chat ai", "ai live chat", "chatbot business", "conversational chatbot", "conversational bot",
 "chat bot whatsapp", "whatsapp chatbot", "whatsapp ai chatbot", "ai whatsapp chatbot", "whatsapp ai agent", "whatsapp business ai", "ai for whatsapp",
 "ai chatbot for whatsapp", "ai chatbot whatsapp", "best whatsapp chatbot", "whatsapp chatbot service", "whatsapp chatbot platform", "whatsapp auto chat bot",
 "voice bots", "ai voice bot", "voice bot ai", "voice ai bot", "ai voice chatbot", "ai voice chat bot", "voice chatbot", "voice ai chatbot", "voice based chatbot",
 "voice enabled chatbot", "conversational ai voice", "conversational voice ai", "voice conversational ai", "voice based conversational ai",
 "conversational ai voice bot", "voice assistant chatbot", "chatbot voice assistant", "ai assistant chatbot",
 "chat bot pricing", "ai chatbot development cost", "ai development cost", "cost of developing ai",
 "ai development companies", "ai development company", "artificial intelligence development companies", "top ai development companies",
 "leading ai development companies", "ai software development companies", "ai developers", "ai devs", "artificial intelligence developers",
 "ai software developers", "ai development service", "ai development services", "ai development agency", "ai development solution",
 "ai development", "artificial intelligence development", "ai software development", "artificial intelligence software development",
 "ai app development", "ai application development", "ai application development services", "machine learning development services",
 "machine learning development companies", "machine learning development", "ml development services", "machine learning development firm",
 "ai automation", "ai and automation", "ai for automation", "ai in automation", "automation and ai", "ai & automation",
 "real estate chat bot", "hr chat bot", "chatbots for education", "ecommerce chat bot", "ecommerce ai chatbot", "best ecommerce chatbots",
 "chatbot for retail", "chatbots for retail industry", "financial chatbots",
}

# 3. Market (the place a phrase names) -------------------------------------------------------------
PLACES = [("UAE", r"\b(dubai|uae|abu dhabi|sharjah|emirates)\b"), ("QA", r"\b(qatar|doha)\b"), ("KSA", r"\b(saudi|riyadh|jeddah|ksa)\b"),
          ("OBK", r"\b(oman|muscat|bahrain|manama|kuwait)\b"), ("KL", r"\b(kerala|calicut|kozhikode|kochi|cochin|trivandrum|thrissur|malappuram|kannur)\b"),
          ("IN", r"\b(india|indian|bangalore|bengaluru|chennai|mumbai|hyderabad|delhi|pune|kolkata|coimbatore|noida|gurgaon)\b"),
          ("FOREIGN", r"\b(usa|us|uk|australia|canada|florida|malaysia|singapore)\b")]
def market_of(k):
    for code, rx in PLACES:
        if re.search(rx, k): return code
    return ""
LANG = r"malayalam|manglish|hindi|tamil|kannada|telugu|arabic|marathi|bengali|gujarati|multilingual|regional language|vernacular|indian languages?|bilingual"
INDUSTRY = [("health", r"hospital|clinic|dental|dentist|doctor|healthcare|health care|medical|pharma|patient"),
            ("education", r"school|college|universit|education|edtech|coaching|institute|study abroad|student|admission"),
            ("real estate", r"real estate|property|builder|realtor"), ("ecommerce and retail", r"ecommerce|e-commerce|e commerce|retail|d2c|shop|store"),
            ("finance and insurance", r"\bbank|banking|financ|insurance|nbfc|loan"), ("hr and recruitment", r"\bhr\b|recruit|hiring"),
            ("hospitality", r"restaurant|hotel|hospitality|salon|spa\b|gym"), ("logistics and travel", r"logistic|travel|transport")]
def industry_of(k):
    for name, rx in INDUSTRY:
        if re.search(rx, k): return name
    return ""

# 4. Theme and intent rules -----------------------------------------------------------------------
def theme_of(k):
    if re.search(r"\bcrm\b", k): return "crm"
    if re.search(r"\berp\b", k): return "erp"
    if re.search(r"proposal|quotation|invoice", k): return "docs"
    if re.search(r"receptionist|answering service|front desk", k): return "receptionist"
    if re.search(r"telecall", k): return "telecaller"
    if re.search(r"whatsapp", k): return "whatsapp"
    if re.search(r"calling agent|ai call|ai caller|phone|voice ?bot|voice agent|voice ai|ai voice|conversational ai voice|voice (based|enabled|assistant|chatbot|conversational)|chatbot voice|voice assistant", k): return "voice"
    if re.search(r"analytics|business intelligence|data analys|insight|dashboard|report", k): return "analytics"
    if re.search(r"agent|agentic", k): return "agents"
    if re.search(r"chat ?bot|conversational|\bbot\b|assistant|live chat|chat support", k): return "chatbot"
    if re.search(r"automation|workflow|\brpa\b|n8n|automatic|automated", k): return "automation"
    if re.search(r"develop|software|\bapp\b|application|integration|solution|consult|compan|agency|machine learning|generative|ai devs", k): return "ai-dev"
    return "ai-general"

PRICE = r"\b(cost|costs|price|prices|pricing|charges|rate|rates|budget|how much)\b"
LEARN = r"^what |^how |^why |\bwhat is\b|\bhow to\b|examples?|use cases?|benefits|guide|meaning|explained|\btypes\b|ideas|\bvs\b|versus|\bin (business|erp|crm|hr|healthcare|insurance|banking|retail|education)\b|\bfor (business|small business)\b|\bai and\b|\band ai\b|\brpa\b|driven|powered automation|ai business automation|for business automation|business process automation"
HIRE_NOUN = r"\b(company|companies|agency|agencies|services?|service provider|developers?|devs|development|consult\w*|solutions?|expert|experts|firm|partner|integration)\b"

def intent_of(k, theme, mkt):
    if re.search(PRICE, k): return "price"
    if re.search(r"\b(best|top|leading)\b", k) and not re.search(HIRE_NOUN, k): return "product"   # best-of lists of products
    if theme in ("crm", "erp", "docs"):
        if re.search(r"development|custom", k): return "hire"
        if re.search(r"\bin erp\b|\bwith ai\b|in crm", k): return "learn"
        return "product"
    if re.search(LEARN, k): return "learn"
    if re.search(r"customer (service|support)", k) and not re.search(r"compan|agency|development|developers?|consult|expert", k):
        return "product"
    if re.search(HIRE_NOUN, k):
        if theme == "agents" and re.search(r"^ai agents? for business", k): return "learn"
        return "hire" if mkt in ("KL", "IN", "UAE", "QA", "KSA", "OBK", "FOREIGN") else "hire-head"
    if re.search(r"\bcustom\b", k): return "hire-head"
    # product or tool searches; with a place they become choosing a vendor in that market
    return "vendor" if mkt in ("KL", "IN", "UAE", "QA", "KSA", "OBK") else "product"

OVR = {  # hand reads (reason in the comment)
 "ai agents for business": ("agents", "learn"),          # IT plan: learn (C6)
 "ai chatbot for business": ("chatbot", "learn"),        # IT plan: learn (C6)
 "business process automation": ("automation", "learn"), # IT plan override
 "ai in erp": ("erp", "learn"), "ai erp": ("erp", "learn"), "ai powered erp": ("erp", "learn"), "erp with ai": ("erp", "learn"),  # IT plan: learn (C7)
 "ai voice agent": ("voice", "product"), "ai calling agent": ("voice", "product"), "ai telecaller": ("telecaller", "product"),
 "ai receptionist": ("receptionist", "product"), "ai phone answering service": ("receptionist", "product"),
 "ai business analytics": ("analytics", "learn"), "whatsapp ai agent": ("whatsapp", "product"),  # analytics: SERP stage's DDG capture, 9 Oct, shows guides for business analysts
 "malayalam ai chatbot": ("chatbot", "product"), "malayalam voice bot": ("voice", "product"),
 "ai chatbot development": ("chatbot", "hire-head"), "ai voice agent development": ("voice", "hire-head"), "ai voice agent company": ("voice", "hire-head"),
 "ai agent development": ("agents", "hire-head"), "ai crm development": ("crm", "hire-head"), "custom ai crm": ("crm", "hire-head"),
 "ai erp development": ("erp", "hire-head"), "ai powered crm and erp": ("crm", "hire-head"), "ai powered business software": ("ai-dev", "hire-head"),
 "ai receptionist for clinics": ("receptionist", "product"), "ai receptionist for schools": ("receptionist", "product"),
 "ai proposal generator": ("docs", "product"), "ai automation platform": ("automation", "product"), "ai workflow automation": ("automation", "product"),
 "ai automation examples": ("automation", "learn"), "ai for business automation": ("automation", "learn"), "ai business automation": ("automation", "learn"),
 "ai automation": ("automation", "hire-head"), "ai and automation": ("automation", "hire-head"), "ai for automation": ("automation", "hire-head"),
 "ai in automation": ("automation", "hire-head"), "automation and ai": ("automation", "hire-head"), "ai & automation": ("automation", "hire-head"),
 "ai development": ("ai-dev", "hire-head"), "artificial intelligence development": ("ai-dev", "hire-head"),
 "ai software development": ("ai-dev", "hire-head"), "artificial intelligence software development": ("ai-dev", "hire-head"),
 "ai app development": ("ai-dev", "hire-head"), "ai application development": ("ai-dev", "hire-head"),
 "ai chatbot for customer service": ("chatbot", "product"), "chatbot customer service": ("chatbot", "product"),
 "customer support chat bot": ("chatbot", "product"), "ai customer service bot": ("chatbot", "product"), "ai chatbot for website": ("chatbot", "product"),
 "chatbot for website": ("chatbot", "product"), "chat bot for website": ("chatbot", "product"), "best chatbot for website": ("chatbot", "product"),
 "chatbot business": ("chatbot", "learn"), "chat bot whatsapp": ("whatsapp", "product"), "whatsapp chatbot": ("whatsapp", "product"),
 "whatsapp ai chatbot": ("whatsapp", "product"), "ai crm for real estate": ("crm", "product"), "artificial intelligence in crm": ("crm", "learn"),
 "chat bot pricing": ("chatbot", "price"), "ai development cost": ("ai-dev", "price"), "cost of developing ai": ("ai-dev", "price"),
 "ai chatbot development cost": ("chatbot", "price"), "real estate chat bot": ("chatbot", "product"), "hr chat bot": ("chatbot", "product"),
 "chatbots for education": ("chatbot", "learn"), "ai chatbot for ecommerce": ("chatbot", "product"), "ecommerce chat bot": ("chatbot", "product"),
 "ecommerce ai chatbot": ("chatbot", "product"), "best ecommerce chatbots": ("chatbot", "product"), "chatbot for retail": ("chatbot", "product"),
 "ai and automation in hr": ("automation", "learn"), "ai and rpa": ("automation", "learn"),
 "whatsapp chatbot development company": ("whatsapp", "hire-head"), "whatsapp chatbot service": ("whatsapp", "hire-head"),
 "n8n automation agency": ("automation", "hire-head"), "ai workflow automation agency": ("automation", "hire-head"),
 "ai consultant in kerala": ("ai-dev", "hire"), "ai assistant chatbot": ("chatbot", "product"),
 "ai chat support": ("chatbot", "product"), "chatbot companies": ("chatbot", "hire-head"), "companies with chatbots": ("chatbot", "hire-head"),
 "ai chatbot companies": ("chatbot", "hire-head"), "top chatbot companies": ("chatbot", "hire-head"), "conversational ai companies": ("chatbot", "hire-head"),
}

CHATBOT_BIZ = re.compile(r"cost|price|pricing|charges|website|web chat|webchat|customer (service|support)|support (chat ?bot|bot)|ai support|platform|maker|business|service|compan|development|custom|ecommerce|e-commerce|retail|shopify|wordpress|real estate|\bhr\b|education|educational|school|college|health|hospital|clinic|medical|bank|financ|insurance|telecom|lawyer|whatsapp|live chat|chat support|enterprise|lead generation|sales|marketing|cloud based|ai powered|ai based|ai enabled|conversational ai (platform|app|website|for|in|chatbot platform)|conversational (chatbot|bot|automation|intelligence software)|malayalam|hindi|arabic|faq|consult|expert|crm|erp")
AUTO_BIZ = re.compile(r"agency|company|companies|services?|platform|workflow|business|process automation|sales automation|email automation|document automation|contract automation|task automation|ai based automation|ai enabled automation|ai driven automation|ai powered automation|automation (using|with) ai|examples?|n8n|rpa|\bhr\b|healthcare|insurance|ai automation$|ai and automation$|ai for automation$|ai in automation$|automation and ai$|ai & automation$")
BRANDS = re.compile(r"\b(yellow|kore|zendesk|zia|servicenow|service now|service cloud|genesys|sap|ibm|twilio|slack|linkedin|meta|facebook|messenger|skype|line chat|snapchat|instagram|nvidia|aws|azure|deloitte|ada|aisera|aivo|avaamo|bold360|inbenta|liveperson|netomi|nuance|teneo|uniphore|moveworks|forethought|glia|heyday|imperson|juji|karakuri|laiye|meya|octane|proprofs|zowie|zwiz|certainly|brainshop|clova|cai|core ai|ruuh|amelia|automation anywhere|uipath|infosys|datarobot|olive|mulesoft|megvii|argo|subex|hubspot|motion ai|jasper|sparrow|lamda|lambda|deepmind|chinchilla|davinci|cleverbot|simsimi|jarvis|alice|anima|bloom|rose|sam|sense|syngi|anil|a1|ais|fpt|chad|disney|bbc|tesla|elon|musk|harry potter|vtuber|god|flamingo|sonic|transformers|gartner|google|microsoft|openal|b bot|rp|npl|marv)\b")
AIDEV_NOISE = re.compile(r"essay|expert system|development of (true |full )?artificial intelligence|the development of|with the development|rapid development|current development|economic development|for development africa|biased|biggest|best ai developers in the world|top ai developers|leading ai developers|companies developing ai|companies involved in ai|google developers|developers google|learning and development|machine learning and software development|conversation ai companies|ai application programming|ai app chat|ai chat app|conversation ai app|generative ai aws|google io|machine learning related|talk with ai app|talking ai app|^bot companies|learning bot company|chatbot service (client|desk)|chatbot self service")

def classify(k):
    sel = "it" if it_rx.search(k) else ("wide" if wide_rx.search(k) else ("net" if net_rx.search(k) else ""))
    if not sel: return None
    excl = ""
    if k not in KEEP_EVEN_IF and k not in OVR:
        for why, rx in EXCL:
            if rx.search(k): excl = why; break
    mkt = market_of(k)
    if k in OVR: theme, intent = OVR[k]
    else:
        theme = theme_of(k); intent = intent_of(k, theme, mkt)
    if not excl and k not in OVR and BRANDS.search(k):
        excl = "vendor or platform brand (navigational)"
    if not excl and k not in OVR and AIDEV_NOISE.search(k):
        excl = "research, news or general learning about AI"
    if not excl and k not in OVR and k not in KEEP_EVEN_IF and theme == "chatbot" and not CHATBOT_BIZ.search(k):
        excl = "chatbot trivia, consumer or brand search (no business wording)"
    if not excl and k not in OVR and k not in KEEP_EVEN_IF and theme == "automation" and not AUTO_BIZ.search(k):
        excl = "industrial, QA or generic automation (not business AI agents)"
    if not excl and theme == "ai-general":
        excl = "general AI term, not a buyer search for agents, chatbots or automation"
    if not excl and mkt == "FOREIGN":
        excl = "names a market we don't serve"
    return dict(keyword=k, selected_by=sel, theme=theme, intent=intent, market=mkt, lang=(re.search(LANG, k).group(0) if re.search(LANG, k) else ""),
                industry=industry_of(k), excluded=excl)

rows = []
for k, srcs in d.items():
    c = classify(k)
    if not c: continue
    c["sources"] = sorted(srcs.keys())
    rows.append(c)
json.dump(rows, open(OUT_JSON, "w"), ensure_ascii=False, indent=0)
cnt = collections.Counter((r["excluded"] or "KEPT") for r in rows)
print(len(rows), "phrases selected by the net;", sum(1 for r in rows if r["selected_by"] in ("it", "wide")), "by the widened regex;",
      sum(1 for r in rows if r["selected_by"] == "it"), "by the IT plan's regex")
for k, v in cnt.most_common(): print("  %4d  %s" % (v, k))
kept = [r for r in rows if not r["excluded"]]
print(collections.Counter((r["theme"], r["intent"]) for r in kept).most_common())
with open(OUT_CSV, "w", newline="") as f:
    w = csv.writer(f); w.writerow(["keyword", "selected_by", "theme", "intent", "market", "lang", "industry", "excluded", "sources"])
    for r in sorted(rows, key=lambda r: (bool(r["excluded"]), r["theme"], r["keyword"])):
        w.writerow([r["keyword"], r["selected_by"], r["theme"], r["intent"], r["market"], r["lang"], r["industry"], r["excluded"], "+".join(r["sources"])])
