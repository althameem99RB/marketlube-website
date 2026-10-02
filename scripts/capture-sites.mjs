#!/usr/bin/env node
/**
 * Living website captures (FOUNDER-CHECKLIST H19; founder, 30 Sep 2026:
 * "make these creatives move animated, like website scrolling animation").
 *
 * Takes a full-page capture of every website Marketlube built that is still
 * our design today, at 1440 CSS px on a desktop and 390 CSS px on a phone,
 * and writes
 *
 *   public/work/scroll/<slug>-desktop.webp     1200 px wide, 450 KB or less
 *   public/work/scroll/<slug>-desktop-2x.webp  1920 px wide, 900 KB or less: the same
 *                                              shot and cut, for wide frames on Retina
 *                                              screens (the manifest's `hi`; a frame's
 *                                              srcset offers it above 1200w only, so 1x
 *                                              screens and small frames never load it)
 *   public/work/scroll/<slug>-mobile.webp       780 px wide (390 at 2x), 300 KB or less
 *   src/lib/site-captures.ts                    the manifest (generated, see below)
 *
 * A gated site (ZAJEL, unreleased) gets a content hash in its file names,
 * <slug>-<device>-<hash>.webp: every file in /public is served by the live
 * deployment too, so a plain /work/scroll/zajel-desktop.webp would be a
 * guessable address for a site its owner has not released. Only builds that
 * may show it (ZAJEL_LINKABLE) print the name, in their own HTML; the
 * manifest is read on the server only. `--from` renames older files.
 *
 * for the SiteScroll component (docs/progress/site-scroll-api.md), which
 * scrolls each capture slowly inside a browser or phone frame.
 *
 * Usage (Playwright is not a project dependency; point PW_DIR at any folder
 * whose node_modules holds `playwright`, Google Chrome must be installed):
 *
 *   PW_DIR=/path/to/pw node scripts/capture-sites.mjs              every site
 *   PW_DIR=/path/to/pw node scripts/capture-sites.mjs xale clarix  some sites
 *     --device=desktop|mobile   one device only
 *     --check                   design and evidence checks only, no capture
 *     --review=<dir>            also write top / middle / bottom JPEG crops
 *     --raw=<dir>               also keep the raw PNG captures
 *     --debug-cuts              print every cut line tried and why it was refused
 *     --results=<file.json>     save what each capture measured
 *     --no-manifest             leave src/lib/site-captures.ts alone
 *     --trial=<dir>             write the images to <dir> only (never public/ or the
 *                               manifest), withdrawn sites included: how a withdrawn
 *                               capture is checked by eye before its withdrawal is lifted
 *   node scripts/capture-sites.mjs --from=a.json,b.json
 *                             no browser: write the manifest from saved results
 *                             (later files win) and the SITES text below
 *   node scripts/capture-sites.mjs --from
 *                             rewrite the manifest from itself, e.g. after
 *                             editing alt text or evidence in SITES
 *
 * Run it through the machine's heavy-job slot when other Chrome jobs share
 * the Mac; a full run takes about 12 minutes (20 captures).
 *
 * What a run does, per site and device: loads the home page with trackers
 * and chat widgets blocked (our visits never reach the client's analytics or
 * ad pixels), makes every IntersectionObserver report "visible" so
 * reveal-on-scroll content renders (a site can opt out with `io: false`),
 * scrolls down once to trigger lazy images and back up in steps, hides
 * cookie banners, chat bubbles, popups, off-canvas drawers and fixed bottom
 * bars, collapses scroll pins, hides phone numbers and email addresses,
 * applies the site's own `drop` / `mask` / `css`, waits out timed popups and
 * count-up figures, blurs every picture on a page that shows children
 * (`blur`, checked again right before the shot), checks that the page still
 * shows our design (`expect`), cuts the page at a clean section end near
 * 7,000 image px (no text, image or button crosses the line and no section
 * is cut just after its title) and encodes a WebP inside the byte budget
 * (quality first, then a shorter clean cut); the desktop 2x file is the same
 * render at the same cut. A site that fails its design or privacy check, or
 * that navigates away, is skipped and keeps its old files.
 *
 * Rules (docs/research/*.md, 30 Sep 2026):
 *   - Only sites we built or designed that are still our design. Never
 *     VONA's (vonasod.com), Big Deals' (bigdeals.pro), Hiline's current site,
 *     Bosq's (bosq.in, bosq.ae), DiYES' main school site, Tasheel's or
 *     Willmount's: other agencies made them. EXCLUDED below keeps the record.
 *   - ZAJEL's new site is unreleased: its preview address lives only in this
 *     file and is never written to the manifest, printed on the site or
 *     linked. Its entry carries `gate: "zajel"` (ZAJEL_LINKABLE decides).
 *   - A capture shows the client's page, not an edited one, with three
 *     exceptions: no phone numbers or emails (every screen in docs/research
 *     follows that rule), no reviews or figures a research note says are the
 *     client's own claims or placeholders, and no people's names or faces
 *     that are not the client's to show. Each is listed in the site's
 *     `edits`, which the manifest carries.
 *   - The manifest is generated. Brand, work, evidence, edits and alt text
 *     live in SITES below; edit them here and rewrite it (--from). No em
 *     dashes or spaced en dashes in any string (scripts/check-dashes.mjs
 *     fails the build on them; the writer refuses them too).
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "public", "work", "scroll");
const PUBLIC_PREFIX = "/work/scroll/";
const MANIFEST = path.join(ROOT, "src", "lib", "site-captures.ts");
const require = createRequire(import.meta.url);

/* ————————————————————————————— devices ————————————————————————————— */

const DEVICES = {
  desktop: {
    viewport: { width: 1440, height: 900 },
    // Rendered at 2x (2,880 px) and scaled down to 1200 px: text stays crisp
    dpr: 2,
    outWidth: 1200,
    // Cut near 7,000 image px (at most 7,300 px = 8,760 CSS px; a page up to 6 % longer
    // is kept whole), never shorter than 4,200 px unless the page is
    maxOut: 7300,
    minOut: 4200,
    budget: 450_000,
    // The sharper file for Retina screens (docs/progress/final-audit-30sep.md §5.3; PENDING-FROM-FOUNDER
    // "Website captures on Retina laptops"): the same render
    // and cut at 1920 px, enough for the widest capture frame on the site (the /work living site,
    // 940 CSS px) at 2x. It keeps the 1200 px file's exact proportions, so a srcset can swap the two
    // with no layout change. Lean: no file over 900 KB (no 2x file at all when none fits, and 2x
    // screens keep the 1200 px one)
    hi: { outWidth: 1920, budget: 900_000, qualities: [72, 68, 64, 60, 56] },
    mobile: false,
  },
  mobile: {
    viewport: { width: 390, height: 844 },
    // 390 at 2x = 780 px, no resampling: sharp on a 2x phone frame. Same image
    // px limits (3,650 CSS px, about four phone screens)
    dpr: 2,
    outWidth: 780,
    maxOut: 7300,
    minOut: 3600,
    budget: 300_000,
    mobile: true,
  },
};
const TOTAL_BUDGET = 14_000_000;
const QUALITIES = [82, 78, 74, 70];
const QUALITY_FLOOR = [66, 62, 58];
/**
 * Chrome paints at most 16,384 device px in one screenshot (below that the page repeats from the
 * top: tested 1 Oct 2026, Chrome 154), so a taller shot is taken in bands of at most 16,000 px
 * that meet at a line no content crosses, and joined
 */
const MAX_BAND_PX = 16_000;

/* —————————————————————————————— sites —————————————————————————————— */

/**
 * slug: file prefix and stable id. brand: the label to print, as the content
 * files name the client. domain: browser-bar label; href: the public site.
 * work: what we did, in the words the evidence supports. evidence: why the
 * site is ours and still our design (sources in docs/research). expect:
 * text that only our design shows (a missing match skips the capture);
 * expectSelector: an element only our build has. caseStudy / project: the
 * pages on marketlube.in, only once they exist. page: the path of the one
 * page captured when it is not the home page (a ranking guide); a page
 * capture never feeds the site lists (src/lib/work-slides.ts sites() and
 * captureFor()), only pageCapture({ caseStudy, page }). gate: "zajel" keeps it behind
 * ZAJEL_LINKABLE. hold: a reason to keep it off the live site for now.
 * withdrawn: a reason the capture may not exist at all (a privacy problem in
 * the page itself): the site is never captured, the manifest never carries
 * it, even from saved results (--from), and its files are deleted. Lift it
 * only once the reason is solved in this file and checked by eye.
 * alt: what each capture shows, for the image's alt text.
 * Capture controls: css (extra rules), drop (sections to leave out, found by
 * their text), mask (small pieces hidden in place, found by their text),
 * edits (what those leave out and why, for the manifest), io: false (keep
 * the browser's own IntersectionObserver), bottomBar ({ mobile: selector }:
 * a bar the site keeps fixed at the bottom of the screen, written alone as
 * <slug>-<device>-bar.webp for the frame to pin over the scrolling page),
 * blur ({ keep: [patterns] }, a page that shows children: every picture on
 * it, photos, films, embeds and CSS background pictures, is blurred in the
 * browser before the shot, except those whose alt, address or class matches
 * `keep` (logos, a map); right before the shot the run checks every visible
 * picture above the cut again and writes nothing when one is not blurred or
 * a background picture sits behind text),
 * prepare(page, device, phase) and
 * beforeShot(page, device) for steps no rule covers. Never let a hook click a
 * link: a capture that ends on another page is thrown away.
 * length ({ desktop: { minOut, maxOut, hi? }, mobile: ... }, image px): a
 * shorter cut than the device's for a page that only plays in tiles (a tile
 * scrolls at most four of its own heights), so its files stay small; hi:
 * null drops the desktop 2x file (a page only ever shown in frames up to
 * 600 CSS px wide never loads it).
 */
