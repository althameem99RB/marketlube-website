"""IT17's build-or-subscribe model, revision 2 (Critic: proof 13): every plan compared all-in, with a phone line.
Research only. Inputs: plan-tools/breakeven.py and facts.md §5.1 to §5.4 (read 9 Oct 2026; Rs 96.6149 a dollar).
- Build: the ai-voice row (from Rs 2 lakh) repaid over 24 months (assumption) + the care plan's Rs 10,000 floor a month.
- Build running cost per minute at 3,000 minutes a month (facts §5.4 A): native voice Rs 5,548 / 3,000; separate parts
  Rs 7,383 / 3,000. Both already include Plivo telephony (Rs 0.38 a minute), one Plivo number and the A2P charge.
- A plan whose page doesn't include a phone line gets Plivo's Rs 0.38 a minute added (our assumption, labelled), or the
  vendor's own published telephony where it gives one (Edesy: $0.07 a minute on pay as you go).
"""
FIXED = 10000 + 200000 / 24
CARE = 10000
BUILD = {"native": 5548 / 3000, "parts": 7383 / 3000}
USD = 96.6149
PLIVO = 0.38
PLANS = [
    ("Ringg AI Rs 6 a connected minute, telephony included", 6.0),
    ("Bolna Rs 5.52, if its rate includes a phone line (confirm on the day)", 5.52),
    ("Bolna Rs 5.52 + Plivo Rs 0.38, if it doesn't", 5.52 + PLIVO),
    ("Rs 4 plan (Edesy Ultra) + Plivo Rs 0.38 (our assumption)", 4.0 + PLIVO),
    ("Rs 4 plan + Edesy's own published telephony $0.07", 4.0 + 0.07 * USD),
    ("Rs 3 plan (NextGen's upper rate), phone line included (unknown)", 3.0),
    ("Rs 3 plan + Plivo Rs 0.38", 3.0 + PLIVO),
    ("Rs 2 plan (Voicense), phone line included (unknown)", 2.0),
    ("Rs 2 plan + Plivo Rs 0.38", 2.0 + PLIVO),
]
def be(fixed, rate, rb):
    return None if rate <= rb else fixed / (rate - rb)
fmt = lambda v: "never" if v is None else f"{v:,.0f}"
print(f"fixed a month: care {CARE:,} + build 200,000 / 24 = {FIXED:,.0f}; build per minute: native {BUILD['native']:.3f}, parts {BUILD['parts']:.3f}")
for name, rate in PLANS:
    a = [be(FIXED, rate, rb) for rb in BUILD.values()]
    b = [be(CARE, rate, rb) for rb in BUILD.values()]
    print(f"{name:72s} Rs {rate:5.2f}/min  break-even native {fmt(a[0]):>8s}  parts {fmt(a[1]):>8s} min a month;  after repayment {fmt(b[0])} / {fmt(b[1])}")
