import re, json, html, sys
facts = json.load(open(sys.argv[1]))
KER = r"Kochi|Cochin|Kozhikode|Calicut|Thiruvananthapuram|Trivandrum|Thrissur|Kannur|Malappuram|Kollam|Kottayam|Palakkad|Alappuzha|Infopark|Technopark|Kakkanad|Cyberpark|Ernakulam|Kerala"
IND = r"Bengaluru|Bangalore|Mumbai|New Delhi|Delhi|Gurugram|Gurgaon|Noida|Pune|Hyderabad|Chennai|Ahmedabad|Kolkata|Jaipur|Indore|Coimbatore|Surat|Chandigarh|Mohali|Lucknow|Bhopal|Nagpur|Vadodara"
GULF = r"Dubai|Abu Dhabi|Sharjah|Ajman|Doha|Qatar|Riyadh|Jeddah|Saudi|Muscat|Oman|Bahrain|Kuwait|DIFC|Meydan|UAE"
def text_of(s):
    s = re.sub(r"(?is)<(script|style|noscript|svg|template)[^>]*>.*?</\1>", " ", s)
    s = re.sub(r"(?s)<[^>]+>", " ", s)
    return re.sub(r"\s+", " ", html.unescape(s))
for u, f in facts.items():
    try:
        s = open(f["file"], encoding="utf-8", errors="replace").read()
    except Exception:
        continue
    t = text_of(s)
    tail = t[int(len(t) * 0.75):]
    addr = []
    for m in re.finditer(r"(?i)(address|head ?office|headquarter(?:s|ed)?|registered office|our office|located in|based in|office:)", t):
        addr.append(t[m.start(): m.start() + 140])
    f["region_hints"] = {
        "kerala_mentions": len(re.findall(KER, t)), "kerala_in_footer": sorted(set(re.findall(KER, tail)))[:6],
        "india_city_in_footer": sorted(set(re.findall(IND, tail)))[:6], "gulf_in_footer": sorted(set(re.findall(GULF, tail)))[:6],
        "plus91": len(re.findall(r"\+91[\s-]?\d", t)), "plus971": len(re.findall(r"\+971[\s-]?\d", t)), "kerala_pin": len(re.findall(r"\b6[789]\d{4}\b", t)),
        "address_snippets": addr[:3],
    }
json.dump(facts, open(sys.argv[1], "w"), indent=1, ensure_ascii=False)
print("ok", len(facts))
