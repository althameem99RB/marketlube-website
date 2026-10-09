"""3-year cost of a custom CRM or ERP against Odoo and Zoho licences.
All licence prices: list, billed yearly, per user per month, before tax,
read on 9 Oct 2026 from the vendors' own pages or price data (see pricing.md).
"""
USERS = [10, 25, 50]
MONTHS = 36

def lakh(x):
    return f"₹{x/1e5:.2f} lakh"

def aed(x):
    return f"AED {x:,.0f}"

# ---------- INR ----------
inr_lic = {
    "Odoo One App Free (one app, e.g. CRM only)": 0,
    "Odoo Standard (all apps, no custom modules)": 725,
    "Odoo Custom (Studio, custom code, API)": 1350,
    "Zoho CRM Standard": 800,
    "Zoho CRM Professional": 1400,
    "Zoho CRM Enterprise": 2400,
    "Zoho ERP Standard (min 5 users)": 999,
    "Zoho ERP Premium": 2499,
    "Zoho One All-Employee (every employee)": 1250,
    "Zoho One Flexible": 3500,
}
host_inr = {10: 5000, 25: 8000, 50: 11000}
print("== INR licences over 36 months (users x price x 36) ==")
for k, p in inr_lic.items():
    row = [f"{n} x {p:,} x 36 = {lakh(n*p*MONTHS)}" for n in USERS]
    print(k, "|", " | ".join(row))

def custom(build, n, s, host):
    return build + 3 * s * build + MONTHS * host[n]

for label, build in [("Custom CRM build 5 lakh", 5e5), ("Custom ERP build 12 lakh", 12e5), ("Custom CRM build 2 lakh (focused)", 2e5)]:
    print(f"== {label}: build + 3 yrs support (15% / 20%) + 36 months hosting ==")
    for n in USERS:
        lo = custom(build, n, 0.15, host_inr)
        hi = custom(build, n, 0.20, host_inr)
        print(n, f"hosting {host_inr[n]:,}/mo = {lakh(MONTHS*host_inr[n])};",
              f"support 3x15% = {lakh(3*0.15*build)}, 3x20% = {lakh(3*0.20*build)};",
              f"total {lakh(lo)} to {lakh(hi)}")

print("== Break-even build (INR): build at which custom 3-yr cost = licences alone ==")
for k, p in inr_lic.items():
    if p == 0:
        continue
    out = []
    for n in USERS:
        L = n * p * MONTHS
        H = MONTHS * host_inr[n]
        b_lo = (L - H) / (1 + 3 * 0.20)  # pessimistic for custom
        b_hi = (L - H) / (1 + 3 * 0.15)  # optimistic for custom
        out.append(f"{n}: {lakh(max(b_lo,0))} to {lakh(max(b_hi,0))}")
    print(k, "|", " | ".join(out))

# ---------- AED ----------
aed_lic = {
    "Zoho CRM Standard": 51,
    "Zoho CRM Professional": 84,
    "Zoho CRM Enterprise": 146,
    "Zoho One All-Employee": 135,
    "Zoho One Flexible": 329,
}
host_aed = {10: 200, 25: 300, 50: 400}
print("== AED licences over 36 months ==")
for k, p in aed_lic.items():
    row = [f"{n} x {p} x 36 = {aed(n*p*MONTHS)}" for n in USERS]
    print(k, "|", " | ".join(row))
for label, build in [("Custom CRM AED 25,000", 25000), ("Custom ERP AED 60,000", 60000), ("Custom CRM AED 10,000 (focused)", 10000)]:
    print(f"== {label} ==")
    for n in USERS:
        lo = custom(build, n, 0.15, host_aed)
        hi = custom(build, n, 0.20, host_aed)
        print(n, f"hosting {host_aed[n]}/mo = {aed(MONTHS*host_aed[n])}; support {aed(3*0.15*build)} to {aed(3*0.2*build)}; total {aed(lo)} to {aed(hi)}")
print("== Break-even build (AED) ==")
for k, p in aed_lic.items():
    out = []
    for n in USERS:
        L = n * p * MONTHS
        H = MONTHS * host_aed[n]
        out.append(f"{n}: {aed(max((L-H)/1.6,0))} to {aed(max((L-H)/1.45,0))}")
    print(k, "|", " | ".join(out))

# Odoo (UNVERIFIED third-party USD figures, for sensitivity only)
print("== Odoo UAE sensitivity (UNVERIFIED: oec.sh tracker, USD list 16.90 / 32.00) at 3.6725 ==")
for k, usd in [("Odoo Standard", 16.90), ("Odoo Custom", 32.00)]:
    row = [f"{n}: USD {n*usd*MONTHS:,.0f} = {aed(n*usd*MONTHS*3.6725)}" for n in USERS]
    print(k, "|", " | ".join(row))
