# Clarix Education: the 360 study (research, 30 Sep 2026)

Label: clarix-360. Builds on `docs/research/clarix.json` (site, SEO and rankings, 28 Sep 2026) and `docs/research/brand-clarix-education.md` (the brand book). Everything below was read on **30 Sep 2026**, logged out, unless it says otherwise. Scratch files: `scratchpad/clarix-360/` (site texts, social captures, Ad Library pages, YouTube dates, cover sheets).

## 0. The brief

Founder, 30 Sep 2026 (verbatim): "for clarix as well, we gave 360 degree support, in terms of marketing, websites, sales, leads geenerations, videos, seo ranking, etc. make that detailed too."

Defaults applied (no follow-up questions): the disciplines are named as the founder named them (marketing, websites, sales, lead generation, videos, SEO rankings), plus the brand identity we designed. The scope is **founder-reported**; how each discipline works is described only from the evidence below or in general terms of what the service involves. No metrics, platforms, tools or dates beyond the evidence. Never connected with Campusways. No ReelsBuddy. No fees. Every existing ranking keeps its checked or reported label and date. The founder used the past tense ("we gave"), so the page does too: nothing says the engagement is running today.

## 1. Evidence by discipline

| Discipline | Evidence | What the page may say | Label |
|---|---|---|---|
| Marketing (the plan) | One message across the site and every channel: the question families ask after Plus Two, Malayalam first with English course names, a run of videos timed to the admission season (see §3) | The plan in general terms: who (Class 12 students and parents), when (after the Plus Two results), where (search, Instagram, YouTube, Facebook), in which language | Scope reported by our team; the pattern is public |
| Brand identity | The brand book (repo root PDF, 16 pages) and Marketlube's LinkedIn post "Clarix Education brand identity", **29 Oct 2025** (linkedin.com/posts/marketlube_clarix-branding-activity-7389199792180166656-RLc5, from `uae-track-sources.md`) | We designed the identity; the stepped "r" icon is the frame behind every presenter in the videos | Ours (brand book + our own public post) |
| Websites | clarix.json: Next.js on Vercel (Mumbai edge), separate REST API and CMS, admin panel (founder, checklist B10), 4,013-URL sitemap | Keep the existing research, design, build and CMS chapters | Scope reported by our team; site facts checked 28 Sep 2026 |
| SEO rankings | clarix.json: 10 checked top-ten rows (US web index, 28 Sep 2026) + 2 reported Google rows | Unchanged rows, labels and dates | Checked / Reported by our team |
| Lead generation | On clarixeducation.com: "Start Your Journey" enquiry form on every page (student name, course, contact number, preferred college, email, city, message, privacy consent), a floating WhatsApp button (a pre-filled "I'd like to know more about your programs" on the blog), "Apply Now" and "Download Brochure" on college profiles, a newsletter, OTP sign-up ("Start Free"). In the videos: two free-webinar covers (5 and 10 Jun 2026) and a "Contact us" end card | How enquiries are captured and where they come from (search guides, the site, the videos), in general terms | Mechanisms checked; scope reported |
| Sales | Clarix Education is on Xale CRM: Xale "Used by" list (Xale's co-founder, 29 Sep 2026; also listed on xale.in) and the home client strip note "Our client, and on Xale CRM too". Clarix's About page offers "Expert Counseling: connect with education counselors" | Enquiries are worked by Clarix's counsellors in Xale; in general terms, sales support covers the step from enquiry to admission | "As reported by Xale" for the Xale use; scope reported |
| Videos | YouTube @ClarixEducation and Instagram @clarixeducation (§3). One production system: studio set, presenter to camera, designed covers in Clarix purple with the stepped frame | Show public covers, dated, from Clarix's channel. Video is part of our work **as reported by our team**; no single video is named as ours (DiYES rule) until the founder confirms which ones are | Reported (scope); covers are Clarix's public channel |
| Paid ads | 30 Sep: **Meta Ad Library** (page 61582068009039, all ads, India and all countries): "This advertiser isn't running ads … at this time"; exact phrase "clarix education", India: no ads. **Google Ads Transparency Center**, clarixeducation.com, India, any time: 0 ads (stopped non-political ads aren't kept in Meta's library outside the EU, so this proved nothing either way). **Answered 4 Oct 2026:** the founder supplied the Meta Ads Manager export of Clarix's ad account (`source-media/clarix-ads-2026-10/Clarix-Education.xlsx`, git-ignored, never committed; account and business IDs never copied). Marketlube ran Clarix's Meta lead-form, messaging (WhatsApp among them), engagement, awareness and traffic ads, launched from Nov 2025 to Jun 2026 (founder-reported, like the rest of the scope). See §1a for the figures | The Meta ads chapter after lead generation, three proof counts and the summary, all built from `CLARIX_ADS` in `src/content/case-studies.ts`; one first-party section in the cost-per-lead post and one timing line in the admission-marketing post. No Google Ads are evidenced, so none are claimed | Meta's counts (the export); running them founder-reported. Clarix **joins** /services/performance-marketing (4 Oct 2026, branch `content/clarix-ads`). Clarix's OK to publish the figures, and the spend above all, is pending (FOUNDER-CHECKLIST) |

### 1a. The Meta ads export (founder, 4 Oct 2026)

Sheet "Raw Data Report" (title row, header row, the account total row, then one row per ad). Report period 5 Nov 2025 to 3 Oct 2026; no attribution setting in the file (the founder's Ads Manager screenshots show "Multiple attri…", multiple attribution settings, on the total row, "7-day click or …" on the lead campaigns in view and "-" on one), so the site states none; results are Meta's counts. Read with Python's zipfile and XML (no other tools).

- **187 ads**, dated in their names from November 2025 to 13 Jun 2026: the 2026 admission season. Total spend ₹4,36,860.20 (**₹4.37 lakh**, publication pending), 44,30,519 impressions (44.3 lakh), reach **19,63,024** (about 19.6 lakh) on the total row, Meta's de-duplicated figure. The per-ad reach column sums to 30,75,720: never sum it.
- **Lead-form enquiries** (result type "Leads (form)"): 87 ads, **1,466** enquiries, ₹3,83,714.56, so **₹262** each (₹261.74). This counts only the ads whose result was an enquiry. 57 ads have no result type, meaning no results in the period: 38 of them are lead-form ads by their names (₹22,343.57), so across every lead-form ad an enquiry cost about ₹277 (₹278 with three more that look like lead ads). All in, ₹4.37 lakh ÷ 1,466 = **₹298**. The remaining ₹30,802 went on messaging, awareness, traffic, profile-visit and ad-recall ads, and on a few other ads with no results. So the ₹53,146 outside the enquiry rows is not all non-lead spend: ₹22,344 of it went on lead-form ads that brought no enquiries, which is why the site says the ₹262 counts "the ads that brought enquiries in".
- **Messaging conversations started**: 31 ads, **152** conversations, ₹17,812.72, **₹117** each. Meta's messaging result covers WhatsApp, Messenger and Instagram chats; only 15 of the 152 came from ads named for WhatsApp, so the site says "messaging conversations", and never adds them to the 1,466. Like the ₹262, the ₹117 counts only the ads that started conversations: 15 more ads named for engagement, WhatsApp or ENGMNT started none (₹1,467.43), and with them a conversation cost about ₹127. The proof note states that basis for both costs.
- **"Build your career"** (ad names containing "Build your car"): 8 ads, **742** enquiries (50.6% of 1,466), ₹1,59,275 (36.5% of all spend, the largest share of any idea), **₹215** each. Its two biggest ads: 570 enquiries at ₹217 (28.4% of spend). The version for parents, launched 31 Mar 2026: **145** at **₹185**. No "Build your career" ad went without enquiries.
- **By launch month** (from the date typed in each ad's name, so approximate: copies such as "16/02/2026 - Copy 2" keep the original's date; lead-form result rows): Feb 2026 9 ads, 140 at **₹120** (₹85 per 1,000 impressions) · Mar 464 at ₹197 (₹163) · Apr 370 at ₹252 (₹209) · May 38 ads, 401 at **₹374** (**₹185**) · Jun 79 at ₹322 (₹450). The site compares February with May on both measures (₹185 is 2.18 times ₹85: "more than twice"), always "counting only the ads that brought enquiries in", and never says costs rose all season (June's launches were cheaper per enquiry than May's) or that timing caused the gap (February spent ₹16,768 on 9 ads, May ₹1,49,963 on 38, eight of them narrow regional splits; the December 2025 lead ad cost ₹620 an enquiry). With every lead-form ad by name, including three whose names don't say lead or form (the ₹278 basis; two of the three show "Lead (Form)" in the founder's screenshots): Feb ₹132 (17 ads, ₹18,508.74), Mar ₹199, Apr ₹262, May ₹404, Jun ₹385, and per 1,000 impressions Feb ₹87, Apr ₹210, May ₹193; with only the 38 (the ₹277 basis), May ₹401 (₹192 per 1,000) and Jun ₹382; the order is the same.
- Smaller cuts: the six ads dated 13 and 14 Feb 2026 that brought enquiries, 135 at ₹109 (eight ads carry those dates; with the two that brought none, ₹63.69, it is ₹110). Dropped from the cost-per-lead post in review (4 Oct 2026): a best-case slice of February's 140, and "six ads launched" miscounted the eight · the one ad with an Infopark Kochi hook, 106 at ₹210 (four Infopark ads, 152 at ₹233) · twelve course-name ads mentioning BCA, 102 at ₹381 · eight narrow north and south regional split ads launched late May, 28 at ₹679.
- Benchmarks the site already cites: education on Meta, ₹150 to ₹400 (OwlClaw Technologies, 2025) and ₹200 to ₹600 (Morphiaas, 2025). ₹262 and ₹298 sit inside both; the February launches (₹120 on the ads that brought enquiries in, ₹132 with every February lead-form ad by name) sit below both.
- **Never on the site:** the names of the universities, colleges and programmes some ads promoted (several ad names carry them), the account and business IDs, the founder's Ads Manager screenshots (they show IDs and other clients' tabs), and any admission, enrolment, revenue or ROAS figure (none exists; none is estimated).

