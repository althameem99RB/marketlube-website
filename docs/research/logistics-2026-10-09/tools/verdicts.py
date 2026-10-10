"""Measured verdicts per cluster, written after the logistics Keyword Planner run (9 Oct 2026, 13:18 to 13:37 IST).

verdict = how the hypothesis written before the run fared ("held", "failed", "partly held", "not tested").
measured = what the Planner showed (bands are monthly averages, Sep 2025 to Aug 2026, Google only).
decision = what the page plan does with it. owner = the one page that owns the cluster's queries.
"HUB" = the proposed logistics industry page, /industries/logistics (needs an IndustrySlug; planner's call).
"""

HUB = "/industries/logistics (proposed hub; needs a 'logistics' IndustrySlug and ZAJEL filed under it)"

VERDICTS = {
    "MKT-HUB": dict(
        verdict="partly held (India as predicted except 'logistics company marketing', which has no data; the UAE has more pools than predicted)",
        measured="India: 'logistics marketing' 100-1K (comp 1, no bid: mixed with students and jobs) and 8 hire wordings at 10-100, led by 'digital marketing for logistics companies' (bid Rs 70 to 300, the only one with data in India, Kerala, the UAE and Oman+Bahrain+Kuwait) and 'logistics marketing agency' (Medium competition, bid Rs 71 to 150). UAE: 9 wordings at 10-100 (7 clean hire wordings plus 'logistics marketing' and 'logistics digital marketing'), none above; 'logistics marketing agency' and 'digital marketing for logistics' had no searches in the latest month. 'logistics company marketing' and 'logistics advertising agency' no data anywhere",
        decision="Build one hub page. The demand rule passed (3 or more hire pools at 10-100 in one market) in India and in the UAE, but every pool is small: title and H1 on 'digital marketing for logistics companies', 'logistics marketing agency' in the capsule and meta, no place in the title",
        owner=HUB),
    "MKT-UAE": dict(
        verdict="held (no data for every UAE-named wording)",
        measured="All 10 UAE-named marketing wordings ('logistics marketing agency in dubai', '... in uae', 'digital marketing for logistics companies in dubai', ...) have no data in all six locations; Google's autocomplete knows none of them",
        decision="No UAE-named page, title or H1. UAE buyers type the no-place wordings (9 at 10-100 in the UAE location), so the hub serves them; Dubai, ZAJEL and UAE hours go in the capsule, proof and FAQs. SEO-KEYWORDS rule 4 is not triggered: there is no measurable Dubai-named logistics intent to hand to marketlube.ae",
        owner=HUB + " (body, proof, FAQ)"),
    "MKT-IN": dict(verdict="held (no data)", measured="All 5 India-named wordings: no data anywhere",
                   decision="India named once in the capsule; no 'in India' heading", owner=HUB),
    "MKT-KL": dict(verdict="held (no data)", measured="All 5 Kerala-named wordings: no data anywhere. Trends, Kerala (2021-10 to 2025-10): logistics jobs 54, logistics company 35, logistics course 33, logistics marketing 1.1",
                   decision="Never 'Kerala' beside 'logistics' in a title, H1 or meta: in Kerala the word means jobs and courses", owner="none"),
    "MKT-GCC": dict(verdict="held (no data)", measured="'logistics marketing agency in qatar' and '... in saudi arabia': no data", decision="Nothing", owner="none"),
    "MKT-SEO": dict(
        verdict="held, with one surprise ('seo for courier companies' 10-100 in India)",
        measured="'seo for logistics companies' 10-100 in India, Kerala and the UAE (UAE latest month 0); 'logistics seo' 10-100 in India, Kerala and the UAE; 'seo for courier companies' 10-100 in India; 'seo for freight forwarders' and every place form no data",
        decision="One hub H2 on SEO for logistics and courier companies, with zajel.com's page-per-service build as the example and no ranking claim until ZAJEL has dated rankings; no post (nothing at 100-1K)",
        owner=HUB + " (H2); /services/seo keeps 'seo company kerala'"),
    "MKT-PPC": dict(verdict="held (no data)", measured="'google ads for logistics companies', 'ppc for logistics companies' and place forms: no data",
                    decision="One hub line; /services/performance-marketing keeps the generic intent", owner=HUB + " (line)"),
    "MKT-SOCIAL": dict(
        verdict="held",
        measured="'social media marketing for logistics companies' 10-100 in India, Kerala and Oman+Bahrain+Kuwait, 0-10 in the UAE; every LinkedIn wording and every place form no data",
        decision="One hub H2 (social and LinkedIn together: LinkedIn for B2B shippers, Instagram and Meta for consumer couriers and cargo)",
        owner=HUB + " (H2)"),
    "MKT-LEADS": dict(
        verdict="held for the measured wordings; the H2 rule failed (one pool, not two)",
        measured="'logistics lead generation' 10-100 in India (bid Rs 93 to 599, the highest bid in the logistics set) and the UAE (latest month 0); freight forwarder and place forms no data; 'lead generation for logistics companies' not measured",
        decision="A hub FAQ, not an H2; measure 'lead generation for logistics companies' in round 2",
        owner=HUB + " (FAQ)"),
    "BUY-FREIGHT": dict(
        verdict="partly held (India lower than predicted)",
        measured="'freight forwarding marketing' 10-100 in India and Kerala, 0-10 in the UAE; 'marketing freight forwarding' (Discover) 10-100 in India and the UAE; 'marketing for freight forwarders', 'digital marketing for freight forwarders' and every Dubai/UAE form no data",
        decision="A hub paragraph for forwarders; no nested buyer page (0 forwarder case studies against a gate of 2)",
        owner=HUB + " (paragraph)"),
    "BUY-COURIER": dict(
        verdict="held (no searchable demand)",
        measured="'courier company marketing', 'digital marketing for courier companies' and the Dubai/UAE forms: no data; 'courier service digital marketing (agency)' 0-10 in India",
        decision="Still the hub's first buyer section, because the proof is a courier (ZAJEL); courier demand is carried by 'seo for courier companies', 'courier website design' and 'courier app development', which other sections own",
        owner=HUB + " (lead section)"),
    "BUY-CARGO": dict(
        verdict="held (no data)",
        measured="'cargo company marketing', 'digital marketing for cargo companies' and the Dubai/UAE forms: no data anywhere. Their customers' side (Trends, UAE, 2021-10 to 2025-10): 'cargo to india' 52 and 'courier to india' 52 against 'cargo to kerala' 0.5 (one request, 0-100 scale); 'cargo to india' peaks in July (66) and March (61), lowest in September (42)",
        decision="No search target. Door-to-door cargo firms are reached by outreach, LinkedIn and Meta ads with the hub as the landing page; a hub paragraph explains what their customers search and when (first-party Trends read), never naming a cargo client we don't have",
        owner=HUB + " (paragraph); outreach"),
    "BUY-SHIPPING": dict(
        verdict="partly failed (lower than predicted)",
        measured="'shipping company marketing', 'digital marketing for shipping companies' and the UAE forms: no data; 'marketing for shipping companies' not measured",
        decision="One hub line at most; measure 'marketing for shipping companies' in round 2", owner=HUB + " (line)"),
    "BUY-TRANSPORT": dict(
        verdict="held",
        measured="'trucking company marketing' 10-100 in India and Saudi Arabia (a North American wording in its completions); 'transport company marketing' and its UAE forms no data",
        decision="One hub line", owner=HUB + " (line)"),
    "BUY-MOVERS": dict(
        verdict="held for the UAE place forms; India's packers-and-movers wordings not tested",
        measured="'moving company marketing' 10-100 in all six locations (UAE High competition, rose from 0); 'movers and packers marketing' and every Dubai/UAE form no data; 'packers and movers leads', '... website', '... seo' and 'digital marketing for packers and movers' were not in the run",
        decision="No target and no section: no movers client is on file. Round 2 measures the four packers-and-movers wordings, in case a movers client comes",
        owner="none"),
    "BUY-WAREHOUSE": dict(
        verdict="failed (demand exists)",
        measured="'3pl marketing' 10-100 in India, Kerala, the UAE, Qatar and Saudi Arabia; 'warehouse company marketing' no data",
        decision="One hub line on warehousing and 3PL; zajel.com's warehousing page is the example", owner=HUB + " (line)"),
    "BUY-CUSTOMS": dict(verdict="not tested", measured="No customs-broker marketing phrase was in the run",
                        decision="Nothing now; ZAJEL's customs portal stays on the software page and the case study. Round 2 measures 'customs clearance website' and 'customs broker marketing'",
                        owner="none"),
    "WEB-HIRE": dict(
        verdict="held",
        measured="UAE: 'logistics website design', 'logistics company website design' (latest month 0), 'website for logistics company', 'logistics web design agency', 'courier website design' (latest month 0), 'cargo website design' and 'transport company website design' all 10-100. India: the same seven at 10-100 ('logistics company website design' bid Rs 23 to 72; 'website for logistics company' one Planner pool with 'logistics company website', falling: 3-month and YoY -90%). 'logistics website development company', 'freight forwarder website design', 'shipping company website design', 'courier company website development' no data",
        decision="A hub H2 on websites for logistics companies (hire wordings: 'logistics web design agency', 'logistics company website design', 'website for logistics company'), the web pillar's Gulf FAQ naming zajel.com, and W7 for 'logistics website design' itself (its page 1 is galleries and templates). No separate logistics web page: 1 logistics site build against a gate of 3",
        owner=HUB + " (H2); W7 owns 'logistics website design'; /services/web-development (FAQ)"),
    "WEB-UAE": dict(
        verdict="held (no data)",
        measured="All 20 UAE-named website wordings, Abu Dhabi and Sharjah included, have no data in all six locations; autocomplete knows none",
        decision="No UAE-named web page or wording on .in or .ae; the UAE web demand that exists is for the no-place wordings above",
        owner="none"),
    "WEB-IN": dict(verdict="held (no data)", measured="All 6 India- and Kerala-named website wordings: no data",
                   decision="Nothing", owner="none"),
    "WEB-GCC": dict(verdict="held (no data)", measured="Qatar and Saudi forms: no data", decision="Nothing", owner="none"),
    "WEB-LEARN": dict(
        verdict="partly tested; W7's rule met",
        measured="'best logistics websites' and 'top logistics websites' (Discover) 10-100 in India and the UAE; 'logistics website features' no data; 'logistics website design ideas' and 'logistics website examples' not measured",
        decision="W7 ships (two pools at 10-100), with 'logistics website design' (10-100 in all six locations) as its primary keyword",
        owner="W7 'logistics-website-design' (wave 3 plan)"),
    "WEB-TEMPLATE": dict(verdict="partly tested", measured="'flutter logistics app' 10-100 in India and the UAE; 'logistics website wordpress' 10-100 in India; 'logistics website template' not measured",
                         decision="Skip", owner="none"),
    "WEB-NAV": dict(
        verdict="held",
        measured="'logistics website' 100-1K in India (one Planner pool with 'website for logistics' and 'logistic web': bid Rs 20 to 46) and 10-100 in every other location, with the only UAE bid among the 184 phrases (Rs 62 to 170); Trends' top related query for it is 'logistics website template'",
        decision="Not a target (people looking for a company's site, templates, a few owners). W7 uses the phrase naturally",
        owner="none (W7 in passing)"),
    "APP-HIRE": dict(
        verdict="partly held ('logistics app development company' higher than predicted, 'delivery app development' lower)",
        measured="'logistics app development company' 100-1K in India (no bid in any market), 10-100 in Kerala, the UAE and Saudi Arabia; 'logistics app development' (bid Rs 79 to 205), 'logistics mobile app development' (bid Rs 87 to 292), 'courier app development' (bid Rs 22 to 167), 'delivery app development' (bid Rs 29 to 161) and 5 more Discover wordings 10-100 in India; most also 10-100 in the UAE, several with no searches in the latest month; 'last mile delivery app development' no data",
        decision="A logistics and courier section on /services/app-development with the ZAJEL app (designed, development supported). A logistics app page waits for 3 logistics app builds (1 today)",
        owner="/services/app-development (section; push 25 owns the page until it merges)"),
    "APP-UAE": dict(verdict="failed (no data, against 10-100 predicted)", measured="All 6 Dubai/UAE app wordings: no data",
                    decision="No logistics app page on marketlube.ae; nothing on .in", owner="none"),
    "APP-IN": dict(verdict="failed (no data, against 10-100 predicted)", measured="'logistics app development company in india' and '... in kerala': no data",
                   decision="One line on the app page", owner="/services/app-development (line)"),
    "SW-HIRE": dict(
        verdict="held (the IT run's 100-1K repeated)",
        measured="'logistics software development company' 100-1K in India (bid Rs 67 to 415), 10-100 in Kerala, the UAE, Saudi Arabia and Oman+Bahrain+Kuwait; 'freight forwarding software development' 10-100 in India and Saudi Arabia (High competition); 'software application development for logistics' 10-100 in India; the IT run of 8 Oct had 'logistics software development' and '... services' at 100-1K in India too (bid up to Rs 919); courier-management, shipment-tracking and logistics ERP development wordings no data",
        decision="A logistics heading on /services/custom-software-development with ZAJEL's customs portal (push 26 or later: push 25 owns that copy). With the app rows this is the vertical's largest hire demand; a 'logistics software and app development' page opens only at 3 logistics builds counted as distinct clients (1 today)",
        owner="/services/custom-software-development (heading)"),
    "SW-UAE": dict(verdict="failed (no data, against 10-100 predicted)", measured="All 10 Dubai/UAE software wordings: no data",
                   decision="No logistics software page on marketlube.ae", owner="none"),
    "SW-IN": dict(verdict="failed (no data, against 10-100 predicted)", measured="India and Kerala forms: no data", decision="Nothing", owner="none"),
    "BUILD-COST": dict(
        verdict="partly tested; IT1's rule met",
        measured="'logistics app development cost' and 'logistics mobile app development cost' (Discover) 10-100 in India and the UAE; the delivery, courier and software cost wordings not measured",
        decision="A courier and logistics section in IT1 (app development cost in India) with our published app price and the ZAJEL app as a scope example; no post of its own",
        owner="IT1 'app-development-cost-india' (push 25, cut 2)"),
    "SW-PRODUCT": dict(
        verdict="not in this run; the IT run of 8 Oct measured it",
        measured="IT run: 'logistics software', 'courier management software', 'delivery management software', 'freight forwarding software', 'logistics management software', 'logistics erp', 'crm for logistics' 100-1K each in India; 10-100 in the UAE (bids up to Rs 1,110)",
        decision="Skip as targets (vendors and lists hold page 1). Read as context: people shopping for logistics software outnumber people looking for a logistics agency in India",
        owner="none"),
    "DELIVERY-OTHER": dict(verdict="not tested", measured="Food, grocery and medicine delivery apps: not in the run", decision="Out of scope", owner="none"),
    "BRAND-HIRE": dict(
        verdict="failed in the UAE (some demand), partly held in India ('logistics branding' higher than predicted)",
        measured="'logistics branding' (Discover) 100-1K in India (YoY +900%, comp 2, no bid: ideas and logos mixed in), 10-100 in the UAE; 'logistics company branding' 10-100 in India, Kerala, the UAE, Saudi Arabia and Oman+Bahrain+Kuwait (several with no searches in the latest month); 'logistics branding agency', 'logistics creative agency' and every Dubai/UAE form no data",
        decision="A hub H2 on brand and creative (two pools at 10-100), proof as published: ZAJEL's creatives and AI film (reported), never ZAJEL's logo or identity; company profiles and brochures named as deliverables",
        owner=HUB + " (H2); /services/branding keeps 'branding agency kerala'"),
    "LOGO-DIY": dict(
        verdict="partly failed ('logistics logo design' higher than predicted)",
        measured="'logistics logo design' 100-1K in India (bid Rs 0.77 to 4.98: advertisers don't value it), 10-100 in the other five locations; Dubai/UAE forms no data",
        decision="Skip as a target (logo makers and image searches)", owner="none"),
    "PRINT-TEMPLATE": dict(
        verdict="held",
        measured="'logistics company profile design' 10-100 in all six locations; 'logistics brochure design' 10-100 in five (Saudi High competition)",
        decision="Not a target (page 1 is templates); named as deliverables in the hub's brand H2", owner=HUB + " (deliverable line)"),
    "CREATIVE-IDEAS": dict(verdict="partly tested", measured="'logistics advertising' (Discover) 10-100 in India and the UAE; 'logistics company advertising' no data",
                           decision="No post (nothing at 100-1K); a few lines in the strategy post", owner="strategy post (lines)"),
    "VIDEO-HIRE": dict(
        verdict="held",
        measured="'logistics corporate video' 10-100 in India (latest month 0) and Kerala, 0-10 in the UAE; 'logistics video production' and its Dubai/UAE forms no data",
        decision="A hub line with ZAJEL's AI film; the video pages keep the generic intents", owner=HUB + " (line)"),
    "VIDEO-STOCK": dict(verdict="not tested", measured="Not in the run", decision="Skip", owner="none"),
    "LEARN-STRATEGY": dict(
        verdict="held (one surprise: 'logistics marketing ideas' 10-100 in all six locations)",
        measured="'logistics marketing strategy' 10-100 in five locations; 'logistics marketing ideas' 10-100 in all six; 'how to market a logistics company' 10-100 in India and Kerala; 'freight forwarding marketing strategy', 'freight forwarder marketing strategy', 'marketing strategy for freight forwarding company' and the target-market wordings 10-100 in India (several with no searches in the latest month); 'b2b marketing for logistics' no data",
        decision="One post on logistics marketing strategy (six pools at 10-100), with a first-party element; no second post (nothing at 100-1K)",
        owner="new post (strategy)"),
    "LEARN-GROWTH": dict(
        verdict="partly tested; the post rule failed (one pool)",
        measured="'how to get customers for courier business' 10-100 in India (High competition 86); 'how to get clients for logistics company' no data; the other growth wordings not measured",
        decision="Folded into the strategy post as one H2", owner="strategy post (H2)"),
    "LEARN-STARTUP": dict(verdict="not tested", measured="Not in the run", decision="Skip", owner="none"),
    "LEARN-SEO": dict(verdict="not tested", measured="Not in the run", decision="Folded into the hub's SEO H2", owner=HUB),
    "SKIP-ACADEMIC": dict(verdict="held", measured="'marketing and logistics' 100-1K in India and about 25 'marketing logistics' subject wordings at 10-100 (Discover)",
                          decision="Skip; never write 'marketing logistics' or 'logistics in marketing' on our pages", owner="none"),
    "SKIP-JOB": dict(verdict="not tested", measured="Not in the run; Trends Kerala: logistics jobs 54 against logistics marketing 1.1", decision="Skip", owner="none"),
    "SKIP-COURSE": dict(verdict="not tested", measured="Not in the run; Trends Kerala: logistics course 33", decision="Skip", owner="none"),
    "SKIP-CONSUMER": dict(verdict="not tested for couriers; Discover added marketplace and 'best logistic' searches",
                          measured="'best logistic' 100-1K in India; load-board and marketplace searches 10-100. Trends UAE (2021-10 to 2025-10): movers 61, courier service 37, cargo service 11, freight forwarding 8, customs clearance 2",
                          decision="Skip as targets; context for the hub's buyer paragraphs", owner="none"),
    "SKIP-NAV": dict(verdict="held", measured="Named companies' sites ('vrl website', 'xpressbees website', 'golden freight forwarding and marketing inc') 100-1K in India; about 70 more at 10-100",
                     decision="Skip", owner="none"),
    "SKIP-CARGO-BUILDER": dict(verdict="held", measured="'cargo website maker' 10-100 in India and the UAE", decision="Skip, and discount 'cargo website design'", owner="none"),
    "SKIP-ARABIC": dict(verdict="not tested", measured="Not in the run", decision="Parked until a named native Arabic reviewer exists (D21)", owner="none"),
    "SKIP-RESEARCH": dict(verdict="added after the run", measured="'logistics market' 100-1K in India and about 65 market-size and outlook wordings at 10-100",
                          decision="Skip", owner="none"),
}