const SITES = [
  {
    slug: "xale",
    brand: "Xale CRM",
    url: "https://www.xale.in/",
    domain: "xale.in",
    href: "https://www.xale.in",
    work: "Our own product, built by the team behind Marketlube",
    evidence:
      "Xale Private Limited is co-founded by Marketlube's founder (xale.in Organization schema, docs/research/xale.json) and sits in the same business park; the founder reports we built the site and run its SEO and AI search (FOUNDER-CHECKLIST B9). The site itself credits Xale Private Limited.",
    caseStudy: "xale",
    project: "xale-crm-seo",
    expect: [/enrolled\s+students/i, /Xale/],
    alt: {
      desktop:
        "The xale.in home page on a desktop: 'Turn Meta & WhatsApp enquiries into enrolled students' on a mint panel beside the Xale app on two phones, then 'Your leads are leaking', 'Every channel. One stack.', 'Everything you need to close more deals' and why counselling teams switch to Xale",
      mobile: "The xale.in home page on a phone: 'Turn Meta & WhatsApp enquiries into enrolled students' on a mint panel above the Xale app, then 'Your leads are leaking' and the first-hour reply chart",
    },
  },
  {
    slug: "clarix",
    brand: "Clarix Education",
    url: "https://www.clarixeducation.com/",
    domain: "clarixeducation.com",
    href: "https://www.clarixeducation.com",
    work: "Designed, built and ranked by Marketlube",
    evidence:
      "Founder: we designed and built the site, its CMS and admin panel, and rank it (FOUNDER-CHECKLIST B10). The college site is clarixeducation.com (registered Jan 2026, first guides Apr 2026): clarix.in, the domain the founder named, redirects to clarixai.com, an unrelated product (docs/research/clarix.json). No credit on the site.",
    caseStudy: "clarix",
    project: "clarix-education-seo",
    expect: [/Clarix/i],
    // Clarix's own figures and its students' reviews are not ours to show (docs/research/clarix.json, note 4)
    drop: ["Students Helped Monthly", "What Students Say"],
    edits: "Left out: Clarix's own figures band (1,200+ colleges, 10,000+ students a month) and the students' reviews carousel with their names (docs/research/clarix.json, note 4)",
    alt: {
      desktop:
        "The clarixeducation.com home page on a desktop: 'Find Your Perfect College, Course & Career in India' over a library, then study destinations, streams, college comparison cards, exam dates, the career hub, guides, FAQs and the enquiry form",
      mobile: "The clarixeducation.com home page on a phone: the college search, study destinations, streams, college comparison cards, exam dates and the career hub",
    },
  },
  {
    // One page, not the home page (`page`): the guide that ranks #1 for "best bca colleges in
    // trivandrum" in our search check (content/case-studies.ts, clarix.rankings). The home page's
    // "From the house of" Clarix row scrolls it, so the claim beside the row is the page that moves
    // (2 Oct 2026). A page capture never feeds sites() or captureFor(): pageCapture() finds it.
    slug: "clarix-bca-trivandrum",
    brand: "Clarix Education",
    url: "https://www.clarixeducation.com/blog/clarix-kerala-best-bca-trivandrum",
    page: "/blog/clarix-kerala-best-bca-trivandrum",
    domain: "clarixeducation.com",
    href: "https://www.clarixeducation.com/blog/clarix-kerala-best-bca-trivandrum",
    work: "Designed, built and ranked by Marketlube",
    evidence:
      "A guide on the Clarix site we designed, built and rank (FOUNDER-CHECKLIST B10; see the clarix entry). Our search check of 28 Sep 2026 found it #1 of 9 results for \"best bca colleges in trivandrum\" (content/case-studies.ts, clarix.rankings). No credit on the site.",
    caseStudy: "clarix",
    expect: [/Clarix/i, /BCA/i, /Trivandrum/i],
    // the same bands as the home page, wherever the guide repeats them (no match = nothing dropped)
    drop: ["Students Helped Monthly", "What Students Say"],
    edits: "Clarix's own figures band and its students' reviews would be left out as on the home page (docs/research/clarix.json, note 4); the guide showed neither on 2 Oct 2026",
    alt: {
      desktop:
        "The Clarix guide 'Best BCA Colleges in Trivandrum, Kerala 2026' on a desktop: the title on a purple band, then the six colleges from University College TVM to the College of Applied Science TVM, the admission process, why study in Trivandrum, similar articles, the enquiry form and the footer",
      mobile:
        "The Clarix guide 'Best BCA Colleges in Trivandrum, Kerala 2026' on a phone: the title on a purple band, then the six colleges from University College TVM to the College of Applied Science TVM, the admission process and why study in Trivandrum",
    },
  },
  {
    // One page (`page`) of our own product's site: the comparison page that ranks on Google's first
    // page for "best study abroad industry crm" (docs/research/ranking-evidence/2026-10-02, #5). Its
    // stills show on /work (the Xale SEO project) and the SEO service page (founder R5, 2 Oct 2026).
    // It plays only in tiles: a short cut (`length`)
    slug: "xale-study-abroad-crm",
    brand: "Xale CRM",
    url: "https://www.xale.in/best-study-abroad-crm",
    page: "/best-study-abroad-crm",
    domain: "xale.in",
    href: "https://www.xale.in/best-study-abroad-crm",
    work: "Our own product, built by the team behind Marketlube",
    evidence:
      "A page of xale.in, our own product's site (see the xale entry): the best study abroad CRM page, on Google's first page for \"best study abroad industry crm\" in the founder's search of 2 Oct 2026 (docs/research/ranking-evidence/2026-10-02, #5).",
    caseStudy: "xale",
    expect: [/study\s+abroad/i, /Xale/],
    length: { desktop: { minOut: 2400, maxOut: 3600 }, mobile: { minOut: 3600, maxOut: 5600 } },
    alt: {
      desktop:
        "The best study abroad CRM page on xale.in on a desktop: 'Best study abroad CRM software in India for 2026: Xale CRM, with 10 tools compared' on a dark green panel, then the verdict, ten reasons from a follow-up for every role to built for volume, and who builds Xale CRM",
      mobile:
        "The best study abroad CRM page on xale.in on a phone: 'Best study abroad CRM software in India for 2026: Xale CRM, with 10 tools compared' on a dark green panel, then the verdict and the first reason, a follow-up for every role",
    },
  },
  {
    // One page (`page`) of our own product's site: the Hyderabad location page, #2 in our check for
    // "study abroad crm software hyderabad" (docs/research/xale.json). Its still opens the SEO service
    // page's hero wall on some days (the feed rotates). Only ever in tiles up to 540 px wide: a short
    // cut and no 2x file (`length`, hi: null)
    slug: "xale-hyderabad",
    brand: "Xale CRM",
    url: "https://www.xale.in/locations/hyderabad",
    page: "/locations/hyderabad",
    domain: "xale.in",
    href: "https://www.xale.in/locations/hyderabad",
    work: "Our own product, built by the team behind Marketlube",
    evidence:
      "A page of xale.in, our own product's site (see the xale entry): the Hyderabad location page, #2 of 9 for \"study abroad crm software hyderabad\" in our search check of 28 Sep 2026 (docs/research/xale.json).",
    caseStudy: "xale",
    expect: [/Hyderabad/i, /Xale/],
    length: { desktop: { minOut: 2400, maxOut: 3600, hi: null }, mobile: { minOut: 3600, maxOut: 5600 } },
    alt: {
      desktop:
        "The Hyderabad location page on xale.in on a desktop: 'CRM Software in Hyderabad for Study Abroad Consultants and US Admissions Teams', the key takeaways, the US consulate and the master's route, the dates and documents of a US student file, Telangana's overseas scholarships and what Hyderabad teams need from a CRM",
      mobile:
        "The Hyderabad location page on xale.in on a phone: 'CRM Software in Hyderabad for Study Abroad Consultants and US Admissions Teams', the key takeaways, then the US consulate and the master's route",
    },
  },
  {
    slug: "reelsbuddy",
    brand: "ReelsBuddy",
    url: "https://reelsbuddy.co.in/",
    domain: "reelsbuddy.co.in",
    href: "https://reelsbuddy.co.in",
    work: "Our own brand, a Marketlube company",
    evidence:
      "Marketlube's own video production brand: the footer reads \"A Marketlube Company\" and links to marketlube.in (docs/research/reelsbuddy.md).",
    caseStudy: "reelsbuddy",
    expect: [/Marketlube/i],
    // The testimonials are private people's names with unverifiable quotes (docs/research/reelsbuddy.md:
    // "do NOT reuse them on marketlube.in"); the "why us" band carries ReelsBuddy's own figures (₹20+ lakhs
    // of kit, 1000+ projects). Its "#1" pill and "1000+ brands" line are its own claims, and its sample
    // reels are labelled with client names whose work our case studies credit to Marketlube (TasHeel, Big
    // Deals): never presented as ReelsBuddy's production here (content audit, 30 Sep 2026)
    // (on a phone the "why us" band splits in two: its figures marquee goes on its own)
    drop: ["What Our Clients Say", "₹20\\+ Lakhs invested", "1000\\+ Projects in Kerala"],
    mask: [
      "^Kerala.s #1 Reel Creation Agency$",
      "1000\\+ brands trust us",
      "1000\\+ Projects in Kerala",
      "^(Tasheel Moral Academy|Big Deals|Catalyst|Graphbea|Reelsbuddy Dubai)$",
    ],
    // every sample reel's label goes, the brand's own "Reelsbuddy" sample included (so no reel keeps
    // a name), never the logo: a label is a leaf beside a <video> in its card, outside header and footer
    beforeShot: async (page) => {
      await page.evaluate(() => {
        for (const el of document.querySelectorAll("p, span")) {
          if (el.children.length || !/^Reelsbuddy$/i.test((el.textContent || "").trim()) || el.closest("header, nav, footer")) continue;
          let card = el.parentElement;
          for (let i = 0; i < 2 && card && !card.querySelector("video"); i++) card = card.parentElement;
          if (card && card.querySelector("video")) el.style.setProperty("visibility", "hidden", "important");
        }
      });
    },
    edits:
      "Left out: the client testimonials carousel (private names, unverifiable quotes, docs/research/reelsbuddy.md) and the \"why us\" band with ReelsBuddy's own figures; its \"#1\" and \"1000+ brands\" claims and the names on its sample reels hidden in place",
    alt: {
      desktop:
        "The reelsbuddy.co.in home page on a desktop: 'Best Reel Creation Agency in Kerala' above a row of sample reels, then presenters and offers, the studio, the gear, packages, insights and the footer",
      mobile: "The reelsbuddy.co.in home page on a phone: 'Best Reel Creation Agency in Kerala', sample reels, presenters and offers, and the studio",
    },
  },
  {
    slug: "diyes",
    brand: "DiYES International",
    url: "https://admission.diyesinternational.edu.in/",
    domain: "admission.diyesinternational.edu.in",
    href: "https://admission.diyesinternational.edu.in/",
    work: "Admissions page designed and built by Marketlube",
    evidence:
      "Founder: we designed and built the 2026–27 admissions landing page and run its ads and video (docs/research/diyes-landing.md). Only this page: the main school site diyesinternational.edu.in is another agency's (Intersmart).",
    caseStudy: "diyes",
    // Withdrawn 30 Sep 2026 (FOUNDER-CHECKLIST B16, H19): the first capture showed pupils' faces
    // unblurred. Back on 1 Oct 2026 with `blur` below: re-captured with every picture blurred in
    // the browser, the privacy check passed on both devices, and every child's face checked by eye
    // at 390 and 1440, on the 1200 px and 1920 px files (none recognisable). If the page ever shows
    // a picture the check can't blur, the run writes nothing and the old files stay.
    expect: [/DiYES/i, /admission/i],
    // Children's faces are always blurred on marketlube.in (FOUNDER-CHECKLIST B16): every photo
    // and film frame on the page is blurred (the hero's classroom, the "happy learner" avatars, the
    // four "why parents choose us" pupils, the campus film, the programme pupils, the campus
    // gallery, the enquiry and closing banners), the school's logos and the transport map stay sharp
    blur: { keep: ["logo", "leaflet-"] },
    // the enquiry popup opens 8 s after load (a timed modal, not the page)
    css: ".modal-scope { display: none !important; }",
    edits: "Every photo and film frame blurred (children's faces are never shown); the timed enquiry popup, the seats ticker and the phone call bar are hidden",
    alt: {
      desktop:
        "The DiYES International admissions page on a desktop, every photo blurred: 'The curriculum took 5 years to build. Your child gets it from day one.' over the hero photo, then accreditation, why parents choose DiYES, the campus film, programmes from toddlers to Grade 6, the campus gallery and the campus visit banner",
      mobile: "The DiYES International admissions page on a phone, every photo blurred: the hero, accreditation and why parents choose DiYES",
    },
  },
  {
    slug: "healthy-sugar",
    brand: "The Healthy Sugar Company",
    url: "https://thehealthysugarcompany.com/",
    domain: "thehealthysugarcompany.com",
    href: "https://thehealthysugarcompany.com",
    work: "Online store built by Marketlube",
    evidence:
      "Founder-reported: we built the WooCommerce store (docs/research/ecommerce.md; project healthy-sugar-company-ecommerce). No credit on the site.",
    project: "healthy-sugar-company-ecommerce",
    expect: [/Healthy\s+Sugar/i],
    // the footer's registered address may be a home: never shown (docs/research/ecommerce.md §1 kept it out too)
    mask: ["686693"],
    edits: "The footer's registered street address is hidden",
    // On a phone the first hero slide is the complete one (the second shows a stray leaf)
    beforeShot: async (page, device) => {
      if (device !== "mobile") return;
      const dot = page.locator(".wd-slider .wd-nav-pagin li, .wd-slider-pagin li, .wd-slider .wd-nav-pagin span").first();
      if (await dot.isVisible().catch(() => false)) {
        await dot.click({ timeout: 3000 }).catch(() => {});
        await page.waitForTimeout(1200);
      }
    },
    alt: {
      desktop:
        "The Healthy Sugar Company store on a desktop: 'Sweetness you love, health you trust' beside the zero calorie sweetener pack, then its benefits, why HSC, best sellers, the blog and the footer",
      mobile: "The Healthy Sugar Company store on a phone: 'Sweetness you love, health you trust', its benefits and why HSC",
    },
  },
  {
    slug: "furnixr",
    brand: "Furnixr",
    url: "https://furnixr.com/",
    domain: "furnixr.com",
    href: "https://furnixr.com",
    work: "Online store built by Marketlube",
    evidence:
      "Founder-reported: we built the Shopify store, rebuilt and relaunched around June to July 2026 with custom fxr- sections (docs/research/ecommerce.md; project furnixr-ecommerce). No credit on the site.",
    project: "furnixr-ecommerce",
    expect: [/Furnixr/i],
    expectSelector: '[class*="fxr-"]',
    // The live store still carries hard-coded reviews and ratings, a claims marquee and FAQ promises
    // that contradict the product pages (docs/research/ecommerce.md §2e): none of it goes in a capture
    drop: ["Free Worldwide Shipping", "What our customers say", "Real stories", "Frequently asked questions"],
    mask: ["\\(\\d+\\s+reviews?\\)", "^only\\s+\\d+\\s+left$"],
    edits: "Left out: the claims marquee, the customer testimonial, the customer story and the FAQ; star ratings and \"Only 1 left\" badges hidden in place (docs/research/ecommerce.md §2e)",
    // No hold since 1 Oct 2026, 20:04 (founder: "dont hold from launch for furnix, no projects need hold
    // back"): the capture shows on the live site like every other one. It still leaves the store's
    // reviews, ratings and badges out (above)
    alt: {
      desktop:
        "The furnixr.com store on a desktop: 'Comfort' over a velvet and gold bar stool, then shop by category, best sellers, shop by room, curated spaces, the journal and the footer",
      mobile: "The furnixr.com store on a phone: the 'Comfort' hero, shop by category, best sellers and shop by room",
    },
  },
  {
    slug: "luxart",
    brand: "Luxart Builders",
    url: "https://www.luxartbuilders.com/",
    domain: "luxartbuilders.com",
    href: "https://www.luxartbuilders.com",
    work: "Designed and built by Marketlube",
    evidence:
      "Footer credit \"Powered by Marketlube\" linking to marketlube.in on every page, and the project photos load from Marketlube's own S3 bucket (marketlube-website-assets/luxart, uploads from 12 Jul 2025); founder: website, marketing, video and ads (docs/research/luxart.md).",
    // planned case study: /case-studies/luxart-builders (docs/research/luxart.md §9); set it when the page lands
    expect: [/Powered\s+by\s+Marketlube/i],
    // its testimonials read like placeholders: never shown (docs/research/luxart.md §3)
    drop: ["What our client says"],
    edits: "Left out: the testimonials carousel, which reads like placeholder copy (docs/research/luxart.md §3)",
    alt: {
      desktop:
        "The luxartbuilders.com home page on a desktop: 'Premium Housing at not so premium pricing' in gold on black, services, partner brands, the empanelled architects, a before and after view and walkthrough reels",
      mobile: "The luxartbuilders.com home page on a phone: 'Premium Housing', services, partner brands and the empanelled architects",
    },
  },
  {
    slug: "yesjay",
    brand: "Yesjay Associates",
    url: "https://www.yesjay.in/",
    domain: "yesjay.in",
    href: "https://www.yesjay.in",
    work: "Website built by Marketlube",
    evidence:
      "Footer credit \"Powered By Marketlube\" on every page, and the site's photos and films load from Marketlube's own S3 bucket (marketlube-website-assets/yesjay, uploads Nov to Dec 2025); founder: website only (docs/research/yesjay.md). Say \"designed\" only once the founder confirms design.",
    // planned case study: /case-studies/yesjay (docs/research/yesjay.md §7); set it when the page lands
    expect: [/Powered\s+By\s+Marketlube/i],
    // The purpose line lights word by word over a 200vh sticky runway: show it lit (its highlighted
    // words, "quality" and "change", carry their own class), without the runway and without the
    // full-screen box that centres it (on a phone that left a screen of white above and below it)
    css: ".wordcontainer .text-section, .wordcontainer .text-section_wrapper { min-height: 0 !important; } .wordcontainer .text-hero-text, .wordcontainer .text-hero-text-focused { opacity: 1 !important; transition: none !important; }",
    // The client testimonial carries its giver's name, title and photo, which are never published
    // (docs/research/yesjay.md, "Never publish"; found 1 Oct 2026, also in the 30 Sep capture)
    drop: ["Hear\\s+What\\s+Our\\s+Clients\\s+Say"],
    edits: "Left out: the client testimonial (its giver's name and photo are never published, docs/research/yesjay.md). The purpose line is shown fully lit, without its scroll runway; the hero film is held on a frame where its title word is fully drawn",
    // The hero film rotates through four tabs on a timer, about 9 s each (the tab labels are links to
    // other pages, never click them), and draws its title word in over its first seconds; one tab's
    // film ("In Focus") can sit paused on a blank first frame until the timer moves on (1 Oct 2026: a
    // capture opened on that empty tab). So wait for a hero film that is playing, hold it on its frame
    // 4.5 s in (the word complete) and stop the cycle: films paused, the page's timers cleared, its
    // animations paused. No film playing within two cycles: nothing is written
    beforeShot: async (page) => {
      const playing = () =>
        [...document.querySelectorAll("video")].some((v) => {
          const r = v.getBoundingClientRect();
          return r.top < 50 && r.height > 200 && !v.paused && v.readyState >= 3 && v.currentTime > 0.5;
        });
      const held = await page
        .waitForFunction(playing, null, { timeout: 75000 })
        .then(() => true)
        .catch(() => false);
      if (!held) throw new Error("the hero film never played: not captured");
      await page.evaluate(async () => {
        // every timer the page has set so far (ids run up to a fresh one); later steps start their own
        const last = setTimeout(() => {}, 0);
        for (let i = 1; i <= last; i++) {
          clearTimeout(i);
          clearInterval(i);
        }
        for (const a of document.getAnimations()) a.pause();
        const vids = [...document.querySelectorAll("video")];
        for (const v of vids) v.pause();
        const top = vids.filter((v) => v.getBoundingClientRect().top < 50 && v.getBoundingClientRect().height > 200);
        await Promise.all(
          top.map(
            (v) =>
              new Promise((done) => {
                const timer = setTimeout(done, 5000);
                v.addEventListener("seeked", () => (clearTimeout(timer), done()), { once: true });
                v.currentTime = Math.min(4.5, Math.max(0, (v.duration || 6) - 0.5));
              }),
          ),
        );
      });
      await page.waitForTimeout(400);
    },
    alt: {
      desktop:
        "The yesjay.in home page on a desktop: a hero film under 'Kerala's Leading Consultancy', the purpose line, services, industries, life at Yesjay, insights, FAQs and the yellow consultation band",
      mobile: "The yesjay.in home page on a phone: the hero film, the purpose line and the services",
    },
  },
  {
    slug: "skymark",
    brand: "Skymark Education",
    url: "https://www.skymark.in/",
    domain: "skymark.in",
    href: "https://www.skymark.in/",
    work: "Website designed by Marketlube",
    evidence:
      "The live skymark.in is the design in our own mockups (skymarkLaptop and skymarkMobile, uploaded to Marketlube's Cloudinary on 28 Jan 2025): same hero line, dotted globe and gradient, live since about 28 Feb 2025 (docs/research/skymark.md). Design only: the build is not claimed and nothing on the site credits Marketlube.",
    caseStudy: "skymark-education",
    project: "skymark-education-website",
    expect: [/Your\s+trusted\s+study\s+abroad\s+partner/i],
    // Its about section swaps headings as photos pass: with every observer "visible" all three
    // blocks read the same, so this site keeps the browser's own IntersectionObserver
    io: false,
    // the countries carousel runs on a 350vh scroll runway: keep the carousel, drop the runway;
    // the testimonial sliders are students' visa posters with names and faces: never shown
    css: "#country { height: auto !important; min-height: 0 !important; } #testimonials { display: none !important; }",
    edits: "Left out: the students' visa-poster sliders, which show their names and faces (docs/research/skymark.md); the countries carousel is shown without its scroll runway",
    alt: {
      desktop:
        "The skymark.in home page on a desktop: 'Your trusted study abroad partner' over a dotted globe on a green to blue gradient, destination flags, the figures, the team, destinations and the six steps",
      mobile: "The skymark.in home page on a phone: 'Your trusted study abroad partner', destination flags, the figures and the team",
    },
  },
  {
    slug: "zajel",
    brand: "ZAJEL",
    // Unreleased: never print or link this address (docs/research/zajel.md, last line)
    url: "https://zajel-final.vercel.app/",
    work: "Designed and built by Marketlube, not yet launched",
    evidence:
      "Founder, 30 Sep 2026: the new bilingual ZAJEL website we designed and built, not yet launched (docs/research/zajel.md). The preview address is kept out of this file on purpose. Gated like the case study: shown only where ZAJEL_LINKABLE is true.",
    caseStudy: "zajel",
    gate: "zajel",
    expect: [/Intelligent\s+Movement/i],
    // its phone layout keeps a shortcut bar (Rates, Track, Business, Find Us, Send) over the page
    bottomBar: { mobile: "nav.fixed.inset-x-0.pointer-events-none" },
    alt: {
      desktop:
        "ZAJEL's new website on a desktop: 'Intelligent Movement, Nationwide and Beyond' over a green ZAJEL parcel, then logistics services, security, the four steps, news, the app, certifications and projects",
      mobile: "ZAJEL's new website on a phone: 'Intelligent Movement, Nationwide and Beyond', shipment tracking and the logistics services",
    },
  },
];

