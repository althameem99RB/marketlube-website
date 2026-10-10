#!/usr/bin/env python3
"""Markdown table of every post (live, push 22, push 23) for posts.md.

Usage: python3 -I posttable.py <dir> > table.md
"""
import json
import os
import sys

if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

d = sys.argv[1]
live = json.load(open(os.path.join(d, "sweep-live.json"), encoding="utf-8"))
fut = json.load(open(os.path.join(d, "sweep-future.json"), encoding="utf-8"))

ID = {
    "digital-marketing-cost-kerala": "A1", "website-development-cost-kerala": "A2", "branding-cost-india": "A3",
    "whatsapp-crm-guide": "A4", "real-estate-crm-kerala": "A5", "zoho-crm-vs-custom-crm": "A6",
    "click-to-whatsapp-ads-guide": "A7", "meta-ads-vs-google-ads-kerala": "A8", "cost-per-lead-benchmarks-india-uae": "A9",
    "local-seo-calicut-google-map-pack": "A10", "generative-engine-optimization-guide": "A11",
    "how-to-choose-digital-marketing-agency": "A12", "indian-brands-launch-uae": "A13", "ramadan-marketing-strategy": "A14",
    "real-estate-lead-generation-dubai": "A15", "short-form-video-formats-gulf": "A16", "clinic-marketing-kerala": "A17",
    "education-admission-marketing-kerala": "A18", "shopify-vs-woocommerce-india": "A19",
    "instagram-marketing-restaurants-kerala": "A20", "jewellery-wedding-season-marketing": "A21",
    "resort-direct-bookings-kerala": "A22", "packaging-design-kerala-gulf": "A23", "rebrand-vs-refresh": "A24",
    "freelancer-vs-agency-kerala": "B3", "digital-marketing-agencies-kerala": "B5",
    "custom-software-development-cost-india": "B11", "scalable-crm-lessons-xale": "B13", "custom-erp-vs-odoo-zoho": "B14",
    "ai-in-crm": "C1", "ai-lead-scoring": "C2", "whatsapp-ai-chatbot-business": "C3", "offline-conversion-tracking": "C4",
    "dpdp-compliance-checklist": "C5", "ai-agents-for-business": "C6", "ai-in-erp": "C7", "llm-integration-guide": "C8",
    "low-code-vs-custom-software": "C9", "pwa-vs-native-app": "C10", "how-to-choose-software-development-company": "C11",
    "digital-marketing-small-business-kerala": "C12", "meta-ads-updates": "C13", "landing-page-checklist": "C14",
    "track-ai-traffic-ga4": "C15", "llms-txt-guide": "C16", "seo-for-educational-institutions": "C17",
    "real-estate-video-marketing": "C18", "hotel-social-media-marketing": "C19", "how-to-start-a-food-brand": "C20",
    "fssai-labelling-requirements": "C21", "how-to-target-nris-facebook-ads": "C22", "uae-e-invoicing": "C23",
    "outsource-software-development-india-uae": "C24", "arabic-english-website-design": "C25",
    "ai-video-ads-vs-shoot": "C26", "corporate-video-ideas-kerala-businesses": "C27", "brand-guidelines-examples": "C28",
    "education-marketing-case-studies": "E1", "education-consultancy-marketing-strategy": "E2",
    "edtech-marketing-strategy-india": "E3", "education-marketing-calendar-kerala": "E4",
    "convert-enquiries-into-admissions": "E5", "coaching-centre-marketing-strategy": "E6",
    "saas-explainer-video-examples": "V1", "ai-automation-cost-india": "N3",
    "packaging-design-cost-india": "W1", "product-label-design": "W2", "fssai-packaging-regulations": "W3",
    "packaging-design-process": "W4", "food-packaging-design": "W5", "ecommerce-packaging-design": "W6",
    "website-redesign-seo-checklist": "W8", "website-maintenance-cost-india": "W9",
    "how-to-use-ai-in-business-operations": "CP1", "how-to-sell-fmcg-products-online": "CP2",
    "how-to-scale-a-service-business": "CP3", "how-to-scale-a-small-business": "CP4",
    "meta-ads-budget-per-day": "CP6", "meta-ads-audit-checklist": "CP7", "crm-implementation": "CP8",
    "digital-marketing-for-educational-institutions": "E7", "digital-marketing-for-schools": "E8",
    "how-to-market-a-training-institute": "E9", "digital-marketing-for-colleges": "E10",
    "social-media-marketing-for-educational-institutions": "E11",
}
DEMAND = {
    "product-label-design": "1K to 10K / 100 to 1K",
    "packaging-design-cost-india": "10 to 100 / 10 to 100",
    "fssai-packaging-regulations": "10 to 100 / 10 to 100",
    "saas-explainer-video-examples": "head \"saas explainer video\": 100 to 1K / 10 to 100",
    "edtech-marketing-strategy-india": "\"edtech marketing strategy\": 10 to 100 / 10 to 100",
    "education-consultancy-marketing-strategy": "\"study abroad marketing strategies\": 10 to 100 / 10 to 100",
    "education-admission-marketing-kerala": "\"admission marketing\": 10 to 100 / 10 to 100",
    "coaching-centre-marketing-strategy": "\"digital marketing for coaching classes\": 10 to 100 / 10 to 100",
    "digital-marketing-for-educational-institutions": "100 to 1K / 10 to 100",
    "digital-marketing-for-schools": "100 to 1K / 10 to 100",
    "how-to-market-a-training-institute": "10 to 100 / 10 to 100",
    "digital-marketing-for-colleges": "10 to 100 / 10 to 100 (\"digital marketing for universities\" 100 to 1K India)",
    "social-media-marketing-for-educational-institutions": "10 to 100 / 10 to 100",
    "digital-marketing-agencies-kerala": "singular \"best digital marketing agency in kerala\": 1K to 10K / 1K to 10K",
    "how-to-choose-digital-marketing-agency": "head \"digital marketing agency in kerala\": 1K to 10K / 1K to 10K",
    "scalable-crm-lessons-xale": "\"custom crm development\": 100 to 1K / 10 to 100",
    "ai-in-crm": "head \"ai crm\": 100 to 1K / 10 to 100",
    "ai-in-erp": "head \"ai erp\": 100 to 1K / 10 to 100",
}
FIX = {
    "A1": "F5 (its registry note)", "A2": "F5, F14", "A3": "F14 (optional), F19", "A4": "F1", "A5": "F14", "A6": "F14, F19", "A7": "F1", "A8": "F9, F14",
    "A9": "F8, F14", "A10": "F13, F14, F18", "A11": "F9, F16", "A12": "F11, W1", "A13": "", "A14": "F13, F15",
    "A15": "F1, F14", "A16": "F3, F4, F13, F14", "A17": "F13", "A18": "F1", "A19": "", "A20": "F14", "A21": "F13, F14",
    "A22": "F14", "A23": "", "A24": "", "B3": "F4, W5", "B5": "F12, W1, G1", "B11": "F14", "B13": "", "B14": "F19",
    "C1": "F19", "C2": "F7", "C3": "F14", "C4": "", "C5": "", "C6": "F14", "C7": "F19", "C8": "F14", "C9": "",
    "C10": "", "C11": "W2", "C12": "", "C13": "F6, F7, F8, F9", "C14": "", "C15": "F9", "C16": "F9", "C17": "F9",
    "C18": "", "C19": "F4, F6, F9", "C20": "", "C21": "W5", "C22": "F7, F8", "C23": "", "C24": "", "C25": "",
    "C26": "F3, F7", "C27": "F3, F7, F15", "C28": "", "E1": "F2, F6", "E2": "F2, F6, F7", "E3": "F3", "E4": "",
    "E5": "F9", "E6": "", "V1": "F3, F12, W4", "N3": "F14", "W1": "F12, F19", "W2": "F12", "W3": "F12, W5", "W4": "",
    "W5": "", "W6": "", "W8": "F9", "W9": "", "CP1": "F7, W5", "CP2": "", "CP3": "W5", "CP4": "W5", "CP6": "",
    "CP7": "F8", "CP8": "F7, W5", "E7": "", "E8": "", "E9": "", "E10": "", "E11": "",
}
ORDER = [k for k in ID]


