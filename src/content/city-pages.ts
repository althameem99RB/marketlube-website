/**
 * City-service pages (SEO-BUILD-BRIEF A13, SEO-KEYWORDS §1.3): one service in
 * one city, at the root, rendered by <CityServicePage>
 * (src/components/sections/CityPage.tsx). The pillar keeps the Kerala-wide
 * query; this page owns "[service] company [city]" (KEYWORDS §0 rule 2).
 *
 * Built 7 Oct 2026 (docs/research/content-wave-3-plan.md §6.5): the Calicut
 * web page. Its gate (≥ 3 real projects with a Calicut or Malabar client
 * location) is met by four published case studies, each place exactly as its
 * case study prints it: Luxart Builders (Calicut, HiLITE Business Park) and
 * Hiline Developers (Kozhikode), Skymark Education (head office in Manjeri,
 * Malappuram district) and Clarix Education (offices in Kochi and Calicut).
 * src/lib/gates.ts counts the rows (cityPageProof): a row whose case study
 * goes noindex, stops listing the service or names no Calicut or Malabar
 * place drops out, and below three the page is noindex and leaves the
 * sitemap, llms.txt and the footer by itself. The founder's confirmation of
 * the four cities is FOUNDER-CHECKLIST W3P-1 (the old PENDING #5).
 *
 * Honesty: client facts only as their case studies publish them (CONSENT-
 * REGISTER §3): what we did on each site in the case study's own words
 * ("designed" for skymark.in, never "built"; Hiline's first website, since
 * replaced by another team's); no client numbers beyond the case studies' own
 * labelled ones. Prices come from our price list (src/content/prices.ts, push
 * 25), the same "from" figures the web pillar prints, never a Calicut-only
 * figure (the SEO lint checks every "from" price against that file). No
 * neighbourhood lists (PRACTICES §2.4), no "best" in the title or H1 (§2.5).
 */
import { getPrice, TAX_LINE } from "@/content/prices";
import type { CityPage } from "@/content/types";
import { lakh } from "@/lib/price";

