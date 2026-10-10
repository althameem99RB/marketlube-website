# Critique: proof, compliance, prices and build (AI agents plan, push 27, T21)

**Reviewed 9 Oct 2026, about 20:20 to 20:50 IST.** Research only: nothing in `/Users/althameem/Marketlube website`, its worktrees, the live sites or any account was changed, and `plan.md` was not edited. Read in full: `plan.md`, `proof.md`, `facts.md`, `site.md`, the plan's tools and outputs (`plan-tools/`), the parts of `serp.md` and `demand.md` the plan's copy leans on, the founder's screenshots (originals and the proof stage's previews), the founder answers file, CONSENT-REGISTER (live and push 25's), the IT plan's D66, G27d, G27e, rule 1 and pace rule, `pricing.md`, TASKS, MOBILE-DESIGN-PLAN §3.3 and the logistics plan's file list. **Code checked read-only in push 25's worktree** (`.claude/worktrees/it-25`, `5b5cbc5`, clean at 20:20): `prices.ts`, `price.ts`, `offers.ts`, `pricing/page.tsx`, `services.ts` (AI, CRM and ERP entries), `types.ts` (`Step`), `Included.tsx`, `SampleScreen.tsx`, `blog/mdx-components.tsx`, `case-studies/Frame.tsx`, `image-loader.ts`, `next.config.ts`, `scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs` (price, h2-family and consultant blocks), `scripts/it-services.test.mjs`, `scripts/mobile-audit.mjs`, push 25's phone measurements (`scratchpad/it25f-final-m/m390.json`). **Web requests:** one WebFetch of Meta's Terms for WhatsApp Business Platform and one web search for TRAI's Gazette date (20:40 IST). My checks are in `critique-proof-tools/` (`fixes.txt` and `fixes.out`: every replacement string below measured with the plan's own `measure.py`; `breakeven_check.py` and `.out`: IT17's model re-run like for like).

Severity: **Blocker** (a false or self-contradicting claim on a page, or a build or test that fails as planned), **High** (wrong or undated compliance, a mislabel, a missing build step), **Medium**, **Low**. "(assumption)" marks what I could not check.

---

## The answer in one screen

The plan is careful where it matters most: D66's Skymark wording, "reported by our team" on the founder's facts, no count or names beside daily use, no "without any delays", the screenshots cropped and blurred on checked coordinates, the six push 25 lints carried over, free IDs, correct AED arithmetic. **Four things must change before it is built:**

1. **The AI page would promise "a person approves anything AI writes for a customer" in five places and sell WhatsApp AI agents that answer customers live** (finding 1).
2. **`/pricing`'s AI table is not "automatic by service"**: it prints a fixed `ids` list, so the new row would be offered in `/pricing`'s JSON-LD and missing from its table, and no test would notice (finding 2).
3. **D78 breaks a push 25 test** that uses "from ₹2.5 lakh" as a seller's price that must fail the price check (finding 3).
4. **The plan's own real-screen lint would fail its own placements**: posts and case studies don't render images as `data-real-screen` figures, and posts force every sample into a Mac frame (finding 4).

Then the compliance lines need dates, scope and "not legal advice" (findings 5 to 7), the ₹50,000 menu bot must stop answering "Do you build WhatsApp AI agents?" (8), the CRM pointer must keep D66's label (9), the new price row needs a clear scope (10) and rule 7's new text contradicts the plan's own metas (11).

---

## Findings

### 1. Blocker. The approval promise contradicts the WhatsApp AI agents the page now sells

- **Section:** §4.2 (capsule; deliverables 3 and 4; FAQ 1 and FAQ 6 "kept"); §4.4 (CRM pointer); §5.4 (IT44's "Can your customers use it too, on WhatsApp?").
- **Problem:** push 25's AI page promises, as its own rule, that **anything AI writes for a customer waits for a person to approve it** (AG-P28). Push 27 keeps that promise and adds a product that can't keep it: a WhatsApp AI agent "that answers from your own records" for "your own customers", replying live in the 24-hour window, "with a person stepping in ... whenever a chat needs one". A live reply that waits for approval isn't an agent; an agent that replies live breaks the promise. The page would say both.
- **Evidence:** push 25's `services.ts` (ai-automation): FAQ "How does a person stay in control?": "Anything AI writes for a customer, a reply, a message or a status change, waits for a person to approve it"; the intro: "a person approves anything AI writes for a customer before it goes out"; the outcomes tile: "A person / approves anything AI writes for a customer before it goes out"; FAQ 1: "a person approves anything AI writes for a customer"; the CRM page's "AI features": "with anything AI writes for a customer approved by a person". The plan's own capsule (b2): "a person approving anything AI writes for your customers"; deliverable 3: "an assistant that answers from your own records"; FAQ 4: "Yes, for answering your own customers". Push 25's code comment shows the exception was only ever made for speech: "an AI that talks to customers (Xale's telecaller) can't wait for approval line by line".
- **Fix:** one rule, written once in the proof sheet as AG-P28 (revised) and applied in every place above in the same commit:
  - FAQ 6 answer: "Rules run on their own and every run is logged in plain English, so anyone can see what ran and why. Anything AI drafts for a customer to be sent later, an email, a message or a status change, waits for a person to approve it. An AI that chats or talks with customers live, on WhatsApp or on a call like Xale's telecaller, says up front that it is an AI, answers only from the records and answers you approve, logs every conversation and hands over to a person when asked, and an assistant answers only from data the person asking is allowed to see."
  - Capsule clause: "with the logged workflows around them, a person approving what AI drafts for your customers, and live agents that say they are AI and hand over to a person".
  - Intro clause: "a person approves anything AI drafts for a customer before it goes out, and an AI that chats or talks with customers live says up front that it is one, answers only from what you approve and hands over to a person when asked".
  - Outcomes label: "approves what AI drafts for a customer, and takes over any live AI chat or call on request".
  - FAQ 1's answer: "a person approves anything AI drafts for a customer, and a live AI agent hands over to a person when asked".
  - CRM "AI features": "with anything AI drafts for a customer approved by a person".
  - Deliverable 3 adds: "it says it is an AI, answers only from records and answers you approve, and hands the chat to a person when asked or when it isn't sure". Deliverable 4: "a person approves any rule or message AI drafts before it runs or is sent".
  - Copy sweep line in §7.1: "no 'anything AI writes ... approved' sentence on a page that sells a live AI agent".

### 2. Blocker. `/pricing`'s AI table is a fixed list: the new row would be offered in JSON-LD but never printed

- **Section:** §4.2.2 ("`/pricing`'s AI table (automatic by service)"); §4.4 (`/pricing`); §7.2.
- **Problem:** the table is not built by service. Adding `ai-voice-assistant` to `prices.ts` leaves `/pricing`'s AI table at five rows, while `pricingJsonLd()` offers every price in `prices.ts`. The page's OfferCatalog would then offer ₹2.5 lakh, AED 13,000, QAR and SAR 13,000 that the page doesn't print, which breaks `offers.ts`'s own premise ("every Offer says exactly what the page prints"). Nothing fails: the only coverage test checks `PRICE_SECTION`.
- **Evidence:** `src/app/pricing/page.tsx`, the AI section: `ids: ["ai-workflow", "ai-step", "ai-whatsapp", "ai-assistant", "ai-voice"]` (the table renders `s.ids`); `src/lib/offers.ts` `pricingJsonLd`: `const list = args.prices ?? allPrices`; `it-services.test.mjs` line 343: `for (const id of P.PRICE_IDS) assert.ok(O.PRICE_SECTION[id], ...)` only.
- **Fix:** add `"ai-voice-assistant"` to that `ids` list (after `"ai-voice"`), list `page.tsx`'s `ids` among D78's touches, and close the hole in code: in `seo-lint.mjs`, fail `/pricing` when any `prices.ts` row's `name` is missing from its main text (`IT.mainBlocks(pages.get("/pricing").html)`), with a negative in `it-lint-negatives.mjs`. Change "automatic by service" in §4.2.2 to "add the id to the AI section's `ids`".

### 3. Blocker. D78 breaks a push 25 test, and silently allows any seller's "from ₹2.5 lakh"

- **Section:** §4.2.2 (Touches), §7.1 item 4.
- **Problem:** the price-consistency test uses "from ₹2.5 lakh" as a seller's figure that must be reported as a mismatch. Once ₹2,50,000 is in `prices.ts`, `allowedValues()` accepts it, the mismatch list comes back empty and the test fails. After the fix, any page or post quoting a seller "from ₹2.5 lakh" or "from AED 13,000" passes unchecked.
- **Evidence:** `scripts/it-services.test.mjs` lines 461 to 462: `... | X | from ₹2.5 lakh |` then `assert.deepEqual(IT.priceMismatches(md, allowed).map((m) => m.figure), ["₹2.5 lakh"])`, with `allowed = IT.allowedValues(P.prices, ...)`. The other pins are lines 60 to 61 (`21`), 372 and 379 (`21 * 4`) and `prices.ts` line 116's comment.
- **Fix:** in the same commit as the row: change the test's seller figure to `from ₹7.5 lakh` and its expectation to `["₹7.5 lakh"]` (750,000 is no price, no pack and no add-on combination: the page add-ons stop at ₹3,60,000 and the user add-ons at ₹44,000); update lines 60, 61, 372 and 379 to 22; add the row to `PLAN`; fix the `prices.ts` comment. Add to the §7.1 copy sweep: "a quoted market figure equal to ₹2,50,000 or AED 13,000 gets a `PRICE_ALLOW` comment saying it equals our price only by chance", as push 25 did for AED 2,500 and ₹1.2 lakh.

### 4. Blocker. The real-screen lint as specified fails on IT44 and the Xale case study; IT44's phone-frame sample can't render

- **Section:** §4.2.3 (IT44 reuses the voice screen; the panel on the Xale case study), §5.4 (IT44's sample "on the site's phone frame"), §7.1 new check 1, §7.2 file table.
- **Problem:** check 1 says no file under `/case-studies/xale/screens/` may appear outside a `<figure data-real-screen="true">` with a `<figcaption>` holding "our screenshot" and a date. Only the service page's new `RealScreen` would render such a figure. A post image renders through `PostImage` as `<span><a><Image/></a><span>caption</span></span>` (no figure, no figcaption), and a case-study chapter image through `Frame` as a plain `<figure>` without the attribute. So the lint fails `/blog/malayalam-ai-chatbot` and `/case-studies/xale` on their first build. Separately, `PostImage` renders every `/samples/` image as `SampleScreen` with `frame: "mac"` hard-coded, so IT44's portrait phone sample would sit in a laptop frame.
- **Evidence:** `src/components/blog/mdx-components.tsx` lines 181 to 218 (`frame: "mac"` at line 192; the non-sample branch at 197 to 217); `src/components/case-studies/Frame.tsx` lines 48 to 81; the plan's §7.2 lists `case-studies.ts` "(and the case study's figure slot)" and `blog-figures.ts`, but neither renderer.
- **Fix:** add to push 27a's files and effort (about 0.25 to 0.5 day): (1) a `PostImage` branch for `/case-studies/xale/screens/` that renders `RealScreen` (caption from the markdown title, which must hold "our screenshot" and the date); (2) a real-screen variant of the case-study image (`kind: "real-screen"` on `CaseImage`, rendered by `Frame` as `<figure data-real-screen="true">`); (3) an optional `frame` on `blog-figures.ts` entries passed through `PostImage`, or render IT44's sample in the Mac frame. If finding 15 drops IT44's sample, (3) goes too. Add `mdx-components.tsx`, `Frame.tsx` (or `CaseChapters.tsx`) and the `CaseImage` type to §7.2 (no clash: push 26 edits `CaseCredits.tsx`, not these).

### 5. High. The TRAI line is present-tense and undated, and push 27a goes live before the A2P declaration can apply

- **Section:** §4.2.1 deliverable 1; §11 risk 6 ("the page names the amendment, not a start date").
- **Problem:** "calls an application places are A2P calls that a business must declare to its telecom provider in advance" states the declaration as law in force. Regulation 4 comes into force 60 days after Gazette publication, mid-November 2026 at the earliest, and push 27a is planned live about 9 to 10 Nov. "Call recordings fall under the DPDP Act" carries no date, though the Act's notice and consent duties apply from 13 May 2027. The brief asks for compliance lines that are dated.
- **Evidence:** TRAI Regulation_18092026.pdf, clause 1(3): "after thirty days from the date of their publication in the Official Gazette except (a) regulation 4, regulation 6, regulation 8(a) and regulation 18, which shall come into force after sixty days" (saved text `facts-work/text/trai-2026-09.txt` lines 20 to 25); facts §1.3 (Gazette date not found; "from mid-November 2026 at the earliest"); facts §1.5 (13 May 2027). A web search at 20:40 IST still finds only TRAI's 18 Sep notification, not the Gazette date.
- **Fix:** deliverable 1's rules sentence: "TRAI's amendment of 18 September 2026 makes calls an application places A2P calls, to be declared to the telecom provider in advance once that part takes effect (60 days after Gazette publication, mid-November 2026 at the earliest), and the DPDP Act's consent duties reach call recordings from 13 May 2027, so we agree each call flow's consent, recording notice and number series with you before it goes live." Re-read the Gazette date on the build day and print the real date if found. Change risk 6's mitigation to "the page dates the rule".

### 6. High. IT16 applies UAE telemarketing rules to incoming calls, leaves out the PDPL, and the AI page sells AED voice agents with no UAE line

- **Section:** §5.3 IT16 "Facts" and "Sources"; §4.2.1 (deliverable 1, FAQ 2); §2.2 ("buyers ask for ... PDPL").
- **Problem:** under "Which rules apply when an AI answers your calls?", IT16 lists "in the UAE, recording announced at the start" and the Central Bank's 2026 rule. Both are telemarketing rules for marketing calls a business makes, not for answering a caller who rang in; the Central Bank's rule covers financial institutions' marketing only. The rule that does reach recordings and transcripts of UAE callers, the PDPL, isn't in IT16 at all. On the AI page, FAQ 2 prints AED prices for the voice agent and the rules line names only TRAI and DPDP.
- **Evidence:** facts §2.1 (Ministry of Economy and TDRA, 29 Aug 2024: "Recording of marketing phone calls ... at the start of the call"; the rule set is for "marketing by phone"; Khaleej Times: calls "initiated at the consumer's request" are not penalised); facts §2.2 (Pinsent Masons: the Central Bank rule "applies to all marketing, advertising or promotion of products or services that licensed financial institutions ... might wish to undertake"); facts §2.3 (u.ae: PDPL "prohibits the processing of personal data without the consent of its owner, except for some cases"; Chambers, 10 Mar 2026: implementing regulations "have yet to be issued"); facts §7 already drafts a UAE line.
- **Fix:** IT16's UAE paragraph: "Answering a caller who rang you isn't telemarketing. If the AI also calls back or promotes, the UAE's 2024 telemarketing rules apply: 9 am to 6 pm, numbers registered to your company, no calls to the Do Not Call Register, a question whether the person wants to continue before any marketing, and a recording notice at the start (Ministry of Economy and TDRA, 29 Aug 2024). Banks, insurers and finance companies have a stricter Central Bank rule for marketing calls, with a choice of a person or an AI agent and logs kept five years (as reported by Pinsent Masons and Gulf News; we haven't read the rule itself). Recordings and transcripts of UAE callers fall under the PDPL, which makes consent the main basis for processing; its implementing regulations were reported as not yet issued in March 2026 (Chambers). DIFC and ADGM have their own data laws." Keep the "our reading, not legal advice" line from finding 7. On the AI page, add one sentence to deliverable 1 or FAQ 2: "In the UAE, marketing calls follow the 2024 telemarketing rules (9 am to 6 pm, a question first, a recording notice), and we set each call flow up the same way." Guard IT16's "Can an AI receptionist answer in Malayalam?": vendors' published language support and our `ai-voice` scope only, never Skymark (AG-X4).

### 7. High. "Not legal advice" and the house rules for naming competitors are missing from IT17 and IT16

- **Section:** §5 intro ("Vendor names appear only with public, dated facts and an accuracy check"); §5.2 and §5.3 disclosures and FAQs.
- **Problem:** both posts read laws (TRAI, DPDP, UAE rules) and price named vendors. The house's compliance posts say they are not legal advice; IT17 and IT16 don't. IT17 marks up "Is an AI calling agent legal in India?" as FAQPage, the answer most likely to be quoted without its context. CONTENT-AUTHORING's competitor rule asks for more than an accuracy check.
- **Evidence:** `whatsapp-ai-chatbot-business.md` line 18: "It is our reading of public documents, checked on 4 October 2026, not legal advice."; `dpdp-compliance-checklist.md` line 16: "This is not legal advice."; CONTENT-AUTHORING line 104: "Competitors (buying guides only): public, sourced, dated facts. No verdicts, a method box, disclosure in the first paragraph, alphabetical order, a quarterly re-check, and an accuracy and legal check before publishing", and the brief template's "accuracy + legal check by <name>"; N3's disclosure: "listed alphabetically, every figure is one they published, with the date we read it, and nobody paid to appear".
- **Fix:** in IT17 and IT16, after the disclosure: "This is our reading of TRAI's, MeitY's and Meta's published texts, checked on <day>, not legal advice." Add a method box (each vendor's own pricing page, read on <day>, before GST, listed alphabetically, nobody paid to appear, re-checked each quarter) and name the accuracy and legal checker in each brief. The FAQ answer "Is an AI calling agent legal in India?" opens "In our reading, yes, with conditions:" and ends "Check with your telecom provider and a lawyer before launch." Add these lines to §7.1's copy sweep.

### 8. High. The ₹50,000 menu chatbot is offered as the answer to "Do you build WhatsApp AI agents?"

- **Section:** §4.2.1 FAQ 4; §5.5 C3 refresh.
- **Problem:** FAQ 4 answers "Yes ... a WhatsApp chatbot from ₹50,000 (AED 4,000), or one that answers from your own records ... from ₹1.5 lakh", which reads as an AI agent from ₹50,000. The ₹50,000 row was set as a menu bot with approved answers, and the plan's own deliverable 3 calls it "a menu bot". C3's refresh repeats the pair inside a post about WhatsApp AI chatbots.
- **Evidence:** `pricing.md` §0.1: "AI: WhatsApp chatbot (official API; menus, approved answers, hand-over to a person) | ₹50,000"; the plan's deliverable 3: "from a menu bot to an assistant that answers from your own records".
- **Fix:** FAQ 4: "We build on the official API with a hand-over to a person: a menu chatbot with approved answers from ₹50,000 (AED 4,000), which uses no AI, or an AI agent that answers from your own records, such as stock, bookings or an application's status, from ₹1.5 lakh (AED 8,000), before GST and VAT." C3's sentence: "a WhatsApp chatbot with menus and approved answers (no AI) on the official API from ₹50,000 (AED 4,000), and an AI agent that answers from your own records from ₹1.5 lakh (AED 8,000), before GST and VAT". Optionally make `ai-whatsapp`'s detail "Menus and approved answers, hand-over" (38 characters).

### 9. High. The CRM pointer drops D66's label, and a deliverable can carry only one link

- **Section:** §4.4, `/services/crm-development` "AI features" (b2: "... and the AI receptionist we have in place for Skymark Education are covered on our AI agents and automation page", "now linked"); `/services/erp-development` (b2 wording).
- **Problem:** (a) the rewrite loses "(reported by our team)". D66 is the sentence with its label, and push 25's CRM line carries it. (b) "Now linked" can't be done as written: `Step` has one `link`, and this deliverable's link is already "Xale AI" to xale.in/ai-crm. (c) The ERP deliverable's link text "AI automation work" must change with its body, or the build fails.
- **Evidence:** push 25 `services.ts` line 903: "AI voice agents, and the AI receptionist we have in place for Skymark Education (reported by our team), are covered on our AI automation page.", `link: { text: "Xale AI", href: "https://www.xale.in/ai-crm" }`; `types.ts` lines 132 to 140 (`link?: { text; href; film? }`, "The build fails if `body` stops containing `text`"); `Included.tsx` line 34: "A deliverable's body may carry one in-body link".
- **Fix:** CRM sentence: "AI agents (voice agents, WhatsApp chatbots and assistants on your data), and the AI receptionist we have in place for Skymark Education (reported by our team), are covered on our AI agents and automation page." For the link, either add `links?: InlineLink[]` to `Step`, rendered with the existing `MultiLinkedText` (add `types.ts` and `Included.tsx` to §7.2; push 26 touches neither), or move the xale.in link out of this deliverable and link "AI agents and automation page". On the ERP page, change the link text to "AI agent and automation work" in the same edit.

### 10. High. The new price row's scope is ambiguous: phone call or in-app voice, one language or two

- **Section:** §4.2.2 (D78 row), §4.2.1 FAQ 2, §9.1 D78.
- **Problem:** "by chat and on a voice call, in English or Malayalam" reads as a phone line to most buyers. A phone line is the ₹2 lakh `ai-voice` row, with telephony, a 30-day pilot and TRAI. The founder's proof (Xale AI) is a live voice call inside the web CRM, and the plan's own costing (speech to text, text to speech, interruption handling, Malayalam testing) has no telephony. So the ₹2.5 lakh row would look dearer than a phone agent while buying less. "In English or Malayalam" also doesn't say one language, which push 25's critic made `ai-voice` state. The detail line is 52 characters against the list's "about 40 ... so it holds one line ... at 390 px".
- **Evidence:** `prices.ts`: `ai-voice` scope "one call flow in one language (English or Malayalam), on your existing telephony", comment "Critic (proof 11): the scope names one call flow in one language"; the `detail` doc comment (40 characters); xale.in/ai-crm A4: "A live voice call in the web CRM"; the plan's §4.2.2 arithmetic.
- **Fix:** name "Assistant by chat and live voice" (32); scope "an assistant that answers from your own data by chat and by live voice in your web app or CRM, in one language (English or Malayalam); phone calls are the voice agent's scope"; detail "Chat and in-app voice, in one language" (38, measured). FAQ 2's clause: "and an assistant that answers by chat and by live voice in your web app, in English or Malayalam, from ₹2.5 lakh". Figures, unit and timeline unchanged.

### 11. High. Rule 7's new text bans what the plan's own metas and an IT10 H2 do

- **Section:** §6.2 (rule 7 "as SEO-KEYWORDS §0 rule 7 should read after D76"), §9.1 D76, §11 risk 11; metas in §4.2, §4.3, §5.2 to §5.4, §5.6.
- **Problem:** the new text says marketlube.in "never puts" "'ai crm', 'ai telecaller', ..., 'Xale AI', the bare 'ai voice agent'" in a title, H1, H2 or meta description. Yet six of the plan's seven new meta strings name "Xale AI" as the proof point (the AI page's b1 and b2, the agents page, IT17, IT16, IT44), IT10's meta says "a Malayalam AI telecaller", and IT10's H2 "What does an AI voice agent do on a counselling call?" puts the bare head in an H2. Push 25's rule says "never targets", which is what the plan means.
- **Evidence:** push 25 `docs/SEO-KEYWORDS.md` line 21: "marketlube.in never targets them"; `plan-tools/strings.txt` (the metas); §5.6 IT10's H2 list.
- **Fix:** rule 7 text: "... belong to xale.in; marketlube.in never targets them: never as a page's or post's keyword, never in a title or H1, never as an H2's subject. A meta description or body may name Xale AI once as our proof ('from the team that built Xale AI')." IT10's meta (155, measured): "AI automation examples from systems we built: rules Xale AI drafts from plain words, a voice agent that runs calls in Malayalam, and when a rule is enough." IT10's H2 (49): "What does a voice agent do on a counselling call?"

### 12. Medium. IT10's meta calls rule-based automations AI

- **Section:** §5.6 (IT10 meta, 158).
- **Problem:** "AI automation examples from systems we built: Xale's logged automations, rules drafted from plain words and a Malayalam AI telecaller". Xale's 26 logged automation actions are rules; the plan itself says so elsewhere ("a rule, not AI").
- **Evidence:** register §2 (the 26 actions "with retries and plain-English run logs"); xale.in/crm-automation (saved copy, line 302: "It offers 26 automation actions"); the plan's deliverable 3.
- **Fix:** the IT10 meta in finding 11, which lists only AI items, ends on the rule-versus-AI point, and drops "AI telecaller".

### 13. Medium. IT17's build-or-subscribe model compares unlike costs, and its quick answer inherits the error

- **Section:** §5.2 "Quick answer" and "First-party element"; `plan-tools/breakeven.py`.
- **Problem:** the build's ₹1.85 to ₹2.46 a minute includes Plivo telephony (₹0.38 a minute), while the "₹4 a minute plan (Edesy Ultra, telephony extra)" is compared without telephony. That inflates the break-even, and the quick answer's "roughly 4,400 to 12,000 minutes a month" comes from that row. Whether Bolna's ₹5.52 includes a phone line isn't established either. "About ₹1.8 to ₹2.5 a minute to run" leaves out hosting and monitoring, which facts §5.4 excludes by name. AI engines quote quick answers word for word.
- **Evidence:** `breakeven.py` (`'a ₹4 a minute plan (Edesy Ultra, telephony extra)': 4.0`); facts §5.1 (Edesy telephony "$0.07/min" on pay as you go; Bolna "Speech, model and voice"); facts §5.4 ("before GST, hosting, monitoring and build"); my re-run (`critique-proof-tools/breakeven_check.out`): like for like with ₹0.38 telephony, the ₹4 plan breaks even at 7,244 to 9,554 minutes; with Edesy's own published $0.07, at 2,057 to 2,208.
- **Fix:** compare all-in with all-in. Add each platform's published telephony where its page says it's extra (or add Plivo's ₹0.38 to every plan that excludes it, labelled as our assumption), confirm Bolna's telephony on the day, and re-run. Quick answer: "about ₹1.8 to ₹2.5 a minute in model, speech and phone-line usage (our arithmetic, before hosting and support)", with the break-even range re-derived. Replace "against them a build never pays on cost" with the computed volume: against a ₹2 plan, about 1.2 lakh minutes a month on the native-voice route (₹18,333 ÷ ₹0.15) and never on the separate-parts route.

### 14. Medium. Screenshot masking: crop-relative blur boxes, a phone crop that reuses them, a blur in place of a mask, and a conditional §9 note

- **Section:** §4.2.3 (the voice screen's crop, blur and "a phone crop ... with the same blur boxes"; the register rows).
- **Problem:** the blur boxes are given inside the 3,348 × 1,575 crop. A phone crop with another origin and "the same blur boxes" would blur the wrong pixels and could show "[staff name]" and "132". A Gaussian box blur over short text in a known font is weaker than a solid mask, and the boxes, sized to the text, show the name's and the count's lengths. The register's §9 note is planned only "if G31a says Skymark", though the team's own answers file already calls 132 "a client's figure".
- **Evidence:** proof §5.1: "coordinates inside the crop; in the original add 6 and 350"; preview made with `boxblur=lr=16:lp=8`; `docs/research/it-founder-answers-2026-10-08.md` line 55: "they show a staff name and a client's figure"; CONSENT-REGISTER §9 (Skymark's workspace: nothing used without Skymark's OK, "even anonymised"). On the original (viewed), "[staff name]" sits at about x 1,789 to 1,932 and "132" at about x 2,070 to 2,137, y about 1,525.
- **Fix:** mask on the original first, in absolute pixels: name x 1,778 to 1,954, count x 2,058 to 2,154, both y 1,488 to 1,564 (the proof stage's boxes plus its offset), using a solid fill in the screen's background colour (or pixels of 24 px or more), padded to a fixed width so length doesn't show. Save that masked master and cut every crop, desktop and phone, from it. The crop script asserts that no output contains unmasked pixels of those boxes, and the founder approves the blur on the phone preview. Add the §9 note now: "possibly Skymark's workspace (G31a open): no figure or name shown, nothing on the page says whose".

### 15. Medium. IT44's sample screen contradicts the proof stage, and its meta promises "the real screens"

- **Section:** §5.4 (IT44's labelled sample; meta "See the real screens and talk to us"); §7.3 (0.5 day and one heavy render).
- **Problem:** the founder sent real screens instead of a sample, and the proof stage marked the sample question superseded. IT44 would carry one real screen and one sample of the same question type side by side, the confusion the captions then have to fight. The meta says "screens" (plural) though IT44 shows one real screen; the panel stays on the case study.
- **Evidence:** `proof.md` AG-Q14: "Superseded: he sent real screens as proof (16:17); a labelled sample only if AG-Q3's answer rules the real ones out"; the brief ("he was asked for real footage instead of a sample").
- **Fix:** drop IT44's sample unless G31a rules the real screens out; if the post needs the "filters it used" point, quote xale.in (AG-P6) or link the panel on the Xale case study. That saves 0.5 day, one heavy job on the 8 GB Mac and finding 4's frame change. Meta (153, measured): "A Malayalam AI chatbot that answers questions on your sales, call and CRM data by text or voice, as Xale AI does today. See a real screen and talk to us."

### 16. Medium. IT44's facts imply claims nobody made: Xale's security, Xale's model, a competitor's limits

- **Section:** §5.4 "Facts" and "First-party elements"; §11 risk 15.
- **Problem:** (a) "Rust's memory safety (rust-lang.org; CISA ...)" beside "Its backend analyses that data in Rust" invites a security claim about Xale. The founder said Rust was for speed ("for faster and efficient processing of data"). (b) The cost example "on Gemini 2.5 Flash or 3.5 Flash-Lite" sits in a post about Xale AI, next to a screenshot family whose picker reads "Gemini 2.5 Flash", which edges toward AG-X6. Google also now limits 2.5 Flash to existing users. (c) "None reads your business data", said of consumer apps including Gemini, is an unsourced verdict on a competitor that may be false where Gemini connects to Workspace.
- **Evidence:** the founder's round 3 words; facts §6 (CISA is general, "nothing about Xale's internals"); facts §4.1 ("limiting access to the 2.5 models to users who have actively used them in the past"); AG-X6; CONTENT-AUTHORING line 104 ("No verdicts").
- **Fix:** (a) keep Rust to the founder's words, labelled, and cite rust-lang.org only for "no runtime or garbage collector"; drop CISA from IT44, or place it in a general paragraph that names no product. (b) Price the example on Gemini 3.5 Flash-Lite only ("for a new build"; the same price) and keep any model name out of the Xale paragraphs. (c) "none of these connects to your CRM or call records out of the box (their pages, read on <day>)".

### 17. Medium. IT16 quotes "xale.in's words" that are partly ours

- **Section:** §5.3 "First-party element" (AG-P19 in quotation marks, "That part is rules, not AI" inside the quote).
- **Problem:** the quoted sentence is the proof stage's paraphrase plus our own gloss, presented as xale.in's words.
- **Evidence:** xale.in/call-routing-crm (saved 9 Oct): meta "while the phone rings, a known caller reaches their counsellor and a new caller becomes a lead your automations assign"; body "A new number becomes a lead on the spot" (`proof-raw/xale/call-routing-crm.txt` lines 3 and 34).
- **Fix:** quote xale.in exactly ("while the phone rings, a known caller reaches their counsellor and a new caller becomes a lead your automations assign", as xale.in describes it, read <day>), then our sentence outside the quotation marks: "That part is rules, not AI."

### 18. Medium. The consent register would contradict itself on daily use

- **Section:** §7.2 docs row ("register rows ... Xale AI daily use and Rust 'reported by our team'").
- **Problem:** the register's "Xale AI and Xale's automations" row already says "never 'in daily use by Xale's customers', which no source says". That sentence is about the Android app, but it sits in the Xale AI row. Adding AG-P20 to the same row makes the register say both.
- **Evidence:** push 25's `docs/CONSENT-REGISTER.md` §2, the "Xale AI and Xale's automations" row (the Android app clause, then "never 'in daily use by Xale's customers', which no source says"); `proof.md` AG-P20 ("covers Xale AI only, never Xale's Android app").
- **Fix:** in the same docs commit, reword the clause to "the Android app: never 'in daily use by Xale's customers' (no source says so; the founder's 9 Oct answer covers Xale AI only)" and add AG-P20 word for word with its pages (AI page, Xale case study, IT44) and its never-list (no count, share, "all" or names).

### 19. Medium. Opening the agents page would move Skymark's D66 line onto a gated page

- **Section:** §4.3 ("At the opening: the AI page's voice deliverable ... move here") and trigger 3 (any two of G27d, G27e, G27k).
- **Problem:** deliverable 1 carries "We have an AI receptionist in place for Skymark Education (reported by our team)". The agents page can open on G27e plus G27k without G27d, and moving the deliverable would then put D66's line on a `proofGate` page.
- **Evidence:** IT plan D66 ("on the AI page, one line on the CRM page and `/pricing` only ... until G27d"); IT plan §8 item 6 ("never on a `proofGate` page"); §9.2 G27d's own default ("never on a `proofGate` page").
- **Fix:** add to §4.3's opening row: "Skymark's sentence and proof note stay on the AI page until G27d is answered; the moved deliverable names no client."

### 20. Medium. The AI-claims lint misses the riskiest new wording, and the AI posts' H2 check is left to review

- **Section:** §7.1 new check 2 and the copy sweep.
- **Problem:** the regex doesn't catch "without delay" (only "without any delay(s)"), "autodialer" (the US spelling; TRAI's own 2025 text says "Auto Dialer"), "powered by Gemini" or "powered by Google" (AG-X6), "compliant with TRAI" (word order), or the founder's "all our clients", the claim most likely to slip in. It matches only straight apostrophes, while push 25's lints match `['’]`. "24/7" and "answers every call" (AG-X3, AG-X16) are left to review. The H2-family check over the AI posts is planned as "push 23's check ... before each post's date", but push 25 already runs it in code for four vendor posts.
- **Evidence:** the plan's regex; facts §1.2 ("Auto Dialer"); `it-lint.mjs` (`MARKETLUBE_PRODUCT = /\bMarketlube(?:['’]s)?.../`); `seo-lint.mjs` lines 1443 to 1466 (`IT_POST_FAMILY`). I ran the plan's regex over `src/content` and `src/app` at `5b5cbc5`: no false positives today.
- **Fix:** extend the pattern with `without (?:any )?delays?|auto-?diall?er|powered by (?:google|gemini)|(?:compliant|certified) (?:with|under) (?:the )?(?:trai|dpdp)|all (?:of )?(?:our|xale['’]s|its) (?:clients|customers)|every xale (?:client|customer)`, and use `['’]` in every apostrophe. Add `24/7|answers every call` for the AI page and the AI posts only (IT support may say 24/7 truthfully). Add an `AI_POST_FAMILY` block beside `IT_POST_FAMILY` (IT17, IT16, IT44, IT10, N3, C6, CP1, C1, C8, C3; scheduled ones too), each new check with its negatives.

### 21. Medium. New price lines lack tax words, and the tests and allow-list need entries the plan doesn't list

- **Section:** §5.2 (IT17's meta and quick answer), §5.5 (C3's sentence), §4.2.1 FAQ 4, §7.1 item 3.
- **Problem:** push 25 made "before GST" (and "before VAT" beside dirhams) part of every post line that prints our price, and pinned each line in a fixed test list. The plan adds posts to `PRICE_POSTS` only. Its own lines lack the tax words, and IT16's quoted "aireceptionist.co.in voice from ₹21,999" would fail the price lint as an unknown "from" figure.
- **Evidence:** commit `5e74bb7` ("'before GST' beside every price of ours, 'before VAT' beside the dirham figures"); `it-services.test.mjs` `POST_TAX_LINES` (lines 161 to 178, a fixed list of [slug, marker, needs], tested from line 180); `seo-lint.mjs` `PRICE_ALLOW` (lines 1381 to 1394) and the check over `PRICE_POSTS` (from line 1404).
- **Fix:** add "before GST" (and "before VAT" beside AED) to IT17's quick answer, C3's sentence and FAQ 4. IT17's meta (151, measured): "AI calling agent cost in India in 2026: per-minute plans against a custom build from ₹2 lakh before GST, by the team that built Xale AI. Compare first." Add a `POST_TAX_LINES` entry for every new line that prints our price (for example `["ai-calling-agent-cost-india", "A custom build costs from ₹2 lakh", ["before GST"]]` and `["whatsapp-ai-chatbot-business", "a WhatsApp chatbot with menus and approved answers", ["before GST", "before VAT"]]`), and a `PRICE_ALLOW` entry for each vendor "from" figure quoted (IT16's ₹21,999 and any others), or word vendor prices without "from".

### 22. Medium. Phone budgets: `/pricing`'s AI section nears 1.3 screens, and the AI page's Work section passes push 25's 1.0

- **Section:** §4.2 "Phone"; §4.4 `/pricing`; §11 risk 12.
- **Problem:** `/pricing`'s AI section measures 925 px (1.10 screens) at 390. A sixth row, the longer proof line (213 characters against today's 130, measured) and an H2 that may wrap to a third line add an estimated 120 to 170 px, for about 1,045 to 1,095 px (1.24 to 1.30 screens), against the audit's 1.3 per section. The plan doesn't count `/pricing` at all. On the AI page, the voice screen takes the Work section from 0.89 to about 1.16 screens, where push 25's final pass brought every IT page's Work section within 1.0. The new overview H2 is 130 characters against today's 79 and isn't counted either.
- **Evidence:** `scratchpad/it25f-final-m/m390.json` (`/pricing` "What are our AI automation prices?" 925 px, 1.10; the AI page's Work 748 px, 0.89; intro 868 px); MOBILE-DESIGN-PLAN §3.3 ("every Work section within 1.0"; `/pricing` ≤ 11.5, every section within 1.3); `mobile-audit.mjs` (`SECTION_MAX = 1.3`); `plan-tools/measure.out` ("H overview hook (H2): 130").
- **Fix:** keep the new row's detail to 38 characters (finding 10) and `/pricing`'s proof line near today's length (141 characters, measured: "Xale AI and its telecaller, as xale.in describes them, and the AI receptionist we have in place for Skymark Education (reported by our team)."); add `/pricing`'s AI section to §11 risk 12 with its measured height. On the AI page, swap places on phones: the real voice screen above, `ai-step-approval` into the "More proof" fold, so the Work section stays near 1.0. Shorten the hook (99 characters, measured): "Calls ring after hours, WhatsApp questions repeat all day, and the day's numbers wait for a report."

### 23. Medium. The Cowork prompts won't run as written, and D77's Search Console read has no prompt

- **Section:** §10.2 (N46), §10.1 (N45 step 2), §4.2 and §9.1 D77.
- **Problem:** (a) N46 asks for a Guest or Incognito window, signed out. The extension that drives Cowork doesn't run in a Guest window, and on 9 Oct Cowork "couldn't sign out" and read Google signed in with personalisation off, so the run may stall or switch method silently. (b) D77 hinges on the AI page's Search Console row on the build day, but no prompt or build step reads it, and only the founder's Chrome can. (c) N45 promises "exactly the round 1 and round 2 settings" but says "the last 12 months available". By mid-October that may roll to Oct 2025 to Sep 2026, against rounds 1 and 2's Sep 2025 to Aug 2026, so round 3 wouldn't compare cleanly.
- **Evidence:** `docs/research/it-services-2026-10-09/google-serp-2026-10-09/README.md` line 3; round 1 README ("1 Sep 2025 to 31 Aug 2026"); round 2 README ("Sep 2025 to Aug 2026").
- **Fix:** (a) N46: "If you can't open a signed-out window, stay signed in, turn personal results off (or add `&pws=0`), and write down which you used", and record the method in §4.3 trigger 1. (b) Add to N46 (or a two-minute prompt timed within three days of the build): Search Console, Performance, page filter `/services/ai-automation`, last 28 days: impressions, average position, top five queries. (c) N45 step 2: "the date range September 2025 to August 2026 (as rounds 1 and 2); if Keyword Planner won't allow it, note the range it used".

### 24. Low. The schedule has no slack, and IT17's fixed date rides on it

- **Section:** §5.7, §7.3, §7.4.
- **Problem:** push 27a's 5 to 6.5 working days fill 2 to 9 Nov exactly. IT17 (one day) must merge with it to publish on Thu 12 Nov. FLOW (4 to 5 Nov) falls inside the build, and the founder's look at the masked screens, G31a and G31i sit on its critical path. Whether the build Mac stays in Calicut during FLOW is unknown (assumption).
- **Evidence:** §7.3 totals; §7.4 step 4 ("about 2 to 9 Nov, live about 9 to 10 Nov"); §5.7 (IT17 Thu 12 Nov).
- **Fix:** draft IT17 during push 26's build (a light job), ask for G31a, G31i and the blur approval before 2 Nov, and date IT17 by the Monday re-slot after 27a deploys rather than a fixed 12 Nov.

### 25. Low. Disclosure and wording slips

- **Section:** §5.2 and §5.3 disclosures; §4.2.1 deliverable 2 and FAQ 5; §5.2 meta.
- **Problem and fix:**
  - IT17 and IT16 name Xale AI but omit "made by Xale Private Limited" (§6.4 asks for AG-P0 once on every page naming Xale AI). Add it to both disclosures.
  - Deliverable 2 puts "watch Xale AI answer by voice" (a film on demo data, AG-P30) straight after "Xale's customers use it every day". Make it "watch Xale AI answer by voice (a film on demo data)" so the film isn't read as a customer's use.
  - IT17's meta "the team that built Xale AI's Malayalam voice" suggests we built the speech technology. Xale's models come from outside providers (xale.in A3). Use finding 21's meta.
  - FAQ 5's "Malayalam speech recognition still makes more mistakes than Hindi" draws "still" from a 2023 benchmark of open models. Use "has made more mistakes than Hindi in published tests".

### 26. Low. The panel caption advertises "a model picker" before G31b is answered

- **Section:** §4.2.3 (panel caption), §9.2 G31b.
- **Problem:** if the picker shows only for Xale staff (xale.in: "Xale platform staff manage these providers"), a caption listing it as a panel feature misdescribes what customers see.
- **Evidence:** xale.in/xale-facts G2; the panel screenshot.
- **Fix:** until G31b, caption without "a model picker" (the picker can stay in the image, which is dated and labelled "our screenshot"); add it back only if customers can pick.

### 27. Low. The AED rounding cites the wrong precedent, and the Gulf floor wasn't checked

- **Section:** §4.2.2 ("₹1.5 lakh gives 7,401 and prints 8,000").
- **Problem:** `pricing.md` records the assistant's AED 8,000 as the Gulf market floor, not India × 1.3 rounded. Rule 2 takes the larger of India × 1.3 and the Gulf floor. AED 13,000 is still right under × 1.3, but the plan didn't check a Gulf floor for a voice-capable assistant.
- **Evidence:** `pricing.md` §1 ("AI assistant on your data ... AED 8,000 | 1.4× | Gulf market floor") and §0.2 rule 2.
- **Fix:** cite the ERP module (₹2 lakh to 9,868 to AED 10,000) or the web app (₹4 lakh to 19,736 to AED 20,000) as the precedent, and add "Gulf floor not read for voice assistants; × 1.3 binds (assumption)".

---

## What checks out

- **Skymark:** D66's sentence with its label in deliverable 1, `/pricing`'s proof line and the unchanged proof note; nothing on the case study or the ERP page; IT16 and IT10 name no client (D81). The one slip is the CRM pointer (finding 9).
- **Founder facts:** daily use carries "reported by our team" with no count, share or names; "without any delays" is never printed; Rust appears only in IT44, labelled, with G31c and G31g asking for a checkable time.
- **Screens:** I checked the crops on the original and the proof stage's previews. Tabs, the debugging banner, the menu bar, the dock and "Pre Visa 530" are out, and the name and count are unreadable in the preview. Neither screen goes under `/samples/` or through `SampleScreen`, and every sample keeps D65's caption.
- **Sources:**
  - WhatsApp: Meta's Terms, verified live at 20:4x IST ("Last Modified Date: September 23, 2026"; §4.7 "AI Providers"; "primary (rather than incidental or ancillary) functionality"; "you may retain an AI Provider as your Solution Provider").
  - TRAI: clause 2(ea) and regulation 4 match the saved PDF word for word.
  - DPDP: 13 May 2027 matches the Gazette arithmetic.
- **Prices and IDs:** ₹2.5 lakh × 1.3 ÷ 26.3477 = 12,335, rounded up to AED 13,000, which is the list's rounding. IDs D75 to D81, G31, N45 to N48, K171 to K180 and P06 are free (TASKS, both rank trackers).
- **Copy:** the plan's AI-claims regex has no false positives on today's copy. There are no HSC, Panashi, `vercel.app` or accounting-software mentions, and no em dashes or "best", "top", "#1" or "studio" in titles. Every title and meta measures in range.

## Could not verify (assumptions)

- TRAI's Gazette publication date (still not found at 20:40 IST); the UAE Cabinet Resolutions' and the Central Bank rule's own texts (secondary only, per facts §8).
- Whether Edesy's ₹4 plan and Bolna's ₹5.52 include a phone line; whose workspace the screenshots show (G31a); whether customers see the model picker (G31b).
- The phone heights in finding 22 are estimates from push 25's measurements, not a render. The unique-facts count after the rewrite is the site stage's simulation.
- Whether the build Mac travels to FLOW.

## Files

- `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan/critique-proof.md` (this file).
- `.../ai-agents-plan/critique-proof-tools/fixes.txt` and `fixes.out` (replacement strings, measured with `plan-tools/measure.py`: all in range); `breakeven_check.py` and `breakeven_check.out` (IT17's model, like for like).
