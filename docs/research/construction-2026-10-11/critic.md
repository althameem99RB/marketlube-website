# Critic's review: the construction ERP research (11 Oct 2026)

**Written on Sunday 11 Oct 2026 by the critic of the planning team, on branch `claude/construction-erp`.** It reviews the seven research files in this folder (`features.md`, `seo.md`, `rules-india.md`, `rules-gcc.md`, `pricing.md`, `name.md`, `screens.md`) and `docs/HANDOFF-PROPOSALS.md`. Planning only: this is the only file this stage wrote. The product name is not chosen, so this file says "the construction ERP" or "[Name]", and writes "Lintora" only when it quotes the other files.

To check what those files lean on, it also read (11 Oct 2026, in the repo): `brand.md` in this folder, Tailora's `docs/research/pets-2026-10-11/screens.md` and `plan.md` (the model), `docs/CONSENT-REGISTER.md`, `src/content/prices.ts`, `docs/research/ai-agents-2026-10-09/facts.md` §3, `src/content/blog/uae-e-invoicing.md`, `src/content/site.ts`, and the eight held construction posts in `src/content/blog/`.

**Contents:** how this was checked · must fix · 1 coverage of the brief · 2 gaps · 3 the twelve riskiest facts · 4 consistency · 5 rule breaks · 6 open questions · 7 sources

---

## How this was checked, and its limits (read this first)

- **No fresh web check was possible.** The first WebSearch of this stage (UAE e-invoicing dates) came back: "this turn's web search budget is used up (limit: 200 WebSearch calls per turn, shared by every agent in it)". The tool says not to work around the limit, so no other search engine, reader or proxy was tried.
- **Page fetches failed.** WebFetch of `https://mof.gov.ae/en/about-us/e-invoicing` and `https://www.cbk.gov.kw/en` both failed with "getaddrinfo ENOTFOUND" (11 Oct 2026), the same failure every other stage met today.
- **So section 3 could not confirm or refute any fact at its source.** For each fact it gives: what the file cites, what other repo files read (some read official pages on 4 to 10 Oct 2026), and our own general knowledge (to June 2026), marked **[verify: general knowledge]**. Status words: **confirmed** (not used: nothing could be read today), **wrong** (only where a newer source already in the repo says so), **unconfirmed**.
- **What could be checked, was.**
  - Every sum in `screens.md` §2 and `pricing.md` §4 to §6 was re-run by a scratch script (not in the repo). All match, and every weekday printed in `screens.md` matches the 2026 and 2027 calendars.
  - `features.md` §5.26 was re-counted from the tables: 267 core, 71 add-on, 29 later, 367 in all; 45 core rules and 5 add-on rules. All match.
  - The ten construction rows now in `src/content/prices.ts` match `pricing.md` §7 figure for figure.
  - Titles and metas were counted by script; dashes, the word the house rules ban for Marketlube, banned items and best, top or #1 were searched in all eight files.

---

## Must fix, most serious first

