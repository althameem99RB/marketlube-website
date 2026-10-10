#!/usr/bin/env python3
"""Writes posts/social-media-marketing-for-educational-institutions.evidence.json: one row per checkable claim in E11
(the claim as the post words it, the source URL or file, the source's own words, the date read). The read's own
figures come from research/instagram-read-2026-10-08.json. Usage: python3 -I e11_evidence2.py <edu-build dir>"""
import json, os, sys

base = sys.argv[1]
READ = "2026-10-08"
REPO = "/Users/althameem/Marketlube website"
CS = "src/content/case-studies.ts (redesign/midnight e8aaf25, push 21 merged)"
E1 = "src/content/blog/education-marketing-case-studies.md (E1, live)"
ASCI = "https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf"
PIB = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2073013"
ACT = "https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf"
RULES = "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf"
META = "https://about.fb.com/news/2023/01/age-appropriate-ads-for-teens/"
SAVED = "edu-build/sources/"
rows = [
 {"id": "E11-01", "label": "reported (our team)", "claim": "For Skymark Education, a study abroad consultancy, our team reports making more than 60 video creatives a month, each answering one question on screen in the first second.",
  "source_url": "/case-studies/skymark-education (" + CS + ", const skymark, chapter on the reels)",
  "quote": "Every video answers one question, and the question goes on screen in the first second ... Our team reports more than 60 video creatives a month for Skymark", "date_read": READ},
 {"id": "E11-02", "label": "our ads (checked in the case study)", "claim": "In both of the ads we made for VONA School of Design, \"GCC\" is on screen within the first seven seconds, before either programme is named.",
  "source_url": "/case-studies/vona-school-of-design (" + CS + ", const vona)",
  "quote": "we ran its Meta ads on video creatives we made ... In both ads, “GCC” is on screen within the first seven seconds, before either programme is named.", "date_read": READ},
 {"id": "E11-03", "label": "public count (29 Sep 2026) · start reported by our team", "claim": "TasHeel Moral Academy's Instagram grew on Malayalam reels, from about 300 followers when we started, as our team reports, to 39,064 on 29 September 2026 (a public count).",
  "source_url": "/case-studies/tasheel-moral-academy (" + CS + ", const tasheel, summary)",
  "quote": "The academy's Instagram grew on Malayalam reels, from about 300 followers when we started, as our team reports it, to 39,064 in Instagram's public profile data on 29 Sep 2026.", "date_read": READ},
 {"id": "E11-04", "label": "Meta's count (CONSENT-REGISTER §8, founder 4 Oct 2026)", "claim": "In Clarix Education's 2026 admission season, the \"Build your career\" idea, run as eight ads, brought 742 lead-form enquiries at ₹215 each.",
  "source_url": "/case-studies/clarix (" + CS + ", CLARIX_ADS.idea) and /blog/education-marketing-case-studies",
  "quote": "idea: { name: \"Build your career\", ads: \"eight\", enquiries: \"742\", perEnquiry: \"₹215\" }; E1: \"“Build your career”, run as eight ads, brought 742 enquiries, 51% of the total, at ₹215 each\"", "date_read": READ},
 {"id": "E11-05", "label": "Meta's count (CONSENT-REGISTER §8, founder 4 Oct 2026)", "claim": "Ads that led with a course name, BCA, brought 102 at ₹381.",
  "source_url": E1, "quote": "Ads that led with a course name, BCA, brought 102 at ₹381.", "date_read": READ},
 {"id": "E11-06", "label": "Meta's count", "claim": "For Zealous Learning, a tuition brand, three hook videos launched on 5 September 2026 on almost the same budget had brought 227, 198 and 38 enquiries by 4 October, at ₹36.74, ₹42.65 and ₹215.23 each.",
  "source_url": "/case-studies/zealous-learning (" + CS + ", const zealous summary and ZEALOUS_ADS.hooks; live with push 21)",
  "quote": "On 5 Sep 2026 three hook videos went live for its centres on almost the same budget, and by 4 Oct they had brought 227, 198 and 38 enquiries, at ₹36.74, ₹42.65 and ₹215.23 each (Meta's count).", "date_read": READ},
 {"id": "E11-07", "label": "the case studies' own descriptions", "claim": "The presenters in our Skymark and VONA reels talk straight to camera.",
  "source_url": "/case-studies/skymark-education and /case-studies/vona-school-of-design (" + CS + ")",
  "quote": "Skymark: “Presenters talk straight to camera, on a studio set or outdoors”; VONA: “one presenter talking straight to camera, big keyword captions carrying the message”", "date_read": READ},
 {"id": "E11-08", "label": "public source", "claim": "Meta said in January 2023 that age and location \"will be the only information about a teen that we'll use to show them ads\" (its announcement of 10 January 2023).",
  "source_url": META + " (saved " + SAVED + "w3/meta-teen-ads-2023-01-10.html, 21:17 IST)",
  "quote": "Continuing to Create Age-Appropriate Ad Experiences for Teens. January 10, 2023 [updated January 18, 2023] ... Age and location will be the only information about a teen that we’ll use to show them ads.", "date_read": READ},
 {"id": "E11-09", "label": "public source (dates: /blog/dpdp-compliance-checklist)", "claim": "India's data protection law bars \"targeted advertising directed at children\" once its children's provisions apply.",
  "source_url": ACT + " (section 9(3); saved " + SAVED + "dpdp-act-2023.txt; HTTP 200 at 21:17 IST)",
  "quote": "(3) A Data Fiduciary shall not undertake tracking or behavioural monitoring of children or targeted advertising directed at children.", "date_read": READ},
 {"id": "E11-10", "label": "public source", "claim": "India's Digital Personal Data Protection Act treats anyone under 18 as a child and requires a parent's verifiable consent before their personal data is processed (section 9(1)).",
  "source_url": ACT + " (sections 2(f), 9(1))",
  "quote": "(f) “child” means an individual who has not completed the age of eighteen years; ... 9. (1) The Data Fiduciary shall, before processing any personal data of a child ... obtain verifiable consent of the parent of such child", "date_read": READ},
 {"id": "E11-11", "label": "public source", "claim": "Rule 10 of the 2025 Rules sets out how a parent's verifiable consent is obtained.",
  "source_url": RULES + " (G.S.R. 846(E); saved " + SAVED + "meity-dpdp-rules-2025-gazette.txt; HTTP 200 at 21:17 IST)",
  "quote": "10. Verifiable consent for processing of personal data of child.—(1) A Data Fiduciary shall adopt appropriate technical and organisational measures to ensure that verifiable consent of the parent is obtained before the processing of any personal data of a child", "date_read": READ},
 {"id": "E11-12", "label": "public source; 'not for marketing' is our reading (the exemption names no other purpose)", "claim": "The Rules exempt educational institutions only for tracking and monitoring done for their educational activities or the safety of the children enrolled, not for marketing.",
  "source_url": RULES + " (rule 12(1); Fourth Schedule, Part A, item 3)",
  "quote": "3. A Data Fiduciary who is an educational institution. | Processing is restricted to tracking and behavioural monitoring— (a) for the educational activities of such institution; or (b) in the interests of safety of children enrolled with such institution.", "date_read": READ},
 {"id": "E11-13", "label": "public source (PIB, posted 13 Nov 2024)", "claim": "The consumer authority's 2024 coaching guidelines want written consent, taken after the result, before a topper's name or photo is used; the rank, the course and whether it was paid shown beside the photo; they count tuition as coaching and cover centres coaching more than fifty students.",
  "source_url": PIB + " (saved " + SAVED + "pib-ccpa-coaching-2073013.txt; HTTP 200 at 21:17 IST)",
  "quote": "“Coaching” includes academic support, imparting education, guidance, instructions, study programme or tuition ... “Coaching Center” includes a center ... for providing coaching to more than fifty students ... without their written consent—and importantly, this consent must be obtained only after the student’s success ... disclose important information, such as the name, rank, and course details alongside the student’s photo ... Whether the course was paid for by the student that too must be clearly stated.", "date_read": READ},
 {"id": "E11-14", "label": "public source", "claim": "ASCI's guidelines rule out implying that enrolment guarantees a rank, marks, a job or an admission without proof, and an ad that makes such a claim must carry a \"past record is no guarantee of future prospects\" disclaimer.",
  "source_url": ASCI + " (§3; saved " + SAVED + "asci-education-guidelines.pdf; HTTP 200 at 21:17 IST)",
  "quote": "Advertisement shall not state or lead the public to believe that enrolment in the institution, programme or preparation course or coaching classes will guarantee the student a rank, high marks, temporary or permanent job, admissions to institutions ... unless the advertiser is able to submit substantiation to such effect. In addition, the advertisement must carry a disclaimer stating ‘past record is no guarantee of future prospects.’", "date_read": READ},
 {"id": "E11-15", "label": "public source", "claim": "ASCI rules out \"100%\" claims about abstract things such as placement assistance, and results older than the latest completed academic year.",
  "source_url": ASCI + " (§4, §5(a))",
  "quote": "Advertisements shall not make claims with a numerical value of 100% with respect to claims that are abstract and non-quantifiable in nature. For eg: 100% Placement/Job assistance ... [5(a)] unless they are of the latest completed academic year and substantiated with evidence.", "date_read": READ},
 {"id": "E11-16", "label": "public source", "claim": "A ranking needs the publication's full name and date (ASCI §5(b)).",
  "source_url": ASCI + " (§5(b))",
  "quote": "Advertisement stating the competitive rank of the institution or its programme shall also provide the full name and date of the publication or medium, which released the rankings.", "date_read": READ},
 {"id": "E11-17", "label": "public source", "claim": "A topper's testimonial may come only from a student who completed that programme with you, and pictures of buildings and labs must show what really exists when the ad runs (ASCI §5(c), §5(d)).",
  "source_url": ASCI + " (§5(c), §5(d))",
  "quote": "5.(c) Visuals of the infrastructure of any institution shown in an advertisement shall be real and existing at the time of the advertisement’s release. 5.(d) Testimonials of toppers in an advertisement shall be from students who have completed the testimony programme, exams or subject only from the advertising institute.", "date_read": READ},
 {"id": "E11-18", "label": "public source", "claim": "An ad must not show a low scorer as a failure or create a false sense of urgency among school students or their parents (ASCI).",
  "source_url": ASCI + " (§7, §8)",
  "quote": "7. ... it must not portray an average or poor scorer as an unsuccessful student or a failure ... 8. An advertisement must not create a false sense of urgency or fear of missing out that could accentuate anxieties amongst school students, or their parents.", "date_read": READ},
 {"id": "E11-19", "label": "public source", "claim": "Meta's own help article separates boosted posts from Ads Manager, and our Meta guide sets out when a boost is enough.",
  "source_url": "/blog/meta-ads-updates (live; its H2 \"Boost post or Ads Manager: when is a boost enough?\")",
  "quote": "A boost is enough when the goal is reach or engagement on a post that already works. For leads and sales, use Ads Manager.", "date_read": READ},
 {"id": "E11-20", "label": "our post (internal link)", "claim": "Our consultancy marketing guide shows how to build a grid of video topics from the questions your counsellors hear every week.",
  "source_url": "/blog/education-consultancy-marketing-strategy (E2, live)", "quote": "Build your own topic grid from the questions your counsellors hear every week:", "date_read": READ},
 {"id": "E11-21", "label": "our post (internal link)", "claim": "Our coaching centre plan runs faculty videos to the exam calendar.",
  "source_url": "/blog/coaching-centre-marketing-strategy (E6, live)", "quote": "A series that follows the exam calendar: syllabus explainers months ahead, last-30-days plans before the exam, result-day guidance after it.", "date_read": READ},
 {"id": "E11-22", "label": "our post (internal link)", "claim": "Our 90-day admission plan has a table of risky claims and safer wording.",
  "source_url": "/blog/education-admission-marketing-kerala (A18, live)", "quote": "| Risky claim | Safer version |", "date_read": READ},
]
read_file = os.path.join(base, "research/instagram-read-2026-10-08.json")
if os.path.exists(read_file):
    r = json.load(open(read_file))
    for i, c in enumerate(r.get("post_claims", []), 1):
        rows.append({"id": f"E11-R{i:02d}", "label": "our read (first-party, public data, no consent needed)", "claim": c["claim"],
                     "source_url": "edu-build/research/instagram-read-2026-10-08.json (our logged-out read of 30 public Instagram accounts, 8 Oct 2026, 21:09 to 21:36 IST; the list, the counts and the method are there, not in the post)",
                     "quote": c["basis"], "date_read": READ})
out = os.path.join(base, "posts/social-media-marketing-for-educational-institutions.evidence.json")
json.dump({"post": "social-media-marketing-for-educational-institutions", "spec_id": "E11", "written": READ + " IST (edu-build writer w3)",
           "date_placeholder": "2026-10-10 (RELEASE_DAY)", "claims": rows}, open(out, "w"), ensure_ascii=False, indent=1)
print(len(rows), "claims written to", out)
