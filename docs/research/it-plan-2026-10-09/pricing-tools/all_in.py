L = lambda n, p: n * p * 36
def r(x): return round(x / 1e5, 2)
host = {10: 5000, 25: 8000, 50: 11000}
def custom(b, n, s): return b + 3 * s * b + 36 * host[n]
print("CRM all-in (lakh)")
zset = {10: (0.5e5, 3e5), 25: (1e5, 4e5), 50: (1.5e5, 5e5)}
zsup = {10: (0.5e5, 2e5), 25: (1e5, 3e5), 50: (1.5e5, 4e5)}
for n in (10, 25, 50):
    lic = L(n, 1400)
    lo = lic + zset[n][0] + zsup[n][0]; hi = lic + zset[n][1] + zsup[n][1]
    print(n, "Zoho Pro lic", r(lic), "all-in", r(lo), "to", r(hi), "| custom 5L", r(custom(5e5, n, .15)), "to", r(custom(5e5, n, .20)), "| custom 2L", r(custom(2e5, n, .15)), "to", r(custom(2e5, n, .20)))
print("ERP all-in (lakh)")
impl = {10: (1.5e5, 4e5), 25: (4e5, 15e5), 50: (4e5, 15e5)}
for n in (10, 25, 50):
    for name, p in (("Odoo Std", 725), ("Odoo Custom", 1350)):
        lic = L(n, p)
        lo = lic + impl[n][0] + 3 * 0.15 * impl[n][0]
        hi = lic + impl[n][1] + 3 * 0.20 * impl[n][1]
        print(n, name, "lic", r(lic), "all-in", r(lo), "to", r(hi))
    print(n, "Zoho ERP Std lic", r(L(n, 999)), "Zoho One AE lic", r(L(n, 1250)), "Zoho One Flex lic", r(L(n, 3500)))
    print(n, "custom ERP 12L", r(custom(12e5, n, .15)), "to", r(custom(12e5, n, .20)))
print("Year 4 run-rate (lakh/yr)")
for n in (10, 25, 50):
    cust_lo = host[n] * 12 + 0.15 * 12e5; cust_hi = host[n] * 12 + 0.20 * 12e5
    print(n, "custom ERP", r(cust_lo), "to", r(cust_hi), "| Odoo Std lic", r(n*725*12), "| Odoo Custom lic", r(n*1350*12), "| Zoho One AE", r(n*1250*12), "| Zoho CRM Pro", r(n*1400*12), "| custom CRM 5L", r(host[n]*12 + .15*5e5), "to", r(host[n]*12 + .2*5e5))
print("Odoo first-year discount effect (20% off year one for initial users)")
for n in (10, 25, 50):
    for p in (725, 1350):
        print(n, p, "3-yr list", r(L(n, p)), "with year-one discount", r(L(n, p) - n * p * 12 * 0.2))