1. **The Kerala cess facts in `seo.md` are stale.** `seo.md` §4 and CN2's "facts only it has" still say owners pay the 1% cess on buildings of ₹10 lakh or more, with an exemption under ₹10 lakh and 100 sq m, under the 1996 Cess Act. `rules-india.md` §3.5 shows that since the labour codes (21 Nov 2025) the cess sits in the Code on Social Security, at 1% of cost without land, and own houses up to ₹50 lakh are outside it. The held Kerala post already uses ₹50 lakh; fix `seo.md` so the plan and the country table do not bring the old rule back (§3, F8).
2. **Worker languages: core or add-on?** The screens show wage slips in Bengali, Assamese, Odia and Tamil as an ordinary part of the sample (`screens.md` §1.4, §2.13, §3.11). `features.md` tags those worker screens MB-07 as an add-on, `pricing.md` §5.11 quotes them, and HR-14 (core) says "in the worker's language". Pick one answer, then label the screens.
3. **"The Gulf pack" means three different things.** `features.md` makes VAT, three-decimal dinars, Arabic and the country pack add-ons (AC-19, AC-20, CP-20, MB-08, SG-08). `rules-gcc.md` §14 tags about 30 rows "Pack" ("the paid country pack (SG-08, HR-16, AC-19)"). `pricing.md` puts VAT invoices, three decimals and a bilingual invoice in the Gulf core (PD6), sells only a "Gulf payroll pack" (AED 5,000), prices Arabic on its own (AED 10,000) and quotes e-invoicing. So rows like Saudi in-Kingdom hosting, nationals counts, Ramadan hours, health insurance tracking, the Saudi withholding tax field and the 10-year liability date have no price row. `screens.md` §3.13 also says "Arabic with the GCC pack". Write one table of what is Gulf core, payroll pack, Arabic, quoted.
4. **The sample uses add-ons the screens do not label.** Only Ask Lintora carries an "Add-on" tag. The sample company also uses: a second company (the Dubai LLC, `construction-company`), the UAE payroll pack (the WPS card), live view on three sites (two paid sites), and pay links (the portal's Pay button and AR-13's "[pay link]", which `pricing.md` §5.12 moves to the online payments add-on). Tailora labelled its add-ons; do the same, or the page shows add-ons as core.
5. **The name is printed everywhere and cleared nowhere.** The brief for this team says "[Name]". `features.md`, `seo.md`, `pricing.md`, `screens.md` and `brand.md` write "Lintora", and so do the committed prices, the eight held posts and the logo. `name.md` itself says no web, app store or register search ran for it. Run `name.md` §6 steps 1 to 3 before release, and keep the one-constant switch (`brand.ts` `PRODUCT`).
6. **Tally's prices are probably wrong.** `pricing.md` §3.1 and `seo.md` §4 give TallyPrime "Silver around ₹18,000 a year, Gold around ₹54,000 a year" from a content-farm list, and the held CN1 post prints them. Those look like the old one-time licence prices of Tally.ERP 9, not yearly fees [verify: general knowledge]. Re-read Tally's own price page or drop the row (§3, F12).
7. **A date runs out in 19 days.** The UAE e-invoicing step "appoint a provider by 30 Oct 2026" (revenue of AED 50 million or more) is in `pricing.md` §6.2, `seo.md` §4, `rules-gcc.md` §1.2 and the held UAE post. Reword it as past at release.
8. **The brief's blog ask is only partly met.** The founder asked for posts on "construction crm, erp, project management tools", "based on different nationals and pricing". `seo.md` §6.2 drops the construction CRM post and any Gulf cost post, has no post led by project management tools, and folds Qatar, Kuwait, Oman and Bahrain into one payroll post. The reasons are good (Planner data, `/blog/real-estate-crm-kerala` already exists), but the founder should agree, or add a contractor CRM post (tender to award, which `seo.md` §1.2 row 3 says is rarely written about) and a Gulf cost post (the brief names KWD).
9. **"Where that cost went" is read narrowly.** On lump-sum and item-rate jobs, the client sees value of work done by package, not real spend (`features.md` §8.4; the sample villa is lump sum). That protects the contractor, but it is a reading of the brief, not the brief. Make it a named founder decision.
10. **Gaps a buyer will ask about** (§2): revenue on long contracts (percentage of completion, work in progress, unbilled revenue) and UAE corporate tax; Gulf post-dated cheques; price escalation and liquidated damages; a project insurance register; the legal weight of OTP approvals; GSTR-2B matching and TDS certificates.
11. **The sample world repeats Tailora's day.** Both are set on Wednesday 28 October 2026 at 11:40 am (pets `screens.md` line 10). Pick another day so the proposals look different and keep their own dates for the proposal-family check. While there: the portal's sample rate of ₹24.00 for AED 1 sits about 9% under the rate in `pricing.md` (₹26.3477), which a Gulf-based owner will notice; use about ₹26. And P-101's 54.3% uses ₹1,07,10,000 as its base while its package table adds to ₹1,04,00,000 (§4, C10).
12. **Demo screens: 17 or 16?** `features.md` §12 lists 17 (with drawings and RFIs, a change order screen and developer sales); `screens.md` has 16 (with cameras and Ask, without those three). If "all UI screens" means every module, reports, settings and roles, and developer sales have no screen. Reconcile and update `features.md` §2's pointer.
13. **Old law numbers and small rule clashes.** `features.md` §9 item 20 cites s. 194C and `seo.md` §4 cites s. 43B(h); from 1 Apr 2026 these are s. 393 and s. 37(2)(g) of the Income-tax Act, 2025 (`rules-india.md` §2.1, §2.3). HR-06 allows cash wages while `rules-india.md` §3.4 says contractors pay wages by bank or electronic mode. AR-20 and AR-29 send at 9:00 pm, the first minute of the quiet hours set in `features.md` §6.1.
14. **Two wording fixes for honesty.** CN3's meta says "no site work from 12:30 to 3 pm in summer"; the rule stops outdoor work in the sun, with exemptions. A 158-character fix: "What construction software must do in the UAE in 2026: wages through WPS by the 1st, the summer midday break for outdoor work, and VAT on bills and retention." And SD1's sentence on Luxart Builders and Hiline Developers (`seo.md` §5.9) is new wording: the consent register shows "not on file" for both, and Hiline's site was "since replaced by another team's". Use only the words their case studies print.
15. **The plan layer is missing.** There is no `plan.md` with a founder summary and one list of decisions (PD1 to PD16, N1 to N3 and SD1 are spread over three files), and `docs/HANDOFF-PROPOSALS.md` §4 is still a placeholder (the file itself is committed, as `5b4e860`).

---

## 1. Coverage: the founder's brief, item by item

