#!/usr/bin/env python3
"""Writes posts/social-media-marketing-for-educational-institutions.evidence.json: one row per checkable claim in E11
(claim as the post words it, source URL or file, the source's own words, date read). The read's own figures are added
from research/instagram-read-2026-10-08.json. Usage: python3 -I e11_evidence.py <edu-build dir>"""
import json, os, sys

base = sys.argv[1]
READ = "2026-10-08"
REPO_CS = "src/content/case-studies.ts (redesign/midnight e02d3df)"
ZL = ".claude/worktrees/zealous-21/src/content/case-studies.ts (937154b; public with push 21 at /case-studies/zealous-learning)"
ASCI = "https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf"
PIB_CCPA = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2073013"
ACT = "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf"
RULES = "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf"
META = "https://about.fb.com/news/2023/01/age-appropriate-ads-for-teens/"
rows = [
    {"id": "E11-01", "claim": "For Skymark Education, a study abroad consultancy, our team reports making more than 60 video creatives a month, each answering one question on screen in the first second.",
     "source": REPO_CS + " → /case-studies/skymark-education", "quote": "Our team reports more than 60 video creatives a month for Skymark ... Every video answers one question, and the question goes on screen in the first second", "label": "reported", "read": READ},
    {"id": "E11-02", "claim": "In both of the ads we made for VONA School of Design, \"GCC\" is on screen within the first seven seconds, before either programme is named.",
     "source": REPO_CS + " → /case-studies/vona-school-of-design", "quote": "In both ads, “GCC” is on screen within the first seven seconds, before either programme is named.", "label": "checked (the ads)", "read": READ},
    {"id": "E11-03", "claim": "TasHeel Moral Academy's Instagram grew on Malayalam reels, from about 300 followers when we started, as our team reports, to 39,064 on 29 September 2026 (a public count).",
     "source": REPO_CS + " → /case-studies/tasheel-moral-academy", "quote": "The academy's Instagram grew on Malayalam reels, from about 300 followers when we started, as our team reports it, to 39,064 in Instagram's public profile data on 29 Sep 2026.", "label": "public count · reported", "read": READ},
    {"id": "E11-04", "claim": "In Clarix Education's 2026 admission season, the \"Build your career\" idea, run as eight ads, brought 742 lead-form enquiries at ₹215 each (Meta's count).",
     "source": REPO_CS + " (CLARIX_ADS.idea) and /blog/education-marketing-case-studies", "quote": "“Build your career”: its eight ads brought in 742, at ₹215 each", "label": "Meta's count (CONSENT-REGISTER §8)", "read": READ},
    {"id": "E11-05", "claim": "Ads that led with a course name, BCA, brought 102 at ₹381 (Meta's count).",
     "source": "src/content/blog/education-marketing-case-studies.md (E1, live) and CONSENT-REGISTER §8", "quote": "Ads that led with a course name, BCA, brought 102 at ₹381.", "label": "Meta's count (founder-approved 4 Oct 2026)", "read": READ},
    {"id": "E11-06", "claim": "For Zealous Learning, a tuition brand, three hook videos launched on 5 September 2026 on almost the same budget had brought 227, 198 and 38 enquiries by 4 October, at ₹36.74, ₹42.65 and ₹215.23 each (Meta's count).",
     "source": ZL, "quote": "On 5 Sep 2026 three hook videos went live for its centres on almost the same budget, and by 4 Oct they had brought 227, 198 and 38 enquiries, at ₹36.74, ₹42.65 and ₹215.23 each (Meta's count).", "label": "Meta's count", "read": READ},
    {"id": "E11-07", "claim": "Skymark's and VONA's presenters talk straight to camera, Zealous's reels are Malayalam presenter reels, and TasHeel's presenter reels were shot on a studio set.",
     "source": REPO_CS + " (Skymark, VONA, TasHeel); " + ZL, "quote": "Skymark: “Presenters talk straight to camera”; VONA: “one presenter talking straight to camera”; Zealous: “Malayalam presenter reels with English keyword captions”; TasHeel: “We shot and edited presenter reels for the academy, filmed for real on a studio set”", "label": "the case studies' own descriptions", "read": READ},
    {"id": "E11-08", "claim": "Meta says that age and location are \"the only information about a teen\" it uses to show them ads (Meta, 10 January 2023).",
     "source": META, "quote": "Age and location will be the only information about a teen that we'll use to show them ads.", "label": "public source", "read": READ},
    {"id": "E11-09", "claim": "India's data protection law bars \"targeted advertising directed at children\" once its children's provisions apply.",
     "source": ACT + " (section 9(3)); dates: /blog/dpdp-compliance-checklist", "quote": "A Data Fiduciary shall not undertake tracking or behavioural monitoring of children or targeted advertising directed at children.", "label": "public source", "read": READ},
    {"id": "E11-10", "claim": "The DPDP Act treats anyone under 18 as a child and requires a parent's verifiable consent before their personal data is processed (section 9(1)).",
     "source": ACT, "quote": "(f) “child” means an individual who has not completed the age of eighteen years; ... 9. (1) The Data Fiduciary shall, before processing any personal data of a child ... obtain verifiable consent of the parent of such child", "label": "public source", "read": READ},
    {"id": "E11-11", "claim": "Rule 10 of the 2025 Rules sets out how verifiable consent is obtained.",
     "source": RULES + " (G.S.R. 846(E), 13 Nov 2025)", "quote": "10. Verifiable consent for processing of personal data of child.—(1) A Data Fiduciary shall adopt appropriate technical and organisational measures to ensure that verifiable consent of the parent is obtained before the processing of any personal data of a child", "label": "public source", "read": READ},
    {"id": "E11-12", "claim": "The Rules exempt educational institutions only for tracking and monitoring done for their teaching or the children's safety, not for marketing.",
     "source": RULES + " (rule 12; Fourth Schedule, Part A, item 3)", "quote": "A Data Fiduciary who is an educational institution. | Processing is restricted to tracking and behavioural monitoring— (a) for the educational activities of such institution; or (b) in the interests of safety of children enrolled with such institution.", "label": "public source; 'not for marketing' is our reading (the exemption names no other purpose), as C5 says", "read": READ},
    {"id": "E11-13", "claim": "The 2024 coaching guidelines want the rank, the course the student took and whether it was paid shown beside a topper's photo, need written consent taken after the result, count tuition as coaching and cover centres coaching more than fifty students.",
     "source": PIB_CCPA + " (PIB, posted 13 Nov 2024)", "quote": "“Coaching” includes academic support, imparting education, guidance, instructions, study programme or tuition ... “Coaching Center” includes a center ... for providing coaching to more than fifty students; ... without their written consent—and importantly, this consent must be obtained only after the student’s success ... disclose important information, such as the name, rank, and course details alongside the student’s photo ... Whether the course was paid for by the student that too must be clearly stated.", "label": "public source", "read": READ},
    {"id": "E11-14", "claim": "ASCI rules out implying that enrolment guarantees a rank, marks, a job or an admission without proof, and then requires a \"past record is no guarantee of future prospects\" disclaimer.",
     "source": ASCI + " (§3)", "quote": "Advertisement shall not state or lead the public to believe that enrolment in the institution ... will guarantee the student a rank, high marks, temporary or permanent job, admissions to institutions ... unless the advertiser is able to submit substantiation ... the advertisement must carry a disclaimer stating ‘past record is no guarantee of future prospects.’", "label": "public source", "read": READ},
    {"id": "E11-15", "claim": "ASCI rules out \"100%\" claims about abstract things such as placement assistance, and results older than the latest completed academic year.",
     "source": ASCI + " (§4, §5(a))", "quote": "Advertisements shall not make claims with a numerical value of 100% with respect to claims that are abstract and non-quantifiable in nature. For eg: 100% Placement/Job assistance ... unless they are of the latest completed academic year and substantiated with evidence.", "label": "public source", "read": READ},
    {"id": "E11-16", "claim": "A ranking needs the publication's name and date (ASCI §5(b)).",
     "source": ASCI + " (§5(b))", "quote": "Advertisement stating the competitive rank of the institution or its programme shall also provide the full name and date of the publication or medium, which released the rankings.", "label": "public source", "read": READ},
    {"id": "E11-17", "claim": "A topper's testimonial may come only from a student who completed that programme with you, and pictures of buildings and labs must show what really exists when the ad runs (ASCI §5(c), §5(d)).",
     "source": ASCI + " (§5(c), §5(d))", "quote": "Visuals of the infrastructure of any institution shown in an advertisement shall be real and existing at the time of the advertisement’s release. ... Testimonials of toppers in an advertisement shall be from students who have completed the testimony programme, exams or subject only from the advertising institute.", "label": "public source", "read": READ},
    {"id": "E11-18", "claim": "An ad must not show a low scorer as a failure or create a false sense of urgency among school students or their parents (ASCI).",
     "source": ASCI + " (§7, §8)", "quote": "it must not portray an average or poor scorer as an unsuccessful student or a failure ... An advertisement must not create a false sense of urgency or fear of missing out that could accentuate anxieties amongst school students, or their parents.", "label": "public source", "read": READ},
]
read_file = os.path.join(base, "research/instagram-read-2026-10-08.json")
if os.path.exists(read_file):
    r = json.load(open(read_file))
    for i, c in enumerate(r.get("post_claims", []), 1):
        rows.append({"id": f"E11-R{i:02d}", "claim": c["claim"], "source": "edu-build/research/instagram-read-2026-10-08.json (our logged-out read of 30 public Instagram accounts, 8 Oct 2026; list and counts there, not in the post)",
                     "quote": c["basis"], "label": "our read (first-party, public data, no consent needed)", "read": READ})
out = os.path.join(base, "posts/social-media-marketing-for-educational-institutions.evidence.json")
json.dump({"post": "social-media-marketing-for-educational-institutions", "written": READ, "claims": rows}, open(out, "w"), ensure_ascii=False, indent=1)
print(len(rows), "claims written to", out)
