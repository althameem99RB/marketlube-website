import csv, re, sys
KP = "/Users/althameem/Marketlube website/docs/research/keyword-planner"
IT_RX = r"\bai (automation|agents?|development|developers?|chatbots?|crm|erp|receptionists?|voice|integration|calling)\b|\bai[- ]powered (crm|erp|business)|chatbot|voice agent|receptionist|telecaller|workflow automation"
WIDE = IT_RX + r"|\bagents?\b|\bagentic\b|chat ?bots?\b|\bbots?\b|voice ?bots?|voice ai|\bvoice assistant|conversational|receptionist|telecall|\bassistants?\b|ai for business|ai (in|for) (small )?business|\bai[- ]?(tools?|solutions?|services?|software|company|companies|consult\w*|analytics|caller|call|calls|calling|sales|customer|support|assistant|integration|implementation|platform|app|apps|application|applications|employee|workforce|automation|agency|agencies|developer|developers|development|engineer|engineers|model|models|chat|powered|based)\b|artificial intelligence|machine learning|\bllm\b|\bgpt\b|chatgpt|chat gpt|generative ai|\bgen ?ai\b|\brag\b|n8n|zapier|\brpa\b|process automation|business automation|automation (agency|company|companies|services?|solutions?|tools?|software|platform)|ivr\b|virtual assistant|whatsapp (bot|ai|automation)"
rx = re.compile(WIDE)
def load(path):
    return list(csv.DictReader(open(path, encoding='utf-8')))
v708 = load(KP + "/2026-10-09-it/volumes-708.csv")
r2 = load(KP + "/2026-10-09-it-round2/volumes-round2.csv")
disc = load(KP + "/2026-10-09-it/discover-ideas.csv")
a = [r for r in v708 if rx.search(r['keyword'])]
b = [r for r in r2 if rx.search(r['phrase'])]
c = [r for r in disc if rx.search(r['keyword'])]
print('708 AI rows', len(a)); print('r2 AI rows', len(b)); print('disc AI rows', len(c))
for r in a: print('708|', r['keyword'], '|', r['group'], r['service'], '|', r['india'], r['kerala'], r['uae'], r['qatar'], r['saudi'], r['obk'], '| bid', r['india_bid_hi'], r['uae_bid_hi'])