| # | The brief asks for | Where it is covered | Status |
|---|---|---|---|
| 1 | "An entire plan like Wagly and Odanta" | Research files: features, SEO, India and Gulf rules, pricing, name, brand, screens | **Partial:** no `plan.md` with a founder summary and one decision list, as Tailora had |
| 2 | "A full fledged construction ERP" | `features.md`: 25 modules, 367 features | Covered |
| 3 | "With all UI screens" | `screens.md`: 16 screens; `features.md` §12: 17 | **Partial:** no screen for reports, settings and roles, or developer sales; drawings and change orders are folded into other screens |
| 4 | "Best designing, Poppins font, great premium design" | `brand.md` §3 (Poppins through the site's `next/font`), §4 (palette with measured contrast); `screens.md` §1.2, §1.7 | Covered |
| 5 | "Best usable for construction companies" | `screens.md` §1.3 (sunlight, gloves, offline, shared tablets, the Gulf summer), §1.4 (languages) | Covered |
| 6 | Manage leads | LD-01 to LD-19; screen 2 | Covered |
| 7 | Manage projects | PJ, DP; screens 4 and 6 | Covered |
| 8 | Manage accounts | AC-01 to AC-24; screen 12 | Covered |
| 9 | "Projects having their own individual boards for each team" | TB-01 to TB-16 (hand-offs TB-05, links TB-06); screen 5 | Covered |
| 10 | Automations | AU-01 to AU-12; 50 rules (`features.md` §6.1); screen 13 | Covered |
| 11 | WhatsApp updates | WA-01 to WA-10; `features.md` §6.2; message costs in `pricing.md` §5.13 | Covered |
| 12 | Client login portal | CP-01 to CP-20 (phone OTP); screen 16 | Covered |
| 13 | Review work status | CP-02, CP-03, CP-12 | Covered |
| 14 | View live work, sourced from CCTV | CV-01 to CV-15, `features.md` §7; screens 7 and 16; first site in the core (`pricing.md` §5.4) | Covered, with limits: further sites paid monthly, the relay box at cost, Saudi sites off until a lawyer agrees |
| 15 | View accounts and amounts paid by clients | CP-05, CP-08, CP-19 | Covered |
| 16 | "Where that cost went to, cost breakdown" | CP-06 and `features.md` §8 | **Covered with a decision:** real spend only on cost-plus jobs; value of work on lump-sum and item-rate jobs (must fix 9) |
| 17 | 3. Estimating and preconstruction | ES-01 to ES-22; screen 3 | Covered |
| 18 | 4. Supply chain, procurement and subcontractor management | PR, ST, SC; screens 8 and 9 | Covered |
| 19 | 5. Equipment and fleet management | EQ-01 to EQ-15; screen 10 | Covered |
| 20 | 6. Workforce, payroll and HR | HR-01 to HR-21; screen 11; Gulf payroll as a priced pack | Covered |
| 21 | Items 1 and 2 of the founder's numbered list (it starts at 3), and any after 6 | Not named in the brief; probably projects and money, which are covered | **Ask the founder** whether the pasted list was cut |
| 22 | "Do your research, make sure if I missed something, add it" | `features.md` §9 (40 items), `rules-india.md` §12 (11 items), `rules-gcc.md` | Covered; gaps remain (§2 here) |
| 23 | "Great UI and UX" | `screens.md` §1 | Covered |
| 24 | Blog posts on construction CRM, ERP and project management tools | `seo.md` §6: CN1 to CN8 | **Partial:** no CRM post (dropped, §6.2), no post led by project management tools |
| 25 | Posts "based on different nationals" | India, Kerala, UAE, Saudi Arabia; the four smaller states in CN6 (payroll only) | **Partial:** no Kuwait, Qatar, Oman or Bahrain post of its own |
| 26 | Posts on pricing | CN1 (India); Gulf prices only as paragraphs | **Partial:** no Gulf cost post (dropped, §6.2) |
| 27 | "Starts from 1500 USD, equivalent round figure INR, KWD, etc." | `pricing.md` §0 to §4: INR 1,40,000 · AED, QAR or SAR 5,500 · KWD 450 · OMR or BHD 550 | Covered. INR 1,40,000 is USD 1,446.68 (3.55% under); the Gulf figure breaks the list's India × 1.3 rule on the brief's word (PD3) |
| 28 | "Create this as another branch" | `claude/construction-erp` | Covered |
| 29 | "Best SEO coming to our website, based on this project" | `seo.md`: slug, title, meta, H2 map, schema, links, 8 posts, 66 Planner phrases | Covered; volumes measured for only a few phrases |
| 30 | "An md file about what you did for pet management, this, and Odanta, for Claude Code in VS Code" | `docs/HANDOFF-PROPOSALS.md` §2 (Odanta), §3 (Tailora) | **Partial:** §4 (construction) is a placeholder; the file is committed (`5b4e860`) |

---

## 2. Gaps: what a construction company in India or the GCC would expect that no file covers

All from our own reading of how contractors run their books and sites [ours]; the law names are [verify: general knowledge] until read at source.

| # | Gap | Who expects it | Where it would go |
|---|---|---|---|
| G1 | **Revenue on long contracts:** percentage of completion, work in progress, unbilled revenue and billing ahead of work (India: Ind AS 115 or AS 7 for books, ICDS III for tax; Gulf: IFRS 15). Also **UAE corporate tax** (9% above AED 375,000) and Saudi zakat: no rules file names either [verify: general knowledge] | Accountants and auditors of any mid-size contractor; banks reading the accounts | AC (with AC-13, AC-15); `rules-india.md` and `rules-gcc.md` |
| G2 | **Post-dated cheques:** a register of cheques issued and received, maturity alerts, bounced cheques. `seo.md` §1.3 notes Gulf vendors stress them (S53), but no feature covers them | Gulf contractors; many Kerala firms too | AC-08, AC-07 |
| G3 | **Price escalation and liquidated damages:** price variation clauses for steel, cement, fuel and labour (CPWD-style formula clauses), and delay penalties on client contracts and subcontracts | Public works contractors; Gulf FIDIC jobs | CO, AC, SC (CO-10 is an add-on claims log only) |
| G4 | **GST return data:** GSTR-1 export, GSTR-2B matching before input credit is taken, and TDS certificates to subcontractors. RP-09 gives summaries only | Every GST-registered contractor's accountant | AC, RP |
| G5 | **Insurance register per project:** contractor's all risks, employees' compensation for workers outside ESI, third party, plant; claims and expiry | Gulf clients ask for CAR policies; Indian principal employers | AC-16, DC-09, a new insurance list |
| G6 | **Legal weight of OTP approvals:** change orders (CO-03) and the portal approval (screen 16) rely on an OTP click. No rules file covers e-signature law in India (IT Act, Aadhaar eSign), the UAE or Saudi Arabia [verify: general knowledge] | Any contractor in a dispute over extra work | `rules-india.md`, `rules-gcc.md`; CO-03 |
| G7 | **Fit-out depth:** a design stage (concept, 3D, revisions, design fee billing), workshop production for joinery and modular units, and Gulf fit-out approvals (mall or building management NOCs, civil defence, utility and free zone authority permits). Fit-out firms are a named buyer, but the files give them kitchen and wardrobe packages and one H2 | Interior fit-out firms in Kerala and Dubai | ES, PJ, PR, ES-16 |
| G8 | **Gulf manpower:** work permit and visa quota tracking, government relations (PRO) tasks, and hired manpower from labour supply companies on hourly timesheets billed by the agency | UAE and Saudi contractors | HR, SC |
| G9 | **Fleet extras:** tolls and traffic fines per vehicle and driver (Salik, FASTag), fuel cards, third-party inspection certificates for cranes and lifting gear | Fleet managers in both markets | EQ-09, EQ-04 |
| G10 | **Wages by bank, in bulk:** a bank upload file for wages and supplier payments (NEFT or the bank's format in India). `rules-india.md` §3.4 says contractors pay wages by bank or electronic mode, yet HR-06 allows cash | Indian contractors with 50 to 500 workers | HR-06, AC-07 |
| G11 | **Joint development with landowners:** the landowner's share of units in a Kerala developer project | Kerala developers | RE add-on |
| G12 | **One group view in one currency:** the screens never add rupees and dirhams; an owner with a Gulf sister company will want a converted total at a rate the company sets | Groups like the sample company | HM-10, AD-02 |
| G13 | **After handover:** annual maintenance contracts and service calls | Gulf fit-out and MEP firms | QS-12, CP-17 |
| G14 | **Support terms for care:** response times, an uptime target and the data exit at the end. `pricing.md` §5.1 says what care covers, not how fast | Every buyer comparing with a monthly app | `pricing.md` §5.14 |
| G15 | **Research still to run:** the name's clearance, a Keyword Planner run for the 66 phrases, native-speaker checks for Malayalam, Hindi and Arabic strings, and a fresh read of the twelve facts below | The lead | Follow-up run with a new search budget |

---

## 3. Facts: the twelve riskiest, re-checked

Picked from `rules-india.md`, `rules-gcc.md`, `pricing.md` and `seo.md` for how much they shape a price, a screen or a post, and how likely they are to be new, conflicting or stale. **No fresh read was possible for any of them** (see the start).

### F1. UAE e-invoicing dates

- **The files say:** revenue of AED 50 million or more appoints an Accredited Service Provider by 30 Oct 2026 and goes live by 1 Jan 2027; others by 31 Mar 2027, live 1 Jul 2027 (`rules-gcc.md` §1.2; `pricing.md` §6.2; `seo.md` §4).
- **Source cited:** UAE Ministry of Finance, Ministerial Resolution No. 66 of 2026 amending Decision 244 of 2025, https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf ; MoF e-invoicing page, https://mof.gov.ae/en/about-us/initiatives/einvoicing/ (read 4 Oct 2026 by `src/content/blog/uae-e-invoicing.md`; read 11 Oct 2026 by Odanta's rules stage) [primary, as those files read them].
- **Our check:** the site's post records the first deadline as "originally 31 July 2026", which matches our general knowledge of Decision 244 [verify: general knowledge]. Nothing we know contradicts the amendment.
- **Status: unconfirmed, no contradiction.** Risk is time: the date passes on 30 Oct 2026, 19 days from today.

### F2. UAE wage protection: Resolution 340 of 2026

- **The files say:** in force 1 Jun 2026, replacing Resolution 598 of 2022; wages due by the 1st of the next month; on-time share up from 80% to 85% (`rules-gcc.md` §1.3; `seo.md` §4, CN3, CN6; `screens.md` §2.9).
- **Source cited:** Deloitte Middle East, "UAE introduces a new rule for WPS effective 1 June 2026", https://www.deloitte.com/middle-east/en/services/tax/perspectives/uae-introduces-a-new-rule-for-wps-effective-1-june-2026.html ; EY, "UAE introduces enhanced Wage Protection System, effective 1 June 2026", https://www.ey.com/en_gl/technical/tax-alerts/uae-introduces-enhanced-wage-protection-system-effective-1-june-2026 [search extract, 11 Oct 2026].
- **Our check:** after our general knowledge; it neither confirms nor contradicts. The files already note that the day-by-day sanctions differ between Deloitte and EIG Law.
- **Status: unconfirmed.** Read MOHRE's text before a post or a screen names "Resolution 340".

### F3. Qatar: Decision 50 of 2026

- **The files say:** published 7 Sep 2026, in force the next day; wages due on the 1st, through WPS within seven days (`rules-gcc.md` §3.3; `seo.md` §4, CN6).
- **Source cited:** EY Tax News, "Qatar amends wage protection system salary payment deadlines effective 8 September 2026", https://taxnews.ey.com/news/2026-2050-qatar-amends-wage-protection-system-salary-payment-deadlines-effective-8-september-2026 [search extract, 11 Oct 2026].
- **Our check:** one source only; after our general knowledge.
- **Status: unconfirmed.**

### F4. Kuwait: the Kuwait Wage Payment System (KWPS)

- **The files say:** the Central Bank of Kuwait launched KWPS in late Sep 2026; the Public Authority for Manpower monitors employers (`rules-gcc.md` §4.3; `seo.md` §4; `pricing.md` §5.5).
- **Source cited:** Khaleej Times, "Kuwait launches system to monitor wage payments to private sector employees", https://www.khaleejtimes.com/world/gulf/kuwait-launches-wage-payment-system-private-sector-employees ; Telangana Today, "Kuwait mandates digital salaries for private sector", https://telanganatoday.com/kuwait-mandates-digital-salaries-for-private-sector-including-foreign-workers [search extract, 11 Oct 2026].
- **Our check:** news only, no Central Bank or authority text; after our general knowledge; how it fits the older five-staff bank rule is open.
- **Status: unconfirmed.** `pricing.md` already quotes Kuwait payroll until its file rules are read (PD10): keep that.

### F5. Saudi e-invoicing: Wave 25

- **The files say:** VAT-registered businesses whose VAT revenue passed SAR 187,500 in any year from 2022 to 2025 connect to Fatoora by 1 Feb 2027 (`rules-gcc.md` §2.2; `seo.md` §4; `SAR_EINVOICE_NOTE` in `prices.ts`).
- **Source cited:** ZATCA, "E-Invoicing roll-out phases" (last updated 1 Sep 2026), https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx (read 8 and 9 Oct 2026 by `serp-gcc.md` and `prices.ts`) [primary, as read].
- **Our check:** our general knowledge has waves down to SAR 375,000 by mid 2026, so a next wave at SAR 187,500 fits the pattern [verify: general knowledge].
- **Status: unconfirmed, no contradiction.**

### F6. Saudi GOSI rates

- **The files say:** expatriates 2%, employer only; Saudis registered before 3 Jul 2024, 21.5%; on or after, 23.5% from 1 Jul 2026 "by most sources, 22.5% by one"; base basic plus housing, capped at SAR 45,000 (`seo.md` §4; `rules-gcc.md` §2.3).
- **Source cited:** PaySpace, "Saudi Arabia GOSI Contribution Rates Increase 1 July 2026", https://payspace.com/blog/saudi-arabia-gosi-contribution-rates-increase-1-july-2026-new-employee-employer-rates [search extract, 11 Oct 2026].
- **Our check:** under the Social Insurance Law in force from 3 Jul 2024, the pension share for new entrants rises by half a point each for employer and employee every 1 July from 2025, so 22.5% from 1 Jul 2025 and 23.5% from 1 Jul 2026 [verify: general knowledge]. That supports 23.5%; the "22.5%" source is probably last year's rate.
- **Status: unconfirmed; general knowledge agrees with 23.5%.** Read gosi.gov.sa before CN4 prints it.

### F7. EPF wage ceiling of ₹25,000 from 17 Sep 2026

- **The files say:** S.O. 5109(E) of 17 Sep 2026 sets ₹25,000 a month under the Code on Social Security, replacing S.O. 2702(E) of 29 May 2026 (₹15,000); September is split in two (`rules-india.md` §3.3, facts item 9).
- **Source cited:** SCC Online, "Labour Ministry notifies ₹25,000 wage ceiling under Social Security Code", scconline.com/blog/post/2026/09/19 ; Argus Partners; CAclubindia [search extract, 11 Oct 2026].
- **Our check:** after our general knowledge; secondary sources only; they cite different clauses (s. 2(88) or s. 2(89)).
- **Status: unconfirmed.** Read S.O. 5109(E) in the Gazette before payroll is coded. The product keeps ceilings as dated data, which limits the harm.

### F8. The construction workers' cess and who pays it

- **`rules-india.md` §3.5 says:** 1% of the cost of construction, land left out (S.O. 2322(E), 8 May 2026); work on a person's own house costing up to ₹50 lakh is outside the Code on Social Security; in Kerala, "Building cess only for houses above ₹50 lakh as new labour codes take effect".
- **`seo.md` §4 and CN2 say:** owners of buildings costing ₹10 lakh or more pay; buildings under ₹10 lakh and under 100 sq m are exempt (Onmanorama, 2022 and 2023), under the 1996 Cess Act.
- **Sources cited for the newer rule:** Ministry of Labour and Employment, "The Code on Social Security, 2020", https://labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf [primary, search extract]; Onmanorama, 24 Nov 2025, https://onmanorama.com/news/kerala/2025/11/24/construction-cess-exemption-labour-codes-kerala.html [search extract]; Taxmann and Taxheal on S.O. 2322(E) [search extract]; all read 11 Oct 2026 by `rules-india.md`.
- **Our check:** our general knowledge of the Code's definition (own house up to ₹50 lakh left out) agrees with `rules-india.md` [verify: general knowledge].
- **Status: `seo.md`'s version is wrong (superseded since 21 Nov 2025); `rules-india.md`'s is unconfirmed but agrees with the Code as we know it.**

### F9. TDS on contractors under the Income-tax Act, 2025

- **The files say:** from 1 Apr 2026, s. 393(1), Table Sl. No. 6(i): 1% for an individual or HUF, 2% for others; ₹30,000 a payment, ₹1,00,000 a year (`rules-india.md` §2.1; `screens.md` §2.7).
- **Source cited:** Income Tax Department, "FAQs on the transition to the Income-tax Act, 2025", incometaxindia.gov.in/documents/81799/11848482/FAQs-on-Interplay-and-Transition.pdf ; "Section 393", incometaxindia.gov.in/w/section-393-5 [primary, search extract, 11 Oct 2026].
- **Our check:** the 2025 Act applies from 1 April 2026 and gathers TDS into s. 393 [verify: general knowledge]. The table numbering was not checked.
- **Status: unconfirmed; general knowledge agrees.** `features.md` §9 item 20 (s. 194C) and `seo.md` §4 (s. 43B(h)) still use 1961 Act numbers.

### F10. The four labour codes

- **The files say:** in force 21 Nov 2025, replacing 29 central laws; central rules notified 8 May 2026; Kerala's rules unclear (`rules-india.md` §3.1; `seo.md` §4).
- **Source cited:** PIB factsheet, "Occupational Safety, Health and Working Conditions (OSH) Code, 2020", pib.gov.in/FactsheetDetails.aspx?Id=150475 ; PIB PRID 2193095 [primary, search extract]; EY India, "New labour codes implemented across the country effective 21 November 2025", https://www.ey.com/content/dam/ey-unified-site/ey-com/en-in/alerts-hub/2025/11/new-labour-codes-implemented-across-the-country-effective-21-november-2025.pdf [search extract]; all read 11 Oct 2026.
- **Our check:** general knowledge agrees with 21 Nov 2025 [verify: general knowledge]; the 8 May 2026 rules are after our knowledge; for Kerala the sources conflict.
- **Status: unconfirmed; general knowledge agrees on the start date.**

### F11. WhatsApp charges from 1 Oct 2026

- **The files say:** service replies charged after the first 1,000 free a month per number, and utility messages inside the 24-hour window charged, both from 1 Oct 2026; India utility ₹0.115 plus GST; UAE utility AED 0.0576 plus VAT (`pricing.md` §5.13; `rules-india.md` §9; `screens.md` §2.16).
- **Source cited:** Meta, "Pricing for non-template messages", https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages , and WhatsApp Business FAQ, https://whatsappbusiness.com/resources/faq [primary, read 10 Oct 2026 by `docs/research/ai-agents-2026-10-09/facts.md` §3.2]; rates from Free Press Journal (30 Sep 2026) and ChatMaxima [secondary].
- **Our check:** our general knowledge (to mid 2026) has service messages free since Nov 2024 and utility templates inside the window free since 1 Jul 2025 [verify: general knowledge]. `facts.md` quotes Meta's dated pages changing both from 1 Oct 2026, and notes that other Meta pages still say "free". The newer primary read wins over our memory.
- **Status: unconfirmed today; backed by a primary repo read; the rates are secondary.** Re-read Meta's rate card on the build day.

### F12. Tally Prime prices

- **The files say:** "Silver around ₹18,000 a year, Gold around ₹54,000 a year"; construction add-ons ₹10,000 to ₹40,000 (`pricing.md` §3.1; `seo.md` §4; printed in the held post `construction-erp-cost-india.md`).
- **Source cited:** Construction Estimator India, construction ERP lists, https://constructionestimatorindia.com/?p=10059 (and related) [search extract, 11 Oct 2026].
- **Our check:** ₹18,000 and ₹54,000 were the one-time licence prices of Tally.ERP 9 Silver and Gold before GST, not yearly fees; TallyPrime is sold as a one-time licence or a rental at other figures [verify: general knowledge]. The held post adds a caveat, but still prints them as yearly.
- **Status: unconfirmed, likely wrong.** Read Tally Solutions' own price page before CN1 prints any Tally figure, or drop the row.

### Also worth a fresh read (not in the twelve)

- **FBIL rate** INR 96.7733 a dollar (8 Oct 2026; a primary read by `docs/research/it-services-2026-10-09/pricing.md`). INR 1,40,000 holds from 93.34 to 98.24, so only a big move matters.
- **GST on works contracts** after 22 Sep 2025 (single houses, roads, low-cost housing): the files already say the sources conflict.
- **Bahrain's midday ban** dates and hours; **Oman** Resolution 729 of 2024; **Bahrain** LMRA WPS from Feb 2026; **Nitaqat** counting only Qiwa contracts from 15 Apr 2026; the **Kerala High Court** cess ruling of Aug 2026; **DPDP** duties from 13 May 2027.
- **AIS 140** (`features.md` §9 item 39): "required on Indian commercial vehicles" is wider than our understanding, which is public service vehicles and, in some states, national permit goods vehicles [verify: general knowledge].

---

## 4. Consistency between files

| # | What disagrees | Files | Fix |
|---|---|---|---|
| C1 | **The name.** "[Name]" in the two rules files; "Lintora" in features, SEO, pricing, screens and brand (and in code and posts); not cleared by any search | all; `name.md` §6 | Founder decision N1; run the clearance before release |
| C2 | **Kerala cess threshold:** ₹10 lakh and 100 sq m against ₹50 lakh | `seo.md` §4, CN2 row; `rules-india.md` §3.5 | Use `rules-india.md` (F8) |
| C3 | **Worker languages:** Bengali, Assamese, Odia and Tamil slips shown as normal; tagged add-on (MB-07); quoted in pricing; HR-14 core says "in the worker's language" | `screens.md` §1.4, §2.13, §3.11; `features.md` HR-14, MB-07; `pricing.md` §5.11 | One answer, then labels |
| C4 | **What the Gulf pack holds:** add-ons in features; about 30 "Pack" rows in rules-gcc; VAT in the Gulf core and only a payroll pack in pricing; "Arabic with the GCC pack" in screens | `features.md` AC-19, AC-20, CP-20, MB-08, SG-08; `rules-gcc.md` §14; `pricing.md` PD6, §5.5, §5.6; `screens.md` §3.13 | One table: Gulf core, payroll pack, Arabic, quoted |
| C5 | **Online payments:** CP-08 core (card, pay link) against the add-on in pricing; the portal's Pay button and AR-13's "[pay link]" carry no label | `features.md` CP-08, AR-12, AR-13; `pricing.md` §5.8, §5.12; `screens.md` §2.16, §3.16 | Label, or show the UPI QR in core |
| C6 | **Add-ons in the sample, unlabelled:** Dubai company, UAE payroll pack, two paid live view sites | `screens.md` §2.1, §2.9, §2.15, §3.1, §3.11 | "Add-on" tags, as Tailora's screens |
| C7 | **Same day and time as Tailora:** Wednesday 28 October 2026, 11:40 am | `screens.md` §2.1; pets `screens.md` line 10 | Another day |
| C8 | **17 or 16 demo screens,** with different screens | `features.md` §2, §12; `screens.md` §3 | Reconcile |
| C9 | **Rupees to dirhams:** ₹24.00 for AED 1 (sample) against INR 26.3477 (FBIL) | `screens.md` §3.16, §5 item 4; `pricing.md` §2 | About ₹26.00 |
| C10 | **P-101 % done:** 54.3% is ₹58,16,000 of ₹1,07,10,000 (with changes), but the package table that makes ₹58,16,000 adds to ₹1,04,00,000 (without CO-01 and CO-02); on that base it is 55.9% | `screens.md` §2.6 | Add the two changes as package rows, or use one base |
| C11 | **Snapshot hours:** 12 site hours (48 a day, 0.58 GB a month, used by pricing) against 8 am to 6 pm (40 a day) | `features.md` §7.3; `pricing.md` §5.4; `screens.md` §2.15 | One figure |
| C12 | **Quiet hours** 9:00 pm to 8:00 am against AR-29 (owner's summary, 9:00 pm) and AR-20 (to the PM, 9:00 pm) | `features.md` §6.1 | Move both to 8:30 pm, or exempt staff messages |
| C13 | **Law numbers:** s. 194C and s. 43B(h) against s. 393 and s. 37(2)(g) | `features.md` §9 item 20; `seo.md` §4; `rules-india.md` §2.1, §2.3 | New Act numbers, old ones in brackets |
| C14 | **Cash wages:** HR-06 allows cash; `rules-india.md` §3.4 says contractors pay by bank or electronic mode | `features.md` HR-06 | Cash only where the law allows, with a warning |
| C15 | **Two sample worlds:** pricing's cost samples (a Kozhikode contractor with a Kochi branch; a Dubai contractor) are not the screens' Sample Builders (Kozhikode, with a Dubai LLC) | `pricing.md` §6; `screens.md` §2 | If the page or CN1 shows "what it costs", price Sample Builders from the ladder |
| C16 | **UAE midday fines:** stated as fact in features; "from older articles, verify" in rules-gcc | `features.md` §9 item 11; `rules-gcc.md` §1.5 | Mark [verify] |
| C17 | **Kerala low-risk permits:** "under 3,000 sq ft, up to 10 m" against "the numbers conflict" (300 or 330 sq m; 7 or 10 m) | `features.md` §9 item 13; `rules-india.md` §5 | Use `rules-india.md` |

Checked and consistent: every price figure between `pricing.md`, `name.md`, `seo.md` and `src/content/prices.ts`; the core INR 1,40,000 and its meta length; all screen sums; the feature and rule counts; the midday windows for five of the six countries; VAT rates by country; the e-invoicing dates across rules, pricing and SEO.

---

## 5. Rule breaks

| Check | Result |
|---|---|
| Em dash | None in the eight files |
| Spaced en dash | None |
| The word the house rules ban for Marketlube | Not used. Marketlube is "a growth partner" wherever it is described |
| Best, top or #1 in a proposed title or heading | None. The words appear only where the files quote rivals' titles ("Kochi's #1", "Best ... 2026") or state the house ban |
| Titles over 60 characters | None. Page title "Lintora: Construction ERP for Contractors and Builders" is 54 as an absolute title; with " \| Marketlube" it would be 67, so it must ship absolute, as Tailora's does. Fallback 47. Posts CN1 to CN8: 57, 49, 56, 57, 59, 58, 54, 57. Later posts: 50, 54, 51, 57 |
| Metas outside 140 to 160 | None. Page 156 (no price) and 154 (with INR 1,40,000); CN1 159, CN2 157, CN3 159, CN4 153, CN5 158, CN6 154, CN7 158, CN8 157 (counted by script) |
| Banned items in the house never list (names, addresses, partner-status claims, a web address for the product) | None found |
| "[Name]" rule for this team | Not followed in five files (C1); each carries a name note |
| Honesty | No invented clients, figures, testimonials or certifications seen. Two cautions: CN3's meta overstates the midday rule, and SD1's Luxart and Hiline sentence goes beyond published words (must fix 14) |
| "Sample data" on every frame | Set as screen rule 11 (`screens.md` §1.7) |

---

## 6. Open questions for the lead

1. Was the founder's numbered list cut short? It starts at "3." and ends at "6".
2. Does "where that cost went" mean real spend for every client, or value of work on lump-sum jobs (the files' default)?
3. Worker languages beyond English, Malayalam and Hindi: core or add-on?
4. Does the founder want a construction CRM post and a Gulf or Kuwait cost post, against `seo.md`'s reasons for leaving them out?
5. Keep "Lintora" in the build while its clearance waits, or switch every file to "[Name]" until it passes?
6. A follow-up run with a fresh search budget should read the twelve facts in §3 at their sources, F1, F7, F8 and F12 first.

---

## 7. Sources

**Tried on 11 Oct 2026 and failed:** WebSearch, one call ("budget used up", shared limit of 200 calls per turn); WebFetch https://mof.gov.ae/en/about-us/e-invoicing and https://www.cbk.gov.kw/en ("getaddrinfo ENOTFOUND").

**Outside sources named in §3** are the ones the reviewed files cite, with the tags and read dates those files give. This stage did not re-open any of them.

**Read in the repo (11 Oct 2026):** this folder's `features.md`, `seo.md`, `rules-india.md`, `rules-gcc.md`, `pricing.md`, `name.md`, `screens.md`, `brand.md`; `docs/HANDOFF-PROPOSALS.md`; `docs/research/pets-2026-10-11/screens.md` and `plan.md`; `docs/CONSENT-REGISTER.md` (the Luxart Builders and Hiline Developers rows); `docs/research/ai-agents-2026-10-09/facts.md` §3.2; `src/content/blog/uae-e-invoicing.md`; `src/content/prices.ts` (the ten construction rows); `src/content/site.ts` (the HiLITE Business Park address); the eight held posts `src/content/blog/construction-*.md` and `ra-bill-retention-contractors.md`.

**Our own checks:** a scratch script (not in the repo) re-ran the screens' and pricing sums, the weekdays, the feature counts and the title and meta lengths.

**General knowledge, to verify before any use** (each marked where used): the original 31 Jul 2026 date in Decision 244 of 2025; GOSI's yearly half-point steps for new entrants; the Code on Social Security's ₹50 lakh own-house limit; the Income-tax Act, 2025 start date and s. 393; the labour codes' 21 Nov 2025 start; WhatsApp's 2024 and 2025 pricing rules; Tally.ERP 9's old one-time licence prices; the reach of the AIS 140 mandate; percentage-of-completion standards (Ind AS 115, AS 7, ICDS III, IFRS 15); UAE corporate tax at 9% above AED 375,000; e-signature laws in India, the UAE and Saudi Arabia.
