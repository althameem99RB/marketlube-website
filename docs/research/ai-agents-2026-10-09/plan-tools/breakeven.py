"""IT17's build-or-subscribe arithmetic (assumptions marked in plan.md §5). Research only."""
BUILD = 200000          # ai-voice row, prices.ts (push 25): from ₹2 lakh
CARE = 10000            # care-sw row: software and AI care plan, from ₹10,000 a month
MONTHS = 24             # assumption: the build repaid over two years
r_build = {'native voice model (Gemini 3.8 Live + Plivo)': 5548 / 3000, 'separate parts (Sarvam + Gemini 3.5 Flash-Lite + Plivo)': 7383 / 3000}
r_sub = {'Ringg AI, ₹6 a connected minute, telephony included': 6.0, 'a ₹4 a minute plan (Edesy Ultra, telephony extra)': 4.0, 'Bolna, ₹5.52 a minute': 5.52}
fixed = CARE + BUILD / MONTHS
print(f"fixed a month with the build repaid over {MONTHS} months: care {CARE} + build {BUILD}/{MONTHS} = {fixed:.0f}")
for sn, rs in r_sub.items():
    for bn, rb in r_build.items():
        v = fixed / (rs - rb)
        v_care = CARE / (rs - rb)
        print(f"{sn:55s} vs build on {bn:55s}: build {rb:.2f}/min; break-even {v:,.0f} min a month ({v/3:,.0f} three-minute calls); after repayment {v_care:,.0f} min")
# monthly bills at 3,000 minutes (1,000 three-minute calls), facts.md §5.4 A
for name, bill in [('Ringg', 18499), ('Bolna', 16560), ('Edesy at ₹4 to ₹6', '12,000 to 18,000'), ('build, native', 5548), ('build, parts', 7383)]:
    print('3,000 min a month:', name, bill)
print('build all-in at 3,000 min with care and repayment: native', round(5548 + fixed), '; parts', round(7383 + fixed))