/**
 * Checked and left out, with the reason. Printed by --check so the record
 * travels with the pipeline.
 */
const EXCLUDED = [
  ["vonasod.com", "VONA School of Design: no credit, static site on Hostinger; nothing suggests we built it (docs/research/vona.md). Our work there is the Meta ads sprint."],
  ["bigdeals.pro", "Big Deals Realtors: footer \"Developed by Chrisans Web Solutions\" (docs/research/bigdeals.md). Our work there is video and ads."],
  ["hilinedevelopers.com", "Hiline: the current site is not ours. We built Hiline's first site (Wayback, 13 Dec 2024 to 17 Mar 2025), which has since been replaced (docs/research/hiline.md)."],
  ["bosq.in, bosq.ae", "Bosq: bosq.ae is credited \"Designed By\" Intersmart and bosq.in is not ours (docs/research/bosq.md). Our work there is the 3D chair films."],
  ["diyesinternational.edu.in", "DiYES main school site: Laravel, footer credits Intersmart (docs/research/diyes-brand.md). Only the admissions page is ours."],
  ["tasheelmoralacademy.in", "Tasheel Moral Academy: built by intellex-web (docs/research/ig-tasheel-moral-academy.md). Our work there is social and video."],
  ["willmount.com", "Willmount: site by Sienti Solutions, Kochi (docs/research/ig-willmount.md). Our work there is social."],
  ["clarix.in", "Redirects to clarixai.com, an unrelated product; the Clarix Education site is clarixeducation.com (captured as clarix)."],
  ["yesjayventurex.com", "Yesjay Venture-X: on Wix, no Marketlube credit (docs/research/yesjay.md)."],
  ["sobhacalicutbellevue.com", "Sobha Bellevue EOI page \"Marketed by BigDeals Realtors\": no maker credit; whether it is ours is the founder's call (docs/research/bigdeals.md §10). Not captured."],
  ["motocraze.com, proteinuts.in", "Moto Craze and Proteinuts websites: no live site (motocraze.com is a domain for sale, proteinuts.in is parked). Those projects stay as mockups."],
];

/* ——————————————————————— page helpers (browser) ——————————————————————— */

/** Blocked before they load: analytics, ad pixels and chat widgets */
const BLOCK = [
  /googletagmanager\.com/i,
  /google-analytics\.com/i,
  /analytics\.google\.com/i,
  /doubleclick\.net/i,
  /googleadservices\.com/i,
  /connect\.facebook\.net/i,
  /facebook\.com\/tr/i,
  /clarity\.ms/i,
  /hotjar\.(com|io)/i,
  /static\.cloudflareinsights\.com/i,
  /\/_vercel\/(insights|speed-insights)/i,
  /plausible\.io/i,
  /mixpanel\.com/i,
  /segment\.(io|com)/i,
  /tawk\.to/i,
  /crisp\.chat/i,
  /intercom(cdn)?\.(io|com)/i,
  /js\.hs-scripts\.com|hubspot\.com/i,
  /zopim|zendesk\.com\/embeddable/i,
  /smartsuppchat|tidio(chat)?\.co/i,
  /wati\.io|interakt\.ai|aisensy\.com/i,
];

/**
 * Every IntersectionObserver reports its targets as visible, so reveal-on-
 * scroll content, lazy components and counters render in a full-page
 * capture (which paints the page without scrolling it).
 */
const INIT_SCRIPT = `(() => {
  if (!window.IntersectionObserver) return;
  class Always {
    constructor(cb, opts) {
      this._cb = cb; this._t = new Set();
      this.root = (opts && opts.root) || null;
      this.rootMargin = (opts && opts.rootMargin) || "0px";
      const th = opts && opts.threshold; this.thresholds = Array.isArray(th) ? th : [th || 0];
    }
    observe(t) {
      this._t.add(t);
      setTimeout(() => {
        if (!this._t.has(t)) return;
        const r = t.getBoundingClientRect();
        try { this._cb([{ target: t, isIntersecting: true, intersectionRatio: 1, boundingClientRect: r, intersectionRect: r, rootBounds: null, time: performance.now() }], this); } catch (e) {}
      }, 30);
    }
    unobserve(t) { this._t.delete(t); }
    disconnect() { this._t.clear(); }
    takeRecords() { return []; }
  }
  window.IntersectionObserver = Always;
})();`;

/** Cookie banners, chat bubbles, consent and newsletter popups we know by name */
const HIDE_CSS = `
html, body { scroll-behavior: auto !important; }
#CybotCookiebotDialog, #onetrust-banner-sdk, #onetrust-consent-sdk, .cc-window, .cky-consent-container,
#cmplz-cookiebanner-container, .cookie-banner, #cookie-banner, #cookie-notice, .cookie-notice,
#shopify-pc__banner, .shopify-pc__banner, #shopify-privacy-banner, shopify-privacy-banner,
#tawkchat-container, .tawk-min-container, #crisp-chatbox, .crisp-client, #intercom-container,
.intercom-lightweight-app, #hubspot-messages-iframe-container, .fb_dialog, .fb-customerchat,
shopify-chat, #shopify-chat, inbox-online-store-chat, #chat-widget-container, .zsiq_floatmain, #zsiq_float,
.wa-widget, .whatsapp-widget, .joinchat, #wa-widget-send-button, #ht-ctc-chat, .ht-ctc,
[class*="whatsapp-float" i], [class*="floating-whatsapp" i], [class*="float-whatsapp" i],
#klaviyo-bis-modal, .klaviyo-form[role="dialog"], .needsclick.kl-private-reset-css-Xuajs1,
.pum-overlay, .elementor-popup-modal, .xoo-el-popup, #popup-newsletter,
[aria-modal="true"] { display: none !important; }
.pin-spacer { padding: 0 !important; height: auto !important; min-height: 0 !important; max-height: none !important; }
`;

/**
 * Hide what floats over the page: fixed or sticky elements that are not the
 * top header (chat and call bubbles, bottom bars, cookie bars, modal
 * overlays), then undo scroll locks a modal left behind. Returns a log.
 */