## 2. The website, as it stands (clarixeducation.com)

- Title "Clarix Education - Find Your Perfect College, Course & Career"; H1 "Find Your Perfect College, Course & Career in India".
- Home sections: Study Across India & Abroad, Explore your Future (streams with college counts), Compare India's Top Colleges Side by Side, Never Miss an Entrance Exam Date, Career Hub, What Students Say, Courses with Complete Details, Questions Students & Parents Ask Us, Start Your Journey, Stay Updated.
- About: "What Clarix Offers": college comparison, course discovery, exam tracker, scholarship finder, career guidance, expert counselling. Offices: **Kochi and Calicut**.
- YouTube "About" lists Clarix's services: college and university admissions (India), course and career counselling, scholarship and financial aid guidance, academic planning.
- **Never restated** (Clarix's own marketing numbers, internally inconsistent): "40,000+ colleges", "1,200+ colleges listed", "10,000+ students helped monthly", "India's trusted education consultancy". Never shown: the sample student reviews on the home page.
- Phone number and email addresses appear in the contact block, the form placeholders, the YouTube About and the Facebook page: **never published**; blurred in our capture of the contact block.

## 3. Clarix's public channels (30 Sep 2026)

**Instagram @clarixeducation** (instagram.com/clarixeducation): 205 posts, about 1,480 followers. Bio: "Experienced team | Trusted results. Guiding students with clarity & confidence. UG, PG & Professional Courses all over India." Dates are decoded from the media IDs (Instagram's IDs carry their creation time):

- Three pinned posts, **20 Oct 2025** (a triptych of presenters on the purple frame): the account's opening.
- Reels tab: **24 reels from 28 May to 25 Jun 2026** (latest: DaAebBfBRJM, 25 Jun). Plays on the 12 we read: 288 to 2,540. Not published (Clarix's numbers, and small).

**YouTube @ClarixEducation** (youtube.com/@ClarixEducation): 88 videos, 20 subscribers. Upload dates read from each watch page:

- The one long video: "Confused about your future after 12th? The BCA Work Integrated Program | CLARIX EDUCATION", **2 minutes 54 seconds, 20 Dec 2025** (watch?v=78rGkEPf84c).
- The latest 45 Shorts (dates converted from YouTube's Pacific time to IST): 3 in late January 2026 (29 and 31 Jan), 1 on 21 May, then **41 from 3 Jun to 1 Jul 2026**, the weeks after the Plus Two results. The other 42 are older than 29 Jan 2026.
- Community posts, Dec 2025 to Jan 2026: "With Clarity, Go Ahead. BCA Work Integrated Program", a New Year post.
- Themes (titles): a work-integrated BCA (study with two years of work experience), BCA with AI and ML, BBA, aviation for commerce and humanities students, cyber security, free webinars for Plus Two students and for BCA doubts, and parents' worries (loans, lakhs spent on a course, a child's IT career). Malayalam first, English course names; a few titles in English.

**Facebook "Clarixeducation"** (facebook.com/profile.php?id=61582068009039): about 780 followers, education consultant, Kochi. A reel of 25 Jun 2026. The page shows a phone and a Gmail address: never captured.

**Covers** (`i.ytimg.com/vi/<id>/oardefault.jpg`, 1083 × 1927, the designed first frame; `oar2`/`oar1`/`oar3` are frames from inside the video, and one of them shows the phone number, so they are never used). Two cover styles: torn paper (January 2026) and the framed presenter (June 2026). Excluded: stock-footage covers (a family with a child, office stock), covers with salary, percentage, "best" or admission-threshold claims ("High paying salary", "70% … join", "+50% marks", "Best BBA course"), and covers naming partner campuses.

Chosen for the page (adult presenters, question hooks, no claims), translated:

| # | Id | Uploaded | Hook on the cover | Style |
|---|---|---|---|---|
| 1 | NSiH2jp04Tw | 31 Jan 2026 | "Still in the same confusion? After +2?" | torn paper, purple |
| 2 | vyLBmSevUu4 | 3 Jun 2026 | "After Plus Two, what?" | framed, purple |
| 3 | lcCcZZPoCj8 | 3 Jun 2026 | "Did you get good marks in Plus Two?" | framed, white |
| 4 | 1zGcEFE0chA | 5 Jun 2026 | "Want to start a career while you study?" | framed, white |
| 5 | P-j-R5GxYKw | 5 Jun 2026 | "A free webinar for everyone who's finished +2!" | framed, purple |
| 6 | xlzN_yVUB_Q | 18 Jun 2026 | "Which field will have the most jobs?" | framed, white |
| hero | 9T4ylsZJTKA | 4 Jun 2026 | "Future ready" (a future-ready course) | framed, purple |

Dates are IST. Files: `public/case-studies/clarix/clarix-short-*.webp` (540 × 960, 20 to 63 KB). One inner frame of the webinar Short shows "Contact us" with Clarix's number: the page says the Short puts the number on screen, and that frame is never used.

## 4. Timeline (public dates only)

| When | What | Source |
|---|---|---|
| 20 Oct 2025 | Clarix's Instagram opens with a pinned three-post introduction | Instagram media IDs |
| 29 Oct 2025 | We share the Clarix brand identity on LinkedIn | Marketlube LinkedIn |
| 20 Dec 2025 | The long video on the work-integrated BCA goes up on YouTube | YouTube |
| 12 Jan 2026 | clarixeducation.com is registered | WHOIS (clarix.json) |
| 28 Jan 2026 | The first of the latest 45 Shorts | YouTube |
| 14 Apr 2026 | The first dated guides on the site | Article schema (clarix.json) |
| 20 May 2026 | A second batch of guides | Article schema (clarix.json) |
| 28 May to 1 Jul 2026 | The admission-season run: 24 Instagram reels (28 May to 25 Jun) and 41 YouTube Shorts (3 Jun to 1 Jul, IST) | Instagram, YouTube |
| 28 Sep 2026 | Our ranking check: top ten for ten course-and-city searches, #1 for "best bca colleges in trivandrum" | clarix.json |

## 5. Page plan (built)

Title "Clarix Education, Kerala: marketing, web & SEO" (46; 59 with the suffix). H1 "Clarix Education" + "360-degree support for a Kerala college-guidance brand" (Kerala in both). Description 140 to 160 characters. Colour: Clarix Purple #513392 with white type (the brand book's primary), third mat sun #ffd23f (the yellow in Clarix's video hooks). Chapters, in order: the client · the job · the timeline (a three-up text row) → marketing (a "+2" tile) → brand identity (brand book cover + logo concept, links the brand study) → website research → website design → website build → CMS and admin panel → lead generation (the enquiry form, blurred, + WhatsApp on a phone) → Meta ads (added 4 Oct 2026: a "1,466" tile, §1a) → sales (Xale, links the Xale study) → SEO and schema → internal linking · speed · AI search → videos (six covers, links Clarix's Shorts). On phones (`phoneInFlow: 0`) every full chapter shares one swipe rail. Proof (rankings + eight counts, eleven since the three ad counts of 4 Oct 2026) and a six-group "What we did" list follow. Services: SEO, web development, UI/UX, social media marketing, video production, branding, and performance marketing since 4 Oct 2026 (the Ads Manager export, §1 and §1a). The Instagram grid capture was rejected: its covers carry Clarix's salary-package lines.

## 6. Founder questions

1. Which Clarix videos did we make: every Short on @ClarixEducation, or a set? With that, the page can name them and show muted previews.
2. ~~Did we run paid ads for Clarix (Meta lead ads, Google)? If yes, Clarix joins /services/performance-marketing and the lead-generation chapter can say so.~~ **Answered 4 Oct 2026:** yes, on Meta (no Google Ads evidenced). The founder supplied Clarix's Meta Ads Manager export (`source-media/clarix-ads-2026-10/`, git-ignored): lead-form, messaging, engagement, awareness and traffic ads, launched Nov 2025 to Jun 2026; 1,466 lead-form enquiries at ₹262, 152 messaging conversations at ₹117, 19.6 lakh reached, ₹4.37 lakh spent (§1a). Clarix joins /services/performance-marketing and a Meta ads chapter follows lead generation (branch `content/clarix-ads`). Still open: Clarix's OK to publish the figures, the spend above all, and how many of the 1,466 enquiries became admissions (FOUNDER-CHECKLIST).
3. Sales support: what did our part cover (lead routing into Xale, follow-up scripts, counsellor training, reporting)? The page describes it in general terms until then.
4. Clarix's enquiry or admission numbers for the season, with written approval, would turn the story into a result.
5. Still open from before: dated Google screenshots or a Search Console export for "best bca colleges in kerala / hyderabad"; the typeface ("Railway" or Raleway).
