# copy — positioning copy sweep (studio -> growth partner)

## Done
- (starting) grep of studio mentions in owned files

## Next
- company.ts, locations.ts, services.ts, blog, llms.txt, seo.ts

## Files touched
- company.ts: studio->office/team/room, growth partner in manifesto + FAQ + timeline 2026, rupee line in story p4
- site.ts: tagline + description (growth partner + rupee principle)
- locations.ts: all 21 studio self-descriptions -> office/team
- branding-cost-india.md: generic 'studio' -> 'designer or agency' (1 line)
- llms.txt: Studio->Office, HQ note, 'How we work' bullet (growth partner, no guaranteed returns)
- seo.ts: description: site.description on Organization + ProfessionalService JSON-LD
## Next
- verify curl /llms.txt, /about, home FAQ; tsc; validate-posts; patches for non-owned files
- verified: /llms.txt, /about, Dubai + Kerala location pages render new copy (curl+grep); validate-posts OK (24/24)
- patch for non-owned files: scratchpad/r1/copy/non-owned-studio.patch (git apply --check OK)
## Next
- tsc result (running under heavy semaphore)

## Run 2 (2026-09-29, resumed)
- re-grepped owned files: only photo/film-set, product-name (Looker Studio), client-type (bridal/fitness/interiors studios) and job-market uses remain
- branding-cost-india.md L123: "studios outside the metros" -> "agencies outside the metros, Kerala included" (read as self-description next to "the identities we scope")
- non-owned patch re-checked: still applies; regenerating with about DESCRIPTION incl. growth partner
- NOTE for lead: rupee line now verbatim in CTABand + Footer on every page (+HomeIntro, ServicesBento on home; ArticleFooter on posts) -> dedupe suggestions in final report
## Next
- validate-posts, tsc (once), curl /llms.txt + /about JSON-LD, final report
- DONE run 2: validate-posts exit 0 (24/24); tsc clean for owned paths (only .next/types/validator.ts noise); /llms.txt 0 "studio", summary = site.description; /blog/branding-cost-india renders new line; /about 390: no overflow, no console errors
- patches (all git apply --check OK, and apply together in sequence):
  - scratchpad/r1/copy/non-owned-studio.patch (MUST: 24 hunks, 13 files — every visible "studio" self-description left on /about, /careers, /services/*, location pages, home comment)
  - scratchpad/r1/copy/about-hero.patch (optional: About H1 "The new-age marketing agency." -> "Your growth partner.")
  - scratchpad/r1/copy/rupee-dedupe.patch (optional: rupee line is verbatim in CTABand + Footer on every page; drop from CTABand/ServicesBento/ArticleFooter)
## Status: complete (owned files). Remaining studio copy lives only in non-owned files -> lead applies patch.