function hideOverlays() {
  const vw = innerWidth;
  const vh = innerHeight;
  const log = [];
  const nodes = document.body.querySelectorAll("*");
  for (const el of nodes) {
    const cs = getComputedStyle(el);
    if (cs.position !== "fixed" && cs.position !== "sticky") continue;
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const z = parseInt(cs.zIndex, 10) || 0;
    const label = (el.id ? "#" + el.id : el.tagName.toLowerCase()) + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "");
    // an off-canvas drawer parked beside the viewport: its shadow still shows along the edge
    if (cs.position === "fixed" && (r.left >= vw - 1 || r.right <= 1 || r.top >= vh - 1 || r.bottom <= 1)) {
      el.style.setProperty("display", "none", "important");
      log.push("off-canvas " + label);
      continue;
    }
    const isHeader = r.top <= 12 && r.height <= Math.max(200, vh * 0.25) && r.width >= vw * 0.8;
    if (isHeader) continue;
    if (cs.position === "sticky") {
      // a sticky block inside the page keeps its place; only floating ones go
      if (r.height < vh * 0.5 && (r.bottom >= vh - 4 || r.width < vw * 0.5)) {
        el.style.setProperty("position", "static", "important");
        log.push("unstick " + label);
      }
      continue;
    }
    const covers = (r.width * r.height) / (vw * vh);
    const dialog = el.matches('[role="dialog"], [aria-modal="true"], dialog') || !!el.querySelector('[role="dialog"], [aria-modal="true"], form, input');
    if (covers >= 0.5) {
      // a full-screen layer: a modal overlay goes, a background layer stays
      if (z >= 10 && (dialog || cs.backgroundColor.includes("0."))) {
        el.style.setProperty("display", "none", "important");
        log.push("overlay " + label);
      }
      continue;
    }
    // bottom or side floating things: bubbles, call bars, cookie bars, toasts
    // (small fixed pieces at the very top, like a floating logo or menu button, stay)
    if (r.top > vh * 0.45 || (r.width < 320 && r.height < 320 && r.top > 120)) {
      el.style.setProperty("display", "none", "important");
      log.push("float " + label);
    }
  }
  for (const root of [document.documentElement, document.body]) {
    const cs = getComputedStyle(root);
    if (cs.overflowY === "hidden" || cs.overflow === "hidden") {
      root.style.setProperty("overflow", "visible", "important");
      root.style.setProperty("overflow-y", "visible", "important");
      log.push("unlock scroll " + root.tagName.toLowerCase());
    }
    if (cs.position === "fixed") {
      root.style.setProperty("position", "static", "important");
      log.push("unfix " + root.tagName.toLowerCase());
    }
  }
  return log;
}

/**
 * Phone numbers and email addresses never appear in a capture (the rule for
 * every screen in docs/research: crop or hide them). Hidden in place, so the
 * layout doesn't move. Returns how many were hidden.
 */
function redactContacts() {
  const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;
  const PHONE = /\+?\d[\d\s()-]{8,17}\d/g;
  const isPhone = (s) => {
    const digits = (s.match(/\d/g) || []).length;
    return digits >= 10 && digits <= 13;
  };
  let n = 0;
  const hide = (el) => {
    if (el.dataset.mlRedacted) return;
    el.dataset.mlRedacted = "1";
    el.style.setProperty("visibility", "hidden", "important");
    n++;
  };
  for (const a of document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]')) {
    const t = a.innerText || "";
    if (/@/.test(t) || isPhone(t)) hide(a);
  }
  // a form field's example text or value ("+91 ...", "name@gmail.com" as a placeholder) is no text
  // node: emptied in place, the field itself stays (found 1 Oct 2026 on Clarix's enquiry form)
  const contact = (s) => (s.match(EMAIL) || []).length > 0 || [...s.matchAll(PHONE)].some((m) => isPhone(m[0]));
  for (const f of document.querySelectorAll("input, textarea")) {
    if (contact(f.getAttribute("placeholder") || "")) {
      f.setAttribute("placeholder", "");
      n++;
    }
    if (contact(f.value || "")) {
      f.value = "";
      n++;
    }
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const found = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const t = node.textContent;
    if (!t || t.length < 6) continue;
    const parent = node.parentElement;
    if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(parent.tagName)) continue;
    const hits = [...t.matchAll(EMAIL), ...[...t.matchAll(PHONE)].filter((m) => isPhone(m[0]))];
    if (hits.length) found.push([node, hits]);
  }
  for (const [node, hits] of found) {
    const parent = node.parentElement;
    const own = (parent.innerText || "").trim();
    // the element holds just the number or address: hide it whole, with the
    // icon beside it when their row holds nothing else
    if (hits.length === 1 && own.length <= hits[0][0].length + 4) {
      let target = parent;
      for (let up = target.parentElement; up && up !== document.body; up = up.parentElement) {
        if ((up.innerText || "").trim() !== own || up.getBoundingClientRect().height > 90) break;
        target = up;
      }
      hide(target);
      continue;
    }
    // otherwise hide only the matched text
    for (const m of hits.sort((a, b) => b.index - a.index)) {
      try {
        const range = document.createRange();
        range.setStart(node, m.index);
        range.setEnd(node, m.index + m[0].length);
        const span = document.createElement("span");
        range.surroundContents(span);
        hide(span);
      } catch {}
    }
  }
  return n;
}

/**
 * Take whole sections out of the capture (a client's own claims, reviews
 * with people's names, success posters): for each pattern, the smallest
 * element whose text matches, widened to its full-width section block.
 * Never more than 2,600 CSS px or a third of the page at once.
 */
function dropBlocks(patterns) {
  const vw = innerWidth;
  const total = document.scrollingElement.scrollHeight;
  const log = [];
  for (const src of patterns) {
    const re = new RegExp(src, "i");
    let hit = null;
    for (const el of document.body.querySelectorAll("h1,h2,h3,h4,h5,h6,p,span,div,li,a,strong,b,small,section")) {
      if (!re.test(el.textContent || "")) continue;
      if ([...el.children].some((c) => re.test(c.textContent || ""))) continue;
      if (!el.checkVisibility()) continue;
      hit = el;
      break;
    }
    if (!hit) {
      log.push(`drop: nothing matches /${src}/`);
      continue;
    }
    const tooBig = (el) => {
      const h = el.getBoundingClientRect().height;
      return h > 2600 || h > total / 3;
    };
    let block = null;
    for (let el = hit; el && el !== document.body; el = el.parentElement) {
      if (tooBig(el)) break;
      const r = el.getBoundingClientRect();
      if (r.width >= vw * 0.9) {
        block = el;
        const parent = el.parentElement;
        const bigSiblings = parent ? [...parent.children].filter((c) => c !== el && c.getBoundingClientRect().height >= 120 && c.getBoundingClientRect().width >= vw * 0.9).length : 0;
        // a section, or a block beside other sections; a heading row alone is not a section yet
        if (el.tagName === "SECTION" || (bigSiblings >= 1 && r.height >= 250)) break;
      }
    }
    if (!block) {
      log.push(`drop: /${src}/ has no full-width block under the size limit`);
      continue;
    }
    const h = Math.round(block.getBoundingClientRect().height);
    block.style.setProperty("display", "none", "important");
    log.push(`dropped ${h}px block with /${src}/`);
  }
  return log;
}

/**
 * Hide small pieces in place (visibility, so nothing moves): every smallest
 * element whose text matches a pattern, widened to its row when the row
 * holds nothing else (a star rating's icons with its "(69 reviews)").
 */
function maskText(patterns) {
  const log = [];
  for (const src of patterns) {
    const re = new RegExp(src, "i");
    let n = 0;
    const flat = (s) => (s || "").replace(/\s+/g, " ").trim();
    for (const el of document.body.querySelectorAll("*")) {
      if (/^(SCRIPT|STYLE|NOSCRIPT|svg|path)$/i.test(el.tagName)) continue;
      const tc = el.textContent || "";
      if (tc.length > 400 || !re.test(flat(tc))) continue;
      if ([...el.children].some((c) => re.test(flat(c.textContent)))) continue;
      const own = flat(el.innerText);
      if (!own || own.length > 120 || !re.test(own)) continue;
      let target = el;
      for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
        if ((up.innerText || "").trim() !== own || up.getBoundingClientRect().height > 90) break;
        target = up;
      }
      if (target.dataset.mlMasked) continue;
      target.dataset.mlMasked = "1";
      target.style.setProperty("visibility", "hidden", "important");
      n++;
    }
    log.push(`masked ${n} x /${src}/`);
  }
  return log;
}

/**
 * A page that shows children (a site's `blur`): every picture on it blurred in place, in the
 * browser, before the shot (apply: true), or checked (apply: false: which visible pictures
 * above `limit` CSS px are not blurred). Pictures: <img>, <video>, <iframe>, <canvas>,
 * <embed>, <object>, an inline <svg> holding an <image>, and any element, ::before or ::after
 * painted with a CSS background picture. Each gets a Gaussian blur of at least `sigma` CSS px
 * (3 % of its longer side when that is more: a full-width photo gets about 43 px); one whose
 * alt, address or class matches a `keep` pattern (a logo, a map tile) stays sharp. A picture
 * that fills a clipping box no bigger than itself grows a little under the clip, so the blur's
 * soft edge falls outside it; any other is clipped to its own box, so the blur never spreads
 * over its neighbours. A stylesheet blurs every picture mounted later (a carousel's next
 * slide) by `sigma`. An element's own background picture with text on it can't be blurred
 * without blurring the text: it is reported (`refused`) and the run writes nothing.
 */
