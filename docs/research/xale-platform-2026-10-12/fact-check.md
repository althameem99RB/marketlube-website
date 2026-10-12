# Fact-check of plan.md (first draft), 12 Oct 2026

Independent read-only check by a subagent against the repository at redesign/midnight (ab2a87c). Every finding below was folded into the revised plan.md (same day). Kept here because item 15 lists what a standalone page would need, and items 6 and 7 record the code coupling for the CTA band and the price rows.

MUST-FIX

1. §4.1 hub page breaks the new-page gate. docs/SEO-PRACTICES.md:44: a new page needs "All four: (1) a distinct intent, (2) dedicated pages rank for it, (3) >=3 real proof points recorded in the content files, (4) >=700 words"; SEO-KEYWORDS.md §0.5 "Proof before page. A page below its gate is noindex and out of the sitemap"; SEO-PRACTICES.md:90 pace rule "New money pages ... wait for 80% indexed". The plan itself says "built on xale" has "no demand" and its proof cards are the four proposals, which the repo defines as "a ready design ... never a product with users, results" (src/content/proposals/dental-clinic-management-software.ts:12-13; status lines dental:182, pets:199, construction:207). Correction: make it a section on /case-studies/xale or the CRM page, or ship noindex, or record a founder exception like D67.

2. §2.1 short form, §3 decision 4, §4.8 call Odanta/Tailora/Lintora/SafarDesk "a real product ... ready for your clinic". Live copy says the opposite: src/app/pricing/page.tsx:165 "No clinic runs it yet"; proposals/types.ts:19,44 "a ready design offered to any buyer". Correction: "a ready design we build for you on the Xale platform; no clinic runs it yet".

3. §4.4 proof line drops the ReelsBuddy ERP (pricing/page.tsx:173) and names Tailora and Lintora, whose rows are `listedOn: "proposal"` "until the founder lists Tailora on /pricing" / "until the founder releases the page (PD13)" (prices.ts:44-48,57-58). Correction: keep the ERP proof; name only listed products, as designs.

4. §5.2/§5.3 print Xale's "from ₹9,999 a month" on /pricing and posts. scripts/lib/it-lint.mjs:15-16: every "from ₹..." figure on IT pages/posts must equal a prices.ts figure (allowed set built from `from` only, :272; `allow` list :308). It would fail, and it publishes Xale's product pricing on marketlube.in against SEO-KEYWORDS §0.7 and the plan's own §4.1 "does not target any Xale product query". Correction: link xale.in/pricing without the figure, or add an explicit allow entry with a dated source.

5. §4.8 replaces "Built by the team behind Xale CRM." (dental:391, pets:411, construction:466) with "Built on the Xale platform." docs/CONSENT-REGISTER.md:69-70: Xale "only in xale.in's words: AG-P1, AG-P14 always with AG-P15 ... 'built by the team behind Marketlube'". xale.in does not publish "build on Xale" (plan §1.4, §8 admit it). The plan's own rule 8 says founder-only facts carry "reported by our team", but §2.1's short forms and §4.8 omit it. Same for "automation engine that retries", "tenant-level customisation" and "Rust backend" (§11.4): "Rust" appears nowhere in src or docs/research/it-founder-answers-2026-10-08.md. Correction: keep the register line; add "(reported by our team)" until xale.in publishes it.

SHOULD-FIX

6. §4.3 CTABand: props are title, lead, eyebrow, hideClients, whatsappTopic, contactHref (src/components/sections/CTABand.tsx:68-100). One Button (external href works: ui/Button.tsx:92), fixed WhatsApp and email lines, fixed promise "Every rupee you spend with us has to earn its keep", asking tile linking /contact. No secondary-link prop; case-study `cta` type is `{ eyebrow; title; lead }` (case-studies.ts:583) and [slug]/page.tsx:192-197 passes only those. Needs a `cta.href`, a `secondaryHref` prop, and a way to drop the Marketlube promise on a page that sends buyers to xale.in.

7. §5: `row()` is positional `(id, service, name, scope, inr, gulf, unit, timeline, RowOptions)` (prices.ts:173-183); the field is `unit: "once" | "month"` (:134), not "billing", and care rows are "month". An optional `sub` in RowOptions won't break fromIn (src/lib/price.ts:168), marketsLine (:189) or the proposals' gulfParts (dental:58, pets:66, construction:67). Coupling: offers.ts:131 derives UnitPriceSpecification from `unit` (needs a second Offer); PriceTable.tsx:100-175 is a fixed six-column layout tuned at 390px; Odanta/Tailora already have monthly care rows (dental-care, prices.ts:352), so "core setup + monthly plan" duplicates them.

8. §4.7 people FAQ path wrong: not in src/content; it is src/app/people/_lib/profile.ts:427-429 ("...we build custom systems. We don't sell or implement Zoho, Odoo or Tally ourselves.").

