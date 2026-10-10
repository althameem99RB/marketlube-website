# Critique: proof, compliance and build feasibility (IT plan, T18)

**Reviewer's lenses:** honesty and proof (every claim traceable to the site or the consent register, with its label; no implied offices, partnerships, certifications or clients; the proof gates in SEO-PRACTICES and `gates.ts`; no doorway pages); compliance claims (UAE and Saudi e-invoicing, VAT, other rules: accurate, sourced, dated, no promised compliance); build feasibility (one build lead, the 8 GB Mac, pushes 22, 23, 24a and 24b in flight, file conflicts, effort).

**Written:** 9 Oct 2026, about 02:10 to 03:40 IST. `plan.md` was read in full and not edited.

**Read beside it:** `pricing.md` (§0, §4, §5, §8), `serp-uae.md` §8, `serp-gcc.md` §6 and §11, `scale-risk.md` §6 and §11, `scale-max.md` §4, `forecast.md` §2 and §5, the saved Google pages (`scale-raw/google/`), the saved xale.in pages (`demand-tools/xale/ai-telecaller.html`, `pricing-tools/xale.html`).

**Read in the repo (read only):** CONSENT-REGISTER; SEO-PRACTICES; SEO-KEYWORDS §0 and §1.2; CONTENT-AUTHORING (FAQ markup, cadence); TASKS; `docs/launch/scorecard.md`; the SpiderWorks action plan §2; `src/content/services.ts`, `case-studies.ts` (Xale, ReelsBuddy, ZAJEL), `projects/real.ts` (Branch Accounts CRM), `src/lib/gates.ts`, `src/lib/indexable.ts`; posts B11, N3, W9, C10, C23, C24; push 22's diff (`consult-22`, through `git diff`); push 23's spec (`edu-build/spec.md` §4.6, §4.8); the Cowork reports of 7 and 8 Oct and the indexing-queue prompt.

**Web requests:**
- One curl of `https://panashi.ae/` (title and meta) and one of `https://marketlube.in/services/web-development`, saved in `critique-proof-web/`.
- Two web searches: UAE Decision 66 of 2026 and ZATCA wave 25.

**Severity:**
- **A:** fix before push 25 is built. A claim, gate or rule would go live wrong.
- **B:** fix inside push 25.
- **C:** fix before the later posts, pages or docs named.

---

## Top findings in one minute

1. **(A) The ERP page links a dashboard that may be the "confidential" accounting software.** The Branch Accounts dashboard is already public, and its modules match the founder's accounting software. The ERP page would say "its screens stay private" while linking to that public dashboard (finding 1).
2. **(A) The ReelsBuddy quotation and invoice maker is sold as AI in seven places.** The plan's own D66 and G27e say no "AI" until the founder confirms a model drafts them (finding 2).
3. **(A) Skymark's AI receptionist becomes "built for Skymark" and a case-study AI proof.** The founder wrote "we have for skymark", and the plan's own G27d asks whether it is part of Xale (finding 3).
4. **(A) The pace rules contradict each other and the scorecard.** At today's 29% indexed share, the adopted stop rule freezes every new URL, posts included. The ramp and the forecast assume otherwise (finding 4).
5. **(A) The ERP compliance FAQ answers "Yes." and its timeline is incomplete.** /pricing also prints Saudi riyal prices for ERPs and invoicing with no ZATCA or Arabic-invoice caveat. ZATCA's wave 25 (SAR 187,500, Fatoora by 1 Feb 2027) is confirmed (finding 5).
6. **(A) The proof gate code counts the same project twice.** The ERP page's third proof row (Xale's ERP and HR modules) appears nowhere a reader can check (finding 6).
7. **(A) D64's Arabic fix stops short.** The e-commerce and UI/UX pages keep their Arabic promises in the build spec (finding 7).
8. **(A) The custom-versus-Odoo-and-Zoho numbers use our floor prices and leave out Odoo's first-year price.** Using our own B11 worked example, the CRM conclusion flips at 25 users (finding 8).
9. **(B) Push 25's effort estimate and calendar are optimistic, and the plan's two effort models disagree by about 3 times** (findings 9 and 17).

---

## Findings

### 1. (A) The accounting software may already be public; the ERP page links to it while saying its screens stay private

- **Plan:**
  - §5.7 proof rows (line 405).
  - §17.4.7 deliverable 5 (line 1410).
  - §12.4 G27c (line 1027).
  - §16 and §17.6 (`erp-ai-accounting`).
  - §17.7, the "Our accounting software" row.

**Problem:** The founder wants the accounting software's design and contents kept off the site ("cant publish our design or contents, since they are confidential"). The plan's deliverable 5 says "These are the modules of the accounting software our team built; its screens stay private". In the same sentence it links "branch-wise profit and loss" to `/work/accounts-crm-dashboard`, a page that shows a branch accounts dashboard. If the two are the same system, the site already shows what the founder calls confidential, and the new page points readers to it. If they are different, the link tells readers the opposite. G27c treats the question only as a proof count. Deliverable 5 also gives the accounting software "every entry in an audit log". No audit log is in the founder's module list, and an audit trail is a compliance feature for company accounts in India.

**Evidence:**
- **Founder, round 2, item 5** (`docs/research/it-founder-answers-2026-10-08.md`). The modules seen in the screenshot are: Dashboard, Daybook, Summary, Liability, Receivables, Reminder, Branch Wise PnL, Assets, Capital, Ledger, Budget Planner, Commission.
- **`src/content/projects/real.ts`, lines 108 to 135:** the Branch Accounts CRM, "Multi-branch finance business (name withheld)". Its deliverables are "Accounts dashboard", "Branch-wise P&L reporting", "Income & expense tracking", "Outstanding payments" and "Payment reminders". Its approach includes "A branch-wise monthly P&L chart".
- **Where its screenshot appears:** the screenshot (`accoundingsDash`, `media.ts` line 151) is that /work page's cover. It is also the CRM page's hero (`services.ts` line 802) and appears in four service walls and galleries (`looks.ts` lines 463, 473, 479, 561).
- **Cowork, 7 Oct** (`docs/research/cowork-report-2026-10-07.md` line 39): accounts.marketlube.in is "Easy Accounts", and Google crawled its /capital and /balance-sheet pages.