def short(href):
    return href.replace("/services/", "svc:").replace("/industries/", "ind:").replace("/digital-marketing-agency-", "dma-")


print("| ID | Post | Live | Target query (front matter) | Planner, India / Kerala | First money link (word) | Posts linking in: now / after 21 to 23 | Posts it links | Case studies it links | Fixes |")
print("|---|---|---|---|---|---|---|---|---|---|")
for slug in ORDER:
    p = fut[slug]
    pid = ID[slug]
    is_live = slug in live
    when = "live" if is_live else (f"push 22, {int(p['date'][8:])} Oct" if pid.startswith("CP") or pid == "B3" else "push 23")
    now_in = len(live[slug]["in_posts"]) if is_live else "-"
    cs = sorted({l["href"][len("/case-studies/"):] for l in p["links"] if l["href"].startswith("/case-studies/")})
    fm = f"{short(p['first_money'])} ({p['first_money_word']})" if p["first_money"] else "none"
    if pid == "E1":
        fm += "; 155 with push 23's quick answer"
    outp = len({l["href"] for l in p["links"] if l["href"].startswith("/blog/")})
    print(f"| {pid} | `{slug}` | {when} | {p['keyword']} | {DEMAND.get(slug, 'not measured')} | {fm} | {now_in} / {len(p['in_posts'])} | {outp} | {', '.join(cs) or 'none'} | {FIX.get(pid, '') or '-'} |")