export const cityPages: CityPage[] = [
  {
    slug: "web-design-company-calicut",
    service: "web-development",
    city: "Calicut",
    cityAlt: "Kozhikode",
    region: "Kerala",
    country: "India",
    keyword: "web design company Calicut",
    // SEO-KEYWORDS §1.3, verbatim (41 characters, so " | Marketlube" fits)
    title: "Web Design Company in Calicut (Kozhikode)",
    metaDescription:
      "Web design company in Calicut (Kozhikode) at HiLITE Business Park: websites for Luxart Builders, Hiline Developers and Clarix Education. Meet the team.",
    navLabel: "Web design in Calicut",
    eyebrow: "Web design · Calicut (Kozhikode), Kerala",
    tagline: ["Websites,", "made in Calicut."],
    h1: "Web design company in Calicut (Kozhikode)",
    summary:
      "Marketlube is a web design and website development company in Calicut (Kozhikode), with its office at HiLITE Business Park. For businesses here and across Malabar we designed and built luxartbuilders.com, Hiline Developers' first website and Clarix Education's site with its own CMS, and designed skymark.in for Skymark Education in Manjeri. You can meet the people who will build yours at our office.",
    introTitle: "What should a Calicut business website do?",
    intro:
      "A website for a Calicut business has one job: to answer what a buyer wants to know before they call. What do you do, what does it cost, where are you, and have people like me trusted you? A family choosing a builder wants to see finished homes, a student choosing a college wants courses and colleges side by side, and a parent comparing study abroad consultancies wants to know the office is real. Most of them look on a phone first.\n\nThat is how we planned the sites on this page. On luxartbuilders.com, Luxart's projects are grouped by the architect who designed them, and every Enquire now button opens WhatsApp with the first message already written. Clarix Education's site runs on Next.js with its own CMS and admin panel, so its team publishes college profiles and guides without waiting for a developer.\n\nWe're based in Calicut, so the people designing and building your site are a short drive away. Kick-offs and design reviews can happen at our office at HiLITE Business Park, the work in between runs over calls and WhatsApp, and after launch the same team can run your SEO, ads and social media. The site and the marketing that sends people to it get planned together.",
    local: [
      {
        title: "Show the work before the pitch",
        body: "Builders, interior firms, colleges and consultancies here are chosen on proof: finished projects, a real address, real people and clear fees. That proof belongs on the first screen and on every page a buyer reaches from Google, not in a gallery three clicks deep.",
      },
      // Xale as the platform (12 Oct 2026; docs/research/xale-platform-2026-10-12/narrative.md 3.8, word for word): an
      // offer, in "can"; nothing claims a client site on this page does it today. The one body link to xale.in here
      {
        title: "Make WhatsApp the front door",
        body: "Most enquiries here end in a WhatsApp chat, so the button sits wherever people decide, with the first message written for them. Every tap is tracked in GA4, so you can see which page and which campaign brought each enquiry. Every enquiry a site or store we build brings in can land in Xale with its campaign attached, so the leads your ads win never leak after the click.",
        link: { text: "Xale", href: "https://www.xale.in" },
      },
      {
        title: "Ready for buyers in the Gulf",
        body: "Many Calicut businesses also sell to Keralites in the Gulf: a family in Dubai planning a house back home, a parent in Doha choosing a college. They visit on a phone, far from your office, so the site has to load quickly, show a WhatsApp number with its country code and answer what they can't ask in person.",
      },
    ],
    // "designed or built": skymark.in is our design only (its case study claims no build)
    proofTitle: "Which websites have we designed or built for Calicut and Malabar businesses?",
    proof: [
      {
        caseStudy: "luxart-builders",
        place: "Calicut (Kozhikode)",
        work: "Designed and built luxartbuilders.com",
        line: "A premium home builder at HiLITE Business Park. Its site groups projects by architect, plays walkthrough reels on the home page and opens WhatsApp from every Enquire now button. Live since July 2025, with our credit on every page.",
        image: {
          src: "/case-studies/luxart/luxart-site-home-1440.webp",
          alt: "Luxart Builders website home page: Premium Housing at not so premium pricing, above Luxart's own counters and an Enquire now button",
          width: 1440,
          height: 900,
          position: "50% 0%",
        },
        source:
          "Luxart case study (case-studies.ts luxart): office at HiLITE Business Park, Calicut (Kozhikode); site live since July 2025 with the footer credit Powered by Marketlube (docs/research/luxart.md)",
      },
      {
        caseStudy: "hiline-developers",
        place: "Kozhikode (Calicut)",
        work: "Designed and built its first website",
        line: "A construction company that builds homes and villas. The first website we designed and built for it was live by December 2024; Hiline has since moved to a new site built by another team.",
        image: {
          src: "/case-studies/hiline/hiline-first-site-laptop-square.webp",
          alt: "Hiline's first website on a laptop, from our portfolio: Your Dream Place in light serif capitals over a white villa at dusk",
          width: 1280,
          height: 1280,
          position: "50% 50%",
        },
        source:
          "Hiline case study: client fact 'Hiline Developers, Kozhikode (Calicut)'; the first website live by 13 Dec 2024 (Wayback); today's hilinedevelopers.com is another team's and never shown (docs/research/hiline.md)",
      },
      {
        caseStudy: "skymark-education",
        place: "Manjeri, Malappuram (head office)",
        work: "Designed skymark.in",
        line: "A study abroad consultancy with six offices across Kerala. We designed skymark.in to feel calm and trustworthy: one clear promise, its key figures right under it, and a phone layout designed alongside the desktop. The design has been live since around February 2025.",
        image: {
          src: "/case-studies/skymark/site-home-desktop.webp",
          alt: "The live Skymark Education home page on desktop, with destination flags and Skymark's own counters",
          width: 1440,
          height: 900,
          position: "50% 0%",
        },
        source:
          "Skymark case study: client fact 'Six across Kerala, head office in Manjeri' (Malappuram district); website design only, the build is not claimed (docs/research/skymark.md)",
      },
      {
        caseStudy: "clarix",
        place: "Calicut and Kochi",
        work: "Designed and built clarixeducation.com, with its own CMS",
        line: "A college-guidance brand for Class 12 students and their parents. Its Next.js site holds college profiles, courses and guides that its own team publishes, and in our own check of 28 Sep 2026 (a US web index) its guides ranked in the top ten for ten course-and-city searches.",
        image: {
          src: "/case-studies/clarix/clarix-home-desktop.webp",
          alt: "Clarix Education homepage: find your perfect college, course and career in India",
          width: 1440,
          height: 900,
          position: "50% 0%",
        },
        source:
          "Clarix case study: client fact 'Clarix Education, Kochi and Calicut' and 'Offices in Kochi and Calicut' (docs/research/clarix-360.md); the rankings as the case study labels them (checked, US index, 28 Sep 2026)",
      },
    ],
    proofMore: {
      title: "More of our web work",
      body: "More of our web work, from an admissions page for a school in Trivandrum to zajel.com for a Dubai courier, is on our web design and development page.",
      link: { text: "web design and development page", href: "/services/web-development" },
    },
    process: [
      {
        title: "Kick-off at HiLITE",
        body: "We meet at our office, or at yours, to agree what the site must do, who it is for and who signs off. You leave with a written scope and sitemap.",
      },
      {
        title: "Designs you can click",
        body: "Wireframes first, then the key pages for phone and desktop as clickable Figma prototypes, reviewed across the table or on a call.",
      },
      {
        title: "Built on a staging link",
        body: "We build on a private staging link you can open any time, with the CMS, WhatsApp buttons, forms and GA4 tracking in place before launch.",
      },
      {
        title: "Launch, then look after it",
        body: "Speed, SEO and redirect checks before go-live, training for your team, then an optional maintenance plan (AMC) if you want us to keep it running.",
      },
    ],
    whyTitle: "Why work with a web team in Calicut?",
    whyUs: [
      {
        title: "A team you can visit",
        body: "The designers and developers who build your site work from our office at HiLITE Business Park, so a question can be a quick meeting rather than a ticket.",
      },
      {
        title: "Sites you can check today",
        body: "luxartbuilders.com and clarixeducation.com are live sites we built for clients with offices in Calicut. Open them on your phone before you call us.",
      },
      {
        title: "Marketing from the same team",
        body: "SEO, Google and Meta ads, social media and video run from the same office, so the site is built for the campaigns that will send people to it.",
      },
      {
        title: "Yours from day one",
        body: "The code, the domain and the hosting accounts are in your name, so any developer can take the site over and you're never locked in.",
      },
    ],
    // the local proof's industries: Luxart (construction), Hiline (real estate), Skymark and Clarix (education)
    industries: ["construction-interiors", "real-estate", "education"],
    faqs: [
      // push 25 (IT plan §5.2 and §17.4.11; Critic, SEO 2 and proof 15): the answer opens with what only this page can
      // say (the quote follows a first meeting, at HiLITE or on a call), then our prices from prices.ts (web-site,
      // web-nextjs), never a Calicut-only figure, with the tax line (prices.ts TAX_LINE; IT plan §15.1, item 2). It
      // states our prices now, so it carries no FAQPage markup
      {
        question: "How much does a website cost in Calicut?",
        answer: `Your quote comes after a first meeting, at our office in HiLITE Business Park or on a call, once we've seen the pages and content you need. A custom-designed business website starts from ${lakh(getPrice("web-site").from.inr)} for up to 8 pages, and a custom Next.js build with a CMS from ${lakh(getPrice("web-nextjs").from.inr)}. Prices are ${TAX_LINE}. The price depends on the pages, the content and the integrations, not on the city, and our guide to website development costs in Kerala breaks the ranges down.`,
        link: { text: "website development costs in Kerala", href: "/blog/website-development-cost-kerala" },
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "Plan on 4–8 weeks from a signed scope to launch for most business websites. Content usually sets the pace: photos, project details and copy. If you don't have them yet, we can write the pages and shoot the photos and videos in Calicut.",
        informational: true,
      },
      // the hours are site.hours ("Mo-Sa 09:30-18:30"): change both together
      {
        question: "Can we meet the team before we start?",
        answer:
          "Yes. Our office is at HiLITE Business Park, open Monday to Saturday, 9:30 am to 6:30 pm. Book a time on WhatsApp or by phone and you'll meet the people who would design and build your site.",
      },
      {
        question: "Do you build websites for businesses outside Calicut?",
        answer:
          "Yes. We designed skymark.in for Skymark Education, whose head office is in Manjeri, and the admissions page we built for DiYES International serves a school in Trivandrum. We also designed and built zajel.com for a Dubai courier. This page is for businesses that want their web team close by.",
        link: { text: "the admissions page we built for DiYES International", href: "/case-studies/diyes" },
      },
      // the AMC: what it covers, never a fee (none is published)
      {
        question: "Will you look after the website after launch?",
        answer:
          "Yes, if you want us to. An annual maintenance contract (AMC) covers updates, security patches, backups, uptime checks and small content changes, with the scope and the fee agreed in writing for your site. Or we train your team and hand the site over, with every account already in your name.",
      },
      {
        question: "Can the same team run our SEO and ads?",
        answer:
          "Yes. SEO, Google and Meta ads and social media run from the same office, and the tracking goes in before launch, so you can see which page, search or ad each enquiry came from. For searches in Calicut itself, that includes your Google Business Profile.",
        link: { text: "SEO", href: "/services/seo" },
      },
    ],
    updated: "2026-10-09", // RELEASE_DAY (push 25): the cost FAQ opens with the first meeting and gives our starting prices
  },
];

export function getCityPage(slug: string): CityPage | undefined {
  return cityPages.find((c) => c.slug === slug);
}