**Fix:**
1. **Rewrite G27c as a confidentiality question, asked before push 25:** "Is our accounting software (accounts.marketlube.in) the same system as the Branch Accounts CRM whose dashboard is on /work and on the CRM page? If yes, may that screenshot stay?" Until answered, the existing screenshot stays as it is live today, and no new page links to it.
2. **Deliverable 5, exact replacement (no link):** `{ title: "Accounts and audit trail", body: "A daybook, ledgers, receivables with payment reminders, branch-wise profit and loss, assets, capital and liabilities, a budget planner and commission: the modules of the accounting software our team built, which stays private. In the ERPs we build, every entry also goes into an audit log you can read." }`
   - If G27c says the systems differ, one separate sentence may link the client build: "We also built a branch accounts dashboard for a multi-branch business."
3. **ERP sample caption:** "Sample screen with made-up data, designed for this page. Not a client's system or our own accounting software."
4. **ERP sample navigation:** give it a generic order (for example Overview, Sales, Purchases, Banking, Reports, Ask), not Easy Accounts' Daybook, Ledgers, Receivables, Branch P&L, Budget sequence.
5. **§17.7 register row:** add "never linked to /work/accounts-crm-dashboard until G27c is answered".

### 2. (A) The ReelsBuddy quotation and invoice maker is presented as AI, against the plan's own D66

- **Plan:**
  - §5.0 (line 306).
  - §15.1 and §17.2, row `ai-docs` (line 1135).
  - §17.4.6, the AI page deliverable (line 1374).
  - §17.6 placement: the AI page hero is `ai-approval-queue` (lines 1574, 1577).
  - §17.4.4, the CRM intro (line 1349).
  - §17.4.7 P2 (line 1403).
  - §6.1 IT10 (line 513) and IT18 (line 520).

**Problem:** The founder wrote "proposals and quotations and auto invoice maker, we have done for reelsbuddy", with no mention of AI. D66 (line 1003) says "with no 'AI' on the proposal maker until you confirm a model drafts them", and G27e's default is "no 'AI' claim". Yet the plan does all of the following:
- lists the tool as AI proof for the "AI CRM, AI ERP" sections (§5.0);
- prices it under "AI: proposals, quotations and automatic invoices";
- adds it to the AI page with "Our team built this for ReelsBuddy" under a hero image of "AI-drafted quotations waiting for a person";
- ends the CRM intro's AI sentence with "proposals drafted from the deal";
- lists "proposals and invoices drafted from the deal" in ERP P2's AI sentence;
- counts it among "AI Automation Examples From Systems We Built" (IT10).

Next to each other, these read as "we built AI proposal drafting for ReelsBuddy".

**Evidence:** the plan lines above; `docs/research/it-founder-answers-2026-10-08.md`, round 2, item 4. The register's §2 Xale AI row adds "No client AI automation is claimed anywhere".

**Fix (until G27e says yes):**
- **Price row:** rename `ai-docs` to "Quotations and automatic invoices" (no "AI:"). On /pricing, move it from "What does AI automation cost?" into "What do CRMs and ERPs cost?".
- **AI page deliverable:** `{ title: "Quotations and invoices, automated", body: "Quotations drafted from your CRM or ERP data for a person to approve, and invoices raised automatically when a job is done. Our team built this for ReelsBuddy, a Marketlube company (reported by our team)." }`
- **CRM intro:** end the AI sentence at "...a voice agent that takes a first call and hands over to a person, with a person approving anything that reaches a customer."
- **ERP P2:** drop "and proposals and invoices drafted from the deal" from the AI sentence.
- **§5.0 and IT10:** remove the tool from the AI proof list (§5.0) and from IT10's first-party list.
- **The approval-queue sample:** move it from the AI hero to the "Logs, retries and approvals" deliverable, captioned "Sample screen with made-up data, designed for this page. Not a client's or ReelsBuddy's system." Alternatively, replace it with a sample of an AI step drafting an automation rule for a person to save. That is the Xale AI behaviour already on file (register §2).

### 3. (A) Skymark's AI receptionist is upgraded to "built for Skymark" and made a case-study AI proof before G27d is answered

- **Plan:**
  - D66 (line 1003).
  - §17.4.4, §17.4.6, §17.4.7 deliverable 7, and the /pricing AI proof line.
  - §17.4.13 (line 1475).
  - §17.7 Skymark row (line 1581).
  - §12.4 G27d (line 1028).

**Problem:** The founder wrote "ai receptionist we have for skymark education". Skymark runs on Xale, and G27d itself asks "part of Xale or a separate build?". If it is a Xale feature, three things go wrong:
- "our team built an AI receptionist for Skymark" relabels a Xale product capability as a Marketlube client build;
- it breaks the register's rule that Xale AI is "never [quoted] as a client result";
- it collides with §9 (nothing from Skymark's Xale workspace without Skymark's agreement).

Adding `ai-automation` to Skymark's case-study services makes Skymark an automatic case-study proof card on `/services/ai-automation`, the site's first client AI claim, resting on one unverified line.

**Evidence:**
- CONSENT-REGISTER §2, Xale AI row: "never as a client result" and "No client AI automation is claimed anywhere".
- CONSENT-REGISTER §9 (Skymark aggregates).
- EQ-2 (push 23 spec §4.8): Skymark "first ran on a CRM our team built for it, which then evolved into Xale".