function pictureAudit({ keep, sigma, limit, apply }) {
  const keepRe = keep.map((k) => new RegExp(k, "i"));
  const vw = innerWidth;
  const out = { blurred: 0, kept: [], refused: [], unblurred: [] };
  // a CSS picture: any url() but a vector one (an SVG chevron or icon is never a photo)
  const urls = (v) => [...(v || "").matchAll(/url\(\s*["']?([^"')]+)/g)].map((m) => m[1]);
  const isPicture = (v) => urls(v).some((u) => !/^data:image\/svg/i.test(u) && !/\.svg([?#]|$)/i.test(u));
  const bgUrl = (el, pseudo) => urls(getComputedStyle(el, pseudo || null).backgroundImage).find((u) => isPicture(`url(${u})`)) || "";
  const name = (el, pseudo) => {
    const src = el.currentSrc || el.src || el.poster || el.data || bgUrl(el, pseudo) || "";
    let file = "";
    try {
      const u = new URL(src, location.href);
      // an image proxy (/_next/image?url=%2Fhero.png) names the picture in its query
      file = decodeURIComponent((u.searchParams.get("url") || u.pathname).split("/").pop() || "");
    } catch {}
    return `${el.tagName.toLowerCase()}${pseudo || ""} "${(el.getAttribute("alt") || "").slice(0, 30)}" ${file.slice(0, 40)}`;
  };
  const isKept = (el, pseudo) => {
    const cls = typeof el.className === "string" ? el.className : el.getAttribute("class") || "";
    const s = `${el.getAttribute("alt") || ""} ${el.currentSrc || el.src || ""} ${bgUrl(el, pseudo)} ${cls}`;
    return keepRe.some((re) => re.test(s));
  };
  const blurOf = (cs) => {
    const m = /blur\(([\d.]+)px\)/.exec(cs.filter || "");
    return m ? parseFloat(m[1]) : 0;
  };
  // blurred enough by its own filter or an ancestor's
  const blurred = (el, pseudo) => {
    if (pseudo && blurOf(getComputedStyle(el, pseudo)) >= sigma) return true;
    for (let a = el; a && a !== document.documentElement; a = a.parentElement) if (blurOf(getComputedStyle(a)) >= sigma) return true;
    return false;
  };

  const found = [];
  const own = new Set();
  const pictures = [...document.body.querySelectorAll("img, video, iframe, canvas, embed, object")];
  for (const svg of document.body.querySelectorAll("svg")) if (svg.querySelector("image, feImage")) pictures.push(svg);
  for (const el of pictures) {
    own.add(el);
    found.push([el, "", false]);
  }
  for (const el of document.body.querySelectorAll("*")) {
    for (const pseudo of ["", "::before", "::after"]) {
      // a picture element painted over a placeholder background is one picture
      if (!pseudo && own.has(el)) continue;
      const cs = getComputedStyle(el, pseudo || null);
      if (pseudo && (cs.content === "none" || cs.content === "normal")) continue;
      if (isPicture(cs.backgroundImage) || (pseudo && isPicture(cs.content))) found.push([el, pseudo, true]);
    }
  }

  let style = document.getElementById("ml-blur");
  if (apply && !style) {
    style = document.createElement("style");
    style.id = "ml-blur";
    style.textContent = `img, video, iframe, canvas, embed, object { filter: blur(${sigma}px) !important; }\n`;
    document.head.append(style);
  }
  let rule = 0;
  for (const [el, pseudo, bg] of found) {
    const r = el.getBoundingClientRect();
    if (r.width < 12 || r.height < 12) continue;
    if (isKept(el, pseudo)) {
      if (apply && !pseudo) el.style.setProperty("filter", "none", "important");
      out.kept.push(name(el, pseudo));
      continue;
    }
    if (bg && !pseudo && (el.innerText || "").trim()) {
      out.refused.push(name(el, pseudo));
      continue;
    }
    if (!apply) {
      const top = r.top + scrollY;
      const bottom = r.bottom + scrollY;
      if (bottom <= 0 || top >= limit || r.right <= 0 || r.left >= vw) continue;
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      if (!blurred(el, pseudo)) out.unblurred.push(name(el, pseudo));
      continue;
    }
    const s = Math.round(Math.max(sigma, 0.03 * Math.max(r.width, r.height)));
    out.blurred++;
    if (pseudo) {
      el.setAttribute("data-ml-pb", String(++rule));
      style.append(`[data-ml-pb="${rule}"]${pseudo} { filter: blur(${s}px) !important; }\n`);
      continue;
    }
    el.style.setProperty("filter", `blur(${s}px)`, "important");
    el.style.setProperty("transition", "none", "important");
    // a photo or film that fills its box (not a cut-out sitting in a bigger box)
    const fit = getComputedStyle(el).objectFit;
    const fills = bg || el.tagName === "SVG" || el.tagName === "svg" ? false : el.tagName === "IMG" || el.tagName === "VIDEO" ? fit === "cover" || fit === "fill" : true;
    let clip = null;
    for (let a = el.parentElement, d = 0; a && a !== document.body && d < 4; a = a.parentElement, d++) {
      const acs = getComputedStyle(a);
      if (acs.overflowX === "visible" && acs.overflowY === "visible" && acs.clipPath === "none") continue;
      const ar = a.getBoundingClientRect();
      if (ar.left >= r.left - 2 && ar.top >= r.top - 2 && ar.right <= r.right + 2 && ar.bottom <= r.bottom + 2) clip = a;
      break;
    }
    if (fills && clip) {
      const grow = 1 + (4 * s) / Math.min(r.width, r.height);
      const t = getComputedStyle(el).transform;
      el.style.setProperty("transform", `${t === "none" ? "" : t + " "}scale(${grow.toFixed(3)})`, "important");
      el.style.setProperty("transform-origin", "50% 50%", "important");
    } else {
      el.style.setProperty("clip-path", "inset(0)", "important");
    }
  }
  return out;
}

/** Page facts for the cut: height, header, clean section edges */
function measurePage() {
  const vw = innerWidth;
  const se = document.scrollingElement || document.documentElement;
  const total = Math.max(se.scrollHeight, document.body.scrollHeight);
  // Edges of full-width blocks (tops and bottoms), strongest first
  const edges = new Map();
  for (const el of document.body.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    if (r.width < vw * 0.8 || r.height < 80) continue;
    const cs = getComputedStyle(el);
    if (cs.position === "fixed" || cs.display === "none" || cs.visibility === "hidden") continue;
    for (const y of [r.top + scrollY, r.bottom + scrollY]) {
      const k = Math.round(y);
      if (k <= 0 || k >= total) continue;
      edges.set(k, (edges.get(k) || 0) + 1);
    }
  }
  // Header that a frame may pin: a fixed or sticky bar at the top with a solid background
  let header = 0;
  for (const el of document.body.querySelectorAll("header, nav, [class*=header i], [class*=navbar i]")) {
    const cs = getComputedStyle(el);
    if (cs.position !== "fixed" && cs.position !== "sticky") continue;
    const r = el.getBoundingClientRect();
    if (r.top > 2 || r.width < vw * 0.9 || r.height < 30 || r.height > 160) continue;
    const bg = cs.backgroundColor.match(/[\d.]+/g) || [];
    const solid = bg.length === 3 || (bg.length === 4 && parseFloat(bg[3]) >= 0.98);
    header = solid ? Math.round(r.bottom) : 0;
    break;
  }
  return { total, header, edges: [...edges.entries()].map(([y, n]) => ({ y, n })) };
}

/**
 * Lines between pieces of content, furthest down first: the middle of every band in
 * [min, max] that no visible text, image or button crosses, at least 24 px
 * tall. The fallback when a page has no clean full-width section edge.
 */
function contentGaps([min, max]) {
  const spans = [];
  for (const el of document.body.querySelectorAll("img,video,picture,svg,canvas,iframe,p,h1,h2,h3,h4,h5,h6,li,a,button,input,label,blockquote,figure,span,div")) {
    const plain = el.tagName === "DIV" || el.tagName === "SPAN";
    if (plain && ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.height > innerHeight * 2.5) continue;
    if (el.tagName === "CANVAS" && r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.8) continue;
    const t = r.top + scrollY;
    const b = r.bottom + scrollY;
    if (b < min - 200 || t > max + 200) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || getComputedStyle(el).position === "fixed") continue;
    spans.push([t, b]);
  }
  spans.sort((a, b) => a[0] - b[0]);
  const gaps = [];
  let reach = -Infinity;
  for (const [t, b] of spans) {
    if (t - reach >= 24) {
      const mid = Math.round((t + reach) / 2);
      if (mid >= min && mid <= max) gaps.push(mid);
    }
    reach = Math.max(reach, b);
  }
  return gaps.sort((a, b) => b - a);
}

/**
 * Why a cut at y would look wrong, or "" when it is clean: text, an image,
 * a button or a card sliced by the line, or a heading left alone at the
 * bottom (the next section's title with nothing under it).
 */
function badCut(y) {
  const sel = "img,video,picture,svg,canvas,iframe,p,h1,h2,h3,h4,h5,h6,li,a,button,input,textarea,select,label,blockquote,figure,td,th,dt,dd,article,span,div,section";
  const TAIL = 320;
  const tail = [];
  const vw = innerWidth;
  // a box drawn as a card: rounded, and filled, outlined or shadowed
  const boxed = (cs) =>
    (parseFloat(cs.borderTopLeftRadius) || 0) >= 6 &&
    (cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none" || cs.boxShadow !== "none" || parseFloat(cs.borderTopWidth) > 0);
  const inCard = (el) => {
    for (let a = el.parentElement, d = 0; a && a !== document.body && d < 6; a = a.parentElement, d++) {
      if (a.getBoundingClientRect().width >= vw * 0.97) return false;
      if (boxed(getComputedStyle(a))) return true;
    }
    return false;
  };
  // a section's title or eyebrow; a card's own title is not one, nor is a button
  const headingish = (el) => {
    const text = (el.innerText || "").trim();
    if (!text || el.closest("a, button, [role=button], label")) return false;
    const cs = getComputedStyle(el);
    const size = parseFloat(cs.fontSize);
    if (size >= 34 && text.length <= 80) return true;
    const tag = /^H[1-6]$/.test(el.tagName);
    const caps = cs.textTransform === "uppercase" || parseFloat(cs.letterSpacing) > 1 || (/[A-Z]{3}/.test(text) && text === text.toUpperCase());
    const big = size >= 26 && text.length <= 80;
    if (big || (tag && size >= 18) || (caps && text.length <= 40 && size >= 11)) return !inCard(el);
    return false;
  };
  let last = null;
  let lastBottom = -1;
  for (const el of document.body.querySelectorAll(sel)) {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const t = r.top + scrollY;
    const b = r.bottom + scrollY;
    const crosses = t < y - 1 && b > y + 1;
    const plain = el.tagName === "DIV" || el.tagName === "SPAN" || el.tagName === "SECTION";
    const leaf = !plain || [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (!leaf) {
      // a card cut in two (its rounded box runs across the line)
      if (crosses && r.height < innerHeight * 1.6 && r.width < vw * 0.99 && boxed(getComputedStyle(el)) && el.checkVisibility({ opacityProperty: true })) return "slices a card";
      continue;
    }
    // invisible, also through an ancestor (a card still waiting for its reveal)
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const cs = getComputedStyle(el);
    if (cs.position === "fixed") continue;
    if (crosses) {
      // a block that is really a wrapper (taller than two screens) doesn't count,
      // nor does a backdrop (a canvas or picture behind several sections)
      if (r.height > innerHeight * 2 && !/^(IMG|VIDEO|CANVAS|IFRAME|PICTURE)$/.test(el.tagName)) continue;
      if (r.height > innerHeight * 2.5) continue;
      // a full-width canvas at least a screen tall is a scene behind the section, not content
      if (el.tagName === "CANVAS" && r.width >= vw * 0.9 && r.height >= innerHeight * 0.8) continue;
      return "slices " + el.tagName.toLowerCase();
    }
    if (b <= y + 1 && b > lastBottom) {
      last = el;
      lastBottom = b;
    }
    if (b <= y + 1 && t >= y - TAIL) tail.push({ el, t, b, h: r.height });
  }
  if (last && headingish(last)) return "leaves a heading alone: " + (last.innerText || "").trim().slice(0, 30);
  // A section that only just started: its heading, maybe a one-line intro, then the cut
  const heads = tail.filter((x) => headingish(x.el));
  if (heads.length) {
    const hb = Math.max(...heads.map((x) => x.b));
    const after = tail.filter((x) => x.t >= hb - 2 && !headingish(x.el));
    const substantial = after.some((x) => (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME|LI|ARTICLE|FIGURE|INPUT|svg)$/.test(x.el.tagName) && x.h > 40) || x.h > 60);
    if (!substantial) return "cuts a section just after its heading";
  }
  return "";
}

/** Wait for images and videos above `limit` to show something */
async function settleMedia(limit) {
  const imgs = [...document.images].filter((i) => {
    const r = i.getBoundingClientRect();
    return r.top + scrollY < limit && r.width > 0;
  });
  for (const i of imgs) {
    if (i.loading === "lazy") i.loading = "eager";
  }
  await Promise.race([
    Promise.all(imgs.map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {})))),
    new Promise((r) => setTimeout(r, 8000)),
  ]);
  const vids = [...document.querySelectorAll("video")].filter((v) => v.getBoundingClientRect().top + scrollY < limit);
  for (const v of vids) {
    v.muted = true;
    if (v.preload === "none") v.preload = "auto";
    if (v.readyState < 2) v.play().catch(() => {});
  }
  await Promise.race([
    Promise.all(vids.map((v) => (v.readyState >= 2 ? Promise.resolve() : new Promise((r) => { v.addEventListener("loadeddata", r, { once: true }); v.addEventListener("error", r, { once: true }); })))),
    new Promise((r) => setTimeout(r, 8000)),
  ]);
  // Films often open on black: let each one run past its first second, or
  // step a still one in. A paused film with a poster (click to play) keeps its poster.
  const moving = vids.filter((v) => v.readyState >= 2 && !(v.paused && v.poster) && v.currentTime < 1);
  for (const v of moving) v.play().catch(() => {});
  await Promise.race([
    Promise.all(moving.map((v) => new Promise((r) => {
      const t0 = Date.now();
      const tick = () => (v.currentTime >= 1 || Date.now() - t0 > 5000 ? r() : setTimeout(tick, 100));
      tick();
    }))),
    new Promise((r) => setTimeout(r, 6000)),
  ]);
  for (const v of moving) {
    if (v.currentTime < 1 && Number.isFinite(v.duration) && v.duration > 1) {
      await new Promise((r) => {
        v.addEventListener("seeked", r, { once: true });
        setTimeout(r, 4000);
        v.currentTime = Math.min(1.5, v.duration / 3);
      });
    }
  }
  const brokenImgs = imgs.filter((i) => i.complete && i.naturalWidth === 0 && i.currentSrc);
  const broken = brokenImgs.length;
  // file names only (never a host): which image to look at in the review crops
  const brokenNames = brokenImgs.map((i) => decodeURIComponent(new URL(i.currentSrc, location.href).pathname.split("/").pop() || "").slice(0, 40)).join(" ");
  const blankVideos = vids.filter((v) => v.readyState < 2 && !v.poster).length;
  const stillAtStart = vids.filter((v) => v.readyState >= 2 && !v.poster && v.currentTime < 0.5).length;
  return { images: imgs.length, broken, ...(broken ? { brokenNames } : {}), videos: vids.length, blankVideos, stillAtStart };
}

/* ——————————————————————————— node helpers ——————————————————————————— */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** --debug-cuts: print every cut line tried and why it was refused */
let DEBUG_CUTS = false;
const now = () => new Date().toISOString().slice(11, 19);
const say = (...a) => console.log(`[${now()}]`, ...a);

function loadPlaywright() {
  const dirs = [process.env.PW_DIR, ROOT].filter(Boolean);
  for (const dir of dirs) {
    try {
      return createRequire(path.join(path.resolve(dir), "noop.js"))("playwright");
    } catch {}
  }
  throw new Error("playwright not found: install it in a scratch folder (npm i playwright) and pass PW_DIR=<that folder>");
}

/** In-flight requests (media and streams excluded) for a quiet-network wait */
function trackNetwork(page) {
  const inflight = new Set();
  let last = Date.now();
  const bucket = new Set();
  page.on("request", (r) => {
    if (/marketlube-website-assets/i.test(r.url())) bucket.add(r.url().split("?")[0]);
    if (["media", "websocket", "eventsource", "manifest"].includes(r.resourceType())) return;
    inflight.add(r);
    last = Date.now();
  });
  const done = (r) => {
    if (inflight.delete(r)) last = Date.now();
  };
  page.on("requestfinished", done);
  page.on("requestfailed", done);
  return {
    bucket,
    async idle(quiet = 900, max = 15000) {
      const t0 = Date.now();
      while (Date.now() - t0 < max) {
        if (inflight.size === 0 && Date.now() - last >= quiet) return true;
        await sleep(120);
      }
      return false;
    },
  };
}

/**
 * Counters count up when they come into view: wait until the numbers in the
 * first two screens stop changing (a live clock never does, so at most 6 s).
 */
async function settleNumbers(page, maxMs = 6000) {
  const read = () =>
    page.evaluate(() => {
      const out = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!/\d/.test(n.textContent)) continue;
        const r = n.parentElement && n.parentElement.getBoundingClientRect();
        if (r && r.top + scrollY < innerHeight * 2 && r.width > 0) out.push(n.textContent.trim());
      }
      return out.join("|");
    });
  const t0 = Date.now();
  let prev = await read();
  while (Date.now() - t0 < maxMs) {
    await sleep(700);
    const cur = await read();
    if (cur === prev) return true;
    prev = cur;
  }
  return false;
}

/**
 * Count-up figures that fall back to 0 once they leave the screen (a phone
 * shows "0+ Universities" at the top of the page otherwise): bring each into
 * view, let it count, then write its final value back after returning to the
 * top. Only big figures that read exactly 0 are touched.
 */
async function restoreCounters(page, limitCss) {
  // Leaf elements, not text nodes: React swaps the text node on every update
  const n = await page.evaluate((limit) => {
    const ZERO = /^\s*0\s*[+%]?\s*$/;
    const els = [];
    for (const el of document.body.querySelectorAll("*")) {
      if (el.children.length || !ZERO.test(el.textContent || "") || !el.checkVisibility()) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.top + scrollY > limit || parseFloat(getComputedStyle(el).fontSize) < 20) continue;
      els.push(el);
    }
    window.__mlCounters = els;
    window.__mlCounterValues = els.map(() => "");
    return els.length;
  }, limitCss);
  if (!n) return 0;
  const t0 = Date.now();
  for (let i = 0; i < n && Date.now() - t0 < 15000; i++) {
    await page.evaluate(async (i) => {
      const ZERO = /^\s*0\s*[+%]?\s*$/;
      const el = window.__mlCounters[i];
      if (window.__mlCounterValues[i] || !el.isConnected) return;
      el.scrollIntoView({ block: "center" });
      const start = performance.now();
      let last = el.textContent;
      let stable = 0;
      while (performance.now() - start < 5000) {
        await new Promise((r) => setTimeout(r, 250));
        // every figure in view counts at once: note each one that has finished
        window.__mlCounters.forEach((c, k) => {
          if (!window.__mlCounterValues[k] && !ZERO.test(c.textContent) && c.__mlLast === c.textContent) window.__mlCounterValues[k] = c.textContent;
          c.__mlLast = c.textContent;
        });
        const now = el.textContent;
        if (now === last && !ZERO.test(now)) {
          if (++stable >= 3) break;
        } else stable = 0;
        last = now;
      }
      if (!ZERO.test(el.textContent)) window.__mlCounterValues[i] = el.textContent;
    }, i);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(900);
  return page.evaluate(() => {
    const ZERO = /^\s*0\s*[+%]?\s*$/;
    let k = 0;
    window.__mlCounters.forEach((el, i) => {
      const v = window.__mlCounterValues[i];
      if (v && el.isConnected && ZERO.test(el.textContent)) {
        el.textContent = v;
        k++;
      }
    });
    return k;
  });
}

function withTimeout(promise, ms, what) {
  let t;
  return Promise.race([promise, new Promise((_, rej) => (t = setTimeout(() => rej(new Error(`${what}: timed out after ${ms / 1000} s`)), ms)))]).finally(() => clearTimeout(t));
}

/**
 * Cut candidates in CSS px, best first: clean edges (no content crosses
 * them) inside [min, max], longest first. The page's end when it fits.
 */
async function cutCandidates(page, facts, dev) {
  const scale = dev.outWidth / dev.viewport.width;
  const maxCss = Math.floor(dev.maxOut / scale);
  const minCss = Math.floor(dev.minOut / scale);
  const list = [];
  // a page only a little longer than the limit is shown whole, footer and all
  if (facts.total <= maxCss * 1.06) list.push({ y: facts.total, end: true });
  const edges = facts.edges.filter((e) => e.y >= minCss && e.y <= Math.min(maxCss, facts.total - 1)).sort((a, b) => b.y - a.y);
  for (const e of edges) {
    if (list.length >= 8) break;
    if (list.some((c) => Math.abs(c.y - e.y) < 40)) continue;
    const why = await page.evaluate(badCut, e.y);
    if (DEBUG_CUTS) say(`  cut at ${e.y} css (${e.n} edges): ${why || "clean"}`);
    if (!why) list.push({ y: e.y, end: false });
  }
  // No clean section edge: fall back to the gaps between pieces of content
  if (!list.length) {
    const gaps = await page.evaluate(contentGaps, [minCss, Math.min(maxCss, facts.total - 1)]);
    for (const y of gaps) {
      if (list.length >= 6) break;
      const why = await page.evaluate(badCut, y);
      if (DEBUG_CUTS) say(`  gap at ${y} css: ${why || "clean"}`);
      if (!why) list.push({ y, end: false });
    }
  }
  if (!list.length) list.push({ y: Math.min(maxCss, facts.total), end: facts.total <= maxCss, forced: true });
  return list;
}

/** Encode the capture inside the budget: quality first, then a shorter clean cut */
async function encode(sharp, png, cuts, dev) {
  const meta = await sharp(png).metadata();
  const scale = dev.outWidth / meta.width;
  const tried = [];
  const pass = async (qualities) => {
    for (const cut of cuts) {
      const hDev = Math.min(meta.height, Math.round(cut.y * dev.dpr));
      const outH = Math.round(hDev * scale);
      const base = sharp(png, { limitInputPixels: false })
        .extract({ left: 0, top: 0, width: meta.width, height: hDev })
        .resize({ width: dev.outWidth, height: outH, kernel: "lanczos3" });
      const raw = await base.clone().raw().toBuffer({ resolveWithObject: true });
      for (const q of qualities) {
        const buf = await sharp(raw.data, { raw: raw.info }).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer();
        tried.push(`${cut.y}css q${q} ${Math.round(buf.length / 1024)}KB`);
        if (buf.length <= dev.budget) return { buf, cut, q, width: dev.outWidth, height: outH, raw };
      }
    }
    return null;
  };
  const got = (await pass(QUALITIES)) || (await pass(QUALITY_FLOOR));
  if (!got) throw new Error(`no encoding fits ${dev.budget} bytes: ${tried.slice(-4).join(", ")}`);
  got.tried = tried;
  return got;
}

/**
 * The 2x file (dev.hi): the same render, cut where the 1x file was cut, resized to exactly the
 * 1x file's proportions (at most a pixel of stretch over the whole height), so the two can share
 * one <img> and swap in a srcset with no layout change. Quality steps down until it fits the
 * budget; when nothing fits, no 2x file (`buf` absent: 2x screens keep the 1x file).
 */
async function encodeHi(sharp, png, got, dev) {
  const hi = dev.hi;
  const meta = await sharp(png, { limitInputPixels: false }).metadata();
  const hDev = Math.min(meta.height, Math.round(got.cut.y * dev.dpr));
  const height = Math.round((got.height * hi.outWidth) / got.width);
  const raw = await sharp(png, { limitInputPixels: false })
    .extract({ left: 0, top: 0, width: meta.width, height: hDev })
    .resize({ width: hi.outWidth, height, fit: "fill", kernel: "lanczos3" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const tried = [];
  for (const q of hi.qualities) {
    const buf = await sharp(raw.data, { raw: raw.info }).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer();
    tried.push(`q${q} ${Math.round(buf.length / 1024)}KB`);
    if (buf.length <= hi.budget) return { buf, q, width: hi.outWidth, height, tried };
  }
  return { tried };
}

/**
 * The page from the top down to `height` CSS px as one PNG. Chrome paints at most 16,384 device
 * px in one screenshot (MAX_BAND_PX), so a taller page is shot in bands that meet at a line no
 * text, picture or button crosses (films paused first, so the bands agree), then joined.
 */
async function shoot(page, sharp, dev, height, log) {
  const opts = { type: "png", fullPage: true, animations: "disabled", caret: "hide", timeout: 90000 };
  const width = dev.viewport.width;
  const band = Math.floor(MAX_BAND_PX / dev.dpr);
  if (height <= band) return page.screenshot({ ...opts, clip: { x: 0, y: 0, width, height } });
  await page.evaluate(() => document.querySelectorAll("video").forEach((v) => v.pause()));
  const shots = [];
  const seams = [];
  for (let top = 0; top < height; ) {
    let end = height;
    if (height - top > band) {
      // the lowest clean line in the band's last 40 %
      const gaps = await page.evaluate(contentGaps, [top + Math.floor(band * 0.6), top + band]);
      end = gaps[0] ?? top + band;
      seams.push(end);
    }
    shots.push(await page.screenshot({ ...opts, clip: { x: 0, y: top, width, height: end - top } }));
    top = end;
  }
  const metas = await Promise.all(shots.map((b) => sharp(b).metadata()));
  let y = 0;
  const parts = shots.map((input, i) => {
    const part = { input, top: y, left: 0 };
    y += metas[i].height;
    return part;
  });
  log.push(`shot in ${shots.length} bands (seams at ${seams.join(", ")} css)`);
  return sharp({ create: { width: metas[0].width, height: y, channels: 3, background: "#ffffff" }, limitInputPixels: false })
    .composite(parts)
    .png({ compressionLevel: 1 })
    .toBuffer();
}

async function topColour(sharp, raw) {
  const { data, info } = raw;
  // median of the first 8 rows, per channel
  const px = [];
  for (let y = 0; y < Math.min(8, info.height); y++) {
    for (let x = 0; x < info.width; x += 7) {
      const i = (y * info.width + x) * info.channels;
      px.push([data[i], data[i + 1], data[i + 2]]);
    }
  }
  const med = [0, 1, 2].map((c) => px.map((p) => p[c]).sort((a, b) => a - b)[Math.floor(px.length / 2)]);
  return "#" + med.map((v) => v.toString(16).padStart(2, "0")).join("");
}

async function reviewCrops(sharp, buf, dir, name, dev) {
  fs.mkdirSync(dir, { recursive: true });
  const m = await sharp(buf).metadata();
  const h = Math.min(m.height, Math.round(dev.viewport.height * (dev.outWidth / dev.viewport.width)));
  const spots = { top: 0, mid: Math.max(0, Math.round(m.height / 2 - h / 2)), bot: Math.max(0, m.height - h) };
  for (const [k, top] of Object.entries(spots)) {
    await sharp(buf).extract({ left: 0, top, width: m.width, height: h }).jpeg({ quality: 78 }).toFile(path.join(dir, `${name}-${k}.jpg`));
  }
  await sharp(buf).resize({ width: dev.mobile ? 160 : 260 }).jpeg({ quality: 70 }).toFile(path.join(dir, `${name}-thumb.jpg`));
}

/* ———————————————————————————— one capture ———————————————————————————— */

async function captureOne(browser, sharp, site, devName, opts) {
  // a site's own `length` (image px) replaces the device's cut limits: a page that only ever plays
  // in tiles is cut shorter, so its files stay small
  const dev = { ...DEVICES[devName], ...(site.length?.[devName] ?? {}) };
  const chromeVersion = browser.version();
  const ua = dev.mobile
    ? `Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Mobile Safari/537.36`
    : `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Safari/537.36`;
  const ctx = await browser.newContext({
    viewport: dev.viewport,
    deviceScaleFactor: dev.dpr,
    isMobile: dev.mobile,
    hasTouch: dev.mobile,
    userAgent: ua,
    locale: "en-IN",
    timezoneId: "Asia/Kolkata",
    colorScheme: "light",
    reducedMotion: "no-preference",
    serviceWorkers: "block",
  });
  const blocked = [];
  await ctx.route("**/*", (route) => {
    const u = route.request().url();
    if (BLOCK.some((re) => re.test(u))) {
      blocked.push(new URL(u).hostname);
      return route.abort();
    }
    return route.continue();
  });
  if (site.io !== false) await ctx.addInitScript(INIT_SCRIPT);
  const page = await ctx.newPage();
  const net = trackNetwork(page);
  const log = [];
  try {
    await page.goto(site.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    const loadedAt = Date.now();
    await page.waitForLoadState("load", { timeout: 45000 }).catch(() => log.push("load event late"));
    await net.idle(1000, 15000);
    await page.evaluate(() => document.fonts && document.fonts.ready);
    await page.addStyleTag({ content: HIDE_CSS + (site.css || "") });
    if (site.prepare) await site.prepare(page, devName);

    // Is it still our design?
    const text = await page.evaluate(() => document.body.innerText);
    const missing = site.expect.filter((re) => !re.test(text)).map(String);
    if (site.expectSelector && !(await page.$(site.expectSelector))) missing.push(site.expectSelector);

    // Scroll once to the bottom (lazy images, footer credit), then back up
    const vh = dev.viewport.height;
    let facts = await page.evaluate(measurePage);
    const scale = dev.outWidth / dev.viewport.width;
    const reach = Math.min(facts.total, Math.ceil(dev.maxOut / scale) + vh * 2);
    for (let y = 0; y < reach; y += Math.round(vh * 0.7)) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await sleep(260);
    }
    await page.evaluate(() => window.scrollTo(0, document.scrollingElement.scrollHeight));
    await sleep(900);
    await net.idle(900, 12000);
    const credit = await page.evaluate(() => {
      const t = document.body.innerText;
      const m =
        t.match(/[^\n]{0,50}(?:(?:powered|designed|developed|built|made)\s+by\s+marketlube|a\s+marketlube\s+company)[^\n]{0,20}/i) ||
        t.match(/[^\n]{0,50}(?<!@)marketlube(?!\.in\b)[^\n]{0,30}/i);
      return m ? m[0].replace(/\s+/g, " ").trim() : null;
    });
    // Back up in steps, not a jump: pages that set state from what is on
    // screen (a heading that follows the photos) end in their top state
    const bottom = await page.evaluate(() => scrollY);
    for (let y = Math.min(bottom, reach); y > 0; y -= Math.round(vh * 0.9)) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await sleep(90);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(1200);
    if (site.prepare) await site.prepare(page, devName, "top");
    // a bar the site keeps fixed at the bottom of a phone screen: taken alone (transparent round
    // it), so a frame can pin it over the scrolling page the way the phone shows it
    const bar = site.bottomBar?.[devName] ? await captureBar(page, site.bottomBar[devName], dev, log) : null;
    log.push(...(await page.evaluate(hideOverlays)));
    if (site.drop) log.push(...(await page.evaluate(dropBlocks, site.drop)));
    if (site.mask) log.push(...(await page.evaluate(maskText, site.mask)));
    let redacted = await page.evaluate(redactContacts);
    await net.idle(700, 8000);

    const seen = [
      credit ? `page text "${credit}"` : "no Marketlube credit in the page text",
      net.bucket.size ? `${net.bucket.size} files from Marketlube's S3 bucket` : "",
    ].filter(Boolean);
    if (opts.check || missing.length) {
      return { site: site.slug, device: devName, missing, seen, blocked: [...new Set(blocked)], skipped: true };
    }

    facts = await page.evaluate(measurePage);
    const cuts = await cutCandidates(page, facts, dev);
    const media = await page.evaluate(settleMedia, cuts[0].y);
    // Timed popups (an enquiry form after 8 s is common): wait them out, then hide them
    const dwell = 12000 - (Date.now() - loadedAt);
    if (dwell > 0) await sleep(dwell);
    if (!(await settleNumbers(page))) log.push("numbers still changing");
    const counters = await restoreCounters(page, cuts[0].y);
    if (counters) log.push(`${counters} counter(s) kept at their final value`);
    log.push(...(await page.evaluate(hideOverlays)));
    if (site.beforeShot) await site.beforeShot(page, devName);
    // never capture a page we were not asked for (a hook or a script navigated)
    if (new URL(page.url()).pathname !== new URL(site.url).pathname) throw new Error(`navigated away to ${new URL(page.url()).pathname}`);
    // a page that shows children: every picture blurred in the browser, before the shot
    const blur = site.blur ? { keep: site.blur.keep || [], sigma: site.blur.sigma || 18, limit: cuts[0].y } : null;
    if (blur) {
      const b = await page.evaluate(pictureAudit, { ...blur, apply: true });
      log.push(`${b.blurred} picture(s) blurred, ${b.kept.length} kept sharp (${[...new Set(b.kept)].join("; ").slice(0, 200)})`);
    }
    // again, for anything a carousel or a timer rendered since
    if (site.mask) await page.evaluate(maskText, site.mask);
    redacted += await page.evaluate(redactContacts);
    if (redacted) log.push(`${redacted} phone or email hidden`);
    await sleep(300);
    // and checked again right before the shot: one picture left sharp and nothing is written
    if (blur) {
      const a = await page.evaluate(pictureAudit, { ...blur, apply: false });
      const bad = [...a.unblurred.map((x) => `not blurred: ${x}`), ...a.refused.map((x) => `text over a background picture: ${x}`)];
      if (bad.length) throw new Error(`privacy check failed, nothing written (${bad.join("; ").slice(0, 600)})`);
      log.push("privacy check passed");
    }

    const png = await shoot(page, sharp, dev, cuts[0].y, log);
    if (opts.raw) {
      fs.mkdirSync(opts.raw, { recursive: true });
      fs.writeFileSync(path.join(opts.raw, `${site.slug}-${devName}.png`), png);
    }
    const enc = await encode(sharp, png, cuts, dev);
    const bg = await topColour(sharp, enc.raw);
    const hiEnc = dev.hi ? await encodeHi(sharp, png, enc, dev) : null;
    const file = writeShot(site, devName, enc.buf, opts.out);
    // the 2x file goes with this 1x file only: when none fits its budget, an older one goes too
    const hiFile = hiEnc?.buf ? writeShot(site, `${devName}-2x`, hiEnc.buf, opts.out) : dev.hi ? dropShot(site, `${devName}-2x`, opts.out) : null;
    if (dev.hi) log.push(hiEnc?.buf ? `2x ${hiEnc.width}x${hiEnc.height} ${(hiEnc.buf.length / 1024).toFixed(0)} KB q${hiEnc.q}` : `no 2x file (${hiEnc.tried.join(", ")})`);
    const barShot = bar ? await writeBar(sharp, site, devName, bar, dev, opts.out) : null;
    if (opts.review) {
      await reviewCrops(sharp, enc.buf, opts.review, `${site.slug}-${devName}`, dev);
      if (hiEnc?.buf) await reviewCrops(sharp, hiEnc.buf, opts.review, `${site.slug}-${devName}-2x`, { ...dev, outWidth: dev.hi.outWidth });
    }
    return {
      site: site.slug,
      device: devName,
      shot: {
        src: PUBLIC_PREFIX + file,
        width: enc.width,
        height: enc.height,
        bytes: enc.buf.length,
        ...(hiFile ? { hi: { src: PUBLIC_PREFIX + hiFile, width: hiEnc.width, height: hiEnc.height, bytes: hiEnc.buf.length } } : {}),
        viewport: { ...dev.viewport },
        pageShown: enc.cut.y,
        pageTotal: facts.total,
        cut: !enc.cut.end,
        pinHeader: Math.round(facts.header * scale),
        ...(barShot ? { bar: barShot } : {}),
        bg,
      },
      quality: enc.q,
      ...(hiEnc?.buf ? { qualityHi: hiEnc.q } : {}),
      seen,
      media,
      log,
      blocked: [...new Set(blocked)],
      cuts: cuts.map((c) => c.y),
    };
  } finally {
    await ctx.close().catch(() => {});
  }
}

/**
 * The site's own bottom bar (a phone's shortcut bar), alone: everything else
 * is hidden for one element screenshot with a transparent background.
 * Returns its PNG and where it sits, in CSS px from the viewport's bottom.
 */
async function captureBar(page, selector, dev, log) {
  const el = await page.$(selector);
  const box = el && (await el.boundingBox());
  if (!el || !box || box.height < 20 || box.width < dev.viewport.width * 0.6) {
    log.push(`bottom bar ${selector} not found`);
    return null;
  }
  // what the bar paints, children included (a raised centre button overflows its box)
  const paint = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    let top = Infinity;
    let bottom = -Infinity;
    for (const n of [el, ...el.querySelectorAll("*")]) {
      const r = n.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      top = Math.min(top, r.top);
      bottom = Math.max(bottom, r.bottom);
    }
    return { top: Math.max(0, Math.floor(top)), bottom: Math.min(innerHeight, Math.ceil(bottom)) };
  }, selector);
  const gap = Math.max(0, Math.round(dev.viewport.height - paint.bottom));
  const tag = await page.addStyleTag({
    content: `html, body { background: transparent !important; } body * { visibility: hidden !important; } ${selector}, ${selector} * { visibility: visible !important; }`,
  });
  const png = await page.screenshot({
    type: "png",
    omitBackground: true,
    animations: "disabled",
    clip: { x: 0, y: paint.top, width: dev.viewport.width, height: paint.bottom - paint.top },
    timeout: 30000,
  });
  await tag.evaluate((n) => n.remove());
  log.push(`bottom bar kept (${paint.bottom - paint.top} css px, ${gap} px up)`);
  return { png, gap };
}

/** The bar as <slug>-<device>-bar.webp (a gated site: with a content hash), sized like its capture */
async function writeBar(sharp, site, dev, bar, devCfg, dir = OUT_DIR) {
  const scale = devCfg.outWidth / devCfg.viewport.width;
  const img = sharp(bar.png).resize({ width: devCfg.outWidth });
  const buf = await img.webp({ quality: 90, alphaQuality: 100, effort: 6 }).toBuffer();
  const meta = await sharp(buf).metadata();
  const file = site.gate
    ? `${site.slug}-${dev}-bar-${crypto.createHash("sha256").update(buf).digest("hex").slice(0, 20)}.webp`
    : `${site.slug}-${dev}-bar.webp`;
  fs.mkdirSync(dir, { recursive: true });
  const mine = new RegExp(`^${site.slug}-${dev}-bar(-[0-9a-f]{20})?\\.webp$`);
  for (const f of fs.readdirSync(dir)) if (mine.test(f) && f !== file) fs.rmSync(path.join(dir, f));
  fs.writeFileSync(path.join(dir, file), buf);
  return { src: PUBLIC_PREFIX + file, width: meta.width, height: meta.height, bottom: Math.round(bar.gap * scale) };
}

/* ———————————————————————————— files ———————————————————————————— */

/**
 * <slug>-<device>.webp, or for a gated site <slug>-<device>-<content hash>.webp (see the header).
 * The desktop 2x file is the device "desktop-2x": <slug>-desktop-2x.webp.
 */
function shotFile(site, dev, buf) {
  if (!site.gate) return `${site.slug}-${dev}.webp`;
  return `${site.slug}-${dev}-${crypto.createHash("sha256").update(buf).digest("hex").slice(0, 20)}.webp`;
}

/** The site's files for one device (the plain name or any hash), never another device's */
const shotPattern = (site, dev) => new RegExp(`^${site.slug}-${dev}(-[0-9a-f]{20})?\\.webp$`);

/** Write a capture; the site's previous file for that device (the plain name or another hash) goes */
function writeShot(site, dev, buf, dir = OUT_DIR) {
  const file = shotFile(site, dev, buf);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (shotPattern(site, dev).test(f) && f !== file) fs.rmSync(path.join(dir, f));
  fs.writeFileSync(path.join(dir, file), buf);
  return file;
}

/** Delete the site's files for one device (a 2x file left from an older capture); returns null */
function dropShot(site, dev, dir = OUT_DIR) {
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (shotPattern(site, dev).test(f)) fs.rmSync(path.join(dir, f));
  return null;
}

/** A shot kept from the manifest: renamed when the site's gate changed since it was written (its 2x file too) */
function keepShot(site, dev, shot) {
  const keepOne = (s, d) => {
    const file = s.src.slice(PUBLIC_PREFIX.length);
    const abs = path.join(OUT_DIR, file);
    if (!fs.existsSync(abs)) return s;
    const buf = fs.readFileSync(abs);
    const want = shotFile(site, d, buf);
    if (want === file) return s;
    return { ...s, src: PUBLIC_PREFIX + writeShot(site, d, buf) };
  };
  const out = { ...keepOne(shot, dev) };
  // a 2x file whose image is gone is dropped from the row (2x screens then keep the 1x file)
  if (shot.hi) {
    if (fs.existsSync(path.join(OUT_DIR, shot.hi.src.slice(PUBLIC_PREFIX.length)))) out.hi = keepOne(shot.hi, `${dev}-2x`);
    else delete out.hi;
  }
  return out;
}

/* ———————————————————————————— manifest ———————————————————————————— */

const BEGIN = "/* capture-data:begin (scripts/capture-sites.mjs writes everything down to capture-data:end) */";
const END = "/* capture-data:end */";

function readManifest() {
  let src;
  try {
    src = fs.readFileSync(MANIFEST, "utf8");
  } catch {
    return { captures: [], evidence: {} };
  }
  const a = src.indexOf(BEGIN);
  const b = src.indexOf(END);
  if (a < 0 || b < 0) return { captures: [], evidence: {} };
  // a note written into the data by hand (a "//" line) must never cost every other site its row
  const block = src.slice(a + BEGIN.length, b).replace(/^[ \t]*\/\/.*$/gm, "");
  const caps = block.match(/export const siteCaptures: readonly SiteCapture\[\] = (\[[\s\S]*?\n\]);/);
  const ev = block.match(/export const siteCaptureEvidence: Readonly<Record<string, SiteCaptureEvidence>> = (\{[\s\S]*?\n\});/);
  try {
    return { captures: caps ? JSON.parse(caps[1]) : [], evidence: ev ? JSON.parse(ev[1]) : {} };
  } catch (err) {
    // never rewrite a manifest it cannot read: the sites not captured this run would vanish from it
    throw new Error(`cannot read ${path.relative(ROOT, MANIFEST)} (${err.message}); fix its data block first`);
  }
}

const HEADER = `/**
 * Living website captures: the home page of every website Marketlube built
 * that is still our design, captured whole for the SiteScroll component
 * (docs/progress/site-scroll-api.md, FOUNDER-CHECKLIST H19). A few rows
 * capture one other page a placement needs (\`page\`: a ranking guide).
 *
 * GENERATED by scripts/capture-sites.mjs. Brand, work, evidence, edits and
 * alt text live in its SITES table: edit them there, then rewrite this file
 * without a browser (node scripts/capture-sites.mjs --from) or re-capture.
 * Do not edit the data block by hand; the next run rewrites it.
 *
 * For consumers:
 *   - gate "zajel": ZAJEL's new site is not launched yet. Show it only where
 *     ZAJEL_LINKABLE is true (src/components/case-studies/linkable.ts): since
 *     the founder approved the case study (30 Sep 2026), every build, the
 *     live site included. It has no domain or href on purpose: its preview
 *     address is never printed or linked.
 *   - hold: a reason to keep the site off the live marketlube.in until the
 *     founder clears it (review builds may show it). None today: the founder
 *     lifted the holds on 1 Oct 2026. visibleSiteCaptures() applies both
 *     switches.
 *   - Every capture leaves out phone numbers and email addresses, and some
 *     leave out a client's own claims, reviews or people's names; a page that
 *     shows children has every photo and film frame blurred
 *     (siteCaptureEvidence[slug].edits says what).
 *   - domain is the label for a browser bar; href is the public site.
 *   - Images are tall WebPs in /public, so the site's loader serves width
 *     variants (320 to 1080 wide) in production: pass sizes, set width and
 *     height from here (no layout shift), load lazy, never priority (a
 *     capture is never the LCP).
 *   - desktop: a 1440 x 900 CSS px browser rendered at 2x, image 1200 px
 *     wide. hi: the same image at 1920 px, in exactly its proportions, for
 *     wide frames on Retina screens: offer it in the srcset above the 1200 px
 *     file's own width only (src/components/work-slider/site-layer.ts does),
 *     so 1x screens and frames up to 600 CSS px keep the 1200 px file.
 *     mobile: a 390 x 844 CSS px phone at 2x, image 780 px wide.
 *     One screen of the page is viewport.height x (width / viewport.width)
 *     image px tall: use it for the frame's aspect ratio.
 *   - pinHeader: image px of a solid header at the top that a frame may pin
 *     while the rest scrolls under it; 0 means don't pin (a clear header over
 *     a photo would drag the photo along).
 *   - siteCaptureEvidence is internal (why each site is ours), not display
 *     copy. Import it only where you need it, so it stays out of bundles.
 */

export type SiteCaptureShot = {
  /** Path in /public */
  src: string;
  /** Image size in px */
  width: number;
  height: number;
  /** File size in bytes */
  bytes: number;
  /**
   * Desktop only: the same shot at 1920 px (a 2x file for wide frames on
   * Retina screens), in exactly the proportions of the image above
   */
  hi?: { src: string; width: number; height: number; bytes: number };
  /** The CSS viewport the page was captured in */
  viewport: { width: number; height: number };
  /** CSS px of the page the image shows, from the top to the cut */
  pageShown: number;
  /** CSS px height of the whole page on the capture date */
  pageTotal: number;
  /** true when the page goes on below the image (cut at a clean section end) */
  cut: boolean;
  /** Image px of a solid top header a frame may pin; 0 = don't pin */
  pinHeader: number;
  /**
   * The site's own bar fixed at the bottom of the screen (a phone's shortcut
   * bar), captured alone with a transparent surround: a frame pins it over
   * the scrolling page (bottom: image px up from the screen's bottom edge)
   */
  bar?: { src: string; width: number; height: number; bottom: number };
  /** Colour at the top of the page, for the frame while the image loads */
  bg: string;
  alt: string;
};

export type SiteCapture = {
  /** File prefix and stable id */
  slug: string;
  /** The client or product, as the content files name it */
  brand: string;
  /** Browser-bar label; absent when it must not be printed (ZAJEL) */
  domain?: string;
  /** The public site; absent when it must not be linked (ZAJEL) */
  href?: string;
  /** ISO date of the capture */
  captured: string;
  /** What we did, in the words the evidence supports */
  work: string;
  /** /case-studies/<slug> when that page exists */
  caseStudy?: string;
  /** /work/<slug> when that project exists */
  project?: string;
  /**
   * The path of the one page captured when it is not the home page (a
   * ranking guide). Never in the site lists (work-slides.ts sites() and
   * captureFor()): pageCapture({ caseStudy, page }) finds it.
   */
  page?: string;
  /** Show only when the matching switch allows it (see above) */
  gate?: "zajel";
  /** Keep off the live site until the founder clears it; the reason */
  hold?: string;
  desktop: SiteCaptureShot;
  mobile: SiteCaptureShot;
};

export type SiteCaptureEvidence = {
  /** Why the site is ours and still our design, with sources */
  evidence: string;
  /** What the capture run itself found on the page */
  seen: string;
  /** What the capture leaves out of the live page, and why */
  edits: string;
};
`;

const FOOTER = `
export function getSiteCapture(slug: string): SiteCapture | undefined {
  return siteCaptures.find((c) => c.slug === slug);
}

/**
 * The captures this build may show: ZAJEL only when \`zajelLinkable\`
 * (ZAJEL_LINKABLE), and nothing on hold when \`live\` (IS_LIVE). Call it from
 * server code, which can read both switches.
 */
export function visibleSiteCaptures({ zajelLinkable, live }: { zajelLinkable: boolean; live: boolean }): SiteCapture[] {
  return siteCaptures.filter((c) => (c.gate !== "zajel" || zajelLinkable) && !(live && c.hold));
}
`;

function writeManifest(results, date) {
  const prev = readManifest();
  const bySlug = new Map(prev.captures.map((c) => [c.slug, c]));
  const evidence = { ...prev.evidence };
  for (const site of SITES) {
    if (site.withdrawn) {
      // no row, no evidence, no files: not from saved results (--from), not from the old manifest
      bySlug.delete(site.slug);
      delete evidence[site.slug];
      const mine = new RegExp(`^${site.slug}-(desktop|mobile)(-bar|-2x)?(-[0-9a-f]{20})?\\.webp$`);
      if (fs.existsSync(OUT_DIR)) for (const f of fs.readdirSync(OUT_DIR)) if (mine.test(f)) fs.rmSync(path.join(OUT_DIR, f));
      continue;
    }
    const got = results.filter((r) => r.site === site.slug && r.shot);
    const old = bySlug.get(site.slug);
    const shots = {};
    for (const dev of Object.keys(DEVICES)) {
      const r = got.find((g) => g.device === dev);
      const shot = r ? r.shot : old && old[dev] && keepShot(site, dev, old[dev]);
      if (!shot) continue;
      shots[dev] = { ...shot, alt: site.alt[dev] || `${site.brand} website on ${dev === "mobile" ? "a phone" : "a desktop browser"}, scrolling from the top of the home page` };
    }
    if (!shots.desktop || !shots.mobile) {
      bySlug.delete(site.slug);
      continue;
    }
    const entry = {
      slug: site.slug,
      brand: site.brand,
      ...(site.domain ? { domain: site.domain } : {}),
      ...(site.href ? { href: site.href } : {}),
      captured: got.length ? date : old ? old.captured : date,
      work: site.work,
      ...(site.caseStudy ? { caseStudy: site.caseStudy } : {}),
      ...(site.project ? { project: site.project } : {}),
      ...(site.page ? { page: site.page } : {}),
      ...(site.gate ? { gate: site.gate } : {}),
      ...(site.hold ? { hold: site.hold } : {}),
      desktop: shots.desktop,
      mobile: shots.mobile,
    };
    bySlug.set(site.slug, entry);
    // one note for both devices: the credit line once, the larger count of bucket files
    const notes = [...new Set(got.flatMap((g) => g.seen))];
    const bucketMax = Math.max(0, ...notes.map((x) => +((x.match(/^(\d+) files from Marketlube's S3 bucket$/) || [])[1] || 0)));
    const merged = [...notes.filter((x) => !/files from Marketlube's S3 bucket$/.test(x)), ...(bucketMax ? [`${bucketMax} files from Marketlube's S3 bucket`] : [])];
    const seen = got.length ? merged.join("; ") : (evidence[site.slug]?.seen || "").replace(/^\d{4}-\d{2}-\d{2}: /, "");
    const edits = ["Phone numbers, email addresses, chat bubbles and popups hidden", site.edits].filter(Boolean).join(". ");
    evidence[site.slug] = { evidence: site.evidence, seen: seen ? `${entry.captured}: ${seen}` : "", edits };
  }
  const order = SITES.map((s) => s.slug);
  const captures = [...bySlug.values()].filter((c) => order.includes(c.slug)).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  for (const k of Object.keys(evidence)) if (!order.includes(k)) delete evidence[k];

  const data =
    `${BEGIN}\n` +
    `export const siteCaptures: readonly SiteCapture[] = ${JSON.stringify(captures, null, 2)};\n\n` +
    `export const siteCaptureEvidence: Readonly<Record<string, SiteCaptureEvidence>> = ${JSON.stringify(evidence, null, 2)};\n` +
    `${END}\n`;
  const out = `${HEADER}\n${data}${FOOTER}`;
  // Guards: the ZAJEL preview address never leaves this script; no dashes the build rejects
  if (/vercel\.app/i.test(out)) throw new Error("manifest would contain a preview address");
  if (/—|\s–\s/.test(out)) throw new Error("manifest would contain an em dash or a spaced en dash");
  fs.writeFileSync(MANIFEST, out);
  return captures;
}

/* —————————————————————————————— main —————————————————————————————— */

async function main() {
  const args = process.argv.slice(2);
  const flag = (name) => {
    const a = args.find((x) => x === `--${name}` || x.startsWith(`--${name}=`));
    if (!a) return undefined;
    return a.includes("=") ? a.split("=").slice(1).join("=") : true;
  };
  const slugs = args.filter((a) => !a.startsWith("--"));
  const unknown = slugs.filter((s) => !SITES.some((x) => x.slug === s));
  if (unknown.length) throw new Error(`unknown site(s): ${unknown.join(", ")}; known: ${SITES.map((s) => s.slug).join(", ")}`);
  // --trial=<dir>: images to <dir> only, never public/ or the manifest; a withdrawn site named on the
  // command line is captured there, so its fix can be checked by eye before the withdrawal is lifted
  const trial = flag("trial") ? path.resolve(String(flag("trial"))) : null;
  const trialOf = (s) => trial && slugs.includes(s.slug);
  for (const s of SITES.filter((x) => x.withdrawn && (!slugs.length || slugs.includes(x.slug)))) say(`${s.slug}: withdrawn, ${trialOf(s) ? "captured for the trial folder only" : "never captured"}: ${s.withdrawn}`);
  const sites = (slugs.length ? SITES.filter((s) => slugs.includes(s.slug)) : SITES).filter((s) => !s.withdrawn || trialOf(s));
  const devices = flag("device") ? [flag("device")] : Object.keys(DEVICES);
  const opts = { check: !!flag("check"), review: flag("review"), raw: flag("raw"), out: trial ?? OUT_DIR };
  DEBUG_CUTS = !!flag("debug-cuts");
  const date = new Date().toISOString().slice(0, 10);
  // every image a manifest row serves: the 1x files, the 2x files and the bars
  const sizeOf = (captures) => {
    const hi = captures.reduce((n, c) => n + (c.desktop.hi?.bytes ?? 0), 0);
    const all = captures.reduce((n, c) => n + c.desktop.bytes + c.mobile.bytes, 0) + hi;
    return { all, hi, line: `${(all / 1e6).toFixed(2)} MB of captures (2x files ${(hi / 1e6).toFixed(2)} MB)${all > TOTAL_BUDGET ? ` (OVER the ${TOTAL_BUDGET / 1e6} MB budget)` : ""}` };
  };

  if (opts.check) {
    say("Excluded, never captured:");
    for (const [host, why] of EXCLUDED) say(`  ${host}: ${why}`);
  }

  // --from[=a.json,b.json]: no capture, (re)write the manifest from saved
  // results (later files win) and the SITES text; bare --from keeps the shots
  const from = flag("from");
  if (from) {
    const saved = from === true ? [] : String(from).split(",").flatMap((f) => JSON.parse(fs.readFileSync(path.resolve(f), "utf8")));
    const latest = new Map();
    for (const r of saved) if (r.shot) latest.set(`${r.site} ${r.device}`, r);
    const captures = writeManifest([...latest.values()], date);
    say(`manifest from saved results: ${captures.length} sites, ${sizeOf(captures).line}`);
    return;
  }

  const { chromium } = loadPlaywright();
  const sharp = require("sharp");
  sharp.cache(false);
  sharp.concurrency(2);
  const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--disable-gpu-rasterization", "--force-color-profile=srgb", "--hide-scrollbars", "--mute-audio"] });
  const results = [];
  let failed = 0;
  try {
    for (const site of sites) {
      for (const dev of devices) {
        const t0 = Date.now();
        say(`${site.slug} ${dev}: start`);
        try {
          const r = await withTimeout(captureOne(browser, sharp, site, dev, opts), 240000, `${site.slug} ${dev}`);
          results.push(r);
          const secs = ((Date.now() - t0) / 1000).toFixed(0);
          if (r.skipped) {
            if (r.missing.length) failed++;
            say(`${site.slug} ${dev}: ${r.missing.length ? `DESIGN CHECK FAILED (missing ${r.missing.join(", ")}), files kept` : "checked"} | ${r.seen.join("; ")} | blocked ${r.blocked.join(" ") || "nothing"} (${secs} s)`);
          } else {
            const s = r.shot;
            const hi = s.hi ? ` + 2x ${s.hi.width}x${s.hi.height} ${(s.hi.bytes / 1024).toFixed(0)} KB q${r.qualityHi}` : "";
            say(`${site.slug} ${dev}: ${s.width}x${s.height} ${(s.bytes / 1024).toFixed(0)} KB q${r.quality}${hi} | page ${s.pageShown}/${s.pageTotal} css${s.cut ? " (cut)" : ""} | header ${s.pinHeader} | bg ${s.bg} | media ${JSON.stringify(r.media)} | ${r.seen.join("; ")} | ${r.log.join(", ") || "no overlays"} (${secs} s)`);
          }
        } catch (err) {
          failed++;
          say(`${site.slug} ${dev}: FAILED ${String(err && err.message).split("\n")[0]}`);
        }
      }
    }
  } finally {
    await browser.close().catch(() => {});
  }

  if (flag("results")) {
    fs.writeFileSync(path.resolve(String(flag("results"))), JSON.stringify(results.map((r) => ({ ...r, date })), null, 1));
    say(`results saved to ${flag("results")}`);
  }
  if (trial) say(`trial: images in ${trial}, manifest untouched`);
  else if (!opts.check && !flag("no-manifest")) {
    const captures = writeManifest(results, date);
    const size = sizeOf(captures);
    say(`manifest: ${captures.length} sites, ${size.line}`);
    if (size.all > TOTAL_BUDGET) failed++;
  }
  say(failed ? `done with ${failed} problem(s)` : "done");
  process.exitCode = failed ? 1 : 0;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