9. §4.6 crm-implementation: no "We build custom CRMs" sentence; line 16 reads "We build [custom CRMs](/services/crm-development), and our co-founders are two of Xale's three founders. So we aren't neutral...". E1 "our own education CRM" is not in the post (replaced earlier: docs/research/education-segments-2026-10-08/build/spec.md:678); E1:34 already uses register wording. Drop that item.

10. §4.6 posts missed: ai-in-erp.md (4 "custom ERP"), low-code-vs-custom-software.md, offline-conversion-tracking.md (2), how-to-choose-software-development-company.md, click-to-whatsapp-ads-guide.md, convert-enquiries-into-admissions.md ("off-the-shelf"), uae-e-invoicing.md, how-to-scale-a-small-business.md. Held construction posts with the thesis are 5, not 3 (construction-crm-contractors, -erp-vs-site-app, -software-kerala, -erp-cost-india, -software-cost-gcc).

11. §9.3 grep gate hits 16 files today, several in non-CRM senses: how-to-scale-a-service-business.md:33 ("quoted from scratch"), custom-erp-vs-odoo-zoho.md:145, shopify-vs-woocommerce-india.md, services.ts:926 (UI/UX), and services.ts:1177 (custom-software FAQ "You own the source code"), which §4.7 does not list for rewording. Scope the gate or list allowed lines; add FAQ 1177 to §4.7.

12. §1.1 counts: source holds 48 xale.in hrefs in src/content+src/app (+2 in src/lib/site-captures.ts) and 0 to xale.in/platform, not "about 100" and "3". Recount from a build; §7 should say "newly point".

13. §1.1 F4 / rule 4: the origin line also sits in the Skymark study (case-studies.ts:3567, 3748, 3868), and kuwait:358 reads "That CRM then grew into Xale", not "evolved". CONSENT-REGISTER.md:130,163,209 record the EQ-2 wording; rewording per rule 4 means updating those rows (§10 only adds the hub).

14. §4.7 company.ts:169 sits under the 2024 milestone; "built on Xale" there asserts a 2024 fact the Xale study never dates. Prefer "which became the Xale platform".

15. §8 registrations: sitemap-pages.xml (src/app/sitemap-pages.xml/route.ts:7-15) and llms.txt (route.ts:4-7,54) both read indexableUrls() (src/lib/indexable.ts:57); a new src/app/built-on-xale/page.tsx is NOT picked up: add `{ path: "/built-on-xale", group: "pages" }` at indexable.ts:63-83 AND a hand-written link line in llms.txt route (~:200, the core list). Also: SEO-KEYWORDS §1.1 row with the exact title (seo-lint `keyword-row` :1092, `keyword-title` :720), scripts/routes.json entry (read by validate-posts.mjs, src/lib/blog.ts, reading.ts, scheduled-links.ts), docs/ROUTES.md row, rank-tracker row. Tool names: scripts/agent-tools/cutover-check.sh, deploy-git.sh, indexnow-submit.mjs.

NOTES

16. §4.8 tours: only Odanta and SafarDesk have VO (public/proposals/*.vtt; ~/marketlube-video/odanta-tour/vo/script.md, safardesk-tour/vo/script.md). Tailora/Lintora are caption-only (pet-care.ts:98, construction.ts:90-91). Lines: Odanta "Built for your clinic, by Marketlube." (vtt:105); Tailora caption "Built for your pet business, by Marketlube."; SafarDesk "Everything can be customised." + "Built by Marketlube." (vtt:85). None says "from scratch" or Xale; no re-record needed. Verified.
17. §4.6 xale.in/whatsapp-crm-for-education is referenced nowhere in the repo; confirm against xale.in's sitemap before linking. (Lead: it is in xale.in's sitemap as read on 12 Oct 2026.)
18. §4.6 header "titles unchanged" vs N37 (TASKS.md:386) retitling B14 in push 27: reconcile ordering. Tag `xale-platform` is unconstrained (validate-posts.mjs:20).
19. §1.1 F7 range: ERP page is services.ts:1226-1411 (1212 is the software page). "xale crm 4.2" (docs/research/cowork-report-2026-10-07.md:11) is site-level, not the case study's.
20. Verified near-exact: F1 (1021-1024), F2 (942-1068), F3 (category-meta.ts:68), F4 (843-845), F5/§4.7 11 deliverables (5+5+1, all `service: "crm-development"`), F6 (1420-1567; prices 278-295), pricing/page.tsx:180, kuwait:358, case-studies.ts:5315-5322, AI intro 3 paragraphs (1443), deliverable 1478, FAQs 1508/1323/1330, ERP intro 1246, proof 1396-1397, zoho:47/53, whatsapp:20/113, real-estate:99/106, ai-in-crm:121/123, scalable:7/182, all 21 posts exist, "two of Xale's three founders" (crm-implementation.md:16), seo/release-1 worktree exists.
