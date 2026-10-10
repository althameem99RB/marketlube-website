"""Year-1 scenarios for the pages buildable now (hub, W7, strategy post), from data/forecast-rows.csv.
Assumptions (all labelled in demand.md section 7): hub ranks from Feb 2027 (9 months in Nov 2026 to Oct 2027), posts from Mar 2027 (8 months);
positions: likely = hub #10 in India and Qatar/Saudi/OBK, beyond page 1 in the UAE (0.2%); good = hub #5 in India and the GCC, #10 in the UAE;
posts #10 likely, #5 good. CTR: #5 2.7%, #10 0.8% (AWR, July 2026, US unbranded). Enquiries: page 1.5/3.5/8%, post 0.2/0.6/1.5%.
Clients: 1 in 10 to 3 in 10 enquiries."""
import csv, os, sys, collections
P = sys.argv[1]
rows = list(csv.DictReader(open(os.path.join(P, "data", "forecast-rows.csv"), encoding="utf-8")))
vol = collections.defaultdict(float)
for r in rows:
    vol[(r["owner"], r["market"], "low")] += float(r["low"]); vol[(r["owner"], r["market"], "mid")] += float(r["mid"]); vol[(r["owner"], r["market"], "high")] += float(r["high"])
CTR = {"#5": 0.027, "#10": 0.008, "beyond": 0.002}
ENQ = {"page": {"low": 0.015, "mid": 0.035, "high": 0.08}, "post": {"low": 0.002, "mid": 0.006, "high": 0.015}}
GCC = ["qatar", "saudi", "obk"]
def hub_clicks(case, v):
    pos_in = "#10" if case == "likely" else "#5"
    pos_ae = "beyond" if case == "likely" else "#10"
    c = vol[("hub", "india", v)] * CTR[pos_in] + sum(vol[("hub", m, v)] for m in GCC) * CTR[pos_in] + vol[("hub", "uae", v)] * CTR[pos_ae]
    return c * 9
def post_clicks(case, v):
    pos = "#10" if case == "likely" else "#5"
    return sum(vol[(o, m, v)] for o in ("W7 post", "strategy post") for m in ["india", "uae"] + GCC) * CTR[pos] * 8
for case in ("likely", "good"):
    hc = {v: hub_clicks(case, v) for v in ("low", "mid", "high")}
    pc = {v: post_clicks(case, v) for v in ("low", "mid", "high")}
    enq_mid = hc["mid"] * ENQ["page"]["mid"] + pc["mid"] * ENQ["post"]["mid"]
    enq_lo = hc["low"] * ENQ["page"]["low"] + pc["low"] * ENQ["post"]["low"]
    enq_hi = hc["high"] * ENQ["page"]["high"] + pc["high"] * ENQ["post"]["high"]
    print(f"{case}: hub clicks {hc['mid']:.0f} (low {hc['low']:.0f}, high {hc['high']:.0f}); post clicks {pc['mid']:.0f}; "
          f"enquiries {enq_mid:.1f} (range {enq_lo:.1f} to {enq_hi:.1f}); clients {enq_mid*0.1:.1f} to {enq_mid*0.3:.1f}")
    # share by market for the hub (mid)
    pos_in = "#10" if case == "likely" else "#5"; pos_ae = "beyond" if case == "likely" else "#10"
    by = {"india": vol[("hub", "india", "mid")] * CTR[pos_in] * 9, "gcc ex-uae": sum(vol[("hub", m, "mid")] for m in GCC) * CTR[pos_in] * 9,
          "uae": vol[("hub", "uae", "mid")] * CTR[pos_ae] * 9}
    print("   hub clicks by market:", {k: round(v) for k, v in by.items()}, "enquiries by market:", {k: round(v * 0.035, 1) for k, v in by.items()})