**Fix:**
- **Default wording** (the founder's own verb), on the AI and CRM pages and /pricing only: "an AI receptionist we have in place for Skymark Education (reported by our team)".
- **Skymark's case study:** do not add `ai-automation` to its services, and do not put the claim on the ERP page, until G27d is answered and ask 2 covers it. Keep it as a labelled `proofNote`, `kind: "client"`, not counted in any gate.
- **If G27d says it is a Xale feature:** word it as Xale's ("Skymark uses Xale's AI receptionist, as our team reports it") under the register's Xale rules.
- **Add to G27d:** "Is it live today, and is Skymark happy to be named for it?"

### 4. (A) The pace rules contradict each other and the scorecard; at 29% indexed the plan's own stop rule freezes all new URLs

**Plan:** §2b.1 item 5 (line 129); §2b.4 governor and stop rules (lines 177, 179); the ramp (lines 172 to 175); D61 (line 998); §14 (the forecast assumes posts from November).

**Problem:**
- **Governor against stop rule 2.** Below 70% indexed, the adopted governor allows "max(2, half the URLs Google newly indexed this week)". The also-adopted stop rule 2 freezes "new URLs, posts included, for two weeks". Both cannot apply.
- **What that freezes.** Google had indexed 34 of 118 known URLs (29%), so stop rule 2 freezes cut 2 (IT1 to IT3, dated 21 to 27 Oct), push 26 and the November cadence. The governor exemption (line 177) covers only "pushes 22 to 24 and push 25's first cut".
- **The scorecard.** Its Indexing lens is red below 80%, and "any hard-check failure (Indexing, Honesty) blocks new page launches until fixed". The plan quotes this rule (line 129) but asks for no waiver. From the first scorecard on 2 Nov it would block push 26 and the November posts.
- **Cadence.** SEO-PRACTICES §4 and SEO-BLOG-PLAN still say "2 posts a month, firm". The founder's wave 2 decision replaced that "for this run" only, and push 25 edits SEO-PRACTICES §2.3, not §4.

**Evidence:**
- `docs/launch/scorecard.md` lines 30 and 34.
- TASKS K12 (line 360): "29% of pages indexed (target 80%)".
- `scale-risk.md` line 254 ("below 70%: stop rule 2") and line 268.
- SEO-BLOG-PLAN line 7; CONTENT-AUTHORING line 176.

**Fix:**
1. **Keep the governor as the only pace rule below 70%.** Rewrite stop rule 2 as: "the indexed URL count falls two weeks running, or 'Crawled, currently not indexed' doubles in a month: freeze new URLs, posts included, for two weeks."
2. **New decision D67:** "Push 25's three new URLs (ERP, app, /pricing), IT1 to IT3 and push 26 ship while the site is below the scorecard's 80% indexing line; the hard check is waived for IT releases that follow the governor, until the 1 Dec review." Default yes, citing the founder's "execute it, and get it published" (8 Oct, 23:58).
3. **D61 adds:** "For IT posts this replaces the '2 posts a month' cadence in SEO-PRACTICES §4 and SEO-BLOG-PLAN." Push 25 edits SEO-PRACTICES §4 to match.
4. **§14 states the indexing assumption.** It assumes new IT pages get indexed. Add one case where they sit "Discovered, currently not indexed" for 60 days or more, as 74 of 118 URLs did on 4 Oct, and say what the year-1 enquiries become.

### 5. (A) Compliance: the ERP FAQ promises e-invoicing with a bare "Yes." and an incomplete timeline; Saudi prices skip ZATCA and Arabic invoices

**Plan:** §17.4.7 FAQ 5 (line 1422) and deliverable 8 (line 1413); §17.4.10 /pricing tables (AED, QAR, SAR columns); §15.1.

**Problem:**
- **"Yes." with no track record.** "Can it handle GST, UAE VAT and e-invoicing? Yes." is a compliance assurance. No e-invoicing integration is on file: the invoicing we built is ReelsBuddy's, in India.
- **Incomplete UAE timeline.** "everyone else on 1 July 2027" leaves out government entities (1 Oct 2027) and the exclusion of sales only to consumers. Our own C23 prints both.
- **"The government's invoice registration portal".** India has more than one Invoice Registration Portal; C23 itself cites IRIS's.
- **Saudi prices with no caveat.** /pricing prints SAR prices for CRMs, ERPs and the invoice tool with no word on ZATCA or Arabic invoices.
  - ZATCA's wave 25 makes nearly every VAT-registered Saudi business integrate with Fatoora by 1 Feb 2027.
  - Saudi tax invoices must be in Arabic (VAT Implementing Regulations, Art. 53, from secondary sources).
  - We have no Arabic reviewer (D21) and no ZATCA integration.

**Evidence:**
- **UAE dates:** MoF Decision 66 of 2026 confirmed by web search, 9 Oct (Gulf News and WAM: 30 Oct 2026 and 1 Jan 2027 for AED 50 million or more; 31 Mar and 1 Jul 2027 for other businesses; government entities 1 Oct 2027).
- **C23:** lines 39 to 41 and 183 (business-to-consumer sales excluded); line 142 (India: mandatory above ₹5 crore aggregate turnover since 1 August 2023); line 147 (the IRIS portal).
- **ZATCA:** zatca.gov.sa news "Wave25 E-invoicing", EY (10 Aug 2026) and KPMG (Jul 2026), all found by web search on 9 Oct: Fatoora integration by 1 Feb 2027 above SAR 187,500.
- **`serp-gcc.md`:** line 217 (Arabic tax invoices, secondary, not re-read) and line 264 ("One real e-invoicing integration we can show; then an informational post at most").
- **Register:** the C23 row ("the portal is government-facing work, never described as e-invoicing work").

**Fix:**
- **ERP FAQ 5, exact replacement** (a regulation question, so the markup stays legitimate): Q "What do GST, UAE VAT and e-invoicing rules ask of an ERP?" A "Invoices need your GSTIN or TRN, the tax fields and a numbering series, and larger businesses must send them electronically. In India, businesses above ₹5 crore of aggregate turnover report each invoice to an Invoice Registration Portal (since 1 August 2023). In the UAE, businesses with revenue of AED 50 million or more go live with an Accredited Service Provider on 1 January 2027, other businesses on 1 July 2027 and government entities on 1 October 2027; sales only to consumers stay outside the system for now (Ministry of Finance, read <build day>). We build the invoice data and the connection to the provider you choose; we aren't a provider, the invoicing we've built so far runs in India, and your tax adviser should confirm the set-up. Our UAE e-invoicing guide has the full timeline." `informational: true`, linking C23. Re-read GSTN and the MoF on the build day.
- **Deliverable 8:** keep "We connect to your provider; we aren't one." and add "Your tax adviser confirms the set-up."
- **/pricing, beside the SAR column for the CRM, ERP and invoice rows:** "Saudi Arabia: tax invoices must be in Arabic, and VAT-registered businesses with VAT-subject revenue above SAR 187,500 must connect to ZATCA's Fatoora platform by 1 February 2027 (ZATCA, read <day>). We scope both with your e-invoicing provider and a native Arabic writer before we quote." Re-read Art. 53 on zatca.gov.sa before printing. The stricter alternative is to print no SAR figure on those rows until D21 names a reviewer.

### 6. (A) The proof gate counts the same project twice, and one ERP proof row can't be checked by a reader

- **Plan:**
  - §8.6 and §17.3 `serviceProof()` (lines 570, 1303 to 1312).
  - The "never counts a concept" assertion (line 1315).
  - §17.4.7 and §17.4.8 `proofNotes` (lines 1426, 1437).
  - §17.4.13 services lists.
  - D54 (line 991).

**Problem:** `serviceProof()` adds every indexable case study listing the service to every proof note, so one project counts twice when it has both.
- **App page:** Xale's case study already lists `app-development` (`case-studies.ts` line 677), and push 25 adds it to ReelsBuddy and ZAJEL. The page counts 6 for 3 subjects.
- **ERP page:** it counts 4 for 3.

Both still pass, but the gate stops meaning "3 real proof points" (SEO-PRACTICES §2.3) for every later `proofGate` page. The planned lint assertion can't fail, because `serviceProof()` never reads projects.

The ERP page's third row, "Xale's CRM, ERP and HR modules", links `/case-studies/xale`, which never mentions ERP or HR. The saved xale.in pages (home and /ai-telecaller, read 9 Oct) contain neither word, so a buyer who checks finds nothing.

The app gate drops "2 shipped apps with store links" and leaves SEO-KEYWORDS' clause "UI design alone is not app development" unaddressed. ZAJEL counts only because its case study publishes "Development support for the iOS and Android apps".

D54 rewrites a written rule (SEO-PRACTICES §2.3) by default.

**Evidence:** `gates.ts` comment ("App development stays out until 2 shipped apps are documented (BRIEF A11)"); SEO-KEYWORDS line 67; `case-studies.ts` lines 5525 to 5528 (ZAJEL's app chapter); the xale.in captures.

**Fix:**
- **Count distinct subjects (code):**
  ```ts
  /** Distinct proof subjects: each published case study listing the service, plus each note not already counted */
  export function serviceProof(s: Service): number {
    const keys = new Set<string>();
    for (const c of caseStudies) if (caseStudyIndexable(c) && c.services.includes(s.slug)) keys.add(`/case-studies/${c.slug}`);
    for (const n of s.proofNotes ?? []) keys.add(n.href ?? `note:${n.title}`);
    return keys.size;
  }
  ```
  The ERP page then counts 3 (ReelsBuddy, the accounting software, Xale's modules) and the app page 3 (Xale, ReelsBuddy, ZAJEL).
- **Lint:** replace the concept assertion with "a note whose `href` is a counted case study adds nothing".
- **Xale's modules row:** drop its `href`, and add **G27n**: "Xale's ERP and HR modules: are they in the product Xale sells (xale.in doesn't list them) or internal tools? May we describe them?"
- **Gate wording:** update the `gates.ts` comment and the SEO-KEYWORDS app gate to say ZAJEL counts for its published development support, not design alone.
- **D54:** record it as a rule change the founder confirms explicitly, not by default.

### 7. (A) D64's Arabic fix isn't carried into the build spec for e-commerce and UI/UX

**Plan:** D64 (line 1001) names e-commerce, CRM, software and UI/UX. §17.4.4 and §17.4.5 fix the CRM and software pages. §17.4.2 fixes only the e-commerce cost FAQ, and §17.4.3 has no Arabic change at all.

**Problem:** Three live promises stay:
- **E-commerce intro** (`services.ts` line 655): "Arabic storefronts".
- **E-commerce FAQ** (line 680): "Can we sell to the UAE and Saudi Arabia from India? Yes. We set up multi-currency pricing, Arabic storefronts...".
- **UI/UX FAQ** (line 730): "Do you design Arabic (right-to-left) interfaces? Yes ... We design and test both directions for Gulf products."

No Arabic build or native reviewer exists (D16, D21; zajel.com is in English). For Saudi stores this is also a compliance point: the Ministry of Commerce's e-store standards ask for products and complaints in Arabic (`serp-gcc.md` line 216).

**Fix (exact replacements, in §17.4.2 and §17.4.3):**
- **E-commerce intro, third paragraph, first sentence:** "Selling to Dubai and the GCC adds its own layer: AED and SAR pricing, Tabby and Tamara instalments, cross-border shipping and VAT-ready invoices, and an Arabic storefront where your market needs one, scoped with a native Arabic writer before we quote."
- **E-commerce FAQ answer:** "Yes. We set up multi-currency pricing, GCC payment options like Tabby and Tamara, and cross-border shipping. Saudi buyers expect an Arabic storefront, so it's scoped with a native Arabic writer before we quote; the stores we've built so far are in English. We also flag where you may need a local entity or VAT registration, so your accountant can confirm the details before launch."
- **UI/UX FAQ answer:** "We design right-to-left layouts with a native Arabic writer on the project: icons, number formats, charts and mixed-language text all need care. Our Arabic work so far is design, such as Tea Today's bilingual identity, so we scope the Arabic copy and its review with you before we quote."

### 8. (A) The custom-versus-Odoo-and-Zoho numbers flatter custom: floor build prices, Odoo's first-year price left out, and B11 contradicted

**Plan:** §15.3 (lines 1163 to 1176); §17.4.7 FAQ 2 (line 1419); §17.4.4, the Zoho FAQ (line 1352); §17.5.4, the new B11 line 16 (line 1555).

**Problem:**
- **ERP FAQ 2.** It sets "₹21 to 23 lakh" for a ₹12 lakh custom ERP "against ₹24.3 lakh for Odoo Custom's licences alone". With Odoo's own first-year price, those licences are ₹22.68 lakh, inside the custom range, so the claim becomes "about the same". And ₹12 lakh is the floor of our own published ERP band (B11: ₹12 to 48 lakh).
- **CRM FAQ.** It uses a ₹5 lakh custom CRM. B11's worked example for the same scope (Meta lead ads, a WhatsApp inbox and reports) is 7 person-months, ₹7 to 14 lakh from a lean team. At ₹7 lakh and 25 users the custom CRM costs ₹13.03 to 14.08 lakh over three years, more than Zoho CRM Professional's ₹12.60 lakh of licences, which is the comparison the FAQ prints.
- **B11's new line 16.** "a CRM from ₹2 lakh" contradicts the post's own quick answer ("₹4–16 lakh for a CRM").

**Evidence:**
- `pricing.md` §4.2: "Odoo's first-year discount is left out (it would cut ... Odoo Custom from ₹24.30 to 22.68 lakh)".
- `pricing.md` §4.5 break-even builds: against Odoo Custom at 50 users, ₹12.71 to 14.03 lakh; against Zoho CRM Professional at 25 users, ₹6.08 to 6.70 lakh.
- B11 lines 14, 28 (CRM or portal, ₹4 to 16 lakh), 29 (ERP, ₹12 to 48 lakh), 66 and 167 ("A simple lead tracker can sit in the small-tool range of ₹2–8 lakh").
- B14 line 61 discloses the omitted discount; the money-page FAQs don't.

**Fix (frame by break-even, which `pricing.md` already computes):**
- **ERP FAQ 2:** "It depends on your team size and on what the build costs. On Odoo's India price list (read <day>), Standard is ₹725 a user a month and Custom ₹1,350, billed yearly, with a lower first-year price for initial users. At 10 users, Odoo or Zoho costs less than any custom build. At 50 users, Odoo Custom's licences come to about ₹22.7 to 24.3 lakh over three years before implementation, and a custom ERP matches that only if it costs under about ₹12 to 14 lakh to build, with hosting and support; ours start at ₹12 lakh for four to six modules. Odoo Standard's licences, about ₹12 to 13 lakh at 50 users, stay cheaper on cost alone. Our comparison walks through the numbers for Odoo, Zoho and Tally."
- **CRM Zoho FAQ, the sentences after "...portal integrations.":** "On Zoho's India price list (read <day>), CRM Professional costs ₹1,400 a user a month, billed yearly: ₹12.6 lakh over three years for 25 users. A custom CRM costs less over those three years only if it costs under about ₹6 to 6.7 lakh to build, with hosting and support; ours with a WhatsApp inbox start at ₹5 lakh. At 10 users Zoho costs less. Our comparison shows the working."
- **§15.3 heading:** add "custom rows at our starting prices; the break-even build is the fairer test".
- **B11 line 16:** "a focused lead CRM from ₹2 lakh" in place of "a CRM from ₹2 lakh".

### 9. (B) Effort and calendar: the estimate is optimistic and the plan's two effort models disagree

**Plan:** §10.1 (lines 630 to 638); §10.4 (lines 661 to 673); §14.2 (lines 1091 and 1104); §9.3 (line 609); §8.1.

**Problem:**
- **Cut 1's scope.** It holds about 25 file rows: 11 code files, 4 new lints, a new route and component family, the JSON-LD builder, 10 service entries, 4 designed sample screens, 3 post edits and 7 docs. The plan books 3 to 3.5 days. The SpiderWorks critic sized 24a at 1.5 to 2 days and 24b at 2 to 3 for smaller scopes.
- **The calendar has no slack.** Cut 1 goes live about 16 Oct; cut 2 lands 19 to 20 Oct against IT1's fixed date of 21 Oct; 24b (17 to 21 Oct) runs on the same lead and the same two heavy-job slots; SpiderWorks' 22 Oct link check follows.
- **Two effort models.** §10.4 books posts at about half a day each (three in 1.5 days; 2 to 3 a week in 1 to 1.5 days). §14.2 and `forecast.md` line 354 cost each post at 12 hours (mid) and each new page at 24 hours. At those hours, 2 to 3 posts a week are 3 to 4.5 days, not 1 to 1.5.
- **Indexing requests.** On push 25 day the plan asks Cowork for 12 indexing requests (3 new URLs and 9 IT pages). The queue prompt allows "about 10 URLs a day", the quota "ran out after 3" on 8 Oct, and pushes 22 and 23 share the same queue.
- **Founder time.** "About 1 hour this week" has to cover D42, D41, directory sign-ups (D4, G5; six or more sites), ask 12, the 13 G27 questions, five review asks and four footer credits.
- **Power.** TASKS records the Mac on battery (16% at 20:58 on 8 Oct).

**Fix:**
- **Estimates:** cut 1 at 4.5 to 6 working days, cut 2 at 3.
- **Post dates:** date IT1 to IT3 from cut 1's real deploy (deploy +5, +7 and +11 days, through `reslot-posts.mjs`), not as fixed dates.
- **Sample screens:** ship two in cut 1 (the ERP and app heroes); move the AI and CRM samples to cut 2, after findings 2 and 18.
- **Indexing:** spread push 25's requests over three days (ERP, app and /pricing first; the nine IT pages on days 2 and 3), merged into the existing queue's order.
- **Founder and power:** book 3 to 4 founder hours this week, and keep the Mac on power for overnight builds.
- **One effort model:** pick one for both §10.4 and §14.2 (finding 17).

### 10. (A) Xale's Android app: a misattributed quote and an unsourced claim

**Plan:** §5.9 proof row 1 (line 438); §17.4.8 intro and `proofNotes` (lines 1434, 1437); the FAQ "Can we see apps you've built?" (line 1436); §17.7 Xale row (line 1583).

**Problem:**
- **The quote.** "The Android app syncs each counsellor's own call log and recordings to the right lead" appears in quotation marks "as xale.in describes it, read 9 Oct 2026". It is our own Xale case study's sentence (`case-studies.ts` line 744), not xale.in's. A changed label is a new claim (SEO-PRACTICES §1.3).
- **"In daily use".** The FAQ says "Xale's Android app is in daily use by Xale's customers". That claim appears nowhere on xale.in, the case study or the register.

**Evidence:** xale.in, saved 9 Oct (`pricing-tools/xale.html`): "The Xale Android app syncs each call from the counsellor's own phone to the right lead with direction, duration and outcome, no per-minute charges, and attaches the phone's own recording."

**Fix:**
- **The quote:** use xale.in's exact words with "as xale.in describes it, read <day>", or keep the case-study sentence and label it "as our Xale case study describes it". Correct the §17.7 register row to match.
- **The FAQ's first sentences:** "Partly. Xale's Android app is part of Xale CRM, as xale.in describes it, and our Xale case study covers it."

### 11. (B) "No printed price changes" is untrue for several rows, and software care undercuts our own guide

**Plan:** §15.1 (line 1140): "No printed price changes: every new 'from' price is the floor of a range the site already shows". The same claim is in `pricing.md` §0.4.

**Problem:** The founder delegated pricing, so new prices are allowed; the sentence is what's wrong.
- **IT support** has no printed price anywhere (`services.ts` lines 1039 to 1091).
- **The ERP first and further modules, the quotation tool and the Gulf care and IT support prices** have no printed range.
- **Software care "from ₹5,000 a month"** is below B11's own planning floor for keeping a stable CRM or ERP: "two to five developer-days a month: ₹10,000–₹50,000 at the lean rate" (B11 line 109). The software page's new FAQ links B11 next to that price.
- **The voice agent's scope line** doesn't say the language, although N3 lists "Malayalam or mixed-language voice" as the costlier end (N3 line 111).

**Fix:**
- **The sentence:** replace it with "Printed ranges keep their floors; these prices are new (D56): IT support, the care plans, the ERP modules, the quotation tool and every Gulf care and support price."
- **Software care:** set the software and AI care plan "from ₹10,000 a month" (B11's floor), or define its scope (for example "monitoring, backups and one developer-day a month") and add that line to B11.
- **Voice agent:** give `ai-voice` a scope line with the language ("one call flow, in English or Malayalam, on your existing telephony").

### 12. (B) "Why do Gulf prices differ?" invents terms and a rationale

**Plan:** §17.4.10 (line 1456); §17.4.1 AMC FAQ (line 1330); §17.4.9 (line 1444).

**Problem:**
- **Invented terms.** The answer gives "more review rounds" and "VAT set-up" as reasons. The plan's own rule (§15.1, adjustment 3, line 1145) says "Nothing unset is printed: no ... rounds of changes", and the register's §6 says never print invented terms.
- **The wrong reason.** The real basis is the Gulf market floor or India × 1.3 (`pricing.md` §0.2). A website at AED 8,000 (about ₹2.1 lakh at ₹26.35) is 3.5 times the ₹60,000 Indian price, which UAE hours and review rounds don't explain.
- **"VAT set-up".** It reads as tax services.
- **Unconfirmed commitments.** "Up to an hour of small edits a month" (care plan) and "a monthly report" (IT support) are new operational promises.

**Fix:**
- **H2:** "How do Gulf prices work?" with the answer: "Gulf prices are fixed figures set for Gulf projects, the same number in dirhams, Qatari riyals and Saudi riyals, never a live conversion of the rupee price. Your quote lists what the project includes, such as meetings in UAE hours, the payment gateways it needs and the VAT fields on its invoices." Then `AED_VAT_NOTE`.
- **New G27 item:** confirm or drop the hour of edits and the monthly report.

### 13. (B) The same proof and module lists repeat across the IT pages, and the lints that would catch it wait for push 26

**Plan:** §17.4.5 to §17.4.8; §17.4.13; §17.7; §17.14 (line 1680: the overlap and "unique facts" checks in push 26).

**Problem:** The founder asked for pages "very data rich and not some template like writing".
- **One module string, six places.** "sales, projects, file sharing and management, HR, and accounts and auditing" appears in:
  - ERP P3 (line 1404);
  - ERP proof note 1 (line 1426);
  - the app intro (line 1434);
  - app proof note 2 (line 1437);
  - the ReelsBuddy case-study sentence (line 1473);
  - the register row (line 1582).
- **The same proof subjects everywhere.** ReelsBuddy and Xale are proof on the software, CRM, AI, ERP and app pages and /pricing.
- **Checks come too late.** The overlap and unique-facts checks run only after these pages are live and submitted for indexing.

**Fix:**
- **Move both lints into push 25.** As §17.11 items 7 and 8: 8-word sequences above 20% between sibling IT pages, and at least 5 numbers, dates or names per page that no sibling carries. Run them on the snapshot before the deploy.
- **App page:** replace the module list with "its modules are on our ERP page" (linked), and lead with the app page's own facts (Xale's call sync, ZAJEL's store listing, the app price and timeline).

### 14. (C) Compliance posts lack a first-party basis and a reviewer; the voice-agent offer has no regulatory line

**Plan:** §6.1 IT22 to IT26 (line 521), IT37 (line 523), IT16 and IT17 (line 520); §17.4.6, the voice deliverable (line 1374).

**Problem:**
- **No first-party basis for the UAE posts.** IT22 (UAE WPS payroll) and IT23 (accounting software and UAE VAT) promise "a field-level checklist from modules we built". The modules on file are Indian (ReelsBuddy's ERP, the accounting software), and no reviewer is named for tax or payroll rules.
- **IT37's gate is too loose.** IT37 (ZATCA) is gated on "measured", while `serp-gcc.md` line 264 gates any ZATCA post on "one real e-invoicing integration we can show".
- **No regulatory line on voice agents.** IT16 and IT17 and the AI page's voice-agent deliverable carry none, though TASKS already tracks TRAI's 18 Sep 2026 amendment and the seven-day rule for enquiry-based calls (N10, O3), and C5 covers DPDP.

**Fix:**
- **IT22 to IT26 and IT37 briefs:** add "Reviewer: a named chartered accountant or tax adviser, before the date". Their first-party element must come from work done in that country, or the post waits. Set IT37's gate to "one real ZATCA integration we can show".
- **IT16 and IT17:** cite TRAI's rules (with the 18 Sep 2026 amendment) and the DPDP Rules from primary sources, read on the day.
- **AI page voice deliverable:** add "Call flows follow India's TRAI rules and the DPDP Act on consent and recordings, which we check with you for each flow."

### 15. (B) FAQ markup on pitch answers

**Plan:** `informational: true` on:
- "What does a website cost with Marketlube?" (line 1328);
- "What does custom software cost with you?" (line 1363);
- "What does AI automation cost with you?" (line 1375);
- "How much does a custom ERP cost?" (line 1418, our prices only);
- "Can it handle GST, UAE VAT and e-invoicing?" (line 1422);
- "How much does IT support cost?" (line 1444);
- /pricing's "Is there anything cheaper than your starting price?" (line 1458).

**Problem:** CONTENT-AUTHORING lines 138 to 140 allow `FAQPage` markup only for "ranges, timelines, regulations, neutral comparisons. Never for pitch ... 'Do you offer…?'". Our own starting prices and capability answers are pitch. The site's precedent agrees: the SaaS pack's price FAQs carry no markup (`services.ts` lines 530, 536).

**Fix:**
- **Our-price answers:** drop `informational` from the "with Marketlube" and "with you" price answers, the ERP and IT support cost answers, and /pricing's "cheaper" FAQ. Or keep a market question ("How much does a website cost in Kerala?") whose answer gives the market range first and our price second.
- **The ERP compliance FAQ:** rephrase it as in finding 5.

### 16. (B) Clarix's "#2 on Google" row is planned for the web pillar without a register line

**Plan:** §5.1 proof blocks (line 325); §17.4.1; §17.7.

**Problem:** §5.1 lists Clarix "#2 on Google for 'best bca colleges in kerala', Seen on Google from Kerala, 2 Oct 2026" as a proof block. The live page doesn't show it: the 9 Oct curl finds no "best bca colleges" and no "Seen on Google". §17.4.1 has no change that would render it, and §17.7 adds no Clarix register update. The SpiderWorks critic held the same row on /services/seo for its register line (24a-6).

**Fix:** either drop the row from §5.1, or add both of these:
- to §17.7: "Clarix row: the Page column gains /services/web-development for the 'best bca colleges in kerala' Google row (verified, 2 Oct 2026)";
- to §17.4.1: the proof-card change that renders the row.

### 17. (C) The 300-page cost argument contradicts the plan's own schedule

**Plan:** §2b.1 item 6 (line 130); §14.2 (lines 1091 to 1106).

**Problem:** The plan prices 300 pages at 9,600 hours and Rs 86 lakh, and its own 12-month programme at 1,500 hours and Rs 13.4 lakh, using human-team hours (post 12 hours, page 24 hours, at Rs 625 to 1,250 an hour). §10.4's schedule books the same work at roughly a third of those hours. The founder asked for "good calculations", and one of the two models is wrong by about 3 times.

**Fix:**
- **One measured effort model.** Measure real hours from pushes 21 to 23 (drafting, fact-checks, builds, founder review) and use one model in §10.4 and §14.2.
- **Rest "not 300" on the binding limits:** proof (20 to 25 items), indexing (386 indexed pages needed) and Google's doorway and scaled-content policies. Give cost as founder review hours and build-lead days.

### 18. (B) The sample-screen lint can pass with no labels; captions don't exclude our own software

**Plan:** §8.7 and §17.11 item 3 (lines 571, 1646); §16 (lines 1193, 1199); §17.1 (line 1237).

**Problem:**
- **The lint key.** The lint looks for `<img>` tags whose `src` contains "/samples/", but the images may be served from Cloudinary, whose URLs needn't contain that path. The lint would then pass with no labels.
- **The caption.** "Not a client's system" doesn't exclude our own software (finding 1) or ReelsBuddy's (finding 2).

**Fix:**
- **`SampleScreen`:** render `data-sample="true"` on its `<figure>`.
- **Lint:** require every such figure to have an `<img>` whose `alt` starts "Sample screen:" and a `<figcaption>` containing "Sample screen". On Cloudinary, keep the public IDs under `samples/`.
- **Captions:** as in findings 1 and 2.

### 19. (C) The ERP page's title and H1 name different places; the ERP page runs long; /pricing lacks one §2.3 check

**Plan:** §5.7 title and H1 (lines 399, 400) and words (line 413); §5.6; §5.11; K141 (line 1629).

**Problem:**
- **Title and H1.** SEO-KEYWORDS §0 rule 2 (line 14) says a pillar without a Calicut page carries "Calicut, Kerala" in both its title and its H1 kicker. The ERP title says "in Kerala" and the H1 says "in Calicut, Kerala".
- **The software pillar.** The Calicut software page left the plan (§2.5, IT-4), so rule 2 now covers the software pillar too. The plan keeps that title Kerala-only without recording why.
- **Length.** The ERP page is planned at 1,300 to 1,600 words. SEO-PRACTICES §3 sets service pages at 900 to 1,400, and D53e covers only "the six main service pages".
- **/pricing.** SEO-PRACTICES §2.3 (2), "dedicated pages rank for it", isn't shown for /pricing (K141: "Unmeasured in Kerala").

**Fix:**
- **ERP title:** "Custom ERP Development Company, Calicut, Kerala" (47 characters; renders 60, measured), with the H1 unchanged.
- **Software pillar:** record its Kerala-only title as a decision against rule 2.
- **Length:** extend D53e to the ERP page, or cap it at 1,400 words.
- **/pricing evidence:** add "website packages kerala" and "website design packages" to CW3's signed-out run. If no package or price pages rank, record /pricing as a conversion page and K141 as a watch row.

### 20. (C) Directory "served markets" include countries with no client

**Plan:** §7, directories (line 552): "Served markets ... UAE, Qatar, Saudi Arabia, Oman, Bahrain, Kuwait".

**Problem:** We have no client in Oman, Bahrain or Kuwait (plan line 60; `serp-gcc.md` line 241). Listing them as served markets on a directory implies a track record, against the plan's own rule of no Gulf presence without clients there.

**Fix:** list the served markets with a client on file: the UAE (ZAJEL, Panashi, Tailor on Wheels), Qatar (Blaze) and Saudi Arabia (Tagus Global's brand study). Add Oman, Bahrain and Kuwait only when a client there is on file.

### 21. (C) Panashi: description verified, but the register row conflicts with §3's own rule

**Plan:** §17.4.12 (line 1467); §17.7 Panashi row (line 1585); D63.

**Verified:** my read of panashi.ae on 9 Oct shows the title "Self Service Kiosk machine supplier in Dubai|UAE-Panashi" and the meta "an end to end Self Service kiosk machine solution provider based in Dubai, UAE". The plan's "a Dubai self-service kiosk company" matches.

**Problem:** CONSENT-REGISTER §3 says names appear "with the work only (deliverables, screens, films)", but Panashi is name-only.

**Fix:** give Panashi its own §3 line: "name only, work never described (founder, 8 Oct 2026, 23:58; D63); described in its own words (panashi.ae, read 9 Oct 2026)". The monthly honesty check then won't flag it.

---

## Checked and sound

- **Google quotes.** All eight in §2b.2 match the saved copies word for word, with the "Last updated" dates the plan gives (spam policies 2026-08-28, ranking systems 2025-12-10, helpful content 2026-10-05, gen-AI content 2026-10-01, crawl budget 2026-07-22). The crawl-budget guide does list "Sites with a large portion of their total URLs classified by Search Console as Discovered - currently not indexed", so "our case" is fair.
- **UAE e-invoicing.** The dates in §3.2 and C23 match Decision 66 of 2026 (confirmed by web search, 9 Oct). Saudi wave 25 (SAR 187,500, 1 Feb 2027) is confirmed too.
- **ReelsBuddy.** Its dashboard figures (5,408 leads, 3,775 videos on sold deals, 423 cards, 706 applications, 28 Sep 2026) are published on the case study with their dates.
- **ZAJEL.** The scope wording (portal and app designed with development support, the website designed and built, IT support from Calicut, 50K+ Google Play downloads) matches the case study and the register.
- **Xale's telecaller.** The quote matches xale.in.
- **Other client facts.** DiYES's Lighthouse figures, Clarix's own CMS, Yesjay's Next.js 16 and Evergreen's Google Workspace are all published. "UAE hours" is already live on the IT support page and the Dubai meta.
- **Titles and metas.** Every title and meta in §5 and the three post briefs measures as stated (my re-count). There are no em dashes and no spaced en dashes; "best", "top" and "#1" appear in no title or H1.
- **IDs.** The new IDs don't collide: D54 to D66, G27, N30 to N36, T19 and K130 to K149 are free in TASKS and the tracker.
- **Push order.** §10.2's supersession table covers 24a-5, 24a-9 (IT), 24a-11, 24b-1 (IT), 24b-2's app item, 24b-9 and 24b-10 (A2). Push 22's edits to B11, B14, C7, C10, N3, `ServiceWork.tsx`, `services.ts`, `Footer.tsx` and `case-studies.ts` touch other lines, so push 25's exact "Old" strings still match after push 22.
- **One risk to note.** 24a-4 and 24a-12 put early links into W9's and C10's line 16, the same one-line paragraphs push 25 rewrites. If 24a hasn't merged, its rebase conflicts there, so re-derive push 25's exact strings after 24a.

## Could not verify

- Whether the accounting software and the Branch Accounts CRM are one system (G27c), whether Skymark's receptionist is a Xale feature (G27d), and where Xale's ERP and HR modules live (G27n, proposed).
- The text of Saudi VAT Implementing Regulations Art. 53 (secondary sources only) and of TRAI's 18 Sep 2026 amendment (not re-read here).
- Odoo's and Zoho's India prices on the build day (read 9 Oct by the pricing stage, not by me).
- The real merge dates of pushes 23 and 24a; Search Console's current indexed share (check-up 3 has not reported).
